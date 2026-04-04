import { asRecord } from '../../../shared/guards'
import { getPageSchemaTypes } from '../../../shared/page-types'
import { schemaTypeList as collectSchemaTypeList } from '../../../shared/schema'
import type { JsonObject } from '../../../shared/types'
import {
  choosePrimaryEntity,
  collectJsonLdEntities,
  lowerSet,
  missingJsonLdCoreKeys,
  nonEmpty,
  schemaTypes,
} from '../../helpers'
import type { PageRule } from '../types'
import { createPageViolation } from './common'

function asSchemaObject(node: unknown): JsonObject {
  return asRecord(node) || {}
}

function hasSchemaTypeOverlap(jsonldTypes: string[], microdataTypes: string[]): boolean {
  if (jsonldTypes.length === 0 || microdataTypes.length === 0)
    return true
  const jsonldSet = new Set(jsonldTypes)
  return microdataTypes.some(type => jsonldSet.has(type))
}

export const schemaRules: PageRule = (context) => {
  const violations = []

  if (context.indexable && context.pageType !== 'generic' && !context.hasStructuredData)
    violations.push(createPageViolation(context, 'SEO-SCHEMA-001', 'P1', `${context.pageType} is missing schema`))

  if (context.page.jsonldParseErrorCount > 0)
    violations.push(createPageViolation(context, 'SEO-SCHEMA-006', 'P1', `Number of JSON-LD parse errors: ${context.page.jsonldParseErrorCount}`))

  for (let index = 0; index < context.schemaList.length; index += 1) {
    const schema = asSchemaObject(context.schemaList[index])
    const schemaContext = typeof schema['@context'] === 'string' ? schema['@context'].trim() : ''

    if (!nonEmpty(schema['@context']) || !nonEmpty(schema['@type'])) {
      violations.push(createPageViolation(context, 'SEO-SCHEMA-002', 'P0', `Schema #${index + 1} is missing @context/@type`))
      continue
    }

    if (schemaContext !== 'https://schema.org')
      violations.push(createPageViolation(context, 'SEO-SCHEMA-004', 'P0', `@context for schema #${index + 1} must be https://schema.org`))
  }

  const expectedTypes = getPageSchemaTypes(context.pageType)
  if (context.indexable && expectedTypes.length > 0 && context.hasStructuredData) {
    const declaredTypes = lowerSet(context.page.jsonldTypes)
    const microdataTypes = lowerSet(collectSchemaTypeList(context.page.microdataTypes, { lowercase: true }))
    const extractedTypes = lowerSet([...schemaTypes(context.schemaList)])
    const actualTypes = new Set([...declaredTypes, ...extractedTypes, ...microdataTypes])
    const missing = expectedTypes.filter(type => !actualTypes.has(type.toLowerCase()))

    if (missing.length > 0)
      violations.push(createPageViolation(context, 'SEO-SCHEMA-005', 'P1', `${context.pageType} is missing expected schema types: ${missing.join(', ')}`))
  }

  if (context.indexable && context.schemaList.length > 0) {
    const entities = collectJsonLdEntities(context.schemaList)
    const primary = choosePrimaryEntity(entities, context.pageType)
    const missingKeys = missingJsonLdCoreKeys(primary, context.pageType)
    if (missingKeys.length > 0) {
      const preview = missingKeys.slice(0, 5).join(', ')
      const suffix = missingKeys.length > 5 ? ' ...' : ''
      violations.push(createPageViolation(context, 'SEO-SCHEMA-007', 'P1', `Missing critical JSON-LD fields: ${preview}${suffix}`))
    }
  }

  if (context.page.microdataMissingTypeCount > 0)
    violations.push(createPageViolation(context, 'SEO-SCHEMA-008', 'P1', 'Microdata has itemscope but is missing itemtype'))

  const jsonldTypes = collectSchemaTypeList(context.page.jsonldTypes, { lowercase: true })
  const microdataTypes = collectSchemaTypeList(context.page.microdataTypes, { lowercase: true })
  if (!hasSchemaTypeOverlap(jsonldTypes, microdataTypes))
    violations.push(createPageViolation(context, 'SEO-SCHEMA-009', 'P1', 'Inconsistent type signals between JSON-LD and microdata'))

  return violations
}
