alter table cbt_private.exclusive_questions add column solution text not null default '';
alter table public.cbt_tests add column marking jsonb;
create table cbt_private.papers(
  test_id uuid primary key references public.cbt_tests(id) on delete cascade,
  items jsonb not null
);
revoke all on cbt_private.papers from public,anon,authenticated;

create view cbt_private.bank as
 select 'public' as src,id,chapter,exam,html,question_image,options,format,answer,true as active,'' as solution
 from cbt_private.public_pool where cbt_private.canonical(format,answer) is not null
 union all
 select 'exclusive',id,chapter,exam,html,question_image,options,
   case question_type when 'MCQ' then 'MSQ' else question_type end,answer,active,solution
 from cbt_private.exclusive_questions where question_type in ('MCQ','MSQ','NAT','TF');
revoke all on cbt_private.bank from public,anon,authenticated;

create function public.cbt_studio(action text, payload jsonb default '{}') returns jsonb
language plpgsql security definer set search_path='' as $$
declare
  qid bigint;
  tid uuid;
  kind text:=payload->>'format';
  opts jsonb:=payload->'options';
  key text:=cbt_private.canonical(kind,payload->>'answer');
  entries jsonb:=payload->'items';
  n integer;
  pool text;
  scheme jsonb;
  result jsonb;
begin
  if auth.uid() is null or cms_private.cms_is_admin() is not true then raise exception 'Administrator required'; end if;
  if action='search' then
    select jsonb_agg(to_jsonb(b)) into result from (
      select * from cbt_private.bank where src=payload->>'src'
        and (active or payload->>'mode'='edit')
        and concat_ws(' ',id,chapter,exam,html) ilike '%'||coalesce(payload->>'query','')||'%'
      order by case when payload->>'random'='yes' then gen_random_uuid() end,id desc
      limit least(200,coalesce((payload->>'limit')::int,20))
      offset coalesce((payload->>'offset')::int,0)
    ) b;
    return coalesce(result,'[]');
  elsif action='question' then
    if key is null or nullif(trim(payload->>'html'),'') is null or nullif(trim(payload->>'chapter'),'') is null
      then raise exception 'Check the chapter, prompt and answer'; end if;
    if kind='MSQ' and (coalesce(jsonb_array_length(opts),0) not between 2 and 4
      or exists(select from jsonb_array_elements(opts) o where nullif(trim(o->>'text'),'') is null)
      or exists(select from unnest(string_to_array(key,',')) v where strpos('abcd',v)>jsonb_array_length(opts)))
      then raise exception 'Provide 2–4 consecutive choices and a matching answer'; end if;
    qid:=(payload->>'id')::bigint;
    if qid is null then
      insert into cbt_private.exclusive_questions(chapter,exam,html,question_type)
        values(payload->>'chapter','Academy',payload->>'html',kind) returning id into qid;
    end if;
    update cbt_private.exclusive_questions set chapter=payload->>'chapter',html=payload->>'html',
      question_type=kind,answer=key,options=case when kind='MSQ' then opts else '[]' end,
      question_image=nullif(payload->>'question_image',''),solution=coalesce(payload->>'solution',''),
      active=coalesce((payload->>'active')::boolean,false) where id=qid;
    if not found then raise exception 'Unknown question'; end if;
    return to_jsonb(qid);
  elsif action='list' then
    select jsonb_agg(to_jsonb(t) order by t.title) into result
      from public.cbt_tests t join cbt_private.papers p on p.test_id=t.id;
    return coalesce(result,'[]');
  elsif action='load' then
    select jsonb_agg(coalesce(to_jsonb(b),'{}')||e.obj order by e.idx) into result
      from cbt_private.papers p cross join lateral jsonb_array_elements(p.items) with ordinality e(obj,idx)
      left join cbt_private.bank b on b.src=e.obj->>'src' and b.id=(e.obj->>'id')::bigint
      where p.test_id=(payload->>'id')::uuid;
    return result;
  elsif action='unpublish' then
    update public.cbt_tests set published=false where id=(payload->>'id')::uuid
      and id in (select test_id from cbt_private.papers);
    return 'true';
  elsif action='save' then
    n:=jsonb_array_length(entries);
    if n is null or n not between 1 and 200 or nullif(trim(payload->>'title'),'') is null
      then raise exception 'Enter a title and select 1–200 questions'; end if;
    select case when count(distinct b.src)>1 then 'mixed' else min(b.src) end,
      jsonb_agg(jsonb_build_object('format',b.format,'positive',e.positive,'negative',e.negative) order by e.idx)
      into pool,scheme
      from rows from(jsonb_to_recordset(entries) as (src text,id bigint,positive numeric,negative numeric))
        with ordinality e(src,id,positive,negative,idx)
      join cbt_private.bank b on b.id=e.id and b.src=e.src
      where b.active and cbt_private.canonical(b.format,b.answer) is not null
        and e.positive>0 and e.positive<=10000 and e.negative between -10000 and 0
      having count(distinct (b.src,b.id))=n;
    if scheme is null then raise exception 'Check availability, duplicate questions and marking values'; end if;
    tid:=(payload->>'id')::uuid;
    if tid is null then
      insert into public.cbt_tests(title,question_count,duration_minutes)
        values(payload->>'title',n,(payload->>'minutes')::int) returning id into tid;
      insert into cbt_private.papers values(tid,entries);
    elsif not exists(select from cbt_private.papers where test_id=tid) then
      raise exception 'Unknown custom paper';
    end if;
    update public.cbt_tests set title=payload->>'title',question_count=n,source=pool,marking=scheme,
      duration_minutes=(payload->>'minutes')::int,attempt_limit=(payload->>'attempts')::int,
      valid_from=coalesce((payload->>'start')::timestamptz,now()),valid_until=(payload->>'end')::timestamptz,
      published=(payload->>'published')::boolean where id=tid;
    update cbt_private.papers set items=entries where test_id=tid;
    return to_jsonb(tid);
  end if;
  raise exception 'Unknown action';
