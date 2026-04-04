import type { CheerioAPI } from 'cheerio'
import { nodeAttrText, nodeRelTokens } from './dom'

export function canonicalInfo($: CheerioAPI): { canonical: string, canonicalCount: number } {
  let canonical = ''
  let canonicalCount = 0

  $('link[rel]').each((_, node) => {
    const relTokens = nodeRelTokens($, node)
    if (!relTokens.includes('canonical'))
      return
    canonicalCount += 1
    if (!canonical)
      canonical = nodeAttrText($, node, 'href')
  })

  return { canonical, canonicalCount }
}
