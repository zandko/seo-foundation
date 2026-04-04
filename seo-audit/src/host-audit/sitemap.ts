import { XMLParser } from 'fast-xml-parser'
import { compact, uniq } from 'lodash-es'
import { asArray, asRecord } from '../shared/guards'
import { normalizeHostPathKey } from '../shared/url'

const SITEMAP_XML_PARSER = new XMLParser({
  ignoreAttributes: false,
  removeNSPrefix: true,
  trimValues: true,
  parseTagValue: false,
})

function parseSitemapXml(body = ''): Record<string, unknown> | null {
  const source = body.trim()
  if (!source)
    return null

  try {
    const parsed = SITEMAP_XML_PARSER.parse(source)
    return asRecord(parsed)
  }
  catch {
    return null
  }
}

export function looksLikeSitemapXml(body = ''): boolean {
  const parsed = parseSitemapXml(body)
  if (!parsed)
    return false
  return Boolean(parsed.urlset || parsed.sitemapindex)
}

export function extractSitemapLocs(body = ''): string[] {
  const parsed = parseSitemapXml(body)
  if (!parsed)
    return []

  const values: string[] = []
  const urlset = asRecord(parsed.urlset)
  const sitemapIndex = asRecord(parsed.sitemapindex)

  if (urlset) {
    const urls = asArray(urlset.url).map(item => asRecord(item))
    values.push(...compact(urls.map(item => String(item?.loc || '').trim())))
  }

  if (sitemapIndex) {
    const sitemaps = asArray(sitemapIndex.sitemap).map(item => asRecord(item))
    values.push(...compact(sitemaps.map(item => String(item?.loc || '').trim())))
  }

  return uniq(values)
}

export function buildCoverageRatio(checkedUrls: string[] = [], sitemapLocs: string[] = []): number {
  const checked = uniq(checkedUrls.map(normalizeHostPathKey).filter(Boolean))
  if (checked.length === 0)
    return 1

  const sitemapSet = new Set(sitemapLocs.map(normalizeHostPathKey).filter(Boolean))
  const covered = checked.filter(item => sitemapSet.has(item)).length
  return covered / checked.length
}
