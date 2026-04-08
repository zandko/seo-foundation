import { z } from 'zod'
import {
  hasNonPageQueryParams,
  hasQueryParams,
  isAbsoluteHttpUrl,
  isValidHreflangCode,
  normalizeComparableUrl,
} from '../shared/url'
import type { CrossPageRuleContext } from './context'
import { NON_NEGATIVE_NUMBER_SCHEMA, requiredNumberParam } from './params'
import type { CrossPageRuntimeEvaluator, RuntimeRule, ViolationDraft } from './types'
import { toViolation } from './types'

function pushPageDrafts(drafts: ViolationDraft[], pages: Array<{ url: string, pageType: string }>, message: string): void {
  for (const page of pages)
    drafts.push({ page, message })
}

function displayValue(value: string): string {
  const normalized = value.trim()
  return normalized === '' ? '(empty)' : normalized
}

const CROSS_PAGE_RUNTIME_PARAM_SCHEMAS: Readonly<Partial<Record<string, z.ZodTypeAny>>> = {
  duplicate_fingerprint_across_pages: z.object({ minWords: NON_NEGATIVE_NUMBER_SCHEMA }),
}

export const CROSS_PAGE_EVALUATORS: Readonly<Record<string, CrossPageRuntimeEvaluator>> = {
  duplicate_title_across_pages: (context, rule) => {
    const drafts: ViolationDraft[] = []
    for (const pages of context.byTitle.values()) {
      if (pages.length < 2)
        continue
      pushPageDrafts(drafts, pages, 'Duplicate title within the current check scope')
    }
    return drafts
  },
  duplicate_description_across_pages: (context, rule) => {
    const drafts: ViolationDraft[] = []
    for (const pages of context.byDescription.values()) {
      if (pages.length < 2)
        continue
      pushPageDrafts(drafts, pages, 'Duplicate description within the current check scope')
    }
    return drafts
  },
  duplicate_fingerprint_across_pages: (context, rule) => {
    const minWords = requiredNumberParam(rule, 'minWords')
    const drafts: ViolationDraft[] = []
    for (const pages of context.byFingerprint.values()) {
      const candidates = pages.filter(page => page.wordCount >= minWords)
      if (candidates.length < 2)
        continue
      pushPageDrafts(drafts, candidates, 'Main content is highly duplicate across other pages')
    }
    return drafts
  },
  hreflang_code_valid: (context, rule) => {
    const drafts: ViolationDraft[] = []
    for (const { page } of context.pageResults) {
      if (page.hreflangEntries.length === 0)
        continue
      for (const entry of page.hreflangEntries) {
        const lang = entry.hreflang.trim()
        if (!isValidHreflangCode(lang))
          drafts.push({ page, message: `Invalid hreflang syntax: ${displayValue(lang)}` })
      }
    }
    return drafts
  },
  hreflang_href_absolute: (context, rule) => {
    const drafts: ViolationDraft[] = []
    for (const { page } of context.pageResults) {
      if (page.hreflangEntries.length === 0)
        continue
      for (const entry of page.hreflangEntries) {
        const href = entry.href.trim()
        if (!isAbsoluteHttpUrl(href))
          drafts.push({ page, message: `hreflang href is not an absolute URL: ${displayValue(href)}` })
      }
    }
    return drafts
  },
  hreflang_has_self: (context, rule) => {
    const drafts: ViolationDraft[] = []
    for (const { page } of context.pageResults) {
      if (page.hreflangEntries.length === 0)
        continue

      const selfKey = normalizeComparableUrl(page.url)
      if (!selfKey)
        continue

      let hasSelf = false
      for (const entry of page.hreflangEntries) {
        const hrefKey = normalizeComparableUrl(entry.href.trim())
        if (hrefKey && hrefKey === selfKey) {
          hasSelf = true
          break
        }
      }

      if (!hasSelf)
        drafts.push({ page, message: 'hreflang is missing a self-reference' })
    }
    return drafts
  },
  hreflang_covers_canonical: (context, rule) => {
    const drafts: ViolationDraft[] = []
    for (const { page } of context.pageResults) {
      if (page.hreflangEntries.length === 0)
        continue

      const canonicalKey = normalizeComparableUrl(page.canonical)
      if (!canonicalKey)
        continue

      const hrefKeys = new Set<string>()
      for (const entry of page.hreflangEntries) {
        const hrefKey = normalizeComparableUrl(entry.href.trim())
        if (hrefKey)
          hrefKeys.add(hrefKey)
      }

      if (hrefKeys.size > 0 && !hrefKeys.has(canonicalKey))
        drafts.push({ page, message: 'hreflang does not cover the canonical URL' })
    }
    return drafts
  },
  internal_links_target_healthy: (context, rule) => {
    const drafts: ViolationDraft[] = []
    for (const { page } of context.pageResults) {
      for (const link of page.internalLinks) {
        const target = context.byUrlKey.get(normalizeComparableUrl(link))
        if (!target)
          continue
        if (target.statusCode >= 400 || target.statusCode === 0)
          drafts.push({ page, message: `Anomalous internal link target: ${link}` })
      }
    }
    return drafts
  },
  canonical_query_converges_on_param_page: (context, rule) => {
    const drafts: ViolationDraft[] = []
    for (const { page } of context.pageResults) {
      if (page.indexable && hasNonPageQueryParams(page.queryParamKeys) && hasQueryParams(page.canonical)) {
        drafts.push({
          page,
          message: 'Parameterized page canonical is recommended to converge to the parameter-free main address',
        })
      }
    }
    return drafts
  },
  host_mode_consistent: (context, rule) => {
    const drafts: ViolationDraft[] = []
    for (const item of context.byApexHost.values()) {
      if (item.modes.size < 2)
        continue
      pushPageDrafts(drafts, item.pages, 'Mixing www and non-www versions within the same site')
    }
    return drafts
  },
  protocol_consistent_for_path: (context, rule) => {
    const drafts: ViolationDraft[] = []
    for (const item of context.byNormalizedWithoutProtocol.values()) {
      if (item.protocols.size < 2)
        continue
      pushPageDrafts(drafts, item.pages, 'Mixing HTTP and HTTPS protocols for the same path')
    }
    return drafts
  },
}

export function hasCrossPageEvaluator(evaluator: string): boolean {
  return evaluator in CROSS_PAGE_EVALUATORS
}

export function getCrossPageRuntimeParamSchema(evaluator: string): z.ZodTypeAny | null {
  return CROSS_PAGE_RUNTIME_PARAM_SCHEMAS[evaluator] ?? null
}

export function runCrossPageRuntimeRules(
  context: CrossPageRuleContext,
  rules: RuntimeRule[],
): ReturnType<typeof toViolation>[] {
  const violations: ReturnType<typeof toViolation>[] = []

  for (const rule of rules) {
    const evaluator = CROSS_PAGE_EVALUATORS[rule.runtime.evaluator]
    if (!evaluator)
      continue
    const drafts = evaluator(context, rule)
    for (const draft of drafts)
      violations.push(toViolation(rule, draft))
  }

  return violations
}
