import { z } from 'zod'
import { asRecord, lowerSet, nonEmpty } from '../shared/guards'
import { getPageSchemaTypes } from '../shared/page-types'
import { hasRobotsConflict } from '../shared/robots'
import {
  choosePrimaryEntity,
  collectJsonLdEntities,
  missingJsonLdCoreKeys,
  schemaTypeList as collectSchemaTypeList,
  schemaTypes,
} from '../shared/schema'
import {
  canonicalHasSamePageParam,
  hasQueryParams,
  hasTrackingParams,
  isAbsoluteHttpUrl,
  isHtmlContentType,
  pageNumberFromUrl,
  urlProtocol,
} from '../shared/url'
import type { JsonObject } from '../shared/types'
import { VALID_PAGE_TYPE_SET } from '../shared/page-types'
import type { PageRuleContext } from './context'
import type { PageRuntimeEvaluator, RuntimeRule, ViolationDraft } from './types'
import { toViolation } from './types'
import { NON_NEGATIVE_NUMBER_SCHEMA, RATIO_SCHEMA, requiredNumberParam } from './params'

function asSchemaObject(node: unknown): JsonObject {
  return asRecord(node) ?? {}
}

function pageDraft(page: { url: string, pageType: string }, message: string): ViolationDraft[] {
  return [{ page, message }]
}

const PAGE_RUNTIME_PARAM_SCHEMAS: Readonly<Partial<Record<string, z.ZodTypeAny>>> = {
  word_count_min: z.object({ minWords: NON_NEGATIVE_NUMBER_SCHEMA }),
  image_alt_ratio_max: z.object({ maxRatio: RATIO_SCHEMA }),
  image_dimensions_ratio_max: z.object({ maxRatio: RATIO_SCHEMA }),
  response_time_max: z.object({ maxMs: NON_NEGATIVE_NUMBER_SCHEMA }),
  cwv_image_dimensions_ratio_max: z.object({ maxRatio: RATIO_SCHEMA }),
  redirect_hops_max: z.object({ maxHops: NON_NEGATIVE_NUMBER_SCHEMA }),
}

