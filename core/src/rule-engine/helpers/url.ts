import { PAGE_QUERY_KEYS } from '../config'
import {
  hasQueryParams,
  isAbsoluteHttpUrl,
  normalizeComparableUrl,
  normalizeWithoutProtocol,
  parseUrl,
  queryParamKeysLower,
  urlHost,
  urlProtocol,
} from '../../shared/url'
import { parse as parseBcp47 } from 'bcp-47'
import { getDomain } from 'tldts'

export function isHtmlContentType(value = ''): boolean {
  const contentType = value.toLowerCase()
  return contentType.includes('text/html') || contentType.includes('application/xhtml+xml')
}

export function hasTrackingParams(value = ''): boolean {
  const keys = queryParamKeysLower(value)
  return keys.some(key => key.startsWith('utm_') || key === 'spm' || key === 'from')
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
    const raw = (url.searchParams.get(key) || '').trim()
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

export function hasCanonicalQuery(value = ''): boolean {
  return hasQueryParams(value)
}

export function isAbsoluteUrl(value = ''): boolean {
  return isAbsoluteHttpUrl(value)
}

export function normalizedKey(value = ''): string {
  return normalizeComparableUrl(value)
}

export function normalizeUrlForCompare(value = ''): string {
  return normalizeComparableUrl(value)
}

export {
  normalizeWithoutProtocol,
  urlHost,
  urlProtocol,
}
