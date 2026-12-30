create or replace function public.cbt_analysis(p_attempt uuid) returns jsonb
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
        'response',i.response,'solution',coalesce(i.practice_solution,s.solution)) || i.question_snapshot
      else '{}'::jsonb end order by i.position)
  from public.cbt_attempts a join cbt_private.attempt_items i on a.id=i.attempt_id
  left join public.cms_questions c on i.source='public' and i.question_id=c.id
  left join cbt_private.solved s on s.id=c.id and s.key=i.answer_key
    and s.html=i.question_snapshot->>'html' and s.format=i.format
  where a.id=p_attempt and a.user_id=auth.uid() and a.submitted_at is not null
$$;
revoke execute on function public.cbt_analysis(uuid) from public,anon;
grant execute on function public.cbt_analysis(uuid) to authenticated;
