-- Run after schema.sql. Keep paper numbering independent of display labels.
alter table public.cms_questions add column if not exists source_question text;

create or replace function public.cms_exam_tag() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin
  -- Older bulk editors used Q1 etc. as the tag.
  if new.source_question is null and new.tag ~ '^Q[0-9]+$' then
    new.source_question := new.tag;
    new.tag := '';
  end if;
  if nullif(btrim(new.tag),'') is null or
     (tg_op='UPDATE' and new.tag=old.tag and old.tag=btrim(btrim(old.exam)||' '||btrim(old.year))) then
    new.tag := btrim(btrim(new.exam)||' '||btrim(new.year));
  end if;
  return new;
end $$;
revoke execute on function public.cms_exam_tag() from public, anon, authenticated;
drop trigger if exists cms_exam_tag on public.cms_questions;
create trigger cms_exam_tag before insert or update of exam,year,tag
on public.cms_questions for each row execute function public.cms_exam_tag();

update public.cms_questions set source_question=tag,tag=btrim(btrim(exam)||' '||btrim(year))
where source_question is null and tag ~ '^Q[0-9]+$';
create unique index if not exists cms_paper_number on public.cms_questions(exam,year,source_question)
where source_question is not null;
