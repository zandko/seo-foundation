import { castArray, uniq } from 'lodash-es'

export interface NormalizeSchemaTypeOptions {
  lowercase?: boolean
}

export interface SchemaTypeListOptions {
  lowercase?: boolean
  unique?: boolean
}

function schemaTypeToken(raw: string): string {
  const lower = raw.toLowerCase()
  const schemaIndex = lower.indexOf('schema.org/')
  if (schemaIndex >= 0) {
    const tail = raw.slice(schemaIndex + 'schema.org/'.length)
    const token = tail.split(/[/?#]/)[0] || ''
    return token.trim()
  }

  return raw.split(/[/?#]/).filter(Boolean).pop() || raw
}

export function normalizeSchemaType(
  value = '',
  { lowercase = false }: NormalizeSchemaTypeOptions = {},
): string {
  const raw = value.trim()
  if (!raw)
    return ''

  const normalized = schemaTypeToken(raw).trim()
  if (!normalized)
    return ''

  return lowercase ? normalized.toLowerCase() : normalized
}

export function normalizeSchemaList(input: unknown): unknown[] {
  if (input === null || input === undefined || input === '')
    return []
  return castArray(input)
}

export function schemaTypeList(
  value: unknown,
  { lowercase = false, unique = true }: SchemaTypeListOptions = {},
): string[] {
  const items = normalizeSchemaList(value)
    .map(item => normalizeSchemaType(String(item || ''), { lowercase }))
    .filter(Boolean)

  return unique ? uniq(items) : items
}
