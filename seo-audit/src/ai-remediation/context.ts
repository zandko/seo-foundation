import { uniqBy } from 'lodash-es'
import type { CheckPageRecord, SeoReport, Severity, Violation } from '../shared/types'
import { groupViolationsByRuleSorted } from '../shared/violation-groups'

interface RuleSample {
  url: string
  message: string
}

interface CompactPage {
  url: string
  pageType: string
  indexable: boolean
  title: string
  description: string
  canonical: string
  robots: string
  xRobotsTag: string
  h1Count: number
  wordCount: number
  jsonldTypes: string[]
  microdataTypes: string[]
  imageCount: number
  imageMissingDimensionsCount: number
  ogTitle: string
  ogDescription: string
  twitterCard: string
  responseTimeMs: number
  headBlockingScriptCount: number
}

export interface RuleContext {
  ruleId: string
  severity: Severity
  count: number
  samplePages: Array<RuleSample & { page: Partial<CompactPage> }>
}

interface RuleBucket {
  ruleId: string
  severity: Severity
  count: number
  samplesByUrl: Map<string, RuleSample>
}

function compactPage(page?: CheckPageRecord): Partial<CompactPage> {
  if (!page)
    return {}

  return {
    url: page.url,
    pageType: page.pageType,
    indexable: page.indexable,
    title: page.title,
    description: page.description,
    canonical: page.canonical,
    robots: page.robots,
    xRobotsTag: page.xRobotsTag,
    h1Count: page.h1Count,
    wordCount: page.wordCount,
    jsonldTypes: page.jsonldTypes,
    microdataTypes: page.microdataTypes,
    imageCount: page.imageCount,
    imageMissingDimensionsCount: page.imageMissingDimensionsCount,
    ogTitle: page.ogTitle,
    ogDescription: page.ogDescription,
    twitterCard: page.twitterCard,
    responseTimeMs: page.responseTimeMs,
    headBlockingScriptCount: page.headBlockingScriptCount,
  }
}

function collectRuleBuckets(violations: Violation[]): RuleBucket[] {
  const buckets = groupViolationsByRuleSorted(violations)
    .map((group) => {
      const uniqueByUrl = uniqBy(group.violations, item => item.url)
      const samplesByUrl = new Map<string, RuleSample>(
        uniqueByUrl.map(item => ([
          item.url,
          {
            url: item.url,
            message: item.message,
          },
        ])),
      )

      return {
        ruleId: group.ruleId,
        severity: group.severity,
        count: group.count,
        samplesByUrl,
      }
    })

  return buckets
}

export function buildRuleContext(report: SeoReport, pages: CheckPageRecord[] = []): RuleContext[] {
  const pagesByUrl = new Map<string, CheckPageRecord>(
    pages.map(page => [page.url, page]),
  )

  const buckets = collectRuleBuckets(report.violations)
  return buckets.map((bucket) => {
    const samplePages = [...bucket.samplesByUrl.values()].map(sample => ({
      ...sample,
      page: compactPage(pagesByUrl.get(sample.url)),
    }))

    return {
      ruleId: bucket.ruleId,
      severity: bucket.severity,
      count: bucket.count,
      samplePages,
    }
  })
}
