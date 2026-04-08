import { castArray, compact, findKey, isEmpty, isPlainObject, toPath, uniq } from 'lodash-es'
import { asRecord, nonEmpty } from './guards'
import { visitJsonObjects } from './json-tree'

export interface NormalizeSchemaTypeOptions {
  lowercase?: boolean
}

export interface SchemaTypeListOptions {
  lowercase?: boolean
  unique?: boolean
}

export const PAGE_JSONLD_EXPECTED_TYPES: Readonly<Record<string, readonly string[]>> = {
  pdp: ['product'],
  plp: ['collectionpage', 'itemlist', 'breadcrumblist'],
  brand: ['brand', 'organization', 'webpage', 'breadcrumblist'],
  campaign: ['webpage'],
  content: ['article', 'blogposting', 'breadcrumblist'],
  generic: ['webpage'],
}

export const PAGE_JSONLD_CORE_KEYS: Readonly<Record<string, readonly string[]>> = {
  pdp: ['name', 'description', 'image', 'offers.price', 'offers.priceCurrency', 'offers.availability'],
  plp: ['name', 'description', 'url'],
  brand: ['name', 'description', 'url'],
  campaign: ['name', 'description', 'url'],
  content: ['headline', 'description', 'datePublished', 'url'],
  generic: ['name', 'description', 'url'],
}

function schemaTypeToken(raw: string): string {
  const lower = raw.toLowerCase()
  const schemaIndex = lower.indexOf('schema.org/')
  if (schemaIndex >= 0) {
    const tail = raw.slice(schemaIndex + 'schema.org/'.length)
    const token = tail.split(/[/?#]/)[0] ?? ''
    return token.trim()
  }

  const token = raw.split(/[/?#]/).filter(Boolean).pop()
  return token && token.length > 0 ? token : raw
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
    .map(item => normalizeSchemaType(String(item ?? ''), { lowercase }))
    .filter(Boolean)

  return unique ? uniq(items) : items
}

export function schemaTypes(schemaList: unknown): Set<string> {
  const types = new Set<string>()
  visitJsonObjects(schemaList, (record) => {
    const normalizedTypes = schemaTypeList(record['@type'])
    for (const type of normalizedTypes)
      types.add(type)
  })
  return types
}

export function collectJsonLdEntities(schemaList: unknown): Array<Record<string, unknown>> {
  const entities: Array<Record<string, unknown>> = []
  visitJsonObjects(schemaList, (record) => {
    if (record['@type'] || record['@id'])
      entities.push(record)
  })
  return entities
}

function entityTypesLower(entity: Record<string, unknown>): string[] {
  return compact(schemaTypeList(entity['@type'], { lowercase: true }))
}

export function choosePrimaryEntity(entities: Array<Record<string, unknown>>, pageType: string): Record<string, unknown> {
  if (entities.length === 0)
    return {}

  const expected = PAGE_JSONLD_EXPECTED_TYPES[pageType] ?? PAGE_JSONLD_EXPECTED_TYPES.generic
  for (const entity of entities) {
    const types = entityTypesLower(entity)
    if (types.some(type => expected.some(expect => type.includes(expect))))
      return entity
  }
  return entities[0]
}

function hasTerminalValue(node: unknown): boolean {
  if (node === null || node === undefined)
    return false
  if (typeof node === 'string')
    return nonEmpty(node)
  if (Array.isArray(node))
    return node.some(item => hasTerminalValue(item))
  if (isPlainObject(node))
    return !isEmpty(node)
  return true
}

function jsonldKeyExists(entity: Record<string, unknown>, path: string): boolean {
  const parts = toPath(path)
    .map(item => String(item))
    .map(item => item.trim())
    .filter(Boolean)
  if (parts.length === 0)
    return false

  const walk = (node: unknown, index: number): boolean => {
    if (index >= parts.length)
      return hasTerminalValue(node)

    if (Array.isArray(node)) {
      if (node.length === 0)
        return false
      return node.some(item => walk(item, index))
    }

    const record = asRecord(node)
    if (!record)
      return false

    const targetKey = parts[index].toLowerCase()
    const key = findKey(record, (_value, itemKey) => itemKey.toLowerCase() === targetKey)
    if (!key)
      return false
    return walk(record[key], index + 1)
  }

  return walk(entity, 0)
}

export function missingJsonLdCoreKeys(entity: Record<string, unknown>, pageType: string): readonly string[] {
  const expected = PAGE_JSONLD_CORE_KEYS[pageType] ?? PAGE_JSONLD_CORE_KEYS.generic
  if (!isPlainObject(entity))
    return expected
  return expected.filter(key => !jsonldKeyExists(entity, key))
}
