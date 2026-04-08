import type { Violation } from '../../../shared/types'
import {
  isAbsoluteUrl,
  isValidHreflangCode,
  normalizedKey,
} from '../../helpers'
import type { CrossPageRuleContext } from '../types'
import { createCrossPageViolation } from './common'

export function collectI18nViolations(context: CrossPageRuleContext): Violation[] {
  const violations: Violation[] = []

  for (const { page } of context.pageResults) {
    const hreflangEntries = page.hreflangEntries
    if (hreflangEntries.length === 0)
      continue

    const hrefKeys = new Set<string>()
    let hasSelf = false
    const selfKey = normalizedKey(page.url)
    const canonicalKey = normalizedKey(page.canonical)

    for (const entry of hreflangEntries) {
      const lang = entry.hreflang.trim()
      const href = entry.href.trim()

      if (!isValidHreflangCode(lang))
        violations.push(createCrossPageViolation('SEO-I18N-001', `Invalid hreflang syntax: ${lang || '(empty)'}`, page))

      if (!isAbsoluteUrl(href)) {
        violations.push(createCrossPageViolation('SEO-I18N-002', `hreflang href is not an absolute URL: ${href || '(empty)'}`, page))
        continue
      }

      const hrefKey = normalizedKey(href)
      if (hrefKey)
        hrefKeys.add(hrefKey)
      if (selfKey && hrefKey === selfKey)
        hasSelf = true
    }

    if (!hasSelf && selfKey)
      violations.push(createCrossPageViolation('SEO-I18N-003', 'hreflang is missing a self-reference', page))

    if (canonicalKey && hrefKeys.size > 0 && !hrefKeys.has(canonicalKey))
      violations.push(createCrossPageViolation('SEO-I18N-004', 'hreflang does not cover the canonical URL', page))
  }

  return violations
}
