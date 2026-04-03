import fs from 'node:fs'

const VALID_PAGE_TYPES = new Set(['pdp', 'plp', 'brand', 'campaign', 'content', 'generic'])
const PAGE_SCHEMA_TYPES = {
  pdp: ['Product'],
  plp: ['CollectionPage', 'BreadcrumbList'],
  brand: ['WebPage', 'BreadcrumbList'],
  campaign: ['WebPage'],
  content: ['Article', 'BlogPosting', 'BreadcrumbList'],
}

function nonEmpty(value) {
  return typeof value === 'string' && value.trim().length > 0
}

function isAbsoluteUrl(value = '') {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  }
  catch {
    return false
  }
}

function hasTrackingParams(value = '') {
  try {
    const url = new URL(value)
    const keys = [...url.searchParams.keys()].map(item => item.toLowerCase())
    return keys.some(key => key.startsWith('utm_') || key === 'spm' || key === 'from')
  }
  catch {
    return false
  }
}

function hasRobotsConflict(value = '') {
  const tokens = String(value)
    .toLowerCase()
    .split(',')
    .map(item => item.trim())
    .filter(Boolean)
  return tokens.includes('index') && tokens.includes('noindex')
}

function normalizeSchema(input) {
  if (!input)
    return []
  return Array.isArray(input) ? input : [input]
}

function schemaTypes(schemaList) {
  return new Set(
    schemaList
      .map(item => String(item?.['@type'] || '').trim())
      .filter(Boolean),
  )
}

function createViolation(ruleId, severity, message, page) {
  return {
    ruleId,
    severity,
    blocking: severity === 'P0',
    url: page.url || '(unknown)',
    pageType: page.pageType || 'generic',
    message,
  }
}

function validatePage(page) {
  const indexable = page.indexable !== false
  const pageType = page.pageType || 'generic'
  const schemaList = normalizeSchema(page.schema)
  const violations = []

  if (!VALID_PAGE_TYPES.has(pageType)) {
    violations.push(createViolation('SEO-CONTRACT-005', 'P0', `非法 pageType: ${pageType}`, page))
  }

  if (!nonEmpty(page.title)) {
    violations.push(createViolation('SEO-CONTRACT-001', 'P0', 'title 为空', page))
  }

  if (!nonEmpty(page.canonical)) {
    violations.push(createViolation('SEO-CONTRACT-002', 'P0', 'canonical 为空', page))
  }
  else if (!isAbsoluteUrl(page.canonical)) {
    violations.push(createViolation('SEO-CANONICAL-001', 'P0', 'canonical 必须是绝对 URL', page))
  }
  else if (hasTrackingParams(page.canonical)) {
    violations.push(createViolation('SEO-CANONICAL-002', 'P1', 'canonical 不应包含追踪参数', page))
  }

  if (indexable && !nonEmpty(page.description)) {
    violations.push(createViolation('SEO-CONTRACT-003', 'P0', '索引页 description 为空', page))
  }

  if (hasRobotsConflict(page.robots || '')) {
    violations.push(createViolation('SEO-CONTRACT-004', 'P0', 'robots 指令冲突', page))
  }

  if (indexable && pageType !== 'generic' && schemaList.length === 0) {
    violations.push(createViolation('SEO-SCHEMA-001', 'P1', `${pageType} 缺少 schema`, page))
  }

  for (let i = 0; i < schemaList.length; i += 1) {
    const schema = schemaList[i]
    if (!nonEmpty(schema?.['@context']) || !nonEmpty(schema?.['@type'])) {
      violations.push(createViolation('SEO-SCHEMA-002', 'P0', `第 ${i + 1} 条 schema 缺少 @context/@type`, page))
    }
    else if (String(schema['@context']).trim() !== 'https://schema.org') {
      violations.push(createViolation('SEO-SCHEMA-004', 'P0', `第 ${i + 1} 条 schema 的 @context 必须为 https://schema.org`, page))
    }
  }

  const expectedTypes = PAGE_SCHEMA_TYPES[pageType] || []
  if (indexable && expectedTypes.length > 0 && schemaList.length > 0) {
    const actualTypes = schemaTypes(schemaList)
    const missing = expectedTypes.filter(type => !actualTypes.has(type))
    if (missing.length > 0) {
      violations.push(createViolation('SEO-SCHEMA-005', 'P1', `${pageType} 缺少预期 schema 类型: ${missing.join(', ')}`, page))
    }
  }

  if (String(page.renderMode || '').toLowerCase() === 'csr-only') {
    violations.push(createViolation('SEO-RENDER-001', 'P0', 'SEO 关键标签不能仅 CSR 注入', page))
  }

  return violations
}

function counter(violations) {
  let p0 = 0
  let p1 = 0
  for (const item of violations) {
    if (item.severity === 'P0')
      p0 += 1
    if (item.severity === 'P1')
      p1 += 1
  }
  return { p0, p1, blocking: p0 }
}

export function evaluatePages(pages, { minPassRate = 0.995 } = {}) {
  if (!Array.isArray(pages)) {
    throw new Error('input must be JSON array')
  }

  const pageResults = pages.map(page => ({ page, violations: validatePage(page) }))
  const violations = pageResults.flatMap(item => item.violations)
  const counts = counter(violations)
  const passed = pageResults.filter(item => item.violations.length === 0).length
  const checked = pages.length
  const passRate = checked === 0 ? 1 : passed / checked
  const passedGate = counts.blocking === 0 && passRate >= minPassRate

  return {
    checked,
    passed,
    passRate,
    p0Count: counts.p0,
    p1Count: counts.p1,
    blockingCount: counts.blocking,
    minPassRate,
    passedGate,
    violations,
  }
}

export function loadJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'))
}
