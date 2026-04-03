import fs from 'node:fs'

export function normalizeUrlEntry(raw, origin = '') {
  const value = String(raw || '').trim()
  if (!value)
    return ''
  if (/^https?:\/\//i.test(value))
    return value
  if (!origin)
    return value
  if (value.startsWith('/'))
    return `${origin}${value}`
  return `${origin}/${value}`
}

export function readUrlsFromFile(filePath, { origin = '', maxPages = 0 } = {}) {
  const rows = fs
    .readFileSync(filePath, 'utf8')
    .split('\n')
    .map(line => line.trim())
    .filter(line => line && !line.startsWith('#'))

  const normalized = []
  const seen = new Set()
  for (const row of rows) {
    const url = normalizeUrlEntry(row, origin)
    if (!url || seen.has(url))
      continue
    seen.add(url)
    normalized.push(url)
    if (maxPages > 0 && normalized.length >= maxPages)
      break
  }
  return normalized
}
