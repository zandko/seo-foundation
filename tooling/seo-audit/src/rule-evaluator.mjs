import fs from 'node:fs'

const VALID_PAGE_TYPES = new Set(['pdp', 'plp', 'brand', 'campaign', 'content', 'generic'])
const PAGE_SCHEMA_TYPES = {
  pdp: ['Product'],
  plp: ['CollectionPage', 'BreadcrumbList'],
  brand: ['WebPage', 'BreadcrumbList'],
  campaign: ['WebPage'],
  content: ['Article', 'BlogPosting', 'BreadcrumbList'],
}
const PAGE_JSONLD_EXPECTED_TYPES = {
  pdp: ['product'],
  plp: ['collectionpage', 'itemlist', 'breadcrumblist'],
  brand: ['brand', 'organization', 'webpage', 'breadcrumblist'],
  campaign: ['webpage'],
  content: ['article', 'blogposting', 'breadcrumblist'],
  generic: ['webpage'],
}
const PAGE_JSONLD_CORE_KEYS = {
  pdp: ['name', 'description', 'image', 'offers.price', 'offers.priceCurrency', 'offers.availability'],
  plp: ['name', 'description', 'url'],
  brand: ['name', 'description', 'url'],
  campaign: ['name', 'description', 'url'],
  content: ['headline', 'description', 'datePublished', 'url'],
  generic: ['name', 'description', 'url'],
}
const PAGE_QUERY_KEYS = new Set(['page', 'p', 'pageindex', 'page_no'])

function nonEmpty(value) {
  return typeof value === 'string' && value.trim().length > 0
}

