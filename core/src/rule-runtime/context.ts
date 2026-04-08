import { compact } from 'lodash-es'
import { asRecord } from '../shared/guards'
import { hasNoindex } from '../shared/robots'
import { normalizeSchemaList } from '../shared/schema'
import type { CheckPageRecord, JsonObject, Violation } from '../shared/types'
import {
  apexHost,
  hasNonPageQueryParams,
  hasPageQueryParam,
  normalizeComparableUrl,
  normalizeWithoutProtocol,
  urlHost,
  urlProtocol,
} from '../shared/url'

export interface PageEvaluationResult {
  page: CheckPageRecord
  violations: Violation[]
}

export interface PageRuleContext {
  page: CheckPageRecord
  indexable: boolean
  pageType: string
  schemaList: JsonObject[]
  finalUrl: string
  canonical: string
  canonicalNormalized: string
  finalNormalized: string
  robotsValue: string
  xRobotsTag: string
  hasIndexBlock: boolean
  queryKeys: string[]
  hasPageParam: boolean
  hasFacetParams: boolean
  finalProtocol: string
  hasMicrodata: boolean
  hasStructuredData: boolean
}

export interface CrossPageRuleContext {
  pageResults: PageEvaluationResult[]
  byTitle: Map<string, CheckPageRecord[]>
  byDescription: Map<string, CheckPageRecord[]>
  byFingerprint: Map<string, CheckPageRecord[]>
  byUrlKey: Map<string, CheckPageRecord>
  byApexHost: Map<string, { modes: Set<string>, pages: CheckPageRecord[] }>
  byNormalizedWithoutProtocol: Map<string, { protocols: Set<string>, pages: CheckPageRecord[] }>
}

export function buildPageRuleContext(page: CheckPageRecord): PageRuleContext {
  const schemaList = compact(normalizeSchemaList(page.schema).map(item => asRecord(item)))
  const canonical = page.canonical
  const finalUrl = page.url
  const queryKeys = page.queryParamKeys
  const robotsValue = page.robots
  const xRobotsTag = page.xRobotsTag
  const hasMicrodata = page.microdataItemScopeCount > 0

  return {
    page,
    indexable: page.indexable,
    pageType: page.pageType,
    schemaList,
    finalUrl,
    canonical,
    canonicalNormalized: normalizeComparableUrl(canonical),
    finalNormalized: normalizeComparableUrl(finalUrl),
    robotsValue,
    xRobotsTag,
    hasIndexBlock: hasNoindex(robotsValue) || hasNoindex(xRobotsTag),
    queryKeys,
    hasPageParam: hasPageQueryParam(queryKeys),
    hasFacetParams: hasNonPageQueryParams(queryKeys),
    finalProtocol: urlProtocol(finalUrl),
    hasMicrodata,
    hasStructuredData: schemaList.length > 0 || hasMicrodata,
  }
}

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
    if (fingerprintKey)
      appendToGroupedMap(byFingerprint, fingerprintKey, page)

    const urlKey = normalizeComparableUrl(page.url)
    if (urlKey)
      byUrlKey.set(urlKey, page)

    const host = urlHost(page.url)
    const apex = apexHost(host)
    if (apex) {
      const mode = host.startsWith('www.') ? 'www' : 'root'
      const current = byApexHost.get(apex) ?? { modes: new Set<string>(), pages: [] }
      current.modes.add(mode)
      current.pages.push(page)
      byApexHost.set(apex, current)
    }

    const hostPathKey = normalizeWithoutProtocol(page.url)
    const protocol = urlProtocol(page.url)
    if (hostPathKey && protocol) {
      const current = byNormalizedWithoutProtocol.get(hostPathKey) ?? { protocols: new Set<string>(), pages: [] }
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
