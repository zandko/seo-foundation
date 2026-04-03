import fs from 'node:fs'
import path from 'node:path'

function unique(values) {
  return [...new Set(values)]
}

function normalizeOrigin(origin = '') {
  const v = String(origin || '').trim()
  if (!v)
    return ''
  return v.endsWith('/') ? v.slice(0, -1) : v
}

function normalizePath(pathname = '') {
  const v = String(pathname || '').trim()
  if (!v)
    return ''
  if (/^https?:\/\//i.test(v))
    return v
  return v.startsWith('/') ? v : `/${v}`
}

function toAbsoluteUrl(pathOrUrl, origin = '') {
  const v = String(pathOrUrl || '').trim()
  if (!v)
    return ''
  if (/^https?:\/\//i.test(v))
    return v
  const o = normalizeOrigin(origin)
  if (!o)
    return normalizePath(v)
  return `${o}${normalizePath(v)}`
}

function cartesian(params) {
  const keys = Object.keys(params || {})
  if (keys.length === 0)
    return [{}]

  let rows = [{}]
  for (const key of keys) {
    const values = Array.isArray(params[key]) ? params[key] : [params[key]]
    const next = []
    for (const row of rows) {
      for (const value of values) {
        next.push({ ...row, [key]: value })
      }
    }
    rows = next
  }
  return rows
}

function renderTemplate(template, row) {
  return String(template || '').replace(/\{([\w-]+)\}/g, (_, key) => {
    if (!(key in row))
      return ''
    return encodeURIComponent(String(row[key]))
  })
}

export function buildUrlsFromRoutes(config, { originOverride = '', maxUrls = 0 } = {}) {
  const origin = normalizeOrigin(originOverride || config?.origin || '')
  const staticList = Array.isArray(config?.static) ? config.static : []
  const routes = Array.isArray(config?.routes) ? config.routes : []

  const urls = []
  for (const item of staticList) {
    const url = toAbsoluteUrl(item, origin)
    if (url)
      urls.push(url)
  }

  for (const route of routes) {
    const template = String(route?.template || '').trim()
    if (!template)
      continue
    const rows = cartesian(route?.params || {})
    for (const row of rows) {
      const rendered = renderTemplate(template, row)
      const url = toAbsoluteUrl(rendered, origin)
      if (url)
        urls.push(url)
    }
  }

  const deduped = unique(urls)
  if (maxUrls > 0)
    return deduped.slice(0, maxUrls)
  return deduped
}

export function loadBuiltUrlsFromFile(filePath, options = {}) {
  const raw = JSON.parse(fs.readFileSync(filePath, 'utf8'))
  return buildUrlsFromRoutes(raw, options)
}

export function writeUrlListFile(filePath, urls) {
  const lines = unique(urls).filter(Boolean)
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, `${lines.join('\n')}\n`, 'utf8')
}
