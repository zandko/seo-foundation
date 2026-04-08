import { load } from 'cheerio'
import { canonicalInfo } from './meta'
import { extractSchemas, extractJsonLdTypes, extractMicrodataStats } from './structured'
import { extractImageStats } from './media'
import { extractHeadScriptStats } from './scripts'
import { extractHreflangEntries, extractLinkStats } from './links'
import { findMetaContent, nodeAttrLower, normalizeText } from './dom'
import { textStats } from './text'
import type { ExtractSeoFieldsOptions, ExtractSeoFieldsOutput } from './types'

export type { ExtractSeoFieldsOptions, ExtractSeoFieldsOutput } from './types'

export function extractSeoFieldsFromHtml(
  html = '',
  { baseUrl = '' }: ExtractSeoFieldsOptions = {},
): ExtractSeoFieldsOutput {
  const dom = load(html)
  const canonical = canonicalInfo(dom)
  const schemaInfo = extractSchemas(dom)
  const imageStats = extractImageStats(dom)
  const linkStats = extractLinkStats(dom, baseUrl)
  const hreflangEntries = extractHreflangEntries(dom)
  const microdataStats = extractMicrodataStats(dom)
  const headScriptStats = extractHeadScriptStats(dom)
  const text = textStats(dom)

  return {
    title: normalizeText(dom('title').first().text()),
    description: findMetaContent(dom, 'name', 'description'),
    robots: findMetaContent(dom, 'name', 'robots'),
    canonical: canonical.canonical,
    canonicalCount: canonical.canonicalCount,
    schema: schemaInfo.schemas,
    jsonldParseErrorCount: schemaInfo.parseErrorCount,
    jsonldTypes: extractJsonLdTypes(schemaInfo.schemas),
    h1Count: dom('h1').length,
    h2Count: dom('h2').length,
    h3Count: dom('h3').length,
    h1First: normalizeText(dom('h1').first().text()),
    ogTitle: findMetaContent(dom, 'property', 'og:title'),
    ogDescription: findMetaContent(dom, 'property', 'og:description'),
    ogImage: findMetaContent(dom, 'property', 'og:image'),
    twitterCard: findMetaContent(dom, 'name', 'twitter:card'),
    twitterTitle: findMetaContent(dom, 'name', 'twitter:title'),
    twitterDescription: findMetaContent(dom, 'name', 'twitter:description'),
    viewport: findMetaContent(dom, 'name', 'viewport'),
    charset: normalizeText(dom('meta[charset]').first().attr('charset') ?? '').toLowerCase(),
    hasMetaRefresh: dom('meta[http-equiv]').toArray().some((item) => {
      return nodeAttrLower(dom, item, 'http-equiv') === 'refresh'
    }),
    hreflangCount: hreflangEntries.length,
    hreflangEntries,
    lang: normalizeText(dom('html').attr('lang') ?? ''),
    paragraphCount: dom('p').length,
    listCount: dom('ul').length + dom('ol').length,
    tableCount: dom('table').length,
    ...microdataStats,
    ...headScriptStats,
    ...imageStats,
    ...linkStats,
    wordCount: text.wordCount,
    contentFingerprint: text.contentFingerprint,
  }
}
