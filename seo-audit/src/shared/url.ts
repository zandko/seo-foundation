import normalizeUrl from 'normalize-url'
import { uniq } from 'lodash-es'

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

export function normalizeWithoutProtocol(url = ''): string {
  const parsed = parseUrl(url)
  if (!parsed)
    return ''

  const host = parsed.host.toLowerCase().replace(/^www\./, '')
  const path = (parsed.pathname || '/').replace(/\/+$/, '') || '/'
  const search = parsed.search || ''
  return `${host}${path}${search}`.toLowerCase()
}

export function normalizeHostPathKey(value = ''): string {
  const normalized = normalizeComparableUrl(value)
  if (!normalized)
    return ''

  const url = parseUrl(normalized)
  if (!url)
    return ''

  return `${url.host.toLowerCase()}${url.pathname || '/'}`.toLowerCase()
}

export function originsFromUrls(urls: string[] = []): string[] {
  return uniq(
    urls
      .map(item => parseUrl(item)?.origin || '')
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
