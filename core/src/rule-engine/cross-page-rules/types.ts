import type { CheckPageRecord } from '../../shared/types'
import type { PageEvaluationResult } from '../types'

export interface CrossPageRuleContext {
  pageResults: PageEvaluationResult[]
  byTitle: Map<string, CheckPageRecord[]>
  byDescription: Map<string, CheckPageRecord[]>
  byFingerprint: Map<string, CheckPageRecord[]>
  byUrlKey: Map<string, CheckPageRecord>
  byApexHost: Map<string, { modes: Set<string>, pages: CheckPageRecord[] }>
  byNormalizedWithoutProtocol: Map<string, { protocols: Set<string>, pages: CheckPageRecord[] }>
}
