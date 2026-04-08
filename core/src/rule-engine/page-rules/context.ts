import { compact } from 'lodash-es'
import { asRecord } from '../../shared/guards'
import { normalizeSchemaList } from '../../shared/schema'
import type { CheckPageRecord } from '../../shared/types'
import {
  hasNoindex,
  hasNonPageQueryParams,
  hasPageQueryParam,
  normalizeUrlForCompare,
  urlProtocol,
} from '../helpers'
import type { PageRuleContext } from './types'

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
    canonicalNormalized: normalizeUrlForCompare(canonical),
    finalNormalized: normalizeUrlForCompare(finalUrl),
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
