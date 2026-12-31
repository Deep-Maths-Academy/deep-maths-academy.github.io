// Translate the academy's question fragment syntax. Never execute TeX commands.

  function group(source, start) {
    while (/\s/.test(source[start] || '')) start++
    if (source[start] !== '{') throw Error('Expected a braced argument near ' + source.slice(start, start + 24))
    let depth = 1
    for (let i = start + 1; i < source.length; i++) {
      if (source[i] === '\\') { i++; continue }
      if (source[i] === '{') depth++
      if (source[i] === '}' && --depth === 0) return [source.slice(start + 1, i).trim(), i + 1]
    }
    throw Error('Missing closing brace in the pasted question.')
  }

const escapeTex = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
// Leave equations intact for MathJax and KaTeX. Only translate prose.
function formatProse(source, depth=0) {
  if(depth>32) throw Error('Too many nested text commands.')
  const tags={textbf:'strong',textit:'em',emph:'em',underline:'u',texttt:'code',textrm:'span',textnormal:'span',text:'span'}
  const gaps={smallskip:'3pt',medskip:'6pt',bigskip:'12pt'}
  const token=/\\\$|\$\$[\s\S]*?\$\$|\$(?:\\.|[^$\\])*\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|\\begin\{(align\*?|equation\*?|gather\*?)\}[\s\S]*?\\end\{\1\}|\\([a-zA-Z]+)|\\\\/g
  let out='', cursor=0, match
  while((match=token.exec(source))){
    out+=source.slice(cursor,match.index)
    const [raw,env,name]=match
    const arg=source.slice(token.lastIndex).match(/^\s*\{/)
    if(Object.hasOwn(tags,name) && arg){
      const [body,end]=group(source,token.lastIndex)
      out+='<'+tags[name]+'>'+formatProse(body,depth+1)+'</'+tags[name]+'>'
      token.lastIndex=end
    }else if(Object.hasOwn(gaps,name)){
      out+='<span style="display:block;height:'+gaps[name]+'"></span>'
    }else if(name==='mathbb'||name==='mathbf'||name==='mathcal'){
      if(arg){
        const [body,end]=group(source,token.lastIndex)
        out+='$'+raw+'{'+body+'}$'
        token.lastIndex=end
      }else{
        const letter=/^\s*([a-zA-Z])/.exec(source.slice(token.lastIndex))
        if(!letter) throw Error('Add a letter in braces after '+raw)
        out+='$'+raw+'{'+letter[1]+'}$'
        token.lastIndex+=letter[0].length
      }
    }else if(name==='par') out+='<br><br>'
    else if(raw==='\\\\'||name==='newline'||name==='linebreak') out+='<br>'
    else if(name==='noindent') out+=''
    else if(env) out+='\\['+raw.replace(/\\(begin|end)\{(?:align|equation|gather)\*?\}/g,(tag,side)=>tag.includes('equation')?'':'\\'+side+'{'+(env.startsWith('align')?'aligned':'gathered')+'}')+'\\]'
    else out+=raw
    cursor=token.lastIndex
  }
  return out+source.slice(cursor)
}

// Existing converted fragments can contain HTML. Process text nodes only.
function formatExisting(input){
  const template=document.createElement('template')
  template.innerHTML=DOMPurify.sanitize(input)
  const walker=document.createTreeWalker(template.content,NodeFilter.SHOW_TEXT)
  const nodes=[]
  while(walker.nextNode()) nodes.push(walker.currentNode)
  for(const node of nodes){
    if(!node.data.includes('\\')) continue
    const part=document.createElement('template')
    part.innerHTML=formatProse(escapeTex(node.data.replace(/\\([RNZQC])(?![A-Za-z])/g,'\\mathbb{$1}')))
    node.replaceWith(part.content)
  }
  return template.innerHTML
}

// Use explicit labels so bullets survive the public site's CSS reset and printing.
function renderLists(source){
  const stack=[]
  const html=source.replace(/\\(begin|end)\{(itemize|enumerate)\}|\\item\b(?:[ \t]*\[([^\]]*)\])?/g,(raw,action,kind,label)=>{
    const list=stack.at(-1)
    if(action==='begin'){
      stack.push({kind,count:0})
      return '<div style="padding-left:1em">'
    }
    if(action==='end'){
      if(list?.kind!==kind)throw Error('Check the matching opening for '+raw+'.')
      if(!list.count)throw Error('Add a \\item inside '+kind+'.')
      stack.pop()
      return '</div></div>'
    }
    if(!list)throw Error('Place \\item inside itemize or enumerate.')
    const prefix=list.count++?'</div>':''
    const marker=label??(list.kind==='itemize'?'•':list.count+'.')
    return prefix+'<div><strong>'+marker+'</strong> '
  })
  if(stack.length)throw Error('Missing \\end{'+stack.at(-1).kind+'}.')
  return html
}

