import type { CheerioAPI } from 'cheerio'
import { compact } from 'lodash-es'
import { asRecord } from '../shared/guards'
import { visitJsonObjects } from '../shared/json-tree'
import { normalizeSchemaType } from '../shared/schema'
import type { JsonObject } from '../shared/types'
import { nodeAttrLower, nodeAttrText, normalizeText } from './dom'

export function extractSchemas($: CheerioAPI): { schemas: JsonObject[], parseErrorCount: number } {
  const schemas: JsonObject[] = []
  let parseErrorCount = 0

  $('script').each((_, node) => {
    const type = nodeAttrLower($, node, 'type')
    if (type !== 'application/ld+json')
      return
    const body = normalizeText($(node).html() || '')
    if (!body)
      return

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
  })

  const normalized = compact(schemas.map(item => asRecord(item))) as JsonObject[]
  return { schemas: normalized, parseErrorCount }
}

export function extractJsonLdTypes(schemaItems: JsonObject[]): string[] {
  const types = new Set<string>()

  visitJsonObjects(schemaItems, (objectNode) => {
    const typeValue = objectNode['@type']
    if (typeof typeValue === 'string' && typeValue.trim())
      types.add(typeValue.trim())
    if (Array.isArray(typeValue)) {
      compact(typeValue.map(item => String(item || '').trim())).forEach(item => types.add(item))
    }
  })
  return [...types]
}

export function extractMicrodataStats($: CheerioAPI): {
  microdataItemScopeCount: number
  microdataItemTypeCount: number
  microdataItemPropCount: number
  microdataMissingTypeCount: number
  microdataTypes: string[]
} {
  let itemScopeCount = 0
  let itemTypeCount = 0
  let itemPropCount = 0
  let missingTypeCount = 0
  const types = new Set<string>()

  $('[itemscope], [itemtype], [itemprop]').each((_, node) => {
    const hasItemScope = $(node).attr('itemscope') !== undefined
    const itemTypeRaw = nodeAttrText($, node, 'itemtype')
    const itemPropRaw = nodeAttrText($, node, 'itemprop')

    if (hasItemScope) {
      itemScopeCount += 1
      if (!itemTypeRaw)
        missingTypeCount += 1
    }

    if (itemTypeRaw) {
      itemTypeCount += 1
      itemTypeRaw
        .split(/\s+/)
        .map(item => normalizeSchemaType(item))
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
  })

  return {
    microdataItemScopeCount: itemScopeCount,
    microdataItemTypeCount: itemTypeCount,
    microdataItemPropCount: itemPropCount,
    microdataMissingTypeCount: missingTypeCount,
    microdataTypes: [...types],
  }
}
