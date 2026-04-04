import { parse } from 'path-to-regexp'

export interface ParsedRouteTemplate {
  template: string
  keys: string[]
}

function normalizePathname(routePath: string): string {
  let value = routePath.trim()
  if (!value)
    return ''
  if (!value.startsWith('/'))
    value = `/${value}`
  return value
}

export function toRouteTemplate(routePath: string): ParsedRouteTemplate | null {
  const normalized = normalizePathname(routePath)
  if (!normalized)
    return null

  // If already contains template placeholders like {id}, extract keys directly
  if (normalized.includes('{') && normalized.includes('}')) {
    const keys: string[] = []
    const matches = normalized.matchAll(/\{([^}]+)\}/g)
    for (const match of matches) {
      if (match[1])
        keys.push(match[1])
    }
    return { template: normalized, keys }
  }

  try {
    const tokenData = parse(normalized)
    let output = ''
    const keys: string[] = []

    for (const token of tokenData.tokens) {
      if (token.type === 'text') {
        output += token.value
        continue
      }

      if (token.type === 'param') {
        output += `{${token.name}}`
        keys.push(String(token.name))
        continue
      }

      if (token.type === 'wildcard')
        return null
      if (token.type === 'group')
        return null
    }

    return { template: output, keys }
  }
  catch {
    return null
  }
}