// Expand the academy's delimiters with balanced arguments, including nested sets.
function paperMath(source,depth=0){
  if(depth>32)throw Error('Too many nested delimiters.')
  const token=/\\(abs|norm)\b/g
  let match,out='',pos=0
  while((match=token.exec(source))){
    const [body,end]=group(source,token.lastIndex)
    const bar=match[1]==='abs'?'|':'\\Vert '
    out+=source.slice(pos,match.index)+'\\left'+bar+paperMath(body,depth+1)+'\\right'+bar
    token.lastIndex=pos=end
  }
  return (out+source.slice(pos)).replace(/\\ep\b/g,'\\varepsilon')
}
function convertOverleaf(input) {
  input=input.trim().replace(/^\\begin\{mcq\}(?:\[[^\]]*\])?([\s\S]*)\\end\{mcq\}$/,'$1')
    .replace(/\\mcq(?:grid|row)\b/g,'\\mcqcol')
    .replace(/\\(?:begin|end)\{question\}/g,'')
    .replace(/\\begin\{enumerate\}\s*\[[^\]\n]*\]/g,'\\begin{enumerate}')
    .replace(/\\ensuremath\s*\{([^{}]*)\}/g,(_,v)=>'$'+v+'$')
  if(/\\(?:begin|end)\{mcq\}/.test(input))throw Error('Paste one complete mcq block or use Bulk paper import.')
  if (/<\/(?:div|p|strong|em|span|u|code|b|i)>|<br\s*\/?>/i.test(input))
    return {html:formatExisting(input),options:[]}
  // Chat exports may escape punctuation as well as adding a backslash per line.
  if(/\\(?:\r?\n|$)/.test(input)&&(/&#(?:x20|32);/i.test(input)||/\\\\\[\\\r?\n/.test(input))){
    input=input.replace(/\\\\([!|])/g,'\\$1').replace(/\\_/g,'_').replace(/^((?:\s|&#x20;|&#32;)*)\\=/gmi,'$1=')
  }
  let text = input.replace(/\r\n?/g,'\n').replace(/&#(?:x20|32);/gi,' ')
    .replace(/(^|[^\\])\\[ \t]*$/gm,'$1')
    .replace(/^([ \t]*)\\\\([\[\]])/gm,'$1\\$2')
    .replace(/(?<!\\)%[^\n]*/g,'')
    .replace(/\\([RNZQC])(?![A-Za-z])/g,'\\mathbb{$1}').trim()
  if (/\\(?:documentclass|usepackage|newcommand|begin\{document\})/.test(text))
    throw Error('Paste just one question, without the document preamble.')
  text=paperMath(text)
  let converted = '', cursor = 0
  for (const match of text.matchAll(/\\mat(?![A-Za-z])/g)) {
    if (match.index < cursor) continue
    const [body,end] = group(text,match.index + match[0].length)
    const matrix = body.replace(/\\{3}(?=\s)/g,'\\\\')
    converted += text.slice(cursor,match.index) + '\\begin{pmatrix}' + matrix + '\\end{pmatrix}'
    cursor = end
  }
  text = converted + text.slice(cursor)
  const options = []
  const choices = /\\mcqcol(?![A-Za-z])/.exec(text)
  if (choices) {
    let end = choices.index + choices[0].length
    for (let i=0;i<4;i++) {
      const [value,next] = group(text,end)
      if (!value) throw Error('Each choice must contain text.')
      options.push({text:formatProse(escapeTex(value)).replace(/\s*\n\s*/g,' '),image:null})
      end = next
    }
    if (text.slice(end).trim()) throw Error('Place the four choice arguments at the end of the question.')
    text = text.slice(0,choices.index).trim()
  }
  const html = renderLists(escapeTex(text))
  if (/\\mat\b/.test(html)) throw Error('Expand nested \\mat commands before converting.')
  if (!html.trim()) throw Error('Paste your question first.')
  return {html:formatProse(html),options}
}

// Convert raw solution fragments only. Preserve existing HTML on repeat clicks.
function convertSolution(input) {
  input=input.replace(/\\(?:begin|end)\{solution\}/g,'')
  if (!input.trim()) throw Error('Paste your Overleaf solution first.')
  if (/\\mcq(?:col|grid|row)\b/.test(input)) throw Error('Paste only the solution here. Import choices in the question field.')
  const {html} = convertOverleaf(input)
  const result = html.replace(/\\begin\{proof\}(?:[ \t]*\[([^\]]*)\])?([\s\S]*?)\\end\{proof\}/g, (_,title,body)=>{
    const heading = title?.trim() || 'Proof'
    const proof = body.replace(/\\(?:qedhere|qed)\b/g,'').trim()
    if (!proof) throw Error('Add the proof text before converting.')
    const end = /(?:□|\\(?:square|Box)\s*(?:\$|\\\]|\\\)))$/.test(proof) ? '' : ' □'
    return '<div><em>'+heading+(/[.!?]$/.test(heading)?'':'.')+'</em> '+proof+end+'</div>'
  })
  if (/\\(?:begin|end)\{proof\}/.test(result))
    throw Error('Match each \\begin{proof} with \\end{proof}.')
  return result
}
