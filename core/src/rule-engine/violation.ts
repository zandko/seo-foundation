import type { CheckPageRecord, Severity, Violation } from '../shared/types'

type ViolationPage = Partial<CheckPageRecord> & {
  url?: string
  pageType?: string
}

export function createViolation(ruleId: string, severity: Severity, message: string, page: ViolationPage): Violation {
  return {
    ruleId,
    severity,
    blocking: severity === 'P0',
    url: page.url || '(unknown)',
    pageType: page.pageType || 'generic',
    message,
  }
}
