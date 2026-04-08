import robotsParser from 'robots-parser'
import { compact, uniq } from 'lodash-es'
import { normalizeOrigin, toAbsoluteUrl } from '../shared/url'

const ROBOTS_FALLBACK_ORIGIN = 'https://example.com'

function originOrFallback(origin = ''): string {
  const normalized = normalizeOrigin(origin)
  return normalized === '' ? ROBOTS_FALLBACK_ORIGIN : normalized
}

function buildRobotsParser(body = '', origin = '') {
  const baseOrigin = originOrFallback(origin)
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
  const target = `${originOrFallback(origin)}/`
  return parser.isAllowed(target, '*') === false
}

export function robotsBlocksStatic(body = '', origin = ''): boolean {
  const parser = buildRobotsParser(body, origin)
  const baseOrigin = originOrFallback(origin)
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
