import { clamp, countBy, round } from 'lodash-es'
import type { RuntimeRule } from './types'
import type { CheckPageRecord, ScoreSummary, Violation } from '../shared/types'

function clampScore(value: number): number {
  return round(clamp(value, 0, 100))
}

interface RuleScorePenalty {
  seoPenalty: number
}

export interface SeverityPenalties {
  p0: number
  p1: number
  p2: number
}

function toRuleScorePenaltyMap(runtimeRules: RuntimeRule[]): Map<string, RuleScorePenalty> {
  const penalties = new Map<string, RuleScorePenalty>()

  for (const rule of runtimeRules) {
    const seoPenalty = rule.scoring?.seoPenalty ?? 0
    if (seoPenalty <= 0)
      continue
    penalties.set(rule.id, { seoPenalty })
  }

  return penalties
}

function scorePage(
  violations: Violation[],
  ruleScorePenaltyMap: Map<string, RuleScorePenalty>,
  scoreBase: number,
  severityPenalties: SeverityPenalties,
): { seoScore: number } {
  let seoScore = scoreBase

  const byRule = new Set(violations.map(item => item.ruleId))
  const p0Count = violations.filter(item => item.severity === 'P0').length
  const p1Count = violations.filter(item => item.severity === 'P1').length
  const p2Count = violations.filter(item => item.severity === 'P2').length

  seoScore -= p0Count * severityPenalties.p0
  seoScore -= p1Count * severityPenalties.p1
  seoScore -= p2Count * severityPenalties.p2

  for (const ruleId of byRule) {
    const rulePenalty = ruleScorePenaltyMap.get(ruleId)
    if (!rulePenalty)
      continue
    seoScore -= rulePenalty.seoPenalty
  }

  return {
    seoScore: clampScore(seoScore),
  }
}

function toOrigin(url: string): string {
  try {
    return new URL(url).origin
  }
  catch {
    return ''
  }
}

function groupViolationsByUrl(violations: Violation[]): Map<string, Violation[]> {
  const grouped = new Map<string, Violation[]>()
  for (const violation of violations) {
    const list = grouped.get(violation.url)
    if (list)
      list.push(violation)
    else
      grouped.set(violation.url, [violation])
  }
  return grouped
}

function collectPageViolations(
  page: CheckPageRecord,
  byUrl: Map<string, Violation[]>,
): Violation[] {
  const exact = byUrl.get(page.url) ?? []
  return exact
}

function totalPenalty(
  violations: Violation[],
  ruleScorePenaltyMap: Map<string, RuleScorePenalty>,
  severityPenalties: SeverityPenalties,
): number {
  const byRule = new Set(violations.map(item => item.ruleId))
  const p0Count = violations.filter(item => item.severity === 'P0').length
  const p1Count = violations.filter(item => item.severity === 'P1').length
  const p2Count = violations.filter(item => item.severity === 'P2').length

  let penalty = (p0Count * severityPenalties.p0) + (p1Count * severityPenalties.p1) + (p2Count * severityPenalties.p2)
  for (const ruleId of byRule) {
    const rulePenalty = ruleScorePenaltyMap.get(ruleId)
    if (!rulePenalty)
      continue
    penalty += rulePenalty.seoPenalty
  }
  return penalty
}

export function buildScoreSummary(
  pages: CheckPageRecord[],
  violations: Violation[],
  runtimeRules: RuntimeRule[] = [],
  scoreBase: number,
  severityPenalties: SeverityPenalties,
): ScoreSummary {
  if (pages.length === 0) {
    return {
      seoScoreAvg: scoreBase,
      pages: [],
    }
  }

  const ruleScorePenaltyMap = toRuleScorePenaltyMap(runtimeRules)
  const byUrl = groupViolationsByUrl(violations)
  const hostByOrigin = new Map<string, Violation[]>()
  const pageCountByOrigin = new Map<string, number>()

  for (const page of pages) {
    const origin = toOrigin(page.url)
    if (!origin)
      continue
    pageCountByOrigin.set(origin, (pageCountByOrigin.get(origin) ?? 0) + 1)
  }

  for (const violation of violations) {
    if (violation.pageType !== 'site')
      continue
    const origin = toOrigin(violation.url)
    if (!origin)
      continue
    const list = hostByOrigin.get(origin)
    if (list)
      list.push(violation)
    else
      hostByOrigin.set(origin, [violation])
  }

  const scorePages = pages.map((page) => {
    const pageViolations = collectPageViolations(page, byUrl)
    const origin = toOrigin(page.url)
    const hostViolations = origin ? (hostByOrigin.get(origin) ?? []) : []
    const pageCountOfOrigin = origin ? (pageCountByOrigin.get(origin) ?? 0) : 0
    const hostPenaltyShare = (hostViolations.length > 0 && pageCountOfOrigin > 0)
      ? (totalPenalty(hostViolations, ruleScorePenaltyMap, severityPenalties) / pageCountOfOrigin)
      : 0
    const pageScore = scorePage(pageViolations, ruleScorePenaltyMap, scoreBase, severityPenalties).seoScore
    return {
      url: page.url,
      pageType: page.pageType,
      seoScore: clampScore(pageScore - hostPenaltyShare),
    }
  })
  const seoScoreAvg = scorePages.reduce((sum, item) => sum + item.seoScore, 0) / scorePages.length

  return {
    seoScoreAvg: clampScore(seoScoreAvg),
    pages: scorePages,
  }
}

export function counter(violations: Violation[]): { p0: number, p1: number, p2: number, blocking: number } {
  const counts = countBy(violations, item => item.severity)
  const p0 = counts.P0 ?? 0
  const p1 = counts.P1 ?? 0
  const p2 = counts.P2 ?? 0
  const blocking = violations.filter(item => item.blocking).length
  return { p0, p1, p2, blocking }
}
