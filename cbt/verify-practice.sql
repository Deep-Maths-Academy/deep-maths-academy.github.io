begin;
select set_config('request.jwt.claim.sub',gen_random_uuid()::text,true);
insert into auth.users(id) values(auth.uid());
select set_config('app.fixture',gen_random_uuid()::text,true);
insert into public.cbt_tests(id,title,question_count,duration_minutes,published)
  values(current_setting('app.fixture')::uuid,'Verification fixture',5,15,true);
set local role authenticated;
do $$
declare practice_id uuid; aid uuid; paper jsonb; result jsonb;
begin
  begin
    perform public.cbt_practice(array['Real Analysis'],201);
    raise exception 'oversized accepted';
  exception when raise_exception then
    if sqlerrm like '%accepted%' then raise; end if;
  end;
  begin
    perform public.cbt_studio('list');
    raise exception 'Student could access studio';
  exception when raise_exception then
    if sqlerrm<>'Administrator required' then raise; end if;
  end;
  aid:=public.cbt_practice(array['Measure Theory'],2,11);
  if public.cbt_practice(array['Measure Theory'],2,30)<>aid or
    (select deadline-started_at from public.cbt_attempts where id=aid) is distinct from interval '11 minutes'
    then raise exception 'Practice override changed on resume'; end if;
  perform public.cbt_sync(aid,0,'{}',true);
  aid:=public.cbt_practice(array['Complex Analysis','Measure Theory','Real Analysis'],30);
  if (select deadline-started_at from public.cbt_attempts where id=aid) is distinct from interval '90 minutes'
    then raise exception 'Wrong default timing'; end if;
  paper:=public.cbt_sync(aid);
  if public.cbt_practice_review(aid) is not null or paper::text like '%"solution":%'
    or jsonb_array_length(paper->'items')<>30
    or (select count(distinct q->>'chapter') from jsonb_array_elements(paper->'items') q)<>3
    then raise exception 'Invalid paper'; end if;
  if public.cbt_analysis(aid) is not null then raise exception 'Early analysis'; end if;
  paper:=public.cbt_sync(aid,0,'{}',true);
  result:=public.cbt_analysis(aid);
  if (paper->>'max')::numeric is distinct from
    (select sum(case when q->>'format'='NAT' then 2 else 4 end) from jsonb_array_elements(result) q)
    or exists(select from jsonb_array_elements(result) q where q->>'outcome'<>'Skipped' or q->>'exam' is null)
    then raise exception 'Invalid analysis'; end if;
  result:=public.cbt_practice_review(aid);
  if jsonb_array_length(result) is distinct from 30 then raise exception 'Review failed'; end if;
  practice_id:=aid;
  aid:=public.cbt_start(current_setting('app.fixture')::uuid);
  if public.cbt_analysis(aid) is not null then raise exception 'Early sample solutions'; end if;
  perform public.cbt_sync(aid,0,'{}',true);
  result:=public.cbt_analysis(aid);
  if jsonb_array_length(result) is distinct from 5 or exists(
    select from jsonb_array_elements(result) q
    where q->>'answer' is null or q->>'solution' is null
  ) then raise exception 'Sample solutions missing'; end if;
  perform set_config('request.jwt.claim.sub',gen_random_uuid()::text,true);
  if public.cbt_analysis(aid) is not null or public.cbt_practice_review(practice_id) is not null then raise exception 'Review leaked'; end if;
end $$;
select count(*) chapters,sum(available) solved from public.cbt_chapters();
rollback;
