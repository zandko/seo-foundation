import robotsParser from 'robots-parser'
import { compact, uniq } from 'lodash-es'
import { normalizeOrigin, toAbsoluteUrl } from '../shared/url'

function buildRobotsParser(body = '', origin = '') {
  const baseOrigin = normalizeOrigin(origin) || 'https://example.com'
  return robotsParser(`${baseOrigin}/robots.txt`, body)
}

export function parseSitemapUrlsFromRobots(body = '', origin = ''): string[] {
  const parser = buildRobotsParser(body, origin)
  const baseOrigin = normalizeOrigin(origin)
  const values = parser.getSitemaps()
  if (!Array.isArray(values))
    return []

  const urls = compact(values.map((raw) => {
    const value = String(raw).trim()
    if (!value)
      return ''
    return toAbsoluteUrl(value, baseOrigin)
  }))

  return uniq(urls)
}

export function robotsGlobalDisallow(body = '', origin = ''): boolean {
  const parser = buildRobotsParser(body, origin)
  const target = `${normalizeOrigin(origin) || 'https://example.com'}/`
  return parser.isAllowed(target, '*') === false
}

export function robotsBlocksStatic(body = '', origin = ''): boolean {
  const parser = buildRobotsParser(body, origin)
  const baseOrigin = normalizeOrigin(origin) || 'https://example.com'
  const staticCandidates = [
    '/_next/static/chunk.js',
    '/_nuxt/entry.js',
    '/static/app.js',
    '/assets/main.css',
    '/js/main.js',
    '/css/main.css',
  ]
  return staticCandidates.some(pathname => parser.isAllowed(`${baseOrigin}${pathname}`, '*') === false)
}
