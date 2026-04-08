import type { CheerioAPI } from 'cheerio'
import { uniq } from 'lodash-es'
import type { HreflangEntry } from '../shared/types'
import { nodeAttrText, nodeRelTokens, resolveAbsoluteUrl } from './dom'

function emptyLinkStats(): {
  internalLinkCount: number
  externalLinkCount: number
  linkNofollowCount: number
  internalLinks: string[]
} {
  return {
    internalLinkCount: 0,
    externalLinkCount: 0,
    linkNofollowCount: 0,
    internalLinks: [],
  }
}

export function extractHreflangEntries($: CheerioAPI): HreflangEntry[] {
  const entries: HreflangEntry[] = []

  $('link[rel][hreflang][href]').each((_, node) => {
    const relTokens = nodeRelTokens($, node)
    if (!relTokens.includes('alternate'))
      return

    const hreflang = nodeAttrText($, node, 'hreflang')
    const href = nodeAttrText($, node, 'href')
    if (!hreflang || !href)
      return

    entries.push({ hreflang, href })
  })

  return entries
}

export function extractLinkStats($: CheerioAPI, baseUrl = ''): {
  internalLinkCount: number
  externalLinkCount: number
  linkNofollowCount: number
  internalLinks: string[]
} {
  if (!baseUrl)
    return emptyLinkStats()

  let baseHost = ''
  try {
    baseHost = new URL(baseUrl).host.toLowerCase()
  }
  catch {
    return emptyLinkStats()
  }

  let internal = 0
  let external = 0
  let nofollowCount = 0
  const internalLinks: string[] = []

  $('a[href]').each((_, node) => {
    const href = nodeAttrText($, node, 'href')
    if (!href)
      return

    const relTokens = nodeRelTokens($, node)
    if (relTokens.includes('nofollow'))
      nofollowCount += 1

    const absolute = resolveAbsoluteUrl(baseUrl, href)
    if (!absolute)
      return

    try {
      const parsed = new URL(absolute)
      const host = parsed.host.toLowerCase()
      const protocol = parsed.protocol
      if (protocol !== 'http:' && protocol !== 'https:')
        return
      if (host === baseHost) {
        internal += 1
        internalLinks.push(absolute)
      }
      else {
        external += 1
      }
    }
    catch {}
  })

  return {
    internalLinkCount: internal,
    externalLinkCount: external,
    linkNofollowCount: nofollowCount,
    internalLinks: uniq(internalLinks),
  }
}
