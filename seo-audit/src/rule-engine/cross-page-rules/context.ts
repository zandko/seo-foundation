import type { CheckPageRecord } from '../../shared/types'
import { FINGERPRINT_MIN_WORD_COUNT } from '../config'
import { apexHost, normalizeWithoutProtocol, normalizedKey, urlHost, urlProtocol } from '../helpers'
import type { PageEvaluationResult } from '../types'
import type { CrossPageRuleContext } from './types'

function appendToGroupedMap(map: Map<string, CheckPageRecord[]>, key: string, page: CheckPageRecord): void {
  const list = map.get(key)
  if (list) {
    list.push(page)
    return
  }
  map.set(key, [page])
}

export function buildCrossPageRuleContext(pageResults: PageEvaluationResult[]): CrossPageRuleContext {
  const byTitle = new Map<string, CheckPageRecord[]>()
  const byDescription = new Map<string, CheckPageRecord[]>()
  const byFingerprint = new Map<string, CheckPageRecord[]>()
  const byUrlKey = new Map<string, CheckPageRecord>()
  const byApexHost = new Map<string, { modes: Set<string>, pages: CheckPageRecord[] }>()
  const byNormalizedWithoutProtocol = new Map<string, { protocols: Set<string>, pages: CheckPageRecord[] }>()

  for (const { page } of pageResults) {
    const titleKey = page.title.trim().toLowerCase()
    if (titleKey)
      appendToGroupedMap(byTitle, titleKey, page)

    const descriptionKey = page.description.trim().toLowerCase()
    if (descriptionKey)
      appendToGroupedMap(byDescription, descriptionKey, page)

    const fingerprintKey = page.contentFingerprint.trim()
    if (fingerprintKey && page.wordCount >= FINGERPRINT_MIN_WORD_COUNT)
      appendToGroupedMap(byFingerprint, fingerprintKey, page)

    const urlKey = normalizedKey(page.url)
    if (urlKey)
      byUrlKey.set(urlKey, page)

    const host = urlHost(page.url)
    const apex = apexHost(host)
    if (apex) {
      const mode = host.startsWith('www.') ? 'www' : 'root'
      const current = byApexHost.get(apex) || { modes: new Set<string>(), pages: [] }
      current.modes.add(mode)
      current.pages.push(page)
      byApexHost.set(apex, current)
    }

    const hostPathKey = normalizeWithoutProtocol(page.url)
    const protocol = urlProtocol(page.url)
    if (hostPathKey && protocol) {
      const current = byNormalizedWithoutProtocol.get(hostPathKey) || { protocols: new Set<string>(), pages: [] }
      current.protocols.add(protocol)
      current.pages.push(page)
      byNormalizedWithoutProtocol.set(hostPathKey, current)
    }
  }

  return {
    pageResults,
    byTitle,
    byDescription,
    byFingerprint,
    byUrlKey,
    byApexHost,
    byNormalizedWithoutProtocol,
  }
}
