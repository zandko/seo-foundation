import type { Violation } from '../../../shared/types'
import type { CrossPageRuleContext } from '../types'
import { pushViolationForPages } from './common'

export function collectDuplicateContentViolations(context: CrossPageRuleContext): Violation[] {
  const violations: Violation[] = []

  for (const pages of context.byTitle.values()) {
    if (pages.length < 2)
      continue
    pushViolationForPages(violations, pages, 'SEO-CONTENT-004', 'Duplicate title within the current check scope')
  }

  for (const pages of context.byDescription.values()) {
    if (pages.length < 2)
      continue
    pushViolationForPages(violations, pages, 'SEO-CONTENT-005', 'Duplicate description within the current check scope')
  }

  for (const pages of context.byFingerprint.values()) {
    if (pages.length < 2)
      continue
    pushViolationForPages(violations, pages, 'SEO-CONTENT-006', 'Main content is highly duplicate across other pages')
  }

  return violations
}
