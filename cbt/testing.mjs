import {openExam} from './session.mjs?v=3'
const $ = id => document.getElementById(id)
const add = (parent, tag, text='') => {
  const el = document.createElement(tag)
  el.textContent = text
  parent.append(el)
  return el
}
let db, exam, interval, demo, busy=false
const error = e => $('message').textContent = e.message

$('try').onclick = () => {
  if(busy) return
  const end = performance.now()+300000
  const items = [
    {position:1,format:'MSQ',html:'Which numbers are prime?',options:['2','9','13','21'].map(text=>({text}))},
    {position:2,format:'NAT',html:'Solve 3x + 2 = 17. Enter x.'},
    {position:3,format:'TF',html:'Every continuous function is differentiable.'}
  ]
  show('Exam demo', {
    state:{items}, remaining:()=>Math.max(0,end-performance.now()),
    answer(i,v){items[i-1].response=Array.isArray(v)?v.join(','):v},
    submit(){return {submitted:true,max:3,score:Number(items[0].response==='a,c')+
      Number(Number(items[1].response)===5)+Number(items[2].response==='false')}}
  },true)
}

async function catalog(){
  if(!window.supabase) throw Error('Academy exams could not load. Refresh to retry.')
  db=supabase.createClient('https://tyhnphpeodasjfbpnxuc.supabase.co','sb_publishable_FxltF6XBf4_zRHdlW5wBwg_wrAhW_46',
    {auth:{storageKey:'dma-student'}})
  const {data:{session}}=await db.auth.getSession()
  $('account').append($('login'),$('logout'))
  await builder(session)
  $('login').hidden=!!session
  $('logout').hidden=!session
  if(!session){
    $("catalog").textContent="Free sample exam · Mixed mathematics · 5 questions · 10 minutes"
    return
  }
  const {data,error:failure}=await db.from('cbt_tests').select('*').eq('published',true)
  if(failure) throw failure
  $('catalog').textContent=data.length?'':'No exams published yet.'
  for(const t of data){
    const card=add($('catalog'),'section')
    add(card,'h2',t.title)
    add(card,'p',t.question_count+' questions · '+t.duration_minutes+' min · '+t.attempt_limit+' attempts')
    add(card,'p','Correct +'+t.marks_correct+' · Incorrect '+t.marks_wrong+' · Blank 0')
    if(!session) continue
    const start=add(card,'button','Start or resume')
    start.onclick=async()=>{
      if(busy || !confirm('Resume or begin a timed attempt? The timer continues if you leave.')) return
      busy=true
      try{show(t.title,await openExam(db,t.id,updated),false)}
      catch(e){error(e)}
      finally{busy=false}
    }
  }
}
document.addEventListener('DOMContentLoaded',()=>catalog().catch(e=>{
  $('catalog').textContent=e.message
}))
$('login').onsubmit=async e=>{
  e.preventDefault()
  const [email,password]=e.target.elements
  const method=e.submitter?.value==='new'?'signUp':'signInWithPassword'
  const {data,error:failure}=await db.auth[method]({email:email.value,password:password.value})
  if(failure) error(failure)
  else if(data.session) location.reload()
  else $('message').textContent='Check your email to confirm your account, then sign in here.'
}
$('logout').onclick=async()=>{await db.auth.signOut({scope:'local'});location.reload()}

function updated(update){
  if(update.error){
    $('save').textContent=update.reload?'Reload this page':'Save failed · retrying'
    return
  }
  if(!update.submitted){
    $('save').textContent=update.dirty?'Saving…':'Saved'
    return
  }
  clearInterval(interval)
  exam.close?.()
  if(!demo) sessionStorage.removeItem('paper-'+exam.id)
  $('paper').hidden=true
  $('questions').replaceChildren()
  $('result').hidden=false
  $('score').textContent='Score '+update.score+' / '+update.max
  if(practice && !$('review').hasChildNodes()) review()
  $('summary').textContent=demo?'Demo complete. The answers are A and C, 5, and False.':'Your exam has been submitted.'
  scrollTo(0,0)
}

function show(title,session,isDemo){
  demo=isDemo
  exam=session
  $('message').textContent=''
  $('home').hidden=true
  if(exam.state.submitted) return updated(exam.state)
  $('title').textContent=title
  $('paper').hidden=false
  $('save').textContent=demo?'Demo':'Autosave on'
  if(!demo) $('try').disabled=true
  const saved=!demo && JSON.parse(sessionStorage.getItem('paper-'+exam.id)||'null')
  if(saved){
    for(const n of saved.marked) marked.add(n)
    for(const n of saved.visited) visited.add(n)
  }
  navigate(saved?.current||0)

  scrollTo(0,0)
  function tick(){
    const seconds=Math.ceil(exam.remaining()/1000)
    $('timer').textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
    if(!seconds){
      $('questions').hidden=true
      if(demo) updated(exam.submit())
      else $('timer').textContent='Time up'
    }
  }
  interval=setInterval(tick,500)
  tick()
}

