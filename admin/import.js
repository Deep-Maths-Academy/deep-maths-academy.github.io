(()=>{
const panel=document.createElement('section')
panel.hidden=true
$('workspace').prepend(panel)
panel.innerHTML=String.raw`
<style>
#paper fieldset{border:none;padding:0;min-width:0}
#paper article{border-top:2px solid #dde6ef;margin-top:18px;padding-top:12px}
#paper article[data-state=Approved]{border-color:#168052}
#paper input[type=checkbox]{width:auto}
#paper .source{background:#f1f5f9;max-height:370px;overflow:auto}
#paper .source img{display:block;margin:auto}
#paper textarea{font:15px/1.45 monospace}
#paper output{display:block;padding:10px 0;font-weight:600}
</style>
<div class="actions"><h2>Bulk paper import</h2><button class="secondary" id="closePaper">Close</button></div>
<button hidden id="cancelRead" class="danger">Cancel extraction and remove file</button>
<form id="paper" novalidate>
<fieldset>
<p>Choose a PDF, scan or .tex file, or paste a numbered paper. Extraction runs on this device. Closing the importer keeps your work until you reload or sign out.</p>
<div class="grid"><label>Exam<input name="exam" list="paperExams" placeholder="TIFR CAM" required></label>
<label>Year<input name="year" inputmode="numeric" pattern="[0-9]{4}" placeholder="2027" required></label></div>
<label>Automatic tag for all questions<input id="paperTag" readonly></label>
<datalist id="paperExams"></datalist><datalist id="paperChapters"></datalist>
<label>Paper<input name="file" type="file" accept=".pdf,.tex,.txt,image/jpeg,image/png,image/webp"></label>
<div class="actions"><button type="button" id="clearFile" class="secondary">Remove selected file</button>
<button type="button" id="clearReview" class="danger">Clear paper and review</button></div>
<small>Removing a file keeps extracted questions. Clearing the review discards only this unsaved batch.</small>
<label><input name="force" type="checkbox"> Use English OCR even on pages with selectable text (slower)</label>
<label>Paste LaTeX or text<textarea name="source" placeholder="1. First question
(A) … (B) … (C) … (D) …
Answer: B
Solution: …
2. Next question"></textarea></label>
<small>For \begin{mcq}[Section A, Q.1] … \end{mcq} blocks, use \mcqgrid, \mcqrow or \mcqcol. For other formats, start each question on a new line with 1., Q2, \question or an outer \item. Supports \mcqcol, \begin{solution} and \begin{proof}. A selected file takes priority.</small>
<div class="actions"><button>Extract questions</button><button type="button" class="secondary" id="blankRow">Add manually</button></div>
<output id="paperMsg" aria-live="polite"></output>
<div id="review" hidden>
<p>Check the numbering, symbols, options and any page breaks against the original. OCR and PDF text can lose fractions, signs and exponents. Remove headers and keys. For a difficult formula, use the crop after checking its boundaries.</p>
<output id="totals" aria-live="polite"></output><div id="cards"></div>
<button type="button" id="publishPaper">Publish approved questions</button>
</div>
</fieldset></form>`
const form=$('paper'), inputs=form.elements, cards=$('cards'), msg=$('paperMsg')
inputs.exam.oninput=inputs.year.oninput=()=>{
  $('paperTag').value=examTag(inputs.exam.value,inputs.year.value)
}
let rows=[], pages=[], pending=false, loaded=false
const say=t=>msg.textContent=t
const report=e=>say(e.message||String(e))
$('closePaper').onclick=()=>panel.hidden=true
$('bulk').onclick=async()=>{
  panel.hidden=false
  panel.scrollIntoView()
  if(loaded)return
  try{
    const chapters=new Set(), exams=new Set()
    for(let i=0;;i+=500){
      const batch=check(await db.from('cms_questions').select('chapter,exam').order('id').range(i,i+499))
      for(const q of batch){chapters.add(q.chapter);exams.add(q.exam)}
      if(batch.length<500)break
    }
    for(const [id,set] of [['paperChapters',chapters],['paperExams',exams]])
      $(id).replaceChildren(...[...set].filter(Boolean).sort().map(v=>new Option(v,v)))
    loaded=true
  }catch(e){say('Suggestions unavailable. Enter the chapter and exam manually.')}
}
$('logout').addEventListener('click',()=>{if(!pending){reset();form.reset();panel.hidden=true}})
let reading
$('clearFile').onclick=()=>{
  inputs.file.value=''
  say('File removed. You can paste LaTeX or keep reviewing the current questions.')
}
$('clearReview').onclick=()=>{
  if((rows.length||inputs.source.value)&&!confirm('Discard this local paper and review? Published questions will stay unchanged.'))return
  reset()
  inputs.file.value=inputs.source.value=''
  say('Review cleared.')
}
$('cancelRead').onclick=()=>{
  reading?.abort()
  reading=null
  reset()
  inputs.file.value=''
  $('cancelRead').hidden=true
  lock(false)
  say('Extraction cancelled. File removed.')
}
function reset(){
  window.MathJax?.typesetClear?.([cards])
  for(const r of rows)if(r.src)URL.revokeObjectURL(r.src)
  rows=[];pages=[];cards.replaceChildren();$('review').hidden=true;say('')
}
function lock(value){
  pending=value
  form.querySelector('fieldset').disabled=value
  $('logout').disabled=value
  $('closePaper').disabled=value
}
function count(){
  const n=rows.filter(r=>r.state==='Approved').length
  $('totals').textContent=n+' approved · '+rows.filter(r=>r.state==='Skipped').length+' skipped · '+rows.filter(r=>r.state==='Review').length+' awaiting review'
  $('publishPaper').disabled=!n
  $('publishPaper').textContent='Publish approved questions ('+n+')'
  $('review').hidden=!rows.length
}
window.addEventListener('beforeunload',e=>{
  if(pending||rows.some(r=>r.state==='Approved'||r.state==='Review')){e.preventDefault();e.returnValue=''}
})
const cdn='https://cdn.jsdelivr.net/npm/'
async function readPages(file,signal,pages){
  let pdf,worker,photo
  const lines=[]
  try{
    if(/\.pdf$/i.test(file.name)){
      const lib=await import(cdn+'pdfjs-dist@4.10.38/build/pdf.min.mjs')
      lib.GlobalWorkerOptions.workerSrc=cdn+'pdfjs-dist@4.10.38/build/pdf.worker.min.mjs'
      pdf=await lib.getDocument({data:await file.arrayBuffer(),isEvalSupported:false}).promise
    }else photo=await createImageBitmap(file)
    signal.throwIfAborted()
    const total=pdf?.numPages||1
    for(let i=0;i<total;i++){
      signal.throwIfAborted()
      say('Reading page '+(i+1)+' of '+total+'…')
      const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
      let words=[]
      if(pdf){
        const page=await pdf.getPage(i+1)
        const base=page.getViewport({scale:1})
        const view=page.getViewport({scale:Math.min(1800/base.width,2600/base.height)})
        canvas.width=view.width;canvas.height=view.height
        await page.render({canvasContext:ctx,viewport:view}).promise
        for(const item of (await page.getTextContent()).items){
          if(!item.str?.trim())continue
          const [x,y]=view.convertToViewportPoint(...item.transform.slice(4))
          words.push({x,y:y-item.height*view.scale,height:item.height*view.scale,width:item.width*view.scale,t:item.str.trim()})
        }
        page.cleanup()
      }else{
        const scale=Math.min(1,2000/photo.width,3000/photo.height)
        canvas.width=photo.width*scale;canvas.height=photo.height*scale
        ctx.drawImage(photo,0,0,canvas.width,canvas.height)
      }
      pages.push(await new Promise(resolve=>canvas.toBlob(resolve,'image/png')))
      if(inputs.force.checked||words.length<2){
        signal.throwIfAborted()
        say('Recognizing page '+(i+1)+' of '+total+'…')
        try{
          if(!worker){
            if(!window.Tesseract)await new Promise((ok,no)=>{
              const js=document.createElement('script')
              js.src=cdn+'tesseract.js@5.1.1/dist/tesseract.min.js'
              js.onload=ok;js.onerror=no;document.head.append(js)
            })
            worker=await Tesseract.createWorker('eng',1,{langPath:cdn+'@tesseract.js-data/eng@1.0.0/4.0.0_best_int'})
          }
          signal.throwIfAborted()
          const stop=()=>worker.terminate()
          signal.addEventListener('abort',stop,{once:true})
          const result=await worker.recognize(canvas)
          signal.removeEventListener('abort',stop)
          words=result.data.lines.map(l=>({x:l.bbox.x0,y:l.bbox.y0,t:l.text.trim()}))
        }catch{words=[]}
      }
      // Recover simple raised digits from PDF glyph positions before grouping lines.
      const bases=words.filter(w=>w.height&&/[a-zA-Z)]$/.test(w.t))
      for(const w of words){
        if(!w.height||!/^\d{1,2}$/.test(w.t))continue
        const base=bases.find(b=>w.height<b.height*.86&&w.y<b.y+1&&w.y>b.y-b.height*.55&&Math.abs(w.x-b.x-b.width)<b.height*.2)
        if(base){
          base.t=base.t.replace(/(.)$/,(_,v)=>'$'+v+'^{'+w.t+'}$')
          w.t=''
        }
      }
      const groups=[]
      for(const w of words.filter(w=>w.t).sort((a,b)=>a.y-b.y)){
        let row=groups.at(-1)
        if(!row||w.y-row.y>canvas.height*.004)groups.push(row={y:w.y,items:[]})
        row.items.push(w)
      }
      for(const g of groups)lines.push({page:i,y:Math.max(0,100*g.y/canvas.height-.35),t:g.items.sort((a,b)=>a.x-b.x).map(w=>w.t).join(' ')})
      if(!groups.length)lines.push({page:i,y:0,t:'',empty:true})
      canvas.width=0
    }
    return lines
  }finally{photo?.close();await worker?.terminate();await pdf?.destroy()}
}
function texLines(raw){
  let text=raw.split('\\begin{document}').pop().split('\\end{document}')[0]
    .replace(/(?<!\\)%[^\n]*/g,'').replace(/\\(?:begin|end)\{questions\}/g,'')
  // Explicit question environments take precedence over inner statement lists.
  if(/\\(?:begin|end)\s*\{mcq\}/.test(text)){
    const blocks=[]
    let current=null
    for(const marker of text.matchAll(/\\(begin|end)\s*\{mcq\}/g)){
      if(marker[1]==='begin'){
        if(current!==null)throw Error('Missing \\end{mcq} before question '+(blocks.length+2))
        current=marker.index+marker[0].length
      }else{
        if(current===null)throw Error('Found \\end{mcq} without a matching opening.')
        const raw=text.slice(current,marker.index).trim()
        const label=/^\[([^\]\n]+)\]/.exec(raw)
        const header=label?.[1]||''
        const n=header.match(/\bQ(?:uestion)?\s*\.?\s*(\d+)/i)?.[1]||header.match(/^\d+$/)?.[0]||blocks.length+1
        const section=header.match(/\bSection\s+([\w-]+)/i)?.[1]||''
        const body=raw.slice(label?.[0].length||0).trim()
        blocks.push({n,section,body})
        current=null
      }
    }
    if(current!==null)throw Error('Missing \\end{mcq} at the end of question '+(blocks.length+1))
    return blocks
  }
  if(!/^\s*(?:\\question\b|(?:Q\.?\s*)?\d+[.)])/mi.test(text)){
    let level=0
    text=text.replace(/\\(?:begin\{enumerate\}(?:\[[^\]]*\])?|end\{enumerate\}|item\b)/g,m=>{
      if(m.startsWith('\\begin'))return ++level===1?'':m
      if(m.startsWith('\\end'))return level--===1?'':m
      return level===1?'\n\\question ':m
    })
  }
  return text.split(/\r?\n/).map(t=>({t:t.trim()}))
}
function split(lines){
  if(lines[0]?.body!==undefined)return lines
  const starts=[]
  // Keep numbered proof steps and nested statements together in exam sources.
  const explicit=lines.some(l=>/^\\question\b/.test(l.t))
  for(const [i,l] of lines.entries()){
    if(explicit&&!/^\\question\b/.test(l.t))continue
    const match=/^(?:\\question\b(?:\[[^\]]*\])?|(?:Q(?:uestion)?\.?\s*(\d{1,3})[.):]?|\((\d{1,3})\)|(\d{1,3})[.):](?!\d)))\s*/i.exec(l.t)
    if(match||l.empty)starts.push({i,n:match?.slice(1).find(Boolean)||starts.length+1,len:match?.[0].length||0})
  }
  if(!starts.length)starts.push({i:0,n:1,len:0})
  return starts.map(({i,n,len},k)=>{
    const next=starts[k+1]?.i, first=lines[i], last=lines[(next??lines.length)-1]
    const body=lines.slice(i,next).map(l=>l.t).join('\n').slice(len).trim()
    return {n,body,first:first.page,last:last.page,top:first.y,bottom:lines[next]?.page===last.page?lines[next]?.y:100}
  })
}
const symbols={'ℝ':'mathbb{R}','ℂ':'mathbb{C}','ℤ':'mathbb{Z}','ℕ':'mathbb{N}','ℚ':'mathbb{Q}','∞':'infty','∈':'in','∉':'notin','≤':'le','≥':'ge','≠':'ne','→':'to','×':'times','∀':'forall','∃':'exists','π':'pi','α':'alpha','β':'beta','∑':'sum','∫':'int','∂':'partial','∅':'emptyset','⊂':'subset','⊆':'subseteq'}
function mathDraft(t){
  return t.replace(/−/g,'-').replace(/(?<![\w/])(\d+)\s*\/\s*(\d+)(?![\w/])/g,(_,a,b)=>'$\\frac{'+a+'}{'+b+'}$').replace(/([a-zA-Z0-9])([²³])/g,(_,x,p)=>'$'+x+'^'+(p==='²'?2:3)+'$')
    .replace(/[ℝℂℤℕℚ∞∈∉≤≥≠→×∀∃παβ∑∫∂∅⊂⊆]/g,c=>'$\\'+symbols[c]+'$').replace(/\$\$/g,' ')
}
function parse(t){
  let solution='',options=[]
  const key=/^(?:answer|ans|correct answer)\s*[:.]\s*(.+)$/im
  const answer=t.match(key)?.[1].trim()||''
  t=t.replace(key,'')
  const sol=/(?:^|\n)\s*(?:solution\s*[:.]|\\begin\{solution\}|(?=\\begin\{proof\}))/i.exec(t)
  if(sol){
    solution=t.slice(sol.index+sol[0].length).replace(/\\end\{solution\}/g,'').trim()
    t=t.slice(0,sol.index)
  }
  const block=/\\begin\{(?:onepar)?choices\}([\s\S]*?)\\end\{(?:onepar)?choices\}\s*$/.exec(t)
  if(block){
    const entries=block[1].split(/\\(?:choice|CorrectChoice)\b/)
    if(!entries[0].trim()&&entries.length>2){
      options=entries.slice(1)
      t=t.slice(0,block.index)
    }
  }
  // Only a final True/False pair is a choice list. Keep statement lists in the stem.
  const tf=/\\begin\{enumerate\}\s*\\item\s*(?:\[[^\]]*\])?\s*(True|False)\.?\s*\\item\s*(?:\[[^\]]*\])?\s*(True|False)\.?\s*\\end\{enumerate\}\s*$/i.exec(t)
  if(tf&&tf[1].toLowerCase()!==tf[2].toLowerCase()){
    options=[tf[1],tf[2]]
    t=t.slice(0,tf.index)
  }
  t=t.replace(/\\mcq(?:grid|row)\b/g,'\\mcqcol')
  const mcq=t.indexOf('\\mcqcol')
  if(mcq>=0){
    try{
      let pos=mcq+7
      for(let i=0;i<4;i++){
        const [v,end]=group(t,pos)
        options.push(v);pos=end
      }
      if(t.slice(pos).trim())throw Error()
      t=t.slice(0,mcq)
    }catch{options=[]}
  }else if(!options.length){
    const parts=t.split(/(?:^|\s)(?:\(([A-F])\)|([A-F])[.)]\s+)/i)
    if(parts.length>=7&&!t.includes('\\begin{enumerate}')){
      for(let i=1;i<parts.length;i+=3){
        if((parts[i]||parts[i+1]).toUpperCase()!==String.fromCharCode(65+options.length)){options=[];break}
        options.push(parts[i+2])
      }
      if(options.length)t=parts[0]
    }
  }
  const type=/statements are (?:true|correct|the correct)|select all|one or more|option\(s\)|multiple correct/i.test(t)?'MSQ':options.length?'MCQ':/numerical answer|\bNAT\b/i.test(t)?'NAT':'unspecified'
  return {body:t.trim(),options:options.map(s=>s.trim().replace(/\s*\n\s*/g,' ')).join('\n'),solution,answer,type}
}
async function crop(f){
  const [a,b,top,bottom,left,right]=bounds.map(k=>f(k).valueAsNumber)
  if(!(Number.isInteger(a)&&Number.isInteger(b)&&a>=1&&a<=b&&b<=pages.length&&top>=0&&top<100&&bottom>0&&bottom<=100&&(a<b||top<bottom)&&left>=0&&left<right&&right<=100))throw Error('Check page numbers and crop boundaries.')
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
  canvas.width=1800;canvas.height=5200
  ctx.fillStyle='white';ctx.fillRect(0,0,1800,5200)
  let height=0,width=0
  for(let i=a;i<=b;i++){
    const bitmap=await createImageBitmap(pages[i-1])
    const y=i===a?top:0
    const h=bitmap.height*((i===b?bottom:100)-y)/100,w=bitmap.width*(right-left)/100
    const scale=Math.min(1,1800/w,5200/(b-a+1)/h)
    ctx.drawImage(bitmap,bitmap.width*left/100,bitmap.height*y/100,w,h,0,height,w*scale,h*scale)
    height+=h*scale;width=Math.max(width,w*scale);bitmap.close()
  }
  const output=document.createElement('canvas')
  output.width=Math.ceil(width);output.height=Math.ceil(height)
  output.getContext('2d').drawImage(canvas,0,0)
  canvas.width=0
  return new Promise(resolve=>output.toBlob(resolve,'image/png'))
}
const bounds=['start','end','top','bottom','left','right']
function add(part){
  const data=parse(pages.length?mathDraft(part.body).replace(/(?<!\\)%/g,'\\%'):part.body)
  const el=document.createElement('article')
  el.innerHTML=`<h3></h3>
  <div class="actions"><button type="button" data-k="convert">Convert Overleaf &amp; preview</button>
  <button type="button" class="secondary" data-k="restore" hidden>Restore question</button>
  <button type="button" class="danger" data-k="remove">Remove question</button></div>
  <div class="content">
  <div class="original"><div class="source"><img loading="lazy" alt="Original question crop"></div>
  <details><summary>Adjust crop or split a page manually</summary>
  <small>Use Add manually for another crop. Coordinates are percentages from the top and left.</small>
  <div class="grid"></div>
  <button type="button" data-k="recrop">Update crop</button></details>
  <label><input type="checkbox" data-k="image"> Publish this crop instead of the question text (everything visible)</label></div>
  <div class="grid"><label>Question number<input data-k="num"></label>
  <label>Chapter<input list="paperChapters" data-k="chapter" placeholder="Choose or type"></label>
  <label>Type<select data-k="type"></select></label></div>
  <label>Question · editable LaTeX<textarea data-k="body"></textarea></label>
  <label>Options · one per line from A<textarea data-k="options"></textarea></label>
  <small>For a crop with printed choices, use A, B, C, D on separate lines as response labels.</small>
  <label>Correct answer (optional)<input data-k="answer"></label>
  <label>Solution · editable LaTeX<textarea data-k="solution"></textarea></label>
  <button type="button" class="secondary" data-k="convertSolution">Convert Overleaf solution &amp; preview</button>
  <div class="preview"></div><output aria-live="polite"></output>
  <div class="actions"><button type="button" class="secondary" data-k="show">Preview</button>
  <button type="button" data-k="approve">Approve</button>
  <button type="button" class="secondary" data-k="skip">Skip</button></div></div>`
  const f=k=>el.querySelector('[data-k="'+k+'"]'), note=el.querySelector('output'), view=el.querySelector('.preview')
  f('type').innerHTML=$('question_type').innerHTML
  el.querySelector('.grid').innerHTML=bounds.map(k=>'<label>'+k+(k==='start'||k==='end'?' page':' %')+'<input data-k="'+k+'" type="number" step="any"></label>').join('')
  const row={el,f}
  rows.push(row);cards.append(el)
  const values={...data,num:part.n,start:(part.first??0)+1,end:(part.last??0)+1,top:part.top||0,bottom:part.bottom??100,left:0,right:100}
  for(const [k,v] of Object.entries(values))f(k).value=v
  function state(value){
    row.state=el.dataset.state=value
    el.querySelector('h3').textContent=(part.section?'Section '+part.section+' · ':'')+'Question '+f('num').value+' · '+value
    el.querySelector('.content').hidden=f('convert').hidden=value==='Skipped'
    f('restore').hidden=value!=='Skipped'
    f('approve').textContent=value==='Approved'?'Undo approval':'Approve'
    count()
  }
  state('Review')
  function invalidate(){
    window.MathJax?.typesetClear?.([view]);state('Review');row.data=null;view.replaceChildren();note.textContent=''
  }
  el.oninput=e=>{
    invalidate()
    if(e.target.type==='number'){row.blob=null;note.textContent='Update the crop to check the new boundaries.'}
  }
  row.refresh=async()=>{
    invalidate()
    row.blob=null
    for(const k of bounds)f(k).disabled=true
    f('recrop').disabled=true
    try{
      const blob=await crop(f)
      if(!el.isConnected)return
      const img=el.querySelector('img')
      if(img.src)URL.revokeObjectURL(img.src)
      img.src=row.src=URL.createObjectURL(blob);row.blob=blob
    }catch(e){note.textContent=e.message}finally{f('recrop').disabled=false;for(const k of bounds)f(k).disabled=false}
  }
  f('recrop').onclick=row.refresh
  el.querySelector('.original').hidden=!pages.length
  f('skip').onclick=()=>{invalidate();state('Skipped')}
  f('restore').onclick=invalidate
  f('remove').onclick=()=>{
    if(!confirm('Remove this question from this review only?'))return
    invalidate()
    if(row.src)URL.revokeObjectURL(row.src)
    rows=rows.filter(item=>item!==row)
    el.remove()
    count()
    if(!rows.length)say('All questions removed from the review.')
  }
  function preview(approve,solutionOnly=false){
    window.MathJax?.typesetClear?.([view])
    view.replaceChildren()
    note.textContent=''
    try{
      const val=k=>f(k).value.trim()
      const show=async()=>{
        await window.MathJax?.startup?.promise
        if(!window.MathJax?.typesetPromise)throw Error('Math preview unavailable. Check the connection and retry.')
        await MathJax.typesetPromise([view])
        if(view.querySelector('mjx-merror,[data-mjx-error]'))note.textContent='Check the highlighted maths before publishing.'
      }
      if(solutionOnly){
        if(!val('solution'))throw Error('Enter a solution first.')
        view.innerHTML=safe(convertSolution(tex(val('solution'))))
        note.textContent='Solution preview. Your editable LaTeX is preserved.'
        show().catch(e=>note.textContent=e.message)
        view.scrollIntoView({block:'center'})
        return
      }
      const image=f('image').checked
      if(image&&!row.blob)throw Error('Update and review the crop first.')
      if(!image&&!val('body'))throw Error('Enter question text or choose the crop.')
      // Keep the editable TeX intact. Preview and publication use the same conversion.
      function tex(t){
        if(/<\/?(?:div|p|strong|em|span|u|code|b|i|br|img|svg|iframe|style|script)(?:\s[^>]*)?\/?>/i.test(t.replace(/\$[^$]*\$|\\\[[\s\S]*?\\\]/g,'')))
          throw Error('Use LaTeX or plain text without HTML.')
        return t.replace(/\\(?:begin|end)\{(?:question|solution)\}/g,'')
          .replace(/\\begin\{enumerate\}\s*\[[^\]\n]*\]/g,'\\begin{enumerate}')
          .replace(/\\ensuremath\s*\{([^{}]*)\}/g,(_,v)=>'$'+v+'$')
      }
      const result=image?{html:'',options:[]}:convertOverleaf(tex(val('body')).replace(/\\mcq(?:row|grid)\b/g,'\\mcqcol'))
      const html=safe(result.html)
      if(!image&&!html.trim())throw Error('Please enter a question.')
      if(result.options.length&&val('options'))throw Error('Keep choices either in the question or in Options, not both.')
      const choices=result.options.length?result.options.map(o=>o.text):val('options').split('\n').filter(s=>s.trim())
      const options=choices.map(t=>({text:safe(convertOverleaf(tex(t)).html),image:null}))
      const solution_html=val('solution')?safe(convertSolution(tex(val('solution')))):''
      view.innerHTML=safe(html+options.map((o,i)=>'<p>'+String.fromCharCode(65+i)+'. '+o.text+'</p>').join('')+(solution_html?'<hr>'+solution_html:''))
      if(image)view.prepend(el.querySelector('img').cloneNode())
      show().catch(e=>note.textContent=e.message)
      if(!approve){
        note.textContent=(image?'Crop selected.':'Converted to website format. Your editable LaTeX is preserved.')+(row.state==='Approved'?' Still approved.':'')
        view.scrollIntoView({block:'center'})
        return
      }
      if(!val('chapter')||!val('num'))throw Error('Choose a chapter and question number.')
      if(['MCQ','MSQ'].includes(val('type'))&&options.length<2)throw Error('Provide the response choices or change the question type.')
      row.data={html,options,solution_html,answer:val('answer'),chapter:val('chapter'),source_question:'Q'+val('num'),question_type:val('type'),published:true,question_image:null,solution_images:[]}
      state('Approved')
      note.textContent='Approved for batch publishing. Editing this question resets approval.'
    }catch(e){note.textContent=e.message;note.scrollIntoView({block:'center'})}
  }
  f('convertSolution').onclick=()=>preview(false,true)
  f('show').onclick=()=>preview(false)
  f('convert').onclick=()=>{
    if(f('image').checked){f('image').checked=false;invalidate()}
    preview(false)
  }
  f('approve').onclick=()=>row.state==='Approved'?invalidate():preview(true)
  return row
}
$('blankRow').onclick=async()=>{
  const r=add({n:1+Math.max(rows.length,...rows.map(r=>Number(r.f('num')?.value)||0)),body:''})
  if(pages.length)await r.refresh()
  r.el.scrollIntoView()
}
form.onsubmit=async e=>{
  e.preventDefault()
  const file=inputs.file.files[0]
  if(!file&&!inputs.source.value.trim())return say('Select a file or paste a paper.')
  if(rows.length&&!confirm('Replace this review and all unsaved edits?'))return
  if(pending)return
  reset();lock(true)
  reading=new AbortController()
  const {signal}=reading
  $('cancelRead').hidden=false
  try{
    const lines=file&&!/\.(txt|tex)$/i.test(file.name)?await readPages(file,signal,pages):texLines(file?await file.text():inputs.source.value)
    signal.throwIfAborted()
    const parts=split(lines)
    if(parts.length>300)throw Error('Please split this paper into smaller files (up to 300 questions).')
    for(const part of parts){
      const row=add(part)
      if(pages.length)await row.refresh()
      signal.throwIfAborted()
    }
    say(parts.length+' candidate questions. '+(parts[0]?.section?'Only content inside mcq blocks was imported. ':'')+(lines.some(l=>l.empty)?'Some pages had no readable text. Use their crops. ':'')+'Review every question before publishing.')
  }catch(e){if(!signal.aborted)report(e)}finally{
    if(!signal.aborted){reading=null;$('cancelRead').hidden=true;lock(false)}
  }
}
$('publishPaper').onclick=async()=>{
  if(!inputs.exam.reportValidity()||!inputs.year.reportValidity())return
  const exam=inputs.exam.value.trim(),year=inputs.year.value
  const approved=rows.filter(r=>r.state==='Approved')
  if(!exam)return say('Enter an exam name.')
  if(!approved.length)return
  lock(true)
  try{
    const numbers=approved.map(r=>r.data.source_question)
    if(new Set(numbers).size!==numbers.length)throw Error('Use distinct question numbers for this paper.')
    const existing=check(await db.from('cms_questions').select('source_question').eq('exam',exam).eq('year',year).in('source_question',numbers))
    if(existing.length)throw Error('Already in this exam and year — '+existing.map(q=>q.source_question).join(', ')+'. Skip duplicates or correct the numbers.')
    const images=approved.filter(r=>r.f('image').checked)
    if(!confirm('Publish '+approved.length+' questions for '+exam+' '+year+' including '+images.length+' public crops? Check every crop for answers before continuing.'))return
    for(const r of images){
      if(!r.url||r.savedBlob!==r.blob){
        r.url=await upload(r.blob);r.savedBlob=r.blob
      }
      r.data.question_image=r.url
    }
    check(await db.from('cms_questions').insert(approved.map(r=>({...r.data,exam,year,tag:examTag(exam,year)}))))
    for(const r of approved){
      r.state='Published'
      r.el.replaceChildren(document.createTextNode(r.data.source_question+' · Published in '+r.data.chapter))
    }
    count();say('Published '+approved.length+(approved.length===1?' question.':' questions.'));await load()
  }catch(e){report(e)}finally{lock(false);msg.scrollIntoView()}
}
})()
