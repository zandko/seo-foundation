import { createBulletList, createHeading } from '../../shared/markdown'
import type { ActionPlanContext } from '../types'
import type { Content } from 'mdast'

export function renderSummarySection(context: ActionPlanContext): Content[] {
  const { report } = context.input
  const summaryItems = [
    `Checked: ${report.checked}`,
    `Passed: ${report.passed}`,
    `Pass Rate: ${(report.passRate * 100).toFixed(2)}%`,
    `P0: ${report.p0Count}`,
    `P1: ${report.p1Count}`,
    `Result: ${report.passedGate ? 'PASS' : 'FAIL'}`,
    `SEO Score: ${report.scores.seoScoreAvg}`,
    `AI Readiness Score: ${report.scores.aiReadinessScoreAvg}`,
  ]
  const dimensionItems = Object.entries(context.dimensionSummary.byDimension)
    .map(([dimension, count]) => `${dimension}: ${count}`)

  return [
    createHeading(1, 'SEO Audit Actions'),
    createBulletList(summaryItems),
    createHeading(2, 'Dimension Distribution'),
    createBulletList(dimensionItems),
  ]
}
