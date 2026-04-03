function dimensionFromRuleId(ruleId) {
  if (ruleId.includes('CONTRACT'))
    return 'contract'
  if (ruleId.includes('INDEX'))
    return 'index'
  if (ruleId.includes('CANONICAL'))
    return 'canonical'
  if (ruleId.includes('SCHEMA'))
    return 'schema'
  if (ruleId.includes('SOCIAL'))
    return 'social'
  if (ruleId.includes('CONTENT'))
    return 'content'
  if (ruleId.includes('MEDIA'))
    return 'media'
  if (ruleId.includes('I18N'))
    return 'i18n'
  if (ruleId.includes('CWV'))
    return 'cwv'
  if (ruleId.includes('REDIRECT'))
    return 'redirect'
  if (ruleId.includes('NORMALIZE'))
    return 'normalize'
  if (ruleId.includes('HOST'))
    return 'host'
  if (ruleId.includes('RENDER'))
    return 'render'
  if (ruleId.includes('GATE'))
    return 'gate'
  return 'other'
}

export function summarizeViolationDimensions(violations) {
  const byDimension = {
    contract: 0,
    index: 0,
    canonical: 0,
    schema: 0,
    social: 0,
    content: 0,
    media: 0,
    i18n: 0,
    cwv: 0,
    redirect: 0,
    normalize: 0,
    host: 0,
    render: 0,
    gate: 0,
    other: 0,
  }

  const byRule = {}
  for (const item of violations) {
    const ruleId = String(item.ruleId || '')
    const dimension = dimensionFromRuleId(ruleId)
    byDimension[dimension] += 1
    byRule[ruleId] = (byRule[ruleId] || 0) + 1
  }

  const topRules = Object.entries(byRule)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([ruleId, count]) => ({ ruleId, count }))

  return { byDimension, topRules }
}
