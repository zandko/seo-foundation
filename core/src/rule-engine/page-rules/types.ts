import type { CheckPageRecord, JsonObject, Violation } from '../../shared/types'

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

export type PageRule = (context: PageRuleContext) => Violation[]
