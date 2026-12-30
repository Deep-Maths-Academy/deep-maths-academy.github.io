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

function instructions(title,count,start,{test,resume=false}={}){
  if(busy)return
  $('message').textContent=''
  $('home').hidden=true
  $('instructions').hidden=false
  $('rules').open=true
  $('introTitle').textContent=title
  $('duration').textContent=resume?'Your original timer is still running':
    count+' questions'+(test?' · '+test.duration_minutes+' minutes · '+test.attempt_limit+' attempts':'')
  $('timeChoice').hidden=!!test||resume
  $('minutes').value=3*count
  $('standard').hidden=!!test?.marking
  $('customRules').replaceChildren()
  if(test?.marking){
    const groups=new Map()
    test.marking.forEach(({format,positive,negative},i)=>{
      const rule=format+' · +'+positive+' correct / '+negative+' wrong'
      if(!groups.has(rule))groups.set(rule,[])
      groups.get(rule).push(i+1)
    })
    for(const [rule,positions] of groups)add($('customRules'),'p',rule+' · Q'+positions.join(', '))
    add($('customRules'),'p','Skipped questions earn zero.')
  }
  $('warning').textContent=test?.valid_until?'Closes '+new Date(test.valid_until).toLocaleString()+'. The deadline cannot extend past closing.':''
  $('back').onclick=()=>{
    $('instructions').hidden=true
    $('home').hidden=false
    $('message').textContent=''
    scrollTo(0,0)
  }
  $('launch').textContent=resume?'Resume test':test?'Begin or resume':'Begin test'
  $('launch').onclick=async()=>{
    if(busy||(!$('timeChoice').hidden&&!$('minutes').reportValidity()))return
    busy=true
    $('launch').disabled=$('back').disabled=true
    try{await start(+$('minutes').value)}
    catch(e){error(e);$('message').scrollIntoView()}
    finally{busy=false;$('launch').disabled=$('back').disabled=false}
  }
  window.MathJax?.typesetPromise?.([$('rules')])
  scrollTo(0,0)
}
$('try').onclick=()=>instructions('Exam demo',3,startDemo)
function startDemo(minutes){
  const end = performance.now()+minutes*60000
  const items = [
    {position:1,format:'MSQ',html:'Which numbers are prime?',options:['2','9','13','21'].map(text=>({text}))},
    {position:2,format:'NAT',html:'Solve 3x + 2 = 17. Enter x.'},
    {position:3,format:'TF',html:'Every continuous function is differentiable.'}
  ]
  show('Exam demo', {
    state:{items}, remaining:()=>Math.max(0,end-performance.now()),
    answer(i,v){items[i-1].response=Array.isArray(v)?v.join(','):v},
    submit(){
      const results=items.map((q,i)=>{
        const answer=['a,c','5','false'][i]
        const outcome=!q.response?'Skipped':(i===1?Number(q.response)===5:q.response===answer)?'Correct':'Wrong'
        const marks=outcome==='Correct'?(i===1?2:4):outcome==='Wrong'&&i!==1?-0.5:0
        const steps=[
          'The only positive divisors of 2 are 1 and 2. To test 13, check the primes up to its square root. Neither 2 nor 3 divides 13. The other choices are composite because 9 = 3 × 3 and 21 = 3 × 7.',
          'Subtract 2 from both sides to obtain 3x = 15. Dividing by 3 gives x = 5.',
          'The function f(x) = |x| is continuous at every real number. At zero its left derivative is −1 and its right derivative is 1. Since these differ, the derivative does not exist there.'
        ]
        return {...q,answer,outcome,marks,solution:{steps:[steps[i]]},exam:'Academy demo',chapter:['Number Theory','Algebra','Real Analysis'][i]}
      })
      return {submitted:true,max:10,score:results.reduce((sum,q)=>sum+q.marks,0),results}
    }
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
    add(card,'p',t.marking?'Custom marking · See instructions':'Choice +4 / −0.5 · NAT +2 / 0 · Blank 0')
    const start=add(card,'button','View instructions')
    start.onclick=()=>instructions(t.title,t.question_count,async()=>{
      show(t.title,await openExam(db,t.id,updated),false)
    },{test:t})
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
  if(!$('analysis').hasChildNodes()) analysis(update)
  $('summary').textContent=demo?'Demo complete.':'Your exam has been submitted.'
  scrollTo(0,0)
}

function show(title,session,isDemo){
  $('instructions').hidden=true
  demo=isDemo
  exam=session
  $('message').textContent=''
  $('home').hidden=true
  $('title').textContent=title
  if(exam.state.submitted) return updated(exam.state)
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
  const scheme=q.positive!=null?'+'+q.positive+' / '+q.negative:demo?(q.format==='NAT'?'+2 / 0':'+4 / −0.5'):'Earlier marking scheme'
  add(card,'strong',scheme)
  const options=promptOptions(card,q)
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
    const choices=multi?'abcd'.slice(0,options.length||4).split(''):['true','false']
    choices.forEach((value,i)=>{
      const label=add(card,'label')
      const field=add(label,'input')
      fields.push(field)
      field.type=multi?'checkbox':'radio'
      field.name='q'+number
      field.value=value
      field.checked=(q.response||'').split(',').includes(value)
      label.className='choice'
      add(label,'b',value.toUpperCase())
      if(multi && options[i]) label.append(options[i])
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

let current=0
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
    begin.textContent=resume?'Resume practice':session?'View practice instructions':'Sign in to start'
    $('limits').textContent=resume?'Finish your current practice test before creating another.':
      selected.size+' chapters selected · '+total+' available · '+max+' maximum'
    $('details').textContent=valid?3*count.value+' minutes · Choice +4 / −0.5 · NAT +2 / 0':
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
    instructions('Chapter practice',+count.value,async minutes=>{
      const params=resume?{resume:resume.id}:{p_chapters:chapters,p_count:+count.value,p_minutes:minutes}
      show('Chapter practice',await openExam(db,params,updated),false)
    },{resume:!!resume})
  }
}

function content(card,q){
  const prompt=add(card,'div')
  if(window.DOMPurify) prompt.innerHTML=DOMPurify.sanitize(q.html,{USE_PROFILES:{html:true},
    FORBID_TAGS:['style','form','input','button'],FORBID_ATTR:['style','id','name']})
  else prompt.textContent=q.html
  picture(card,q.image)
  return prompt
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

// Only extract the final answer list. Earlier lists may contain hypotheses.
function promptOptions(card,q){
  const prompt=content(card,q)
  if(q.format!=='MSQ') return []
  const list=Array.from(prompt.querySelectorAll('ul,ol')).at(-1)
  const rows=Array.from(list?.children||[])
  if(rows.length>=2 && rows.length<=4 && rows.every((li,i)=>{
    const letter=li.firstElementChild?.textContent.trim().toLowerCase()
    return ['('+('abcd'[i])+')','('+(i+1)+')'].includes(letter)
  })){
    list.remove()
    return rows.map(li=>{
      li.firstElementChild.remove()
      const option=document.createElement('div')
      option.append(...li.childNodes)
      return option
    })
  }
  return (q.options||[]).map(o=>{
    const option=document.createElement('div')
    option.textContent=o.text||''
    picture(option,o.image)
    return option
  })
}

function questionCopy(card,q){
  add(card,'small',['Q'+q.position,q.chapter,q.exam,q.year,q.format].filter(Boolean).join(' · '))
  if(q.html==null){
    add(card,'p','Exclusive question · Content restricted')
    return
  }
  promptOptions(card,q).forEach((option,i)=>{
    const line=add(card,'div')
    line.className='choice'
    add(line,'b','ABCD'[i]+'.')
    line.append(option)
  })
  if(q.format==='TF') add(card,'p','True / False')
}

const percent=(a,b)=>b?Math.round(100*a/b)+'%':'—'
const numberOf=(rows,outcome)=>rows.filter(q=>q.outcome===outcome).length
function stats(rows){
  const correct=numberOf(rows,'Correct'),wrong=numberOf(rows,'Wrong')
  return {correct,wrong,skipped:rows.length-correct-wrong,accuracy:percent(correct,correct+wrong),
    rate:correct/rows.length,marks:rows.reduce((n,q)=>n+q.marks,0)}
}

async function analysis(update){
  const root=$('analysis')
  root.textContent='Loading analysis…'
  const rows=update.results || (await db.rpc('cbt_analysis',{p_attempt:exam.id})).data
  if(!rows?.length){
    root.textContent='Analysis unavailable. '
    add(root,'button','Retry').onclick=()=>analysis(update)
    return
  }
  root.replaceChildren()
  const summary=stats(rows)
  const metrics=add(root,'div')
  metrics.className='metrics'
  for(const [name,value] of Object.entries({Correct:summary.correct,Wrong:summary.wrong,Skipped:summary.skipped,
      Accuracy:summary.accuracy,'Attempt rate':percent(summary.correct+summary.wrong,rows.length)})){
    const tile=add(metrics,'div',name)
    add(tile,'b',value)
  }
  add(root,'p','Accuracy counts attempted questions. Chapter rankings use correct answers out of all questions in this test, including skips.')
  const chapters=[...new Set(rows.map(q=>q.chapter))].map(name=>{
    const group=rows.filter(q=>q.chapter===name)
    return {name,total:group.length,...stats(group)}
  }).sort((a,b)=>b.rate-a.rate)
  const names=rate=>chapters.filter(c=>c.rate===rate).map(c=>c.name).join(', ')
  if(chapters[0].rate>0) add(root,'strong','Strongest on this test · '+names(chapters[0].rate))
  const weak=chapters.filter(c=>c.rate<0.5)
  add(root,'p','Below 50% correct · '+weak.length+(weak.length?' — '+weak.map(c=>c.name).join(', '):''))
  const wrap=add(root,'div')
  wrap.style.overflowX='auto'
  const table=add(wrap,'table')
  const head=add(table,'tr')
  for(const col of ['Chapter','Correct','Wrong','Skipped','Accuracy','Marks']) add(head,'th',col)
  for(const c of chapters){
    const tr=add(table,'tr')
    const cell=add(tr,'td',c.name)
    const bar=add(cell,'progress')
    bar.max=c.total
    bar.value=c.correct
    for(const v of [c.correct,c.wrong,c.skipped,c.accuracy,c.marks]) add(tr,'td',v)
  }
  const filters=add(root,'div')
  filters.className='filters'
  $('reviewTab').onclick=()=>showReview('All')
  $('analysisTab').onclick=()=>switchView(false)
  function switchView(review){
    root.hidden=review
    if(!review) root.append(filters)
    $('review').hidden=!review
    $('analysisTab').setAttribute('aria-pressed',!review)
    $('reviewTab').setAttribute('aria-pressed',review)
  }
  switchView(false)
  for(const key of ['All','Correct','Wrong','Skipped']){
    add(filters,'button',key+' ('+(key==='All'?rows.length:numberOf(rows,key))+')').onclick=()=>showReview(key)
  }
  function showReview(filter){
    switchView(true)
    const review=$('review')
    window.MathJax?.typesetClear?.([review])
    review.replaceChildren(filters)
    for(const b of filters.children) b.setAttribute('aria-pressed',b.textContent.startsWith(filter))
    const group=rows.filter(q=>filter==='All'||q.outcome===filter)
    if(!group.length) add(review,'p','No questions in this category.')
    for(const q of group){
      const card=add(review,'article')
      add(card,'h3',q.outcome+' · '+(q.marks>0?'+':'')+q.marks+' marks')
      questionCopy(card,q)
      if(q.html==null) continue
      add(card,'strong','Your answer: '+(q.response||'Blank')+' · Correct answer: '+q.answer)
      for(const html of q.solution?.steps||[]) content(card,{html})
      for(const url of q.solution?.images||[]) picture(card,url)
    }
    window.MathJax?.typesetPromise?.([review])
    $('resultsNav').scrollIntoView()
  }
  $('download').hidden=!rows.some(q=>q.html!=null)
  const download=$('download')
  download.onclick=async()=>{
    const paper=$('printItems')
    const label=download.textContent
    download.disabled=true
    download.textContent='Preparing PDF…'
    try{
      if(!paper.children.length){
        $('meta').textContent=$('title').textContent+' · '+rows.length+' questions · '+update.max+' marks'
        for(const q of rows) questionCopy(add(paper,'article'),q)
        appendSolutions(paper,rows.filter(q=>q.html!=null))
      }
      await window.MathJax?.startup?.promise
      await window.MathJax?.typesetPromise?.([paper])
      await Promise.all([...$('printPaper').querySelectorAll('img')].map(img=>img.decode().catch(()=>{
        img.alt='Image unavailable'
      })))
      await document.fonts.ready
      window.print()
    }catch(e){
      error(e)
    }finally{
      download.disabled=false
      download.textContent=label
    }
  }
}

function appendSolutions(paper,questions){
  add(paper,'h2','Answer Key')
  const grid=add(paper,'div')
  grid.className='keyGrid'
  const answers=questions.map(q=>String(q.answer).toUpperCase().split(',').join(', '))
  questions.forEach((q,i)=>{
    const entry=add(grid,'div')
    add(entry,'b','Q'+q.position+'  ')
    entry.append(answers[i])
  })
  add(paper,'h2','Worked Solutions')
  questions.forEach((q,i)=>{
    const card=add(paper,'article')
    card.className='worked'
    add(card,'h3','Q'+q.position+' · '+answers[i]+' — '+q.chapter)
    const steps=q.solution?.steps||[]
    const images=q.solution?.images||[]
    for(const html of steps) content(card,{html})
    for(const url of images) picture(card,url)
    if(!steps.length && !images.length) add(card,'p','No matching worked solution is available for this question.')
  })
}