function picture(parent,url){
  if(url && /^(https:\/\/|data:image\/(png|jpeg|webp|gif);base64,)/i.test(url)){
    const img=add(parent,'img')
    img.alt='Question illustration'
    img.src=url
  }
}
function render(q){
  const card=add($('questions'),'article')
  const number=q.position
  add(card,'small','QUESTION '+number+' / '+exam.state.items.length+' · '+q.format)
  content(card,q)
  function save(v){
    try{
      exam.answer(number,v)
      palette()
      if(!demo) $('save').textContent='Saving…'
    }catch(e){error(e)}
  }
  const fields=[]
  if(q.format==='NAT'){
    const field=add(card,'input')
    fields.push(field)
    field.placeholder='Numerical answer'
    field.setAttribute('aria-label','Numerical answer')
    field.maxLength=128
    field.value=q.response??''
    field.oninput=()=>{
      const value=field.value.trim()
      const valid=!value || /^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(value)
      field.setCustomValidity(valid?'':'Enter a signed number or decimal')
      save(valid && value ? value : null)
    }
  }else{
    const multi=q.format==='MSQ'
    if(multi) add(card,'p','Select all correct options.')
    const choices=multi?['a','b','c','d']:['true','false']
    choices.forEach((value,i)=>{
      const label=add(card,'label')
      const field=add(label,'input')
      fields.push(field)
      field.type=multi?'checkbox':'radio'
      field.name='q'+number
      field.value=value
      field.checked=(q.response||'').split(',').includes(value)
      const option=multi?q.options?.[i]:null
      label.append(' '+value.toUpperCase()+' '+(option?.text||''))
      picture(label,option?.image)
      field.onchange=()=>save(multi?fields.filter(f=>f.checked).map(f=>f.value):value)
    })
  }
  $('clear').onclick=()=>{
    for(const field of fields){
      field.checked=false
      if(q.format==='NAT'){field.value='';field.setCustomValidity('')}
    }
    save(null)
  }
}
$('finish').onclick=async()=>{
  const invalid=$('questions').querySelector('input:invalid')
  if(invalid) return invalid.reportValidity()
  if(!confirm(counts()+' Submit now? You cannot change answers afterwards.')) return
  $('finish').disabled=true
  $('questions').inert=true
  try{updated(await exam.submit())}
  catch(e){error(e);$('finish').disabled=false;$('questions').inert=false}
}

let practice=false, current=0
const marked=new Set(), visited=new Set()
async function builder(session){
  const {data,error:failure}=await db.rpc('cbt_chapters')
  if(failure){$('chapters').textContent=failure.message;return}
  $('chapters').replaceChildren()
  const selected=new Map()
  const count=$('count')
  const begin=$('begin')
  const resume=session && (await db.from('cbt_attempts').select('id')
    .eq('user_id',session.user.id).is('test_id',null).is('submitted_at',null).maybeSingle()).data
  for(const {chapter,available} of data){
    const label=add($('chapters'),'label')
    const box=add(label,'input')
    box.type='checkbox'
    box.disabled=!Number(available)||!!resume
    label.append(chapter)
    add(label,'b',Number(available)||'—')
    box.onchange=()=>{
      if(box.checked) selected.set(chapter,Number(available))
      else selected.delete(chapter)
      refresh(true)
    }
  }
  for(const n of [10,20,30]){
    add($('sizes'),'button',String(n)).onclick=()=>{count.value=n;refresh()}
  }
  $('reset').onclick=()=>{
    selected.clear()
    for(const box of $('chapters').querySelectorAll('input')) box.checked=false
    refresh()
  }
  function refresh(clamp=false){
    const total=[...selected.values()].reduce((a,b)=>a+b,0)
    const max=Math.min(200,total)
    count.min=Math.max(1,selected.size)
    count.max=max
    count.disabled=!total
    if(clamp && total) count.value=Math.max(+count.min,Math.min(max,+count.value))
    for(const b of $('sizes').children) b.disabled=+b.textContent>max||+b.textContent<selected.size
    const valid=total && count.value && count.validity.valid
    begin.disabled=!resume&&!valid
    begin.textContent=resume?'Resume practice':session?'Start practice':'Sign in to start'
    $('limits').textContent=resume?'Finish your current practice test before creating another.':
      selected.size+' chapters selected · '+total+' available · '+max+' maximum'
    $('details').textContent=valid?2*count.value+' minutes · +1 correct · No negative marking':
      total?'Enter '+count.min+' to '+max+' questions.':'Chapters marked — have no eligible solved questions yet.'
  }
  count.oninput=()=>refresh()
  const saved=JSON.parse(sessionStorage.getItem('practiceChoices')||'null')
  if(saved && !resume){
    for(const box of $('chapters').querySelectorAll('input')){
      if(saved.chapters.includes(box.nextSibling.textContent)) box.click()
    }
    count.value=saved.count
  }
  refresh(true)
  begin.onclick=async()=>{
    const chapters=[...selected.keys()]
    sessionStorage.setItem('practiceChoices',JSON.stringify({chapters,count:count.value}))
    if(!session){$('login').elements[0].focus();return}
    if(busy || !confirm('Start or resume timed practice? The clock continues if you leave.')) return
    busy=true
    try{
      const paper=await openExam(db,resume?{resume:resume.id}:{p_chapters:chapters,p_count:+count.value},updated)
      practice=true
      show('Chapter practice',paper,false)
    }catch(e){error(e)}
    finally{busy=false}
  }
}

