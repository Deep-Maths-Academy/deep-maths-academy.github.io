// Translate the academy's question fragment syntax. Never execute TeX commands.
function convertOverleaf(input) {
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

  const escape = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  let text = input.replace(/\r\n?/g,'\n').replace(/&#(?:x20|32);/gi,' ')
    .replace(/(^|[^\\])\\[ \t]*$/gm,'$1')
    .replace(/^([ \t]*)\\\\([\[\]])/gm,'$1\\$2')
    .replace(/(?<!\\)%[^\n]*/g,'')
    .replace(/\\([RNZQC])(?![A-Za-z])/g,'\\mathbb{$1}').trim()
  if (/\\(?:documentclass|usepackage|newcommand|begin\{document\})/.test(text))
    throw Error('Paste just one question, without the document preamble.')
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
      options.push({text:value.replace(/\s*\n\s*/g,' '),image:null})
      end = next
    }
    if (text.slice(end).trim()) throw Error('Place the four choice arguments at the end of the question.')
    text = text.slice(0,choices.index).trim()
  }
  const html = escape(text).replace(/\\begin\{enumerate\}([\s\S]*?)\\end\{enumerate\}/g,(_,body)=>{
    const [before,...items] = body.split(/\\item(?![A-Za-z])/)
    if (before.trim() || !items.length) throw Error('Use a simple enumerate list with one \\item per statement.')
    return items.map((item,i)=>{
      const label = /^\s*\[([^\]]*)\]/.exec(item)
      return '<div><strong>'+(label?label[1]:(i+1)+'.')+'</strong> '+item.slice(label?label[0].length:0).trim()+'</div>'
    }).join('\n')
  })
  if (/\\(?:begin|end)\{enumerate\}|\\item\b|\\mat\b/.test(html))
    throw Error('Check the list or matrix syntax. Nested lists and nested matrix macros are unsupported.')
  if (!html.trim()) throw Error('Paste your question first.')
  return {html,options}
}

// Convert raw solution fragments only. Preserve existing HTML on repeat clicks.
function convertSolution(input) {
  if (!input.trim()) throw Error('Paste your Overleaf solution first.')
  if (/<\/?[a-z][^>]*>/i.test(input.replace(/\$[^$]*\$|\\\[[\s\S]*?\\\]/g,'')))
    throw Error('This solution contains HTML. Use Preview or replace it with raw Overleaf text first.')
  if (/\\mcqcol\b/.test(input)) throw Error('Paste only the solution here. Import choices in the question field.')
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
