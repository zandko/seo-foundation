import normalizeUrl from 'normalize-url'
import { uniq } from 'lodash-es'
import { parse as parseBcp47 } from 'bcp-47'
import { getDomain } from 'tldts'

const PAGE_QUERY_KEYS: ReadonlySet<string> = new Set([
  'page',
  'p',
  'pageindex',
  'page_no',
])

export function parseUrl(value = ''): URL | null {
  const source = value.trim()
  if (!source)
    return null

  try {
    return new URL(source)
  }
  catch {
    return null
  }
}

export function normalizePathname(pathname = ''): string {
  const value = pathname.trim()
  if (!value)
    return '/'
  const withSlash = value.startsWith('/') ? value : `/${value}`
  return withSlash.replace(/\/{2,}/g, '/')
}

export function normalizeOrigin(origin = ''): string {
  return origin.trim().replace(/\/+$/, '')
}

export function toAbsoluteUrl(pathOrUrl: string, origin = ''): string {
  const absolute = parseUrl(pathOrUrl)
  if (absolute)
    return absolute.toString()

  const base = normalizeOrigin(origin)
  if (!base)
    return ''

  return new URL(normalizePathname(pathOrUrl), base).toString()
}

export function normalizeComparableUrl(url = ''): string {
  try {
    return normalizeUrl(url, {
      defaultProtocol: 'https',
      stripAuthentication: true,
      stripHash: true,
      stripTextFragment: true,
      removeQueryParameters: [/.*/],
      removeTrailingSlash: true,
      removeSingleSlash: false,
      sortQueryParameters: true,
      stripWWW: false,
    }).toLowerCase()
  }
  catch {
    return url.trim()
  }
}

export function isHttpProtocol(value = ''): boolean {
  const protocol = value.trim().toLowerCase()
  return protocol === 'http:' || protocol === 'https:'
}

export function isAbsoluteHttpUrl(value = ''): boolean {
  const url = parseUrl(value)
  if (!url)
    return false
  return isHttpProtocol(url.protocol)
}

export function urlProtocol(value = ''): string {
  const url = parseUrl(value)
  return url ? url.protocol.toLowerCase() : ''
}

export function urlHost(value = ''): string {
  const url = parseUrl(value)
  return url ? url.host.toLowerCase() : ''
}

export function queryParamKeysLower(urlValue = ''): string[] {
  const url = parseUrl(urlValue)
  if (!url)
    return []
  return uniq([...url.searchParams.keys()].map(key => key.toLowerCase()))
}

export function hasQueryParams(urlValue = ''): boolean {
  const url = parseUrl(urlValue)
  if (!url)
    return false
  return [...url.searchParams.keys()].length > 0
}

export function hasTrackingParams(value = ''): boolean {
  const keys = queryParamKeysLower(value)
  return keys.some(key => key.startsWith('utm_') || key === 'spm' || key === 'from')
}

export function isHtmlContentType(value = ''): boolean {
  const contentType = value.toLowerCase()
  return contentType.includes('text/html') || contentType.includes('application/xhtml+xml')
}

export function isValidHreflangCode(value = ''): boolean {
  const code = value.trim().toLowerCase()
  if (!code)
    return false
  if (code === 'x-default')
    return true

  let warned = false
  const parsed = parseBcp47(code, {
    warning() {
      warned = true
    },
  })
  if (warned)
    return false

  return Boolean(parsed.language || parsed.irregular || parsed.regular)
}

export function apexHost(host = ''): string {
  const value = host.trim().toLowerCase()
  if (!value)
    return ''
  const domain = getDomain(value)
  return (domain || value.replace(/^www\./, '')).toLowerCase()
}

export function hasPageQueryParam(keys: string[] = []): boolean {
  return keys.some(key => PAGE_QUERY_KEYS.has(key.toLowerCase()))
}

export function hasNonPageQueryParams(keys: string[] = []): boolean {
  return keys.some(key => !PAGE_QUERY_KEYS.has(key.toLowerCase()))
}

function pageQueryNumbers(url: URL): number[] {
  const values: number[] = []
  for (const key of PAGE_QUERY_KEYS) {
    const raw = (url.searchParams.get(key) ?? '').trim()
    if (!raw)
      continue
    const parsed = Number.parseInt(raw, 10)
    if (Number.isFinite(parsed) && parsed >= 1)
      values.push(parsed)
  }
  return values
}

export function pageNumberFromUrl(value = ''): number {
  const url = parseUrl(value)
  if (!url)
    return 1

  const parsedValues = pageQueryNumbers(url)
  if (parsedValues.length > 0)
    return parsedValues[0]
  return 1
}

export function canonicalHasSamePageParam(canonical = '', expected = 1): boolean {
  if (expected <= 1)
    return true

  const url = parseUrl(canonical)
  if (!url)
    return false

  return pageQueryNumbers(url).includes(expected)
}

export function normalizeWithoutProtocol(url = ''): string {
  const parsed = parseUrl(url)
  if (!parsed)
    return ''

  const host = parsed.host.toLowerCase().replace(/^www\./, '')
  const rawPath = (parsed.pathname ?? '/').replace(/\/+$/, '')
  const path = rawPath === '' ? '/' : rawPath
  const search = parsed.search ?? ''
  return `${host}${path}${search}`.toLowerCase()
}

export function normalizeHostPathKey(value = ''): string {
  const normalized = normalizeComparableUrl(value)
  if (!normalized)
    return ''

  const url = parseUrl(normalized)
  if (!url)
    return ''

  return `${url.host.toLowerCase()}${url.pathname ?? '/'}`.toLowerCase()
}

export function originsFromUrls(urls: string[] = []): string[] {
  return uniq(
    urls
      .map((item) => {
        const parsed = parseUrl(item)
        return parsed?.origin ?? ''
      })
      .filter(Boolean),
  )
}

export function urlsOfOrigin(urls: string[], origin: string): string[] {
  return urls.filter((item) => {
    const parsed = parseUrl(item)
    if (!parsed)
      return false
    return parsed.origin === origin
  })
}

export function extractQueryParamKeys(urlValue = ''): string[] {
  return queryParamKeysLower(urlValue)
}
