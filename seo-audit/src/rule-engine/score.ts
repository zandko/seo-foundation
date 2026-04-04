import { clamp, countBy, round } from 'lodash-es'
import type { CheckPageRecord, ScoreSummary, Violation } from '../shared/types'
import { nonEmpty } from './helpers'
import type { PageEvaluationResult } from './types'
import { CONTENT_MIN_WORD_COUNT } from './config'
import {
  PAGE_SIGNAL_PENALTIES,
  RULE_SCORE_PENALTIES,
  SCORE_BASE,
  VIOLATION_PENALTIES,
} from './score-config'

function clampScore(value: number): number {
  return round(clamp(value, 0, 100))
}

function scorePage(page: CheckPageRecord, violations: Violation[]): { seoScore: number, aiReadinessScore: number } {
  let seoScore = SCORE_BASE
  let aiReadinessScore = SCORE_BASE

  const byRule = new Set(violations.map(item => item.ruleId))
  const p0Count = violations.filter(item => item.severity === 'P0').length
  const p1Count = violations.filter(item => item.severity === 'P1').length

  seoScore -= p0Count * VIOLATION_PENALTIES.seo.p0
  seoScore -= p1Count * VIOLATION_PENALTIES.seo.p1
  aiReadinessScore -= p0Count * VIOLATION_PENALTIES.ai.p0
  aiReadinessScore -= p1Count * VIOLATION_PENALTIES.ai.p1

  if (!nonEmpty(page.title))
    aiReadinessScore -= PAGE_SIGNAL_PENALTIES.aiMissingTitle
  if (!nonEmpty(page.description))
    aiReadinessScore -= PAGE_SIGNAL_PENALTIES.aiMissingDescription
  if (page.wordCount < CONTENT_MIN_WORD_COUNT) {
    seoScore -= PAGE_SIGNAL_PENALTIES.lowWordCountSeo
    aiReadinessScore -= PAGE_SIGNAL_PENALTIES.lowWordCountAi
  }
  if (!nonEmpty(page.ogTitle) || !nonEmpty(page.ogDescription))
    aiReadinessScore -= PAGE_SIGNAL_PENALTIES.aiMissingOgTitleOrDescription
  if (!nonEmpty(page.ogImage))
    aiReadinessScore -= PAGE_SIGNAL_PENALTIES.aiMissingOgImage
  if (!nonEmpty(page.twitterCard))
    aiReadinessScore -= PAGE_SIGNAL_PENALTIES.aiMissingTwitterCard
  if (page.h1Count === 0)
    seoScore -= PAGE_SIGNAL_PENALTIES.missingH1
  if (page.h1Count > 1)
    seoScore -= PAGE_SIGNAL_PENALTIES.multipleH1

  const imageCount = page.imageCount
  if (imageCount > 0) {
    const missingAlt = page.imageMissingAltCount
    const ratio = missingAlt / imageCount
    if (ratio >= 0.5)
      seoScore -= PAGE_SIGNAL_PENALTIES.imageAltMissingHighRatio
    else if (ratio >= 0.2)
      seoScore -= PAGE_SIGNAL_PENALTIES.imageAltMissingMediumRatio
  }

  if (page.jsonldParseErrorCount > 0)
    aiReadinessScore -= PAGE_SIGNAL_PENALTIES.aiJsonLdParseError

  for (const item of RULE_SCORE_PENALTIES) {
    if (!item.rules.some(ruleId => byRule.has(ruleId)))
      continue
    if (item.seo)
      seoScore -= item.seo
    if (item.ai)
      aiReadinessScore -= item.ai
  }

  return {
    seoScore: clampScore(seoScore),
    aiReadinessScore: clampScore(aiReadinessScore),
  }
}

export function buildScoreSummary(pageResults: PageEvaluationResult[]): ScoreSummary {
  if (pageResults.length === 0) {
    return {
      seoScoreAvg: 100,
      aiReadinessScoreAvg: 100,
      pages: [],
    }
  }

  const pages = pageResults.map(({ page, violations }) => ({
    url: page.url,
    pageType: page.pageType,
    ...scorePage(page, violations),
  }))
  const seoScoreAvg = pages.reduce((sum, item) => sum + item.seoScore, 0) / pages.length
  const aiReadinessScoreAvg = pages.reduce((sum, item) => sum + item.aiReadinessScore, 0) / pages.length

  return {
    seoScoreAvg: clampScore(seoScoreAvg),
    aiReadinessScoreAvg: clampScore(aiReadinessScoreAvg),
    pages,
  }
}

export function counter(violations: Violation[]): { p0: number, p1: number, blocking: number } {
  const counts = countBy(violations, item => item.severity)
  const p0 = counts.P0 || 0
  const p1 = counts.P1 || 0
  return { p0, p1, blocking: p0 }
}
