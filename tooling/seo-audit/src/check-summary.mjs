export function summarizeViolationDimensions(violations) {
  const byDimension = {
    contract: 0,
    canonical: 0,
    schema: 0,
    render: 0,
    gate: 0,
    other: 0,
  }

  const byRule = {}
  for (const item of violations) {
    const ruleId = String(item.ruleId || '')
    const dimension = ruleId.includes('CONTRACT')
      ? 'contract'
      : ruleId.includes('CANONICAL')
        ? 'canonical'
        : ruleId.includes('SCHEMA')
          ? 'schema'
          : ruleId.includes('RENDER')
            ? 'render'
            : ruleId.includes('GATE')
                ? 'gate'
                : 'other'
    byDimension[dimension] += 1
    byRule[ruleId] = (byRule[ruleId] || 0) + 1
  }

  const topRules = Object.entries(byRule)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([ruleId, count]) => ({ ruleId, count }))

  return { byDimension, topRules }
}