function content(card,q){
  const prompt=add(card,'div')
  if(window.DOMPurify) prompt.innerHTML=DOMPurify.sanitize(q.html,{USE_PROFILES:{html:true},
    FORBID_TAGS:['style','form','input','button'],FORBID_ATTR:['style','id','name']})
  else prompt.textContent=q.html
  picture(card,q.image)
}
const statuses={unseen:'Not visited',visited:'Not answered',answered:'Answered',marked:'Marked for review',both:'Answered & marked for review'}
function status(q){
  const n=q.position
  if(marked.has(n)) return q.response?'both':'marked'
  return q.response?'answered':visited.has(n)?'visited':'unseen'
}
function counts(){
  const items=exam.state.items
  return items.filter(q=>q.response).length+' of '+items.length+' answered. '+marked.size+' marked for review.'
}
function palette(){
  $('palette').replaceChildren()
  $('legend').replaceChildren()
  const totals={}
  exam.state.items.forEach((q,i)=>{
    const key=status(q)
    totals[key]=(totals[key]||0)+1
    const button=add($('palette'),'button',q.position)
    button.className='badge '+key
    button.title='Question '+q.position+' · '+statuses[key]
    button.setAttribute('aria-current',i===current)
    button.onclick=()=>navigate(i)
  })
  for(const [key,label] of Object.entries(statuses)){
    const row=add($('legend'),'div')
    add(row,'span',totals[key]||0).className='badge '+key
    row.append(label)
  }
}
function navigate(i){
  const invalid=$('questions').querySelector('input:invalid')
  if(invalid) return invalid.reportValidity()
  const items=exam.state.items
  current=i
  const q=items[i]
  visited.add(q.position)
  if(!demo) sessionStorage.setItem('paper-'+exam.id,JSON.stringify({
    current,marked:[...marked],visited:[...visited]
  }))
  $('progress').textContent=i+1+' / '+items.length
  $('prev').disabled=!i
  $('mark').textContent=marked.has(q.position)?'Unmark & Next':'Mark for Review & Next'
  $('next').textContent=i===items.length-1?'Save & First':'Save & Next'
  $('prev').onclick=()=>navigate(i-1)
  $('next').onclick=()=>navigate((i+1)%items.length)
  $('mark').onclick=()=>{
    if(invalidField()) return
    if(marked.has(q.position)) marked.delete(q.position)
    else marked.add(q.position)
    $('next').click()
  }
  function invalidField(){
    const field=$('questions').querySelector('input:invalid')
    if(field) field.reportValidity()
    return !!field
  }
  window.MathJax?.typesetClear?.([$('questions')])
  $('questions').replaceChildren()
  render(q)
  palette()
  window.MathJax?.typesetPromise?.([$('questions')])
  $('paper').scrollIntoView()
}
async function review(){
  const root=$('review')
  add(root,'h2','Worked solutions')
  const {data,error:failure}=await db.rpc('cbt_practice_review',{p_attempt:exam.id})
  if(failure || !data) return add(root,'p','Unable to load solutions.')
  for(const q of data){
    const card=add(root,'article')
    add(card,'small',q.position+' · '+q.chapter)
    content(card,q)
    for(const [i,opt] of (q.options||[]).entries()){
      add(card,'p',String.fromCharCode(65+i)+'. '+(opt.text||''))
      picture(card,opt.image)
    }
    add(card,'strong','Your answer: '+(q.response||'Blank')+' · Correct answer: '+q.answer)
    for(const html of q.solution.steps||[]) content(card,{html})
    for(const url of q.solution.images||[]) picture(card,url)
  }
  window.MathJax?.typesetPromise?.([root])
}
