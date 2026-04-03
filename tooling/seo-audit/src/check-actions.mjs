import { RULE_FIX } from './check-constants.mjs'

export function renderCheckActionsMarkdown(report) {
  const lines = [
    '# SEO Audit Actions',
    '',
    `- Checked: ${report.checked}`,
    `- Passed: ${report.passed}`,
    `- Pass Rate: ${(report.passRate * 100).toFixed(2)}%`,
    `- P0: ${report.p0Count}`,
    `- P1: ${report.p1Count}`,
    `- Result: ${report.passedGate ? 'PASS' : 'FAIL'}`,
    `- SEO Score: ${report?.scores?.seoScoreAvg ?? 0}`,
    `- AI Readiness Score: ${report?.scores?.aiReadinessScoreAvg ?? 0}`,
    '',
    '## 维度分布',
    '',
  ]

  for (const [dimension, count] of Object.entries(report.dimensionSummary.byDimension)) {
    lines.push(`- ${dimension}: ${count}`)
  }

  lines.push('', '## 规则 Top', '')
  for (const item of report.dimensionSummary.topRules) {
    lines.push(`- ${item.ruleId}: ${item.count}`)
  }

  lines.push('', '## URL 级修复建议', '')
  if (report.violations.length === 0) {
    lines.push('- 无违规，无需修复。')
    return `${lines.join('\n')}\n`
  }

  const grouped = new Map()
  for (const item of report.violations) {
    const key = String(item.url || '(unknown)')
    if (!grouped.has(key))
      grouped.set(key, [])
    grouped.get(key).push(item)
  }

  for (const [url, items] of grouped.entries()) {
    lines.push(`### ${url}`)
    const uniqueRules = [...new Set(items.map(i => i.ruleId))]
    for (const ruleId of uniqueRules) {
      lines.push(`- ${ruleId}: ${RULE_FIX[ruleId] || '按规则手册修复该项。'}`)
    }
    lines.push('')
  }

  return `${lines.join('\n')}\n`
}
