import { PGlite } from '@electric-sql/pglite'
import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import { openExam } from './session.mjs'

const pg = new PGlite()
const user = '00000000-0000-4000-8000-000000000001'
const test = '00000000-0000-4000-8000-000000000002'
await pg.exec(`
create role anon;
create role authenticated;
create schema auth;
create function auth.uid() returns uuid language sql as $$ select current_setting('app.uid')::uuid $$;
create function auth.jwt() returns jsonb language sql as $$ select '{}'::jsonb $$;
set app.uid='${user}';
create schema cbt_private;
create table cbt_tests(id uuid, published boolean, valid_from timestamptz, valid_until timestamptz,
  attempt_limit int, source text, question_count int, exclusive_percent int, duration_minutes int,
  marks_correct numeric, marks_wrong numeric, exams text[], chapters text[]);
create table cbt_attempts(id uuid primary key default gen_random_uuid(), user_id uuid,test_id uuid,
  started_at timestamptz,deadline timestamptz,submitted_at timestamptz,score numeric,max_score numeric);
create table cbt_private.attempt_items(attempt_id uuid,position int,source text,question_id bigint,
  format text,answer_key text,question_snapshot jsonb,response jsonb,primary key(attempt_id,position));
create table cbt_private.exclusive_questions(id bigint,exam text,chapter text,html text,
  options jsonb,question_image text,question_type text,answer text,active boolean);
create view cbt_private.public_pool as select 1::bigint id,'E' exam,'C' chapter,'Q' html,
  '[{"text":"A","correct":true}]'::jsonb options,null::text question_image,'MSQ' format,'(A); (3)' answer;
insert into cbt_tests values('${test}',true,now(),null,1,'mixed',3,67,10,2,-1,'{E}','{C}');
insert into cbt_private.exclusive_questions values
 (2,'E','C','N','[]',null,'NAT','',true),(3,'E','C','T','[]',null,'TF','false',true),
 (4,'E','C','S','[]',null,'subjective','1',true),(5,'E','D','X','[]',null,'NAT','1',true);
`)
await pg.exec(await readFile(new URL('engine.sql',import.meta.url),'utf8'))
await pg.exec("alter table cbt_private.attempt_items add column practice_solution jsonb; create table cms_questions(id bigint,exam text,year text,chapter text);")
await pg.exec(await readFile(new URL('scoring.sql',import.meta.url),'utf8'))
const start = () => pg.query(`select cbt_start('${test}')`)
await pg.exec('set role anon')
await assert.rejects(start, /permission denied/)
await pg.exec('set role authenticated')
await assert.rejects(start, /Insufficient/)
await assert.rejects(pg.query('select * from cbt_private.attempt_items'), /permission denied/)
await pg.exec("reset role; update cbt_private.exclusive_questions set answer='-0.50' where id=2; set role authenticated")
const db = {async rpc(name,args) {
  const params = Object.keys(args).map((k,i)=>k+' => $'+(i+1))
  const result = await pg.query(`select ${name}(${params}) data`,Object.values(args))
  return result.rows[0]
}}
const exam = await openExam(db,test)
const id = exam.id
assert.equal((await start()).rows[0].cbt_start,id)
assert.doesNotMatch(JSON.stringify(exam.state),/correct|answer|solution/)
const pos = kind => exam.state.items.find(i=>i.format===kind).position
exam.answer(pos('MSQ'),['c','a'])
exam.answer(pos('TF'),false)
await new Promise(resolve=>setTimeout(resolve,400))
assert.equal(exam.state.revision,1)
const sync = () => pg.query(`select cbt_sync('${id}',0,'{}',true) s`)
await assert.rejects(sync,/stale/)
await pg.exec(`set app.uid='${test}'`)
await assert.rejects(sync,/unavailable/)
await pg.exec(`reset role; set app.uid='${user}'; update cbt_private.exclusive_questions set answer='9' where id=2`)
await assert.rejects(pg.exec("update cbt_private.attempt_items set answer_key='9'"),/Frozen/)
exam.answer(pos('NAT'),'-.5')
assert.equal((await exam.submit()).score,10)
assert.equal((await sync()).rows[0].s.score,10)
await assert.rejects(start,/limit/)
await pg.exec('update cbt_tests set attempt_limit=2')
const next = await openExam(db,test)
next.answer(next.state.items.find(i=>i.format==='TF').position,true)
await new Promise(resolve=>setTimeout(resolve,400))
await pg.exec("update cbt_attempts set deadline=clock_timestamp() where submitted_at is null")
next.answer(next.state.items.find(i=>i.format==='TF').position,false)
assert.equal((await next.submit()).score,-0.5)
await (await import("./studio-test.mjs")).studioTest(pg,db)
await pg.close()
console.log('CBT integration passed')
