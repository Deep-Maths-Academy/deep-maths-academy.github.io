const db=supabase.createClient('https://tyhnphpeodasjfbpnxuc.supabase.co','sb_publishable_FxltF6XBf4_zRHdlW5wBwg_wrAhW_46')
const $=id=>document.getElementById(id)
const form=$('question'), test=$('test')
let editing=null, paper=null, selected=[], tests=[], offset=0, creator=false
function el(parent,tag,text=''){
  const node=document.createElement(tag)
  node.textContent=text
  parent.append(node)
  return node
}
function button(parent,text,fn){
  const b=el(parent,'button',text)
  b.type='button'
  b.onclick=fn
}
async function rpc(action,payload={}){
  const {data,error}=await db.rpc('cbt_studio',{action,payload})
  if(error) throw Error(error.message)
  return data
}
let pending=false
async function run(fn){
  if(pending)return
  pending=true
  $('studio').inert=true
  $('status').textContent='Working…'
  try{$('status').textContent=(await fn())||''}
  catch(e){$('status').textContent=e.message}
  finally{pending=false;$('studio').inert=false}
}
function clean(value){
  return DOMPurify.sanitize(value||'',{ALLOWED_TAGS:['p','div','span','ul','ol','li','br','b','strong','em','u','code','i','sup','sub'],ALLOWED_ATTR:[]})
}
function display(parent,q){
  const card=el(parent,'article')
  el(card,'small',[q.src,q.id,q.chapter,q.format,q.active?'':'Unavailable'].filter(Boolean).join(' · '))
  el(card,'div').innerHTML=clean(q.html)
  if(q.question_image?.startsWith('https://')) el(card,'img').src=q.question_image
  q.options?.forEach((o,i)=>el(card,'div','ABCD'[i]+'. '+o.text))
  el(card,'strong','Answer · '+(q.answer||''))
  return card
}
const typeset=node=>window.MathJax?.typesetPromise?.([node])
for(const key of 'ABCD'){
  const field=el(el($('options'),'label',key),'input')
  field.name=key
}
function format(){
  const type=form.elements.format.value
  $('convertOptions').hidden=$('options').hidden=type!=='MSQ'
  $('hint').textContent={MSQ:'Enter A or A,C. Fill 2–4 options in order.',TF:'Enter true or false.',NAT:'Enter a number, such as −2.5, using a standard minus sign.'}[type]
}
form.elements.format.onchange=format
function edit(q){
  form.reset()
  $('conversion').textContent=''
  editing=q?.id||null
  if(q){
    for(const name of ['chapter','html','format','answer','solution','question_image']) form.elements[name].value=q[name]??''
    form.elements.active.checked=q.active
    q.options.forEach((o,i)=>form.elements['ABCD'[i]].value=o.text)
  }
  format()
  $('example').replaceChildren()
  $('saveQ').textContent=editing?'Update #'+editing:'Save new question'
  scrollTo(0,0)
}
function question(){
  const q=Object.fromEntries(new FormData(form))
  q.id=editing
  q.active=form.elements.active.checked
  q.options=q.format==='MSQ'?[...'ABCD'].map(k=>({text:q[k].trim()})):[]
  while(q.options.length&&!q.options.at(-1).text)q.options.pop()
  return q
}
$('newQ').onclick=()=>edit()
const preview=$('example'), notice=$('conversion')
const fields=form.elements
function clearPreview(){
  window.MathJax?.typesetClear?.([preview])
  preview.replaceChildren()
  notice.textContent=''
}
form.addEventListener('input',clearPreview)
async function renderPreview(mode){
  clearPreview()
  try{
    if(mode==='question'){
      if(/\\begin\{(?:solution|proof)\}/.test(fields.html.value))throw Error('Move your proof to Private worked solution before converting.')
      const result=convertOverleaf(fields.html.value)
      if(result.options.length){
        if([...'ABCD'].some(k=>fields[k].value.trim())&&!confirm('Replace the current choices with the four imported options?'))return
        fields.format.value='MSQ'
        format()
        result.options.forEach((o,i)=>fields['ABCD'[i]].value=optionText(o.text))
      }
      fields.html.value=clean(result.html)
    }
    if(mode==='options'){
      const values=[...'ABCD'].map(k=>{
        const t=fields[k].value.trim()
        if(!t)return ''
        const result=convertOverleaf(t)
        if(result.options.length)throw Error('Put the four-choice macro in the question field.')
        return optionText(result.html)
      })
      values.forEach((v,i)=>fields['ABCD'[i]].value=v)
    }
    if(mode==='solution')fields.solution.value=clean(convertSolution(fields.solution.value))
    const q=question()
    if(mode!=='solution')display(preview,q)
    if(q.solution&&(mode==='solution'||mode==='all')){
      el(preview,'h3','Private worked solution')
      el(preview,'div').innerHTML=clean(q.solution)
    }
    notice.textContent=mode==='all'?'Preview only.':'Converted in the editor. Review before saving.'
    preview.scrollIntoView({block:'center'})
    await window.MathJax?.startup?.promise
    if(!window.MathJax?.typesetPromise)throw Error('Math preview unavailable. Reconnect and try Preview.')
    await typeset(preview)
    if(preview.querySelector('mjx-merror,[data-mjx-error]'))throw Error('Check the highlighted maths before saving.')
  }catch(e){notice.textContent=e.message;notice.scrollIntoView({block:'center'})}
}
// The examination engine displays options as plain text with inline maths.
function optionText(html){
  const node=document.createElement('div')
  node.innerHTML=clean(html)
  return node.textContent.replace(/\s*\n\s*/g,' ')
}
$('convertTex').onclick=()=>renderPreview('question')
$('convertOptions').onclick=()=>renderPreview('options')
$('convertSolution').onclick=()=>renderPreview('solution')
$('previewQ').onclick=()=>renderPreview('all')
form.onsubmit=e=>{
  e.preventDefault()
  run(async()=>{
    editing=await rpc('question',question())
    $('saveQ').textContent='Update #'+editing
    await search()
    return 'Saved exclusive question #'+editing
  })
}
function marks(parent,q){
  const row=el(parent,'div')
  row.className='row'
  el(row,'b',q.format)
  for(const k of ['positive','negative']){
    const f=el(el(row,'label',k==='positive'?'Correct':'Wrong'),'input')
    Object.assign(f,{type:'number',step:'any',value:q[k],required:true})
    if(k==='negative') f.max=0
    else f.min=0.001
    f.oninput=()=>{q[k]=f.valueAsNumber;total()}
  }
}
const defaults={}
for(const format of ['MSQ','TF','NAT']){
  defaults[format]={format,positive:format==='NAT'?2:4,negative:format==='NAT'?0:-0.5}
  marks($('defaults'),defaults[format])
}
function total(){
  $('total').textContent=selected.length+' questions · '+Number(selected.reduce((v,q)=>v+q.positive,0).toFixed(4))+' marks'
}
function render(){
  total()
  const root=$('items')
  root.replaceChildren()
  selected.forEach((q,i)=>{
    const card=display(root,q)
    marks(card,q)
    button(card,'Remove',()=>{selected.splice(i,1);render()})
  })
  typeset(root)
}
function include(q){
  if(selected.length>=200||selected.some(x=>x.id===q.id&&x.src===q.src))return
  selected.push({...q,...defaults[q.format]})
}
$('apply').onclick=()=>{selected.forEach(q=>Object.assign(q,defaults[q.format]));render()}
async function search(draw=false){
  const size=Number($('size').value)
  if(draw&&(!Number.isInteger(size)||size<1||size>200))throw Error('Choose 1–200 questions')
  const data=await rpc('search',{mode:creator?'select':'edit',src:creator?$('src').value:'exclusive',
    query:$('query').value,offset:draw?0:offset,random:draw?'yes':'no',limit:draw?size:20})
  if(draw){
    const before=selected.length
    data.forEach(include)
    render()
    return 'Added '+(selected.length-before)+' unique questions. '+selected.length+' selected.'
  }
  $('prev').disabled=offset===0
  $('next').disabled=data.length<20
  $('results').textContent=data.length?'':'No matching questions.'
  for(const q of data){
    button(display($('results'),q),creator?'Add to paper':'Edit',()=>{
      if(!creator)return edit(q)
      include(q)
      render()
      $('status').textContent=selected.length+' unique questions selected'
    })
  }
  typeset($('results'))
}
$('find').onclick=$('src').onchange=()=>run(()=>{offset=0;return search()})
$('prev').onclick=()=>run(()=>{offset-=20;return search()})
$('next').onclick=()=>run(()=>{offset+=20;return search()})
$('random').onclick=()=>run(()=>search(true))
async function list(){
  tests=await rpc('list')
  $('saved').replaceChildren(new Option('Choose paper',''))
  for(const t of tests)$('saved').add(new Option((t.published?'Live · ':'Draft · ')+t.title,t.id))
  $('saved').value=paper||''
}
function local(date){
  if(!date)return ''
  const d=new Date(date)
  return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,16)
}
$('load').onclick=()=>run(async()=>{
  const t=tests.find(t=>t.id===$('saved').value)
  if(!t)return 'Choose a paper'
  const data=await rpc('load',{id:t.id})
  paper=t.id
  selected=data
  const f=test.elements
  f.title.value=t.title
  f.attempts.value=t.attempt_limit
  f.minutes.value=t.duration_minutes
  f.start.value=local(t.valid_from)
  f.end.value=local(t.valid_until)
  render()
  return 'Editing '+t.title
})
$('newTest').onclick=()=>location.reload()
$('hide').onclick=()=>run(async()=>{
  const id=$('saved').value
  if(!id||!confirm('Unpublish the selected paper?'))return
  await rpc('unpublish',{id})
  await list()
  return 'Unpublished'
})
test.onsubmit=e=>{
  e.preventDefault()
  run(async()=>{
    const data=Object.fromEntries(new FormData(test))
    for(const k of ['start','end'])data[k]=data[k]?new Date(data[k]).toISOString():null
    data.id=paper
    data.published=e.submitter?.value==='publish'
    data.items=selected.map(({src,id,positive,negative})=>({src,id,positive,negative}))
    if(!confirm((data.published?'Publish ':'Save as an unpublished draft: ')+data.title+'?'))return
    paper=await rpc('save',data)
    await list()
    return data.published?'Published':'Draft saved'
  })
}
function route(){
  creator=location.hash==='#creator'
  $('bank').hidden=creator
  for(const id of ['selection','creator','draw','source'])$(id).hidden=!creator
  offset=0
  $('query').value=''
  run(async()=>{
    if(!(await db.auth.getSession()).data.session)throw Error('Sign in on the Admin page first.')
    await list()
    $('studio').hidden=false
    await search()
    scrollTo(0,0)
  })
}
window.onhashchange=route
format()
route()
