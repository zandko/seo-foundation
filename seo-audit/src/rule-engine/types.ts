import type { CheckPageRecord, Violation } from '../shared/types'

export interface PageEvaluationResult {
  page: CheckPageRecord
  violations: Violation[]
}
