// Called by test.mjs with the isolated Phase 1 fixture.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
export async function studioTest(pg,db){
  await pg.exec(`
    create schema cms_private;
    create function cms_private.cms_is_admin() returns boolean language sql as $$
      select current_setting('app.admin',true)='yes' $$;
    alter table cbt_tests alter column id set default gen_random_uuid(),alter column marks_correct set default 1,alter column marks_wrong set default 0,add primary key(id),add column title text;
    alter table cbt_private.exclusive_questions alter column id set not null,
      alter column id add generated always as identity (start with 100);
  `)
  await pg.exec(await readFile(new URL('studio.sql',import.meta.url),'utf8'))
  const call=async(action,payload={})=>(await db.rpc('cbt_studio',{action,payload})).data
  await assert.rejects(call('list'),/Administrator/)
  await pg.exec("set app.admin='yes'")
  const id=await call('question',{format:'NAT',html:'2+3',answer:'5',chapter:'Numbers',active:true})
  const items=[{src:'exclusive',id,positive:7,negative:-2},{src:'public',id:1,positive:3,negative:-1}]
  const test=await call('save',{items,title:'Exam',minutes:8,attempts:2,published:true})
  assert.equal((await call('load',{id:test})).length,2)
  await pg.exec("set app.admin='no'; set role authenticated")
  const aid=(await db.rpc('cbt_start',{p_test:test})).data
  const state=(await db.rpc('cbt_sync',{p_attempt:aid})).data
  assert.equal(state.max,10)
  assert.equal(state.items[0].positive,7)
  const final=(await db.rpc('cbt_sync',{p_attempt:aid,p_revision:0,p_changes:{1:'5',2:'a'},p_submit:true})).data
  assert.equal(final.score,6)
  await pg.exec("reset role; set app.admin='yes'")
  await call("unpublish",{id:test})
  assert.equal((await call("list"))[0].published,false)
  await assert.rejects(db.rpc("cbt_start",{p_test:test}),/unavailable/)
}
