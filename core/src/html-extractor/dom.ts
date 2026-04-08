import type { CheerioAPI } from 'cheerio'
import { tokenizeLower } from './tokens'

export function normalizeText(value = ''): string {
  return String(value).replace(/\s+/g, ' ').trim()
}

export function nodeAttrText($: CheerioAPI, node: unknown, attr: string): string {
  return normalizeText($(node as never).attr(attr) ?? '')
}

export function nodeAttrLower($: CheerioAPI, node: unknown, attr: string): string {
  return nodeAttrText($, node, attr).toLowerCase()
}

export function nodeRelTokens($: CheerioAPI, node: unknown): string[] {
  return tokenizeLower(nodeAttrText($, node, 'rel'))
}

export function findMetaContent($: CheerioAPI, attrName: 'name' | 'property', target: string): string {
  const expected = target.toLowerCase()
  let value = ''

  $('meta').each((_, node) => {
    if (value)
      return
    const attr = nodeAttrLower($, node, attrName)
    if (attr === expected)
      value = nodeAttrText($, node, 'content')
  })

  return value
}

export function resolveAbsoluteUrl(baseUrl: string, href: string): string {
  try {
    return new URL(href, baseUrl).toString()
  }
  catch {
    return ''
  }
}
