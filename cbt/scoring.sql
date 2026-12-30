-- Run after practice.sql. Snapshot rules only for newly created papers.
create function cbt_private.item_rules() returns trigger language plpgsql set search_path='' as $$
declare metadata jsonb;
begin
  if new.source='public' then
    select jsonb_build_object('exam',exam,'year',year,'chapter',chapter)
      into metadata from public.cms_questions where id=new.question_id;
  else
    select jsonb_build_object('chapter',chapter) into metadata
      from cbt_private.exclusive_questions where id=new.question_id;
  end if;
  new.question_snapshot:=new.question_snapshot || coalesce(metadata,'{}') ||
    jsonb_build_object('positive',case when new.format='NAT' then 2 else 4 end,
                       'negative',case when new.format='NAT' then 0 else -0.5 end);
  return new;
end $$;
create trigger snapshot_rules before insert on cbt_private.attempt_items
for each row execute function cbt_private.item_rules();

create function cbt_private.paper_maximum() returns trigger language plpgsql set search_path='' as $$
begin
  update public.cbt_attempts a set max_score=m.total
    from (select attempt_id,sum((question_snapshot->>'positive')::numeric) total
          from inserted group by attempt_id) m where a.id=m.attempt_id;
  return null;
end $$;
create trigger calculate_maximum after insert on cbt_private.attempt_items
referencing new table as inserted for each statement execute function cbt_private.paper_maximum();

-- Preserve prior marking rules on in-progress attempts.
create or replace function public.cbt_sync(p_attempt uuid, p_revision integer default null,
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
        then coalesce((question_snapshot->>'positive')::numeric,a.correct_mark)
        else coalesce((question_snapshot->>'negative')::numeric,a.wrong_mark) end) into total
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

-- Only public questions can be reviewed or printed. Never return exclusive prompts or keys.
create function public.cbt_analysis(p_attempt uuid) returns jsonb
language sql stable security definer set search_path='' as $$
  select jsonb_agg(jsonb_build_object('position',i.position,'format',i.format,
    'chapter',coalesce(i.question_snapshot->>'chapter',c.chapter,'Unclassified'),
    'outcome',case when i.response is null then 'Skipped'
                   when i.response=to_jsonb(i.answer_key) then 'Correct' else 'Wrong' end,
    'marks',case when i.response is null then 0 when i.response=to_jsonb(i.answer_key)
      then coalesce((i.question_snapshot->>'positive')::numeric,a.correct_mark)
      else coalesce((i.question_snapshot->>'negative')::numeric,a.wrong_mark) end)
    || case when i.source='public' then
      jsonb_build_object('exam',c.exam,'year',c.year,'answer',i.answer_key,
        'response',i.response,'solution',i.practice_solution) || i.question_snapshot
      else '{}'::jsonb end order by i.position)
  from public.cbt_attempts a join cbt_private.attempt_items i on a.id=i.attempt_id
  left join public.cms_questions c on i.source='public' and i.question_id=c.id
  where a.id=p_attempt and a.user_id=auth.uid() and a.submitted_at is not null
$$;
revoke execute on function public.cbt_analysis(uuid) from public,anon;
grant execute on function public.cbt_analysis(uuid) to authenticated;
