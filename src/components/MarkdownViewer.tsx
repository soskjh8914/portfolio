import { Fragment, useEffect, useState, type ReactNode } from 'react'
import type { PublicDocument } from '../projectDetails'

/** 공개 문서에 사용하는 Markdown 문법만 React 노드로 변환. raw HTML과 외부 링크는 실행하지 않는다. */
function inline(text: string): ReactNode[] {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g)
  return tokens.map((token, i) => {
    if (token.startsWith('`') && token.endsWith('`')) return <code key={i}>{token.slice(1, -1)}</code>
    if (token.startsWith('**') && token.endsWith('**')) return <strong key={i}>{token.slice(2, -2)}</strong>
    if (token.startsWith('*') && token.endsWith('*')) return <em key={i}>{token.slice(1, -1)}</em>
    return <Fragment key={i}>{token}</Fragment>
  })
}
const cells = (line: string) => line.trim().replace(/^\||\|$/g, '').split('|').map(cell => cell.trim())
const separator = (line: string) => /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line)
const unordered = /^\s*[-*+]\s+/
const ordered = /^\s*\d+\.\s+/
const special = (line: string) => /^(#{1,6}\s|>\s?|\s*```|\s*\|)/.test(line) || unordered.test(line) || ordered.test(line) || /^\s*[-*_]{3,}\s*$/.test(line)
export function MarkdownContent({ markdown }: { markdown: string }) {
  const lines = markdown.replace(/\r\n?/g, '\n').replace(/^\uFEFF/, '').split('\n')
  const blocks: ReactNode[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) { i++; continue }
    const key = i
    if (/^\s*```/.test(line)) {
      const code: string[] = []; i++
      while (i < lines.length && !/^\s*```/.test(lines[i])) code.push(lines[i++])
      if (i < lines.length) i++
      blocks.push(<pre key={key}><code>{code.join('\n')}</code></pre>); continue
    }
    const heading = /^(#{1,6})\s+(.+)$/.exec(line)
    if (heading) {
      const Tag = (['h2', 'h3', 'h4', 'h5', 'h6', 'h6'] as const)[heading[1].length - 1]
      blocks.push(<Tag key={key}>{inline(heading[2])}</Tag>); i++; continue
    }
    if (line.includes('|') && i + 1 < lines.length && separator(lines[i + 1])) {
      const headers = cells(line); const rows: string[][] = []; i += 2
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) rows.push(cells(lines[i++]))
      blocks.push(<div className="md-table-wrap" key={key}><table><thead><tr>{headers.map((h, n) => <th key={n} scope="col">{inline(h)}</th>)}</tr></thead><tbody>{rows.map((row, n) => <tr key={n}>{headers.map((_, c) => <td key={c}>{inline(row[c] ?? '')}</td>)}</tr>)}</tbody></table></div>); continue
    }
    if (unordered.test(line) || ordered.test(line)) {
      const isOrdered = ordered.test(line), pattern = isOrdered ? ordered : unordered
      const List = isOrdered ? 'ol' : 'ul'; const items: string[] = []
      while (i < lines.length && pattern.test(lines[i])) items.push(lines[i++].replace(pattern, ''))
      blocks.push(<List key={key}>{items.map((item, n) => <li key={n}>{inline(item)}</li>)}</List>); continue
    }
    if (line.startsWith('>')) {
      const quote: string[] = []
      while (i < lines.length && lines[i].startsWith('>')) quote.push(lines[i++].replace(/^>\s?/, ''))
      blocks.push(<blockquote key={key}>{inline(quote.join(' '))}</blockquote>); continue
    }
    if (/^\s*[-*_]{3,}\s*$/.test(line)) { blocks.push(<hr key={key}/>); i++; continue }
    const paragraph = [line]; i++
    while (i < lines.length && lines[i].trim() && !special(lines[i])) paragraph.push(lines[i++])
    blocks.push(<p key={key}>{inline(paragraph.join(' '))}</p>)
  }
  return <>{blocks}</>
}
type LoadState = { status: 'loading' } | { status: 'error' } | { status: 'ready'; markdown: string }
export default function MarkdownViewer({ projectId, document }: { projectId: string; document: PublicDocument }) {
  const [state, setState] = useState<LoadState>({ status: 'loading' })
  const [retry, setRetry] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    fetch(`${import.meta.env.BASE_URL}docs/${projectId}/${document.file}`, { signal: controller.signal })
      .then(async response => {
        if (!response.ok || response.headers.get('content-type')?.includes('text/html')) throw new Error('Document unavailable')
        const markdown = await response.text()
        if (!markdown.trim()) throw new Error('Empty document')
        if (!controller.signal.aborted) setState({ status: 'ready', markdown })
      }).catch(() => { if (!controller.signal.aborted) setState({ status: 'error' }) })
    return () => controller.abort()
  }, [projectId, document.file, retry])
  return <article className="markdown-viewer" aria-label={document.title} aria-busy={state.status === 'loading'}>
    <p className="doc-basis">{document.basis}</p>
    {state.status === 'loading' && <p role="status">문서를 불러오는 중입니다.</p>}
    {state.status === 'error' && <div role="alert"><p>문서를 불러오지 못했습니다.</p><button className="detail-link" onClick={() => { setState({ status: 'loading' }); setRetry(n => n + 1) }}>다시 시도</button></div>}
    {state.status === 'ready' && <MarkdownContent markdown={state.markdown} />}
  </article>
}