end $$;
revoke execute on function public.cbt_studio(text,jsonb) from public,anon;
grant execute on function public.cbt_studio(text,jsonb) to authenticated;

-- Custom marks are supplied only by the private paper below.
create or replace function cbt_private.item_rules() returns trigger language plpgsql set search_path='' as $$
declare metadata jsonb;
begin
  if new.source='public' then
    select jsonb_build_object('exam',exam,'year',year,'chapter',chapter)
      into metadata from public.cms_questions where id=new.question_id;
  else
    select jsonb_build_object('chapter',chapter) into metadata
      from cbt_private.exclusive_questions where id=new.question_id;
  end if;
  new.question_snapshot:=coalesce(metadata,'{}') ||
    jsonb_build_object('positive',case when new.format='NAT' then 2 else 4 end,
                       'negative',case when new.format='NAT' then 0 else -0.5 end) || new.question_snapshot;
  return new;
end $$;
create or replace function public.cbt_start(p_test uuid) returns uuid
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

  if t.marking is not null then
    insert into cbt_private.attempt_items(attempt_id,position,source,question_id,format,answer_key,question_snapshot)
    select aid,e.idx,b.src,b.id,b.format,cbt_private.canonical(b.format,b.answer),
      jsonb_build_object('html',b.html,'image',b.question_image,
        'positive',m.rule->'positive','negative',m.rule->'negative','options',
        coalesce((select jsonb_agg(jsonb_build_object('text',opt->>'text','image',opt->>'image') order by i)
          from jsonb_array_elements(b.options) with ordinality o(opt,i)),'[]'::jsonb))
    from cbt_private.papers p cross join lateral jsonb_array_elements(p.items) with ordinality e(obj,idx)
    cross join lateral (select t.marking->(e.idx::int-1) as rule) m
    join cbt_private.bank b on b.src=e.obj->>'src' and b.id=(e.obj->>'id')::bigint
    where p.test_id=t.id and b.active and b.format=m.rule->>'format'
      and cbt_private.canonical(b.format,b.answer) is not null;
  else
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
  end if;
  get diagnostics filled = row_count;
  if filled<>t.question_count then raise exception 'Insufficient eligible questions'; end if;
  return aid;
end $$;
create function public.cbt_practice(p_chapters text[],p_count integer,p_minutes integer) returns uuid
language plpgsql security definer set search_path='' as $$
declare
  student uuid := auth.uid();
  aid uuid;
  n integer;
  ts timestamptz;
begin
  if student is null or coalesce(auth.jwt()->>'is_anonymous','false')<>'false'
    then raise exception 'Sign in required'; end if;
  perform pg_advisory_xact_lock(hashtextextended(student::text||'practice',0));
  select id into aid from public.cbt_attempts
    where user_id=student and test_id is null and submitted_at is null;
  if found then return aid; end if;
  if p_minutes is null or p_minutes not between 1 and 600 then raise exception 'Choose 1–600 minutes'; end if;
  if p_count is null or p_count not between 1 and 200 or
    coalesce(cardinality(p_chapters),0) not between 1 and p_count or
    cardinality(p_chapters)<>(select count(distinct x) from unnest(p_chapters) x)
    then raise exception 'Choose at least one question per selected chapter (maximum 200)'; end if;

  ts := clock_timestamp();
  insert into public.cbt_attempts(user_id,started_at,deadline,correct_mark,wrong_mark,max_score)
    values(student,ts,ts+make_interval(mins=>p_minutes),1,0,p_count) returning id into aid;

  -- Round robin by chapter, then shuffle the paper. Exhausted chapters drop out.
  with ranked as (
    select id,row_number() over(partition by chapter order by gen_random_uuid()) rn
    from cbt_private.solved where chapter=any(p_chapters)
  ), chosen as (
    select id from ranked order by rn,gen_random_uuid() limit p_count
  )
  insert into cbt_private.attempt_items(attempt_id,position,source,question_id,format,answer_key,
      question_snapshot,practice_solution)
    select aid,row_number() over(order by gen_random_uuid()),'public',id,format,key,
      jsonb_build_object('chapter',chapter,'html',html,'image',question_image,'options',
        coalesce((select jsonb_agg(jsonb_build_object('text',opt->>'text','image',opt->>'image') order by i)
          from jsonb_array_elements(options) with ordinality o(opt,i)),'[]'::jsonb)),solution
    from chosen join cbt_private.solved using(id);
  get diagnostics n=row_count;
  if n<>p_count or (select count(distinct question_snapshot->>'chapter')
      from cbt_private.attempt_items where attempt_id=aid)<>cardinality(p_chapters)
    then raise exception 'Insufficient solved questions. Refresh chapter counts.'; end if;
  return aid;
end $$;
revoke execute on function public.cbt_practice(text[],integer,integer) from public,anon;
grant execute on function public.cbt_practice(text[],integer,integer) to authenticated;
create or replace function public.cbt_practice(p_chapters text[],p_count integer) returns uuid
language sql security invoker set search_path='' as $$
  select public.cbt_practice(p_chapters,p_count,3*p_count)
$$;
