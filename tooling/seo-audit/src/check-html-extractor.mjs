function parseAttrs(tag) {
  const attrs = {}
  const reg = /([:@\w-]+)\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/g
  let hit
  while ((hit = reg.exec(tag)) !== null) {
    const key = String(hit[1] || '').toLowerCase()
    const value = hit[3] ?? hit[4] ?? hit[5] ?? ''
    attrs[key] = value
  }
  return attrs
}

function stripHtml(value = '') {
  return String(value)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function textFromTag(html, tagName) {
  const reg = new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`, 'i')
  const hit = html.match(reg)
  return hit ? stripHtml(hit[1]) : ''
}

function metaByName(html, name) {
  const metas = [...html.matchAll(/<meta\s+[^>]*>/gi)]
  for (const item of metas) {
    const attrs = parseAttrs(item[0])
    if (String(attrs.name || '').toLowerCase() === name.toLowerCase())
      return String(attrs.content || '').trim()
  }
  return ''
}

function metaByProperty(html, prop) {
  const metas = [...html.matchAll(/<meta\s+[^>]*>/gi)]
  for (const item of metas) {
    const attrs = parseAttrs(item[0])
    if (String(attrs.property || '').toLowerCase() === prop.toLowerCase())
      return String(attrs.content || '').trim()
  }
  return ''
}

function canonicalHref(html) {
  const links = [...html.matchAll(/<link\s+[^>]*>/gi)]
  let canonical = ''
  let canonicalCount = 0
  for (const item of links) {
    const attrs = parseAttrs(item[0])
    const relTokens = String(attrs.rel || '')
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
    if (relTokens.includes('canonical')) {
      canonicalCount += 1
      if (!canonical)
        canonical = String(attrs.href || '').trim()
    }
  }
  return { canonical, canonicalCount }
}

function normalizeMicrodataType(value = '') {
  const raw = String(value || '').trim()
  if (!raw)
    return ''
  const lower = raw.toLowerCase()
  const schemaIndex = lower.indexOf('schema.org/')
  if (schemaIndex >= 0) {
    const tail = raw.slice(schemaIndex + 'schema.org/'.length)
    const token = tail.split(/[/?#]/)[0] || ''
    return token.trim()
  }
  return raw.split(/[/?#]/).filter(Boolean).pop() || raw
}

function extractMicrodataStats(html) {
  const tags = [...html.matchAll(/<[^>]+>/g)]
  let itemScopeCount = 0
  let itemTypeCount = 0
  let itemPropCount = 0
  let missingTypeCount = 0
  const types = new Set()

  for (const hit of tags) {
    const tag = String(hit[0] || '')
    if (!tag || tag.startsWith('</') || tag.startsWith('<!') || tag.startsWith('<?'))
      continue

    const attrs = parseAttrs(tag)
    const hasItemScope = /\bitemscope(?:\s|=|>)/i.test(tag)
    const itemTypeRaw = String(attrs.itemtype || '').trim()
    const itemPropRaw = String(attrs.itemprop || '').trim()

    if (hasItemScope) {
      itemScopeCount += 1
      if (!itemTypeRaw)
        missingTypeCount += 1
    }

    if (itemTypeRaw) {
      itemTypeCount += 1
      itemTypeRaw
        .split(/\s+/)
        .map(normalizeMicrodataType)
        .map(item => item.trim())
        .filter(Boolean)
        .forEach(item => types.add(item))
    }

    if (itemPropRaw) {
      itemPropCount += itemPropRaw
        .split(/\s+/)
        .map(item => item.trim())
        .filter(Boolean)
        .length
    }
  }

  return {
    microdataItemScopeCount: itemScopeCount,
    microdataItemTypeCount: itemTypeCount,
    microdataItemPropCount: itemPropCount,
    microdataMissingTypeCount: missingTypeCount,
    microdataTypes: [...types],
  }
}

function extractSchemas(html) {
  const scripts = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
  const schemas = []
  let parseErrorCount = 0
  for (const hit of scripts) {
    const body = String(hit[1] || '').trim()
    if (!body)
      continue
    try {
      const parsed = JSON.parse(body)
      if (Array.isArray(parsed))
        schemas.push(...parsed)
      else
        schemas.push(parsed)
    }
    catch {
      parseErrorCount += 1
    }
  }
  const normalized = schemas.filter(item => item && typeof item === 'object' && !Array.isArray(item))
  return { schemas: normalized, parseErrorCount }
}

function countTag(html, tagName) {
  const hit = html.match(new RegExp(`<${tagName}\\b`, 'gi'))
  return hit ? hit.length : 0
}

function metaCharset(html) {
  const metas = [...html.matchAll(/<meta\s+[^>]*>/gi)]
  for (const item of metas) {
    const attrs = parseAttrs(item[0])
    if (attrs.charset)
      return String(attrs.charset).trim().toLowerCase()
  }
  return ''
}

function hasMetaRefresh(html) {
  const metas = [...html.matchAll(/<meta\s+[^>]*>/gi)]
  for (const item of metas) {
    const attrs = parseAttrs(item[0])
    if (String(attrs['http-equiv'] || '').toLowerCase() === 'refresh')
      return true
  }
  return false
}

function headHtml(html) {
  const hit = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i)
  return hit ? String(hit[1] || '') : ''
}

function extractHeadScriptStats(html) {
  const head = headHtml(html)
  if (!head) {
    return {
      headScriptCount: 0,
      headBlockingScriptCount: 0,
    }
  }

  const scripts = [...head.matchAll(/<script\b[^>]*>/gi)]
  let blocking = 0
  for (const item of scripts) {
    const attrs = parseAttrs(item[0])
    const hasSrc = Boolean(String(attrs.src || '').trim())
    if (!hasSrc)
      continue
    const hasAsync = Object.hasOwn(attrs, 'async')
    const hasDefer = Object.hasOwn(attrs, 'defer')
    const type = String(attrs.type || '').toLowerCase().trim()
    const isModule = type === 'module'
    if (!hasAsync && !hasDefer && !isModule)
      blocking += 1
  }

  return {
    headScriptCount: scripts.length,
    headBlockingScriptCount: blocking,
  }
}

function countHreflangLinks(html) {
  return extractHreflangEntries(html).length
}

function htmlLang(html) {
  const hit = html.match(/<html\s+[^>]*>/i)
  if (!hit)
    return ''
  const attrs = parseAttrs(hit[0])
  return String(attrs.lang || '').trim()
}

function extractJsonLdTypes(schemaItems) {
  const types = new Set()

  const visit = (node) => {
    if (!node || typeof node !== 'object')
      return
    if (Array.isArray(node)) {
      node.forEach(visit)
      return
    }
    const type = node['@type']
    if (typeof type === 'string' && type.trim())
      types.add(type.trim())
    if (Array.isArray(type)) {
      type
        .map(item => String(item || '').trim())
        .filter(Boolean)
        .forEach(item => types.add(item))
    }
    Object.values(node).forEach(visit)
  }

  schemaItems.forEach(visit)
  return [...types]
}

function extractImageStats(html) {
  const imgs = [...html.matchAll(/<img\s+[^>]*>/gi)]
  let missingAlt = 0
  let missingDimensions = 0
  let lazy = 0

  for (const item of imgs) {
    const attrs = parseAttrs(item[0])
    if (!String(attrs.alt || '').trim())
      missingAlt += 1
    if (!String(attrs.width || '').trim() || !String(attrs.height || '').trim())
      missingDimensions += 1
    if (String(attrs.loading || '').toLowerCase() === 'lazy')
      lazy += 1
  }

  return {
    imageCount: imgs.length,
    imageMissingAltCount: missingAlt,
    imageMissingDimensionsCount: missingDimensions,
    imageLazyCount: lazy,
  }
}

function extractHreflangEntries(html) {
  const links = [...html.matchAll(/<link\s+[^>]*>/gi)]
  const entries = []

  for (const item of links) {
    const attrs = parseAttrs(item[0])
    const relTokens = String(attrs.rel || '')
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
    const hreflang = String(attrs.hreflang || '').trim()
    const href = String(attrs.href || '').trim()
    if (!relTokens.includes('alternate') || !hreflang || !href)
      continue
    entries.push({ hreflang, href })
  }

  return entries
}

function absoluteUrl(baseUrl, href) {
  try {
    return new URL(href, baseUrl).toString()
  }
  catch {
    return ''
  }
}

function extractLinkStats(html, baseUrl = '') {
  const links = [...html.matchAll(/<a\s+[^>]*>/gi)]
  if (!baseUrl) {
    return {
      internalLinkCount: 0,
      externalLinkCount: 0,
      linkNofollowCount: 0,
      internalLinks: [],
    }
  }

  let baseHost = ''
  try {
    baseHost = new URL(baseUrl).host.toLowerCase()
  }
  catch {
    return {
      internalLinkCount: 0,
      externalLinkCount: 0,
      linkNofollowCount: 0,
      internalLinks: [],
    }
  }

  let internal = 0
  let external = 0
  let nofollowCount = 0
  const internalLinks = []

  for (const item of links) {
    const attrs = parseAttrs(item[0])
    const href = String(attrs.href || '').trim()
    if (!href)
      continue
    if (String(attrs.rel || '').toLowerCase().split(/\s+/).includes('nofollow'))
      nofollowCount += 1

    const absolute = absoluteUrl(baseUrl, href)
    if (!absolute)
      continue

    let host = ''
    let protocol = ''
    try {
      const parsed = new URL(absolute)
      host = parsed.host.toLowerCase()
      protocol = parsed.protocol
    }
    catch {
      continue
    }

    if (protocol !== 'http:' && protocol !== 'https:')
      continue
    if (host === baseHost) {
      internal += 1
      internalLinks.push(absolute)
    }
    else {
      external += 1
    }
  }

  return {
    internalLinkCount: internal,
    externalLinkCount: external,
    linkNofollowCount: nofollowCount,
    internalLinks: [...new Set(internalLinks)],
  }
}

function wordCount(html) {
  const text = stripHtml(html)
  const words = text.match(/\b[\p{L}\p{N}_-]+\b/gu)
  return Array.isArray(words) ? words.length : 0
}

function textFingerprint(html) {
  const text = stripHtml(html).toLowerCase()
  if (!text)
    return ''

  let hash = 0
  for (let i = 0; i < text.length; i += 1) {
    hash = ((hash << 5) - hash) + text.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash).toString(16)
}

export function extractSeoFieldsFromHtml(html = '', { baseUrl = '' } = {}) {
  const canonicalInfo = canonicalHref(html)
  const schemaInfo = extractSchemas(html)
  const imageStats = extractImageStats(html)
  const linkStats = extractLinkStats(html, baseUrl)
  const hreflangEntries = extractHreflangEntries(html)
  const microdataStats = extractMicrodataStats(html)
  const headScriptStats = extractHeadScriptStats(html)

  return {
    title: textFromTag(html, 'title'),
    description: metaByName(html, 'description'),
    robots: metaByName(html, 'robots'),
    canonical: canonicalInfo.canonical,
    canonicalCount: canonicalInfo.canonicalCount,
    schema: schemaInfo.schemas,
    jsonldParseErrorCount: schemaInfo.parseErrorCount,
    jsonldTypes: extractJsonLdTypes(schemaInfo.schemas),
    h1Count: countTag(html, 'h1'),
    h2Count: countTag(html, 'h2'),
    h3Count: countTag(html, 'h3'),
    h1First: textFromTag(html, 'h1'),
    ogTitle: metaByProperty(html, 'og:title'),
    ogDescription: metaByProperty(html, 'og:description'),
    ogImage: metaByProperty(html, 'og:image'),
    twitterCard: metaByName(html, 'twitter:card'),
    twitterTitle: metaByName(html, 'twitter:title'),
    twitterDescription: metaByName(html, 'twitter:description'),
    viewport: metaByName(html, 'viewport'),
    charset: metaCharset(html),
    hasMetaRefresh: hasMetaRefresh(html),
    hreflangCount: countHreflangLinks(html),
    hreflangEntries,
    lang: htmlLang(html),
    paragraphCount: countTag(html, 'p'),
    listCount: countTag(html, 'ul') + countTag(html, 'ol'),
    tableCount: countTag(html, 'table'),
    ...microdataStats,
    ...headScriptStats,
    ...imageStats,
    ...linkStats,
    wordCount: wordCount(html),
    contentFingerprint: textFingerprint(html),
  }
}
