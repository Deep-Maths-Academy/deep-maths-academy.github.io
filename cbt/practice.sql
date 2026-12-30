-- Apply after engine.sql. NULL test_id identifies student-built practice.
create unique index cbt_open_practice on public.cbt_attempts(user_id)
  where test_id is null and submitted_at is null;
alter table cbt_private.attempt_items add column practice_solution jsonb;

create view cbt_private.solved as
select p.*,cbt_private.canonical(p.format,p.answer) as key,
  jsonb_build_object('steps',s.steps,'images',c.solution_images) as solution
from cbt_private.public_pool p join public.cms_questions c using(id)
cross join lateral (
  select case when nullif(btrim(c.solution_html),'') is not null then jsonb_build_array(c.solution_html)
    when strpos(regexp_replace(c.html,'\s+',' ','g'),
      regexp_replace(nullif(c.legacy_solution->>'match',''),'\s+',' ','g'))>0
    then c.legacy_solution->'steps' end as steps
) s
where p.format is not null and cbt_private.canonical(p.format,p.answer) is not null
  and (jsonb_array_length(s.steps)>0 or jsonb_array_length(c.solution_images)>0);

create function public.cbt_chapters() returns table(chapter text, available bigint)
language sql stable security definer set search_path='' as $$
  select names.chapter,count(s.id)
  from (select distinct chapter from public.cms_questions where published) names
  left join cbt_private.solved s using(chapter)
  group by names.chapter order by names.chapter
$$;

create function public.cbt_practice(p_chapters text[],p_count integer) returns uuid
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
  if p_count is null or p_count not between 1 and 200 or
    coalesce(cardinality(p_chapters),0) not between 1 and p_count or
    cardinality(p_chapters)<>(select count(distinct x) from unnest(p_chapters) x)
    then raise exception 'Choose at least one question per selected chapter (maximum 200)'; end if;

  ts := clock_timestamp();
  insert into public.cbt_attempts(user_id,started_at,deadline,correct_mark,wrong_mark,max_score)
    values(student,ts,ts+make_interval(mins=>2*p_count),1,0,p_count) returning id into aid;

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

create function public.cbt_practice_review(p_attempt uuid) returns jsonb
language sql stable security definer set search_path='' as $$
  select jsonb_agg(i.question_snapshot || jsonb_build_object('answer',i.answer_key,
    'response',i.response,'solution',i.practice_solution,'position',i.position) order by i.position)
  from public.cbt_attempts a join cbt_private.attempt_items i on a.id=i.attempt_id
  where a.id=p_attempt and a.user_id=auth.uid() and a.test_id is null
    and a.submitted_at is not null and i.source='public'
$$;
revoke all on cbt_private.solved from public,anon,authenticated;
revoke execute on function public.cbt_practice(text[],integer),public.cbt_practice_review(uuid),
  public.cbt_chapters() from public,anon,authenticated;
grant execute on function public.cbt_practice(text[],integer),public.cbt_practice_review(uuid) to authenticated;
grant execute on function public.cbt_chapters() to anon,authenticated;
