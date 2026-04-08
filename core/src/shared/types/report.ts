import type { DimensionKey, Severity } from './base'

export interface Violation {
  ruleId: string
  severity: Severity
  blocking: boolean
  url: string
  pageType: string
  message: string
}

export interface ScorePage {
  url: string
  pageType: string
  seoScore: number
  aiReadinessScore: number
}

export interface ScoreSummary {
  seoScoreAvg: number
  aiReadinessScoreAvg: number
  pages: ScorePage[]
}

export interface TopRule {
  ruleId: string
  count: number
}

export interface DimensionSummary {
  byDimension: Record<DimensionKey, number>
  topRules: TopRule[]
}

export interface CrawlSummary {
  total: number
  fetched: number
  failed: number
  non200: number
}

export interface SeoReport {
  checked: number
  passed: number
  passRate: number
  p0Count: number
  p1Count: number
  blockingCount: number
  minPassRate: number
  passedGate: boolean
  violations: Violation[]
  scores: ScoreSummary
  crawlSummary?: CrawlSummary
  dimensionSummary?: DimensionSummary
}

export interface RuleStat {
  ruleId: string
  severity: Severity
  count: number
  urls: Set<string>
  sample: Violation
}