export const PAGE_EVALUATORS: Readonly<Record<string, PageRuntimeEvaluator>> = {
  title_non_empty: (context, rule) => {
    if (nonEmpty(context.page.title))
      return []
    return pageDraft(context.page, 'title is empty')
  },
  canonical_non_empty: (context, rule) => {
    if (nonEmpty(context.canonical))
      return []
    return pageDraft(context.page, 'canonical is empty')
  },
  description_non_empty_on_indexable: (context, rule) => {
    if (!context.indexable || nonEmpty(context.page.description))
      return []
    return pageDraft(context.page, 'description is empty on indexable page')
  },
  robots_no_conflict: (context, rule) => {
    if (!hasRobotsConflict(context.page.robots))
      return []
    return pageDraft(context.page, 'robots instruction conflict')
  },
  page_type_valid: (context, rule) => {
    if (VALID_PAGE_TYPE_SET.has(context.pageType))
      return []
    return pageDraft(context.page, `Invalid pageType: ${context.pageType}`)
  },
  canonical_absolute_url: (context, rule) => {
    if (!nonEmpty(context.canonical) || isAbsoluteHttpUrl(context.canonical))
      return []
    return pageDraft(context.page, 'canonical must be an absolute URL')
  },
  canonical_without_tracking: (context, rule) => {
    if (!nonEmpty(context.canonical) || !hasTrackingParams(context.canonical))
      return []
    return pageDraft(context.page, 'canonical should not contain tracking parameters')
  },
  canonical_matches_final_url: (context, rule) => {
    if (!context.canonicalNormalized || !context.finalNormalized || context.canonicalNormalized === context.finalNormalized)
      return []
    return pageDraft(context.page, 'canonical should match the final URL after normalization')
  },
  canonical_count_max_one: (context, rule) => {
    if (context.page.canonicalCount <= 1)
      return []
    return pageDraft(context.page, 'canonical tag should not be output repeatedly')
  },
  pagination_canonical_retains_page_param: (context, rule) => {
    const pageNumber = pageNumberFromUrl(context.finalUrl)
    if (!context.indexable || context.hasIndexBlock || !context.hasPageParam || context.hasFacetParams || pageNumber <= 1)
      return []
    if (canonicalHasSamePageParam(context.canonical, pageNumber))
      return []
    return pageDraft(context.page, 'Pagination page canonical is recommended to retain the current page number parameter')
  },
  status_code_is_200: (context, rule) => {
    if (context.page.statusCode === 200)
      return []
    return pageDraft(context.page, `Anomalous HTTP status code: ${context.page.statusCode}`)
  },
  content_type_is_html: (context, rule) => {
    if (isHtmlContentType(context.page.contentType))
      return []
    return pageDraft(context.page, `Content type is not HTML: ${context.page.contentType ?? '(empty)'}`)
  },
  indexable_not_blocked_by_noindex: (context, rule) => {
    if (!context.indexable || !context.hasIndexBlock)
      return []
    return pageDraft(context.page, 'Indexable page should not contain noindex (meta or X-Robots-Tag)')
  },
  meta_refresh_absent: (context, rule) => {
    if (!context.page.hasMetaRefresh)
      return []
    return pageDraft(context.page, 'Use of meta refresh for redirection is discouraged')
  },
  facet_index_strategy: (context, rule) => {
    if (!context.indexable || !context.hasFacetParams || context.hasIndexBlock || !hasQueryParams(context.canonical))
      return []
    return pageDraft(context.page, 'Filter/sort parameter pages should be noindex or have canonical converged')
  },
  schema_exists_on_indexable_non_generic: (context, rule) => {
    if (!context.indexable || context.pageType === 'generic' || context.hasStructuredData)
      return []
    return pageDraft(context.page, `${context.pageType} is missing schema`)
  },
  schema_items_have_context_and_type: (context, rule) => {
    const drafts: ViolationDraft[] = []
    for (let index = 0; index < context.schemaList.length; index += 1) {
      const schema = asSchemaObject(context.schemaList[index])
      if (!nonEmpty(schema['@context']) || !nonEmpty(schema['@type']))
        drafts.push({ page: context.page, message: `Schema #${index + 1} is missing @context/@type` })
    }
    return drafts
  },
  schema_context_is_schema_org: (context, rule) => {
    const drafts: ViolationDraft[] = []
    for (let index = 0; index < context.schemaList.length; index += 1) {
      const schema = asSchemaObject(context.schemaList[index])
      if (!nonEmpty(schema['@context']) || !nonEmpty(schema['@type']))
        continue
      const schemaContext = typeof schema['@context'] === 'string' ? schema['@context'].trim() : ''
      if (schemaContext !== 'https://schema.org')
        drafts.push({ page: context.page, message: `@context for schema #${index + 1} must be https://schema.org` })
    }
    return drafts
  },
  schema_type_matches_page_type: (context, rule) => {
    const expectedTypes = getPageSchemaTypes(context.pageType)
    if (!context.indexable || expectedTypes.length === 0 || !context.hasStructuredData)
      return []
    const declaredTypes = lowerSet(context.page.jsonldTypes)
    const microdataTypes = lowerSet(collectSchemaTypeList(context.page.microdataTypes, { lowercase: true }))
    const extractedTypes = lowerSet([...schemaTypes(context.schemaList)])
    const actualTypes = new Set([...declaredTypes, ...extractedTypes, ...microdataTypes])
    const missing = expectedTypes.filter(type => !actualTypes.has(type.toLowerCase()))
    if (missing.length === 0)
      return []
    return pageDraft(context.page, `${context.pageType} is missing expected schema types: ${missing.join(', ')}`)
  },
  jsonld_parse_errors_zero: (context, rule) => {
    if (context.page.jsonldParseErrorCount <= 0)
      return []
    return pageDraft(context.page, `Number of JSON-LD parse errors: ${context.page.jsonldParseErrorCount}`)
  },
  jsonld_core_fields_complete: (context, rule) => {
    if (!context.indexable || context.schemaList.length === 0)
      return []
    const entities = collectJsonLdEntities(context.schemaList)
    const primary = choosePrimaryEntity(entities, context.pageType)
    const missingKeys = missingJsonLdCoreKeys(primary, context.pageType)
    if (missingKeys.length === 0)
      return []
    const preview = missingKeys.slice(0, 5).join(', ')
    const suffix = missingKeys.length > 5 ? ' ...' : ''
    return pageDraft(context.page, `Missing critical JSON-LD fields: ${preview}${suffix}`)
  },
  microdata_itemscope_has_itemtype: (context, rule) => {
    if (context.page.microdataMissingTypeCount <= 0)
      return []
    return pageDraft(context.page, 'Microdata has itemscope but is missing itemtype')
  },
  og_title_description_present: (context, rule) => {
    if (!context.indexable)
      return []
    if (nonEmpty(context.page.ogTitle) && nonEmpty(context.page.ogDescription))
      return []
    return pageDraft(context.page, 'Indexable pages are recommended to supplement missing og:title and og:description')
  },
  twitter_card_present: (context, rule) => {
    if (!context.indexable || nonEmpty(context.page.twitterCard))
      return []
    return pageDraft(context.page, 'Indexable pages are recommended to supplement missing twitter:card')
  },
  word_count_min: (context, rule) => {
    if (!context.indexable)
      return []
    const minWords = requiredNumberParam(rule, 'minWords')
    if (context.page.wordCount >= minWords)
      return []
    return pageDraft(context.page, 'Low information volume in main content; recommended to supplement body content')
  },
  h1_present: (context, rule) => {
    if (context.page.h1Count > 0)
      return []
    return pageDraft(context.page, 'Recommended to provide exactly one H1')
  },
  h1_max_one: (context, rule) => {
    if (context.page.h1Count <= 1)
      return []
    return pageDraft(context.page, 'H1 count should be 1; avoid multiple primary headings')
  },
  image_alt_ratio_max: (context, rule) => {
    if (context.page.imageCount <= 0)
      return []
    const maxRatio = requiredNumberParam(rule, 'maxRatio')
    const ratio = context.page.imageMissingAltCount / context.page.imageCount
    if (ratio <= maxRatio)
      return []
    return pageDraft(context.page, 'High ratio of missing image alt tags')
  },
  image_dimensions_ratio_max: (context, rule) => {
    if (context.page.imageCount <= 0)
      return []
    const maxRatio = requiredNumberParam(rule, 'maxRatio')
    const ratio = context.page.imageMissingDimensionsCount / context.page.imageCount
    if (ratio <= maxRatio)
      return []
    return pageDraft(context.page, 'High ratio of missing image dimensions')
  },
  response_time_max: (context, rule) => {
    const maxMs = requiredNumberParam(rule, 'maxMs')
    if (context.page.responseTimeMs <= maxMs)
      return []
    return pageDraft(context.page, `High response time (Proxy LCP risk): ${context.page.responseTimeMs}ms`)
  },
  head_blocking_scripts_absent: (context, rule) => {
    if (context.page.headBlockingScriptCount <= 0)
      return []
    return pageDraft(context.page, `Blocking scripts found in head: ${context.page.headBlockingScriptCount}`)
  },
  cwv_image_dimensions_ratio_max: (context, rule) => {
    if (context.page.imageCount <= 0)
      return []
    const maxRatio = requiredNumberParam(rule, 'maxRatio')
    const ratio = context.page.imageMissingDimensionsCount / context.page.imageCount
    if (ratio <= maxRatio)
      return []
    return pageDraft(context.page, 'High ratio of missing image dimensions (Proxy CLS risk)')
  },
  no_https_to_http_downgrade: (context, rule) => {
    const hasProtocolDowngrade = context.page.redirectChain.some((hop) => {
      const from = urlProtocol(hop.from)
      const to = urlProtocol(hop.to)
      return from === 'https:' && to === 'http:'
    })
    if (!hasProtocolDowngrade)
      return []
    return pageDraft(context.page, 'Redirection chain contains https -> http protocol downgrade')
  },
  redirect_hops_max: (context, rule) => {
    const maxHops = requiredNumberParam(rule, 'maxHops')
    if (context.page.redirectCount <= maxHops)
      return []
    return pageDraft(context.page, `Excessive redirection hops: ${context.page.redirectCount}`)
  },
  indexable_https_only: (context, rule) => {
    if (!context.indexable || !context.finalProtocol || context.finalProtocol === 'https:')
      return []
    return pageDraft(context.page, 'Indexable pages are recommended to use HTTPS consistently')
  },
  not_csr_only: (context, rule) => {
    if (context.page.renderMode?.toLowerCase() !== 'csr-only')
      return []
    return pageDraft(context.page, 'Critical SEO tags must not be injected via CSR only')
  },
}

export function hasPageEvaluator(evaluator: string): boolean {
  return evaluator in PAGE_EVALUATORS
}

export function getPageRuntimeParamSchema(evaluator: string): z.ZodTypeAny | null {
  return PAGE_RUNTIME_PARAM_SCHEMAS[evaluator] ?? null
}

export function runPageRuntimeRules(context: PageRuleContext, rules: RuntimeRule[]): ReturnType<typeof toViolation>[] {
  const violations: ReturnType<typeof toViolation>[] = []

  for (const rule of rules) {
    const evaluator = PAGE_EVALUATORS[rule.runtime.evaluator]
    if (!evaluator)
      continue
    const drafts = evaluator(context, rule)
    for (const draft of drafts)
      violations.push(toViolation(rule, draft))
  }

  return violations
}
