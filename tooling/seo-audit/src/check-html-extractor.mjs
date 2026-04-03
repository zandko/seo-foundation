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

function textFromTag(html, tagName) {
  const reg = new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`, 'i')
  const hit = html.match(reg)
  return hit ? String(hit[1]).replace(/\s+/g, ' ').trim() : ''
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
  for (const item of links) {
    const attrs = parseAttrs(item[0])
    if (String(attrs.rel || '').toLowerCase() === 'canonical')
      return String(attrs.href || '').trim()
  }
  return ''
}

function extractSchemas(html) {
  const scripts = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
  const schemas = []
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
      continue
    }
  }
  return schemas.filter(item => item && typeof item === 'object' && !Array.isArray(item))
}

function countTag(html, tagName) {
  const hit = html.match(new RegExp(`<${tagName}\\b`, 'gi'))
  return hit ? hit.length : 0
}

export function extractSeoFieldsFromHtml(html = '') {
  return {
    title: textFromTag(html, 'title'),
    description: metaByName(html, 'description'),
    robots: metaByName(html, 'robots'),
    canonical: canonicalHref(html),
    schema: extractSchemas(html),
    h1Count: countTag(html, 'h1'),
    ogTitle: metaByProperty(html, 'og:title'),
    ogDescription: metaByProperty(html, 'og:description'),
  }
}

