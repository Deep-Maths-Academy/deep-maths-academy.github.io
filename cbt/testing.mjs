import {openExam} from './session.mjs'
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
  $('paper').hidden=true
  $('questions').replaceChildren()
  $('result').hidden=false
  $('score').textContent='Score '+update.score+' / '+update.max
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
  for(const q of exam.state.items) render(q)
  window.MathJax?.typesetPromise?.([$('questions')])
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
  const prompt=add(card,'div')
  if(window.DOMPurify) prompt.innerHTML=DOMPurify.sanitize(q.html,{USE_PROFILES:{html:true},FORBID_TAGS:['style','form','input','button'],FORBID_ATTR:['style','id','name']})
  else prompt.textContent=q.html
  picture(card,q.image)
  function save(v){
    try{
      exam.answer(number,v)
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
  add(card,'button','Clear answer').onclick=()=>{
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
  if(!confirm('Submit now? You cannot change answers afterwards.')) return
  $('finish').disabled=true
  $('questions').inert=true
  try{updated(await exam.submit())}
  catch(e){error(e);$('finish').disabled=false;$('questions').inert=false}
}
