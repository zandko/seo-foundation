import { PAGE_JSONLD_CORE_KEYS, PAGE_JSONLD_EXPECTED_TYPES } from '../config'
import { compact, findKey, isEmpty, isPlainObject, toPath } from 'lodash-es'
import { asRecord } from '../../shared/guards'
import { visitJsonObjects } from '../../shared/json-tree'
import { schemaTypeList as collectSchemaTypeList } from '../../shared/schema'
import { nonEmpty } from './common'

export function schemaTypes(schemaList: unknown): Set<string> {
  const types = new Set<string>()
  visitJsonObjects(schemaList, (record) => {
    const normalizedTypes = collectSchemaTypeList(record['@type'])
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
  return compact(collectSchemaTypeList(entity['@type'], { lowercase: true }))
}

export function choosePrimaryEntity(entities: Array<Record<string, unknown>>, pageType: string): Record<string, unknown> {
  if (entities.length === 0)
    return {}

  const expected = PAGE_JSONLD_EXPECTED_TYPES[pageType] || PAGE_JSONLD_EXPECTED_TYPES.generic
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
  const expected = PAGE_JSONLD_CORE_KEYS[pageType] || PAGE_JSONLD_CORE_KEYS.generic
  if (!isPlainObject(entity))
    return expected
  return expected.filter(key => !jsonldKeyExists(entity, key))
}
