import type { Violation } from '../../../shared/types'
import type { CrossPageRuleContext } from '../types'
import { pushViolationForPages } from './common'

export function collectDuplicateContentViolations(context: CrossPageRuleContext): Violation[] {
  const violations: Violation[] = []

  for (const pages of context.byTitle.values()) {
    if (pages.length < 2)
      continue
    pushViolationForPages(violations, pages, 'SEO-CONTENT-004', 'title 在当前检查范围内重复')
  }

  for (const pages of context.byDescription.values()) {
    if (pages.length < 2)
      continue
    pushViolationForPages(violations, pages, 'SEO-CONTENT-005', 'description 在当前检查范围内重复')
  }

  for (const pages of context.byFingerprint.values()) {
    if (pages.length < 2)
      continue
    pushViolationForPages(violations, pages, 'SEO-CONTENT-006', '正文内容与其他页面高度重复')
  }

  return violations
}