function normalizeUrlForCompare(value = '') {
  try {
    const url = new URL(value)
    const path = (url.pathname || '/').replace(/\/+$/, '') || '/'
    return `${url.protocol}//${url.host}${path}`.toLowerCase()
  }
  catch {
    return ''
  }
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

function isHtmlContentType(value = '') {
  const contentType = String(value || '').toLowerCase()
  return contentType.includes('text/html') || contentType.includes('application/xhtml+xml')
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

function robotsTokens(value = '') {
  return String(value)
    .toLowerCase()
    .split(/[\s,]+/)
    .map(item => item.trim())
    .filter(Boolean)
}

function hasNoindex(value = '') {
  return robotsTokens(value).includes('noindex')
}

function hasRobotsConflict(value = '') {
  const tokens = robotsTokens(value)
  return tokens.includes('index') && tokens.includes('noindex')
}

function normalizeSchema(input) {
  if (!input)
    return []
  return Array.isArray(input) ? input : [input]
}

function schemaTypes(schemaList) {
  const types = new Set()
  const walk = (node) => {
    if (!node)
      return
    if (Array.isArray(node)) {
      node.forEach(walk)
      return
    }
    if (typeof node !== 'object')
      return

    const typeValue = node['@type']
    if (typeof typeValue === 'string' && typeValue.trim())
      types.add(typeValue.trim())
    if (Array.isArray(typeValue)) {
      typeValue
        .map(item => String(item || '').trim())
        .filter(Boolean)
        .forEach(item => types.add(item))
    }
    Object.values(node).forEach(walk)
  }
  walk(schemaList)
  return types
}

function lowerSet(items) {
  return new Set((Array.isArray(items) ? items : []).map(item => String(item || '').toLowerCase()))
}

function collectJsonLdEntities(schemaList) {
  const entities = []
  const walk = (node) => {
    if (!node)
      return
    if (Array.isArray(node)) {
      node.forEach(walk)
      return
    }
    if (typeof node !== 'object')
      return
    if (node['@type'] || node['@id'])
      entities.push(node)
    Object.values(node).forEach(walk)
  }
  walk(schemaList)
  return entities
}

function entityTypesLower(entity) {
  const typeValue = entity?.['@type']
  if (typeof typeValue === 'string')
    return [typeValue.toLowerCase()]
  if (Array.isArray(typeValue))
    return typeValue.map(item => String(item || '').toLowerCase()).filter(Boolean)
  return []
}

function choosePrimaryEntity(entities, pageType) {
  if (!Array.isArray(entities) || entities.length === 0)
    return {}

  const expected = PAGE_JSONLD_EXPECTED_TYPES[pageType] || PAGE_JSONLD_EXPECTED_TYPES.generic
  for (const entity of entities) {
    const types = entityTypesLower(entity)
    if (types.some(type => expected.some(expect => type.includes(expect))))
      return entity
  }
  return entities[0]
}

function jsonldKeyExists(entity, path) {
  const parts = String(path || '')
    .split('.')
    .map(item => item.trim())
    .filter(Boolean)
  if (parts.length === 0)
    return false

  const walk = (node, index) => {
    if (index >= parts.length) {
      if (node === null || node === undefined)
        return false
      if (typeof node === 'string')
        return nonEmpty(node)
      if (Array.isArray(node))
        return node.length > 0
      if (typeof node === 'object')
        return Object.keys(node).length > 0
      return true
    }

    if (Array.isArray(node)) {
      if (node.length === 0)
        return false
      return node.some(item => walk(item, index))
    }

    if (!node || typeof node !== 'object')
      return false

    const targetKey = parts[index].toLowerCase()
    const key = Object.keys(node).find(item => String(item).toLowerCase() === targetKey)
    if (!key)
      return false
    return walk(node[key], index + 1)
  }

  return walk(entity, 0)
}

function missingJsonLdCoreKeys(entity, pageType) {
  const expected = PAGE_JSONLD_CORE_KEYS[pageType] || PAGE_JSONLD_CORE_KEYS.generic
  if (!entity || typeof entity !== 'object' || Array.isArray(entity))
    return expected
  return expected.filter(key => !jsonldKeyExists(entity, key))
}

function isValidHreflangCode(value = '') {
  const code = String(value || '').trim().toLowerCase()
  if (!code)
    return false
  if (code === 'x-default')
    return true
  return /^[a-z]{2,3}(-[a-z]{2})?$/.test(code)
}

function normalizedKey(url = '') {
  return normalizeUrlForCompare(url)
}

function urlProtocol(url = '') {
  try {
    return new URL(url).protocol.toLowerCase()
  }
  catch {
    return ''
  }
}

function urlHost(url = '') {
  try {
    return new URL(url).host.toLowerCase()
  }
  catch {
    return ''
  }
}

function apexHost(host = '') {
  return String(host || '').replace(/^www\./, '')
}

function normalizeWithoutProtocol(url = '') {
  try {
    const parsed = new URL(url)
    const host = parsed.host.toLowerCase().replace(/^www\./, '')
    const path = (parsed.pathname || '/').replace(/\/+$/, '') || '/'
    const search = parsed.search || ''
    return `${host}${path}${search}`.toLowerCase()
  }
  catch {
    return ''
  }
}

function hasCanonicalQuery(value = '') {
  try {
    const url = new URL(value)
    return [...url.searchParams.keys()].length > 0
  }
  catch {
    return false
  }
}

function hasPageQueryParam(keys = []) {
  return keys.some(key => PAGE_QUERY_KEYS.has(String(key || '').toLowerCase()))
}

function hasNonPageQueryParams(keys = []) {
  return keys.some(key => !PAGE_QUERY_KEYS.has(String(key || '').toLowerCase()))
}

function pageNumberFromUrl(value = '') {
  try {
    const url = new URL(value)
    for (const key of PAGE_QUERY_KEYS) {
      const raw = String(url.searchParams.get(key) || '').trim()
      if (!raw)
        continue
      const parsed = Number.parseInt(raw, 10)
      if (Number.isFinite(parsed) && parsed >= 1)
        return parsed
    }
  }
  catch {
    return 1
  }
  return 1
}

function canonicalHasSamePageParam(canonical = '', expected = 1) {
  if (expected <= 1)
    return true
  try {
    const url = new URL(canonical)
    for (const key of PAGE_QUERY_KEYS) {
      const raw = String(url.searchParams.get(key) || '').trim()
      if (!raw)
        continue
      const parsed = Number.parseInt(raw, 10)
      if (Number.isFinite(parsed) && parsed === expected)
        return true
    }
    return false
  }
  catch {
    return false
  }
}

function normalizeSchemaTypeName(value = '') {
  const raw = String(value || '').trim()
  if (!raw)
    return ''
  const lower = raw.toLowerCase()
  const schemaIndex = lower.indexOf('schema.org/')
  if (schemaIndex >= 0) {
    const tail = raw.slice(schemaIndex + 'schema.org/'.length)
    const token = tail.split(/[/?#]/)[0] || ''
    return token.trim().toLowerCase()
  }
  return (raw.split(/[/?#]/).filter(Boolean).pop() || raw).trim().toLowerCase()
}

function buildCrossPageViolations(pageResults) {
  const violations = []
  const byTitle = new Map()
  const byDescription = new Map()
  const byFingerprint = new Map()
  const byUrlKey = new Map()
  const byApexHost = new Map()
  const byNormalizedWithoutProtocol = new Map()

  for (const { page } of pageResults) {
    const titleKey = String(page.title || '').trim().toLowerCase()
    if (titleKey)
      byTitle.set(titleKey, [...(byTitle.get(titleKey) || []), page])

    const descKey = String(page.description || '').trim().toLowerCase()
    if (descKey)
      byDescription.set(descKey, [...(byDescription.get(descKey) || []), page])

    const fp = String(page.contentFingerprint || '').trim()
    if (fp && Number(page.wordCount || 0) >= 80)
      byFingerprint.set(fp, [...(byFingerprint.get(fp) || []), page])

    const key = normalizedKey(page.url)
    if (key)
      byUrlKey.set(key, page)

    const host = urlHost(page.url)
    const apex = apexHost(host)
    if (apex) {
      const mode = host.startsWith('www.') ? 'www' : 'root'
      const current = byApexHost.get(apex) || { modes: new Set(), pages: [] }
      current.modes.add(mode)
      current.pages.push(page)
      byApexHost.set(apex, current)
    }

    const hostPathKey = normalizeWithoutProtocol(page.url)
    const protocol = urlProtocol(page.url)
    if (hostPathKey && protocol) {
      const current = byNormalizedWithoutProtocol.get(hostPathKey) || { protocols: new Set(), pages: [] }
      current.protocols.add(protocol)
      current.pages.push(page)
      byNormalizedWithoutProtocol.set(hostPathKey, current)
    }
  }

  for (const pages of byTitle.values()) {
    if (pages.length < 2)
      continue
    for (const page of pages) {
      violations.push(createViolation('SEO-CONTENT-004', 'P1', 'title 在当前检查范围内重复', page))
    }
  }

  for (const pages of byDescription.values()) {
    if (pages.length < 2)
      continue
    for (const page of pages) {
      violations.push(createViolation('SEO-CONTENT-005', 'P1', 'description 在当前检查范围内重复', page))
    }
  }

  for (const pages of byFingerprint.values()) {
    if (pages.length < 2)
      continue
    for (const page of pages) {
      violations.push(createViolation('SEO-CONTENT-006', 'P1', '正文内容与其他页面高度重复', page))
    }
  }

  for (const { page } of pageResults) {
    const hreflangEntries = Array.isArray(page.hreflangEntries) ? page.hreflangEntries : []
    if (hreflangEntries.length > 0) {
      const hrefKeys = new Set()
      let hasSelf = false
      const selfKey = normalizedKey(page.url)
      const canonicalKey = normalizedKey(page.canonical)

      for (const entry of hreflangEntries) {
        const lang = String(entry?.hreflang || '').trim()
        const href = String(entry?.href || '').trim()

        if (!isValidHreflangCode(lang)) {
          violations.push(createViolation('SEO-I18N-001', 'P1', `hreflang 语法非法: ${lang || '(empty)'}`, page))
        }
        if (!isAbsoluteUrl(href)) {
          violations.push(createViolation('SEO-I18N-002', 'P1', `hreflang href 不是绝对 URL: ${href || '(empty)'}`, page))
          continue
        }

        const hrefKey = normalizedKey(href)
        if (hrefKey)
          hrefKeys.add(hrefKey)
        if (selfKey && hrefKey === selfKey)
          hasSelf = true
      }

      if (!hasSelf && selfKey) {
        violations.push(createViolation('SEO-I18N-003', 'P1', 'hreflang 缺少 self 引用', page))
      }

      if (canonicalKey && hrefKeys.size > 0 && !hrefKeys.has(canonicalKey)) {
        violations.push(createViolation('SEO-I18N-004', 'P1', 'hreflang 未覆盖 canonical URL', page))
      }
    }

    const internalLinks = Array.isArray(page.internalLinks) ? page.internalLinks : []
    for (const link of internalLinks) {
      const target = byUrlKey.get(normalizedKey(link))
      if (!target)
        continue
      if (Number(target.statusCode || 0) >= 400 || Number(target.statusCode || 0) === 0) {
        violations.push(createViolation('SEO-CONTENT-007', 'P1', `内部链接目标异常: ${link}`, page))
      }
    }

    const queryKeys = Array.isArray(page.queryParamKeys) ? page.queryParamKeys : []
    if (page.indexable && hasNonPageQueryParams(queryKeys) && hasCanonicalQuery(page.canonical || '')) {
      violations.push(createViolation('SEO-CANONICAL-005', 'P1', '参数页 canonical 建议收敛到无参数主地址', page))
    }
  }

  for (const [, item] of byApexHost.entries()) {
    if (item.modes.size < 2)
      continue
    for (const page of item.pages) {
      violations.push(createViolation('SEO-NORMALIZE-002', 'P1', '同站点存在 www 与非 www 混用', page))
    }
  }

  for (const [, item] of byNormalizedWithoutProtocol.entries()) {
    if (item.protocols.size < 2)
      continue
    for (const page of item.pages) {
      violations.push(createViolation('SEO-NORMALIZE-003', 'P1', '同一路径存在 http 与 https 混用', page))
    }
  }

  return violations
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
  const finalUrl = String(page.url || '')
  const canonical = String(page.canonical || '')
  const canonicalNormalized = normalizeUrlForCompare(canonical)
  const finalNormalized = normalizeUrlForCompare(finalUrl)
  const robotsValue = String(page.robots || '')
  const xRobotsTag = String(page.xRobotsTag || '')
  const hasIndexBlock = hasNoindex(robotsValue) || hasNoindex(xRobotsTag)
  const queryKeys = Array.isArray(page.queryParamKeys) ? page.queryParamKeys : []
  const hasPageParam = hasPageQueryParam(queryKeys)
  const hasFacetParams = hasNonPageQueryParams(queryKeys)
  const finalProtocol = urlProtocol(finalUrl)

  if (!VALID_PAGE_TYPES.has(pageType)) {
    violations.push(createViolation('SEO-CONTRACT-005', 'P0', `非法 pageType: ${pageType}`, page))
  }

  if (!nonEmpty(page.title)) {
    violations.push(createViolation('SEO-CONTRACT-001', 'P0', 'title 为空', page))
  }

  if (!nonEmpty(canonical)) {
    violations.push(createViolation('SEO-CONTRACT-002', 'P0', 'canonical 为空', page))
  }
  else if (!isAbsoluteUrl(canonical)) {
    violations.push(createViolation('SEO-CANONICAL-001', 'P0', 'canonical 必须是绝对 URL', page))
  }
  else if (hasTrackingParams(canonical)) {
    violations.push(createViolation('SEO-CANONICAL-002', 'P1', 'canonical 不应包含追踪参数', page))
  }

  if (Number(page.canonicalCount || 0) > 1) {
    violations.push(createViolation('SEO-CANONICAL-004', 'P1', 'canonical 标签不应重复输出', page))
  }

  if (canonicalNormalized && finalNormalized && canonicalNormalized !== finalNormalized) {
    violations.push(createViolation('SEO-CANONICAL-003', 'P1', 'canonical 应与最终 URL 归一后保持一致', page))
  }

  if (indexable && !nonEmpty(page.description)) {
    violations.push(createViolation('SEO-CONTRACT-003', 'P0', '索引页 description 为空', page))
  }

  if (hasRobotsConflict(page.robots || '')) {
    violations.push(createViolation('SEO-CONTRACT-004', 'P0', 'robots 指令冲突', page))
  }

  if (Number(page.statusCode || 0) !== 200) {
    violations.push(createViolation('SEO-INDEX-001', 'P0', `HTTP 状态码异常: ${page.statusCode || 0}`, page))
  }

  if (!isHtmlContentType(page.contentType || '')) {
    violations.push(createViolation('SEO-INDEX-002', 'P0', `内容类型非 HTML: ${page.contentType || '(empty)'}`, page))
  }

  if (indexable && hasIndexBlock) {
    violations.push(createViolation('SEO-INDEX-003', 'P0', '索引页不应包含 noindex（meta 或 X-Robots-Tag）', page))
  }

  if (Boolean(page.hasMetaRefresh)) {
    violations.push(createViolation('SEO-INDEX-004', 'P1', '不建议使用 meta refresh 跳转', page))
  }

  const hasMicrodata = Number(page.microdataItemScopeCount || 0) > 0
  const hasStructuredData = schemaList.length > 0 || hasMicrodata
  if (indexable && pageType !== 'generic' && !hasStructuredData) {
    violations.push(createViolation('SEO-SCHEMA-001', 'P1', `${pageType} 缺少 schema`, page))
  }

  if (Number(page.jsonldParseErrorCount || 0) > 0) {
    violations.push(createViolation('SEO-SCHEMA-006', 'P1', `JSON-LD 解析失败数量: ${page.jsonldParseErrorCount || 0}`, page))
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
  if (indexable && expectedTypes.length > 0 && hasStructuredData) {
    const declaredTypes = lowerSet(page.jsonldTypes)
    const microdataTypes = lowerSet((Array.isArray(page.microdataTypes) ? page.microdataTypes : []).map(normalizeSchemaTypeName))
    const extractedTypes = lowerSet([...schemaTypes(schemaList)])
    const actualTypes = new Set([...declaredTypes, ...extractedTypes, ...microdataTypes])
    const missing = expectedTypes.filter(type => !actualTypes.has(String(type).toLowerCase()))
    if (missing.length > 0) {
      violations.push(createViolation('SEO-SCHEMA-005', 'P1', `${pageType} 缺少预期 schema 类型: ${missing.join(', ')}`, page))
    }
  }

  if (indexable && schemaList.length > 0) {
    const entities = collectJsonLdEntities(schemaList)
    const primary = choosePrimaryEntity(entities, pageType)
    const missingKeys = missingJsonLdCoreKeys(primary, pageType)
    if (missingKeys.length > 0) {
      const preview = missingKeys.slice(0, 5).join(', ')
      violations.push(createViolation('SEO-SCHEMA-007', 'P1', `JSON-LD 关键字段缺失: ${preview}${missingKeys.length > 5 ? ' ...' : ''}`, page))
    }
  }

  if (Number(page.microdataMissingTypeCount || 0) > 0) {
    violations.push(createViolation('SEO-SCHEMA-008', 'P1', 'microdata 存在 itemscope 但缺少 itemtype', page))
  }

  const jsonldTypes = (Array.isArray(page.jsonldTypes) ? page.jsonldTypes : [])
    .map(normalizeSchemaTypeName)
    .filter(Boolean)
  const microdataTypes = (Array.isArray(page.microdataTypes) ? page.microdataTypes : [])
    .map(normalizeSchemaTypeName)
    .filter(Boolean)
  if (jsonldTypes.length > 0 && microdataTypes.length > 0) {
    const jsonldSet = new Set(jsonldTypes)
    const overlap = microdataTypes.some(type => jsonldSet.has(type))
    if (!overlap) {
      violations.push(createViolation('SEO-SCHEMA-009', 'P1', 'JSON-LD 与 microdata 的类型信号不一致', page))
    }
  }

  if (indexable && hasFacetParams && !hasIndexBlock && hasCanonicalQuery(canonical)) {
    violations.push(createViolation('SEO-INDEX-005', 'P1', '筛选/排序参数页应 noindex 或 canonical 收敛', page))
  }

  const pageNumber = pageNumberFromUrl(finalUrl)
  if (indexable && !hasIndexBlock && hasPageParam && !hasFacetParams && pageNumber > 1 && !canonicalHasSamePageParam(canonical, pageNumber)) {
    violations.push(createViolation('SEO-CANONICAL-006', 'P1', '分页页 canonical 建议保留当前页码参数', page))
  }

  if (Number(page.redirectCount || 0) > 2) {
    violations.push(createViolation('SEO-REDIRECT-001', 'P1', `重定向跳数过多: ${page.redirectCount}`, page))
  }

  const redirectChain = Array.isArray(page.redirectChain) ? page.redirectChain : []
  const hasProtocolDowngrade = redirectChain.some((hop) => {
    const from = urlProtocol(String(hop?.from || ''))
    const to = urlProtocol(String(hop?.to || ''))
    return from === 'https:' && to === 'http:'
  })
  if (hasProtocolDowngrade) {
    violations.push(createViolation('SEO-REDIRECT-002', 'P1', '重定向链存在 https -> http 降级', page))
  }

  if (indexable && finalProtocol && finalProtocol !== 'https:') {
    violations.push(createViolation('SEO-NORMALIZE-001', 'P1', '索引页建议统一使用 https', page))
  }

  if (Number(page.responseTimeMs || 0) > 1200) {
    violations.push(createViolation('SEO-CWV-001', 'P1', `响应耗时偏高（代理 LCP 风险）: ${page.responseTimeMs}ms`, page))
  }

  if (Number(page.headBlockingScriptCount || 0) > 0) {
    violations.push(createViolation('SEO-CWV-002', 'P1', `head 存在阻塞脚本: ${page.headBlockingScriptCount}`, page))
  }

  if (Number(page.imageCount || 0) > 0) {
    const missingDimRatio = Number(page.imageMissingDimensionsCount || 0) / Number(page.imageCount || 1)
    if (missingDimRatio > 0.2) {
      violations.push(createViolation('SEO-CWV-003', 'P1', '图片尺寸缺失比例偏高（代理 CLS 风险）', page))
    }
  }

  if (indexable && (!nonEmpty(page.ogTitle) || !nonEmpty(page.ogDescription))) {
    violations.push(createViolation('SEO-SOCIAL-001', 'P1', '索引页建议补全 og:title 与 og:description', page))
  }

  if (indexable && !nonEmpty(page.twitterCard)) {
    violations.push(createViolation('SEO-SOCIAL-002', 'P1', '索引页建议补全 twitter:card', page))
  }

  if (indexable && Number(page.wordCount || 0) < 80) {
    violations.push(createViolation('SEO-CONTENT-001', 'P1', '正文信息量偏低，建议补全主体内容', page))
  }

  if (Number(page.h1Count || 0) === 0) {
    violations.push(createViolation('SEO-CONTENT-002', 'P1', '建议提供且仅提供一个 H1', page))
  }
  else if (Number(page.h1Count || 0) > 1) {
    violations.push(createViolation('SEO-CONTENT-003', 'P1', 'H1 数量应为 1，避免多个主标题', page))
  }

  const imageCount = Number(page.imageCount || 0)
  if (imageCount > 0) {
    const missingAltRatio = Number(page.imageMissingAltCount || 0) / imageCount
    if (missingAltRatio > 0.2) {
      violations.push(createViolation('SEO-MEDIA-001', 'P1', '图片 alt 缺失比例过高', page))
    }

    const missingDimRatio = Number(page.imageMissingDimensionsCount || 0) / imageCount
    if (missingDimRatio > 0.5) {
      violations.push(createViolation('SEO-MEDIA-002', 'P1', '图片尺寸缺失比例过高', page))
    }
  }

  if (String(page.renderMode || '').toLowerCase() === 'csr-only') {
    violations.push(createViolation('SEO-RENDER-001', 'P0', 'SEO 关键标签不能仅 CSR 注入', page))
  }

  return violations
}

function clampScore(value) {
  return Math.max(0, Math.min(100, Math.round(value)))
}

function scorePage(page, violations) {
  let seoScore = 100
  let aiReadinessScore = 100

  const byRule = new Set(violations.map(item => item.ruleId))
  const p0Count = violations.filter(item => item.severity === 'P0').length
  const p1Count = violations.filter(item => item.severity === 'P1').length

  seoScore -= p0Count * 4
  seoScore -= p1Count * 2
  aiReadinessScore -= p0Count * 3
  aiReadinessScore -= p1Count

  if (!nonEmpty(page.title))
    aiReadinessScore -= 4
  if (!nonEmpty(page.description))
    aiReadinessScore -= 6
  if (Number(page.wordCount || 0) < 80) {
    seoScore -= 4
    aiReadinessScore -= 10
  }
  if (!nonEmpty(page.ogTitle) || !nonEmpty(page.ogDescription))
    aiReadinessScore -= 5
  if (!nonEmpty(page.ogImage))
    aiReadinessScore -= 3
  if (!nonEmpty(page.twitterCard))
    aiReadinessScore -= 2
  if (Number(page.h1Count || 0) === 0)
    seoScore -= 6
  if (Number(page.h1Count || 0) > 1)
    seoScore -= 3

  const imageCount = Number(page.imageCount || 0)
  if (imageCount > 0) {
    const missingAlt = Number(page.imageMissingAltCount || 0)
    const ratio = missingAlt / imageCount
    if (ratio >= 0.5)
      seoScore -= 4
    else if (ratio >= 0.2)
      seoScore -= 2
  }

  if (Number(page.jsonldParseErrorCount || 0) > 0)
    aiReadinessScore -= 8
  if (byRule.has('SEO-SCHEMA-007'))
    aiReadinessScore -= 8
  if (byRule.has('SEO-SOCIAL-001'))
    aiReadinessScore -= 6
  if (byRule.has('SEO-SOCIAL-002'))
    aiReadinessScore -= 3
  if (byRule.has('SEO-CONTENT-001'))
    aiReadinessScore -= 8
  if (byRule.has('SEO-CONTENT-004') || byRule.has('SEO-CONTENT-005') || byRule.has('SEO-CONTENT-006'))
    seoScore -= 6
  if (byRule.has('SEO-I18N-001') || byRule.has('SEO-I18N-002') || byRule.has('SEO-I18N-003') || byRule.has('SEO-I18N-004'))
    seoScore -= 4
  if (byRule.has('SEO-MEDIA-002'))
    seoScore -= 2
  if (byRule.has('SEO-MEDIA-001'))
    aiReadinessScore -= 4
  if (byRule.has('SEO-SCHEMA-001'))
    aiReadinessScore -= 8
  if (byRule.has('SEO-SCHEMA-005'))
    aiReadinessScore -= 4
  if (byRule.has('SEO-CWV-001'))
    seoScore -= 4
  if (byRule.has('SEO-CWV-002'))
    seoScore -= 3
  if (byRule.has('SEO-CWV-003'))
    seoScore -= 3
  if (byRule.has('SEO-REDIRECT-001') || byRule.has('SEO-REDIRECT-002'))
    seoScore -= 4
  if (byRule.has('SEO-NORMALIZE-001') || byRule.has('SEO-NORMALIZE-002') || byRule.has('SEO-NORMALIZE-003'))
    seoScore -= 4

  return {
    seoScore: clampScore(seoScore),
    aiReadinessScore: clampScore(aiReadinessScore),
  }
}

function buildScoreSummary(pageResults) {
  if (pageResults.length === 0) {
    return {
      seoScoreAvg: 100,
      aiReadinessScoreAvg: 100,
      pages: [],
    }
  }

  const pages = pageResults.map(({ page, violations }) => ({
    url: page.url || '(unknown)',
    pageType: page.pageType || 'generic',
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
  const pageViolations = pageResults.flatMap(item => item.violations)
  const crossPageViolations = buildCrossPageViolations(pageResults)
  const violations = [...pageViolations, ...crossPageViolations]
  const counts = counter(violations)
  const passed = pageResults.filter(item => item.violations.length === 0).length
  const checked = pages.length
  const passRate = checked === 0 ? 1 : passed / checked
  const passedGate = counts.blocking === 0 && passRate >= minPassRate
  const scores = buildScoreSummary(pageResults)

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
    scores,
  }
}

export function loadJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'))
}
