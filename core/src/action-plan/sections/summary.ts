import { createBulletList, createHeading } from '../../shared/markdown'
import type { ActionPlanContext } from '../types'
import type { Content } from 'mdast'

export function renderSummarySection(context: ActionPlanContext): Content[] {
  const { report } = context.input
  
  const status = report.passedGate ? 'PASS' : 'FAIL'
  const metrics = [
    `Result: ${status} (Score: ${report.scores.seoScoreAvg})`,
    `Issues: ${report.p0Count} P0, ${report.p1Count} P1, ${report.p2Count} P2`,
    `Coverage: ${report.checked} pages checked (${(report.passRate * 100).toFixed(1)}% pass)`,
  ]

  const dimensionSummary = Object.entries(context.dimensionSummary.byDimension)
    .filter(([, count]) => (count as number) > 0)
    .map(([dimension, count]) => `${dimension}: ${count}`)
    .join(' | ')

  const nodes: Content[] = [
    createHeading(1, 'SEO Audit Checklist'),
    createBulletList(metrics),
  ]

  if (dimensionSummary) {
    nodes.push(createHeading(3, 'Distribution'))
    nodes.push(createBulletList([dimensionSummary]))
  }

  return nodes
}
