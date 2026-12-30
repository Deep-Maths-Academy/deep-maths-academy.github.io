begin;
revoke all on schema cbt_private from public, anon, authenticated;
revoke all on all tables in schema cbt_private from public, anon, authenticated;
revoke all on public.cbt_attempts from public, anon, authenticated;
grant select on public.cbt_attempts to authenticated;
alter table public.cbt_attempts enable row level security;
alter table public.cbt_attempts
  add column correct_mark numeric not null,
  add column wrong_mark numeric not null,
  add column revision integer not null default 0;
create unique index cbt_one_open on public.cbt_attempts(user_id,test_id)
  where submitted_at is null;

create function cbt_private.freeze_item() returns trigger language plpgsql
set search_path = '' as $$
begin
  if to_jsonb(new)-'response' is distinct from to_jsonb(old)-'response' then
    raise exception 'Frozen exam item';
  end if;
  return new;
end $$;
create trigger freeze_item before update on cbt_private.attempt_items
for each row execute function cbt_private.freeze_item();

-- Canonical text for both author keys and candidate input. NULL means invalid.
create function cbt_private.canonical(kind text, raw text) returns text
language plpgsql immutable strict set search_path = '' as $$
declare s text := lower(btrim(raw));
begin
  if length(s)>128 then return null; end if;
  if kind='TF' and s in ('true','false') then return s;
  elsif kind='NAT' and s ~ '^[+-]?([0-9]+([.][0-9]*)?|[.][0-9]+)$' then
    return trim_scale(s::numeric)::text;
  elsif kind='MSQ' and s ~ '^[(]?[a-d1-4][)]?([ ,;]+[(]?[a-d1-4][)]?)*$' then
    return (select string_agg(distinct v,',' order by v)
      from regexp_split_to_table(translate(s,'1234()','abcd'),'[ ,;]+') v);
  end if;
  return null;
end $$;

create function public.cbt_start(p_test uuid) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  t public.cbt_tests;
  aid uuid;
  ts timestamptz;
  quota integer;
  filled integer;
begin
  if uid is null or coalesce(auth.jwt()->>'is_anonymous','false') <> 'false' then
    raise exception 'Sign in required';
  end if;
  perform pg_advisory_xact_lock(hashtextextended(uid::text||p_test::text,0));
  select id into aid from public.cbt_attempts
    where user_id=uid and test_id=p_test and submitted_at is null;
  -- Resume even after expiry so sync can grade before another start.
  if found then return aid; end if;
  select * into t from public.cbt_tests where id=p_test and published for share;
  ts := clock_timestamp();
  if t.id is null or ts<t.valid_from or ts>=t.valid_until then
    raise exception 'Test unavailable';
  end if;
  if (select count(*) from public.cbt_attempts where user_id=uid and test_id=p_test)
      >= t.attempt_limit then raise exception 'Attempt limit reached'; end if;

  quota := case t.source when 'exclusive' then t.question_count when 'mixed'
    then round(t.question_count*t.exclusive_percent/100.0)::int else 0 end;
  insert into public.cbt_attempts(user_id,test_id,started_at,deadline,correct_mark,wrong_mark,max_score)
    values(uid,p_test,ts,least(ts+make_interval(mins=>t.duration_minutes),t.valid_until),
      t.marks_correct,t.marks_wrong,t.question_count*t.marks_correct) returning id into aid;

  with pool as (
    select 'public' as src,id,exam,chapter,html,options,question_image,format,answer
      from cbt_private.public_pool where format in ('TF','MSQ','NAT')
    union all
    select 'exclusive',id,exam,chapter,html,options,question_image,
      case question_type when 'MCQ' then 'MSQ' else question_type end,answer
      from cbt_private.exclusive_questions where active and question_type in ('MCQ','MSQ','TF','NAT')
  ), eligible as (
    select *,cbt_private.canonical(format,answer) as key from pool
    where (cardinality(t.exams)=0 or exam=any(t.exams))
      and (cardinality(t.chapters)=0 or chapter=any(t.chapters))
  ), ranked as (
    select *,row_number() over(partition by src order by gen_random_uuid()) as rn
    from eligible where key is not null
  )
  insert into cbt_private.attempt_items(attempt_id,position,source,question_id,format,answer_key,question_snapshot)
  select aid,row_number() over(order by gen_random_uuid()),src,id,format,key,
    jsonb_build_object('html',html,'image',question_image,'options',
      coalesce((select jsonb_agg(jsonb_build_object('text',opt->>'text','image',opt->>'image') order by n)
        from jsonb_array_elements(options) with ordinality as o(opt,n)),'[]'::jsonb))
  from ranked where rn<=case src when 'exclusive' then quota else t.question_count-quota end;
  get diagnostics filled = row_count;
  if filled<>t.question_count then raise exception 'Insufficient eligible questions'; end if;
  return aid;
end $$;

create function public.cbt_sync(p_attempt uuid, p_revision integer default null,
  p_changes jsonb default '{}', p_submit boolean default false) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  a public.cbt_attempts;
  ts timestamptz;
  item record;
  kind text;
  val text;
  total numeric;
  result jsonb;
begin
  select * into a from public.cbt_attempts where id=p_attempt and user_id=auth.uid() for update;
  if not found then raise exception 'Attempt unavailable'; end if;
  ts := clock_timestamp();
  if a.submitted_at is null then
    if ts<a.deadline and (p_changes<>'{}' or p_submit) then
      if p_revision is distinct from a.revision then raise exception 'Reload stale attempt'; end if;
      if jsonb_typeof(p_changes) is distinct from 'object' or pg_column_size(p_changes)>65536
        then raise exception 'Invalid patch'; end if;
      for item in select * from jsonb_each(p_changes) loop
        select format into kind from cbt_private.attempt_items
          where attempt_id=a.id and position::text=item.key;
        if not found then raise exception 'Invalid position'; end if;
        val := cbt_private.canonical(kind,item.value #>> '{}');
        if val is null and item.value<>'null' then raise exception 'Invalid response'; end if;
        update cbt_private.attempt_items set response=to_jsonb(val)
          where attempt_id=a.id and position::text=item.key;
      end loop;
      update public.cbt_attempts set revision=revision+1 where id=a.id returning * into a;
    end if;
    if ts>=a.deadline or p_submit then
      select sum(case when response is null then 0 when response=to_jsonb(answer_key)
        then a.correct_mark else a.wrong_mark end) into total
        from cbt_private.attempt_items where attempt_id=a.id;
      update public.cbt_attempts set submitted_at=least(ts,deadline),score=total
        where id=a.id returning * into a;
    end if;
  end if;
  result := jsonb_build_object('revision',a.revision,'deadline',a.deadline,'now',ts,
    'submitted',a.submitted_at,'score',a.score,'max',a.max_score);
  if a.submitted_at is null and p_revision is null then
    result := result || jsonb_build_object('items',(select jsonb_agg(question_snapshot ||
      jsonb_build_object('position',position,'format',format,'response',response) order by position)
      from cbt_private.attempt_items where attempt_id=a.id));
  end if;
  return result;
end $$;
revoke execute on function public.cbt_start(uuid),public.cbt_sync(uuid,integer,jsonb,boolean)
  from public,anon,authenticated;
grant execute on function public.cbt_start(uuid),public.cbt_sync(uuid,integer,jsonb,boolean) to authenticated;
commit;
