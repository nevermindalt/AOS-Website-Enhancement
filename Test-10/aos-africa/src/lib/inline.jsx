import { Fragment } from 'react'

/**
 * Les titres des données contiennent un peu de HTML (<em>…</em>, <span class="notranslate">…</span>).
 * Ce petit analyseur les rend en JSX et traduit uniquement les morceaux de texte normaux.
 */
export function Inline({ html, t }) {
  const parts = []
  const re = /<(em|span)([^>]*)>(.*?)<\/\1>/g
  let last = 0, m
  while ((m = re.exec(html))) {
    if (m.index > last) parts.push({ text: html.slice(last, m.index) })
    parts.push({ tag: m[1], skip: /notranslate/.test(m[2]), text: m[3] })
    last = re.lastIndex
  }
  if (last < html.length) parts.push({ text: html.slice(last) })
  return parts.map((p, i) => {
    const txt = p.tag && p.skip ? p.text : t(p.text.trim()) + (/\s$/.test(p.text) ? ' ' : '')
    const lead = !p.tag && /^\s/.test(p.text) ? ' ' : ''
    if (p.tag === 'em') return <em key={i} className={p.skip ? 'notranslate' : undefined}>{txt}</em>
    if (p.tag === 'span') return <span key={i} className={p.skip ? 'notranslate' : undefined}>{txt}</span>
    return <Fragment key={i}>{lead}{txt}</Fragment>
  })
}
