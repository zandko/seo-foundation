function normalizePathname(routePath) {
  let value = String(routePath || '').trim()
  if (!value)
    return ''
  if (!value.startsWith('/'))
    value = `/${value}`
  return value
}

function placeholders(template) {
  const keys = []
  const reg = /\{([\w-]+)\}/g
  let hit
  while ((hit = reg.exec(template)) !== null) {
    keys.push(hit[1])
  }
  return keys
}

function sampleValuesForKey(key) {
  const k = String(key || '').toLowerCase()
  if (k.includes('page'))
    return [1, 2, 3]
  if (k.includes('keyword') || k === 'q' || k.includes('query'))
    return ['demo', 'hot']
  if (k.includes('slug'))
    return ['demo-a', 'demo-b']
  if (k.includes('type'))
    return ['hot', 'new']
  if (k.includes('lang'))
    return ['en', 'es']
  if (k.includes('id'))
    return ['1001', '1002']
  return ['demo-a', 'demo-b']
}

function toRouteTemplate(routePath) {
  const normalized = normalizePathname(routePath)
  if (!normalized)
    return ''
  if (normalized.includes('(/.+)?'))
    return ''
  if (normalized.includes('*'))
    return ''
  if (normalized.includes(':'))
    return normalized.replace(/:([A-Za-z0-9_]+)/g, (_, key) => `{${key}}`)
  return normalized
}

export function buildRouteConfig(projectName, origin, templates, source = 'auto') {
  const staticRoutes = []
  const dynamicRoutes = []
  const seen = new Set()

  for (const raw of templates) {
    const template = toRouteTemplate(raw)
    if (!template || seen.has(template))
      continue
    seen.add(template)

    const keys = placeholders(template)
    if (keys.length === 0) {
      staticRoutes.push(template)
      continue
    }

    const params = {}
    for (const key of keys) {
      params[key] = sampleValuesForKey(key)
    }
    dynamicRoutes.push({ template, params })
  }

  if (!staticRoutes.includes('/'))
    staticRoutes.unshift('/')

  return {
    _meta: {
      project: projectName,
      source,
      generatedBy: 'scan',
      note: 'Replace sample params with real business values before audit.',
    },
    origin,
    static: staticRoutes,
    routes: dynamicRoutes,
  }
}
