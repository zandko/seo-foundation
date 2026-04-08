import { readFileSync } from 'node:fs'
import { take, uniq } from 'lodash-es'
import { normalizeOrigin, toAbsoluteUrl } from '../shared/url'

interface ReadUrlOptions {
  origin?: string
  maxPages?: number
}

export function normalizeUrlEntry(raw: string, origin = ''): string {
  const value = raw.trim()
  if (!value)
    return ''
  const normalizedOrigin = normalizeOrigin(origin)
  const absolute = toAbsoluteUrl(value, normalizedOrigin)
  return absolute || value
}

export function readUrlsFromFile(filePath: string, { origin = '', maxPages = 0 }: ReadUrlOptions = {}): string[] {
  const rows = readFileSync(filePath, 'utf8')
    .split('\n')
    .map(line => line.trim())
    .filter(line => line && !line.startsWith('#'))

  const normalized = uniq(rows.map(row => normalizeUrlEntry(row, origin)).filter(Boolean))
  if (maxPages > 0)
    return take(normalized, maxPages)
  return normalized
}

export function readProjectNameFromUrlFile(filePath: string): string | null {
  try {
    const content = readFileSync(filePath, 'utf8')
    const firstLines = content.split('\n').slice(0, 5)
    for (const line of firstLines) {
      if (line.startsWith('# project:'))
        return line.replace('# project:', '').trim()
    }
    return null
  }
  catch {
    return null
  }
}
