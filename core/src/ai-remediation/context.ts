import { get } from 'lodash-es'
import type { CheckPageRecord, RuleCategory, Violation } from '../shared/types'

export interface RuleSignals extends Partial<CheckPageRecord> {
  [key: string]: unknown
}

export interface RuleKnowledgePacket extends Pick<Violation, 'ruleId' | 'message'> {
  signals: RuleSignals
}

type SignalDimension = Uppercase<RuleCategory> | 'OTHER'

const SIGNAL_DEFINITIONS: Record<SignalDimension, Record<string, string>> = {
  CONTRACT: { title: 'title', description: 'description', h1: 'h1First', pageType: 'pageType' },
  INDEX: { robots: 'robots', xRobots: 'xRobotsTag', statusCode: 'statusCode', contentType: 'contentType', hasRefresh: 'hasMetaRefresh' },
  CANONICAL: { canonical: 'canonical', canonicalCount: 'canonicalCount', queryParams: 'queryParamKeys', urlHasQuery: 'urlHasQuery' },
  SCHEMA: { schema: 'schema', jsonldTypes: 'jsonldTypes', microdataTypes: 'microdataTypes', jsonldParseErrors: 'jsonldParseErrorCount' },
  SOCIAL: { ogTitle: 'ogTitle', ogDescription: 'ogDescription', ogImage: 'ogImage', twitterCard: 'twitterCard' },
  CONTENT: { wordCount: 'wordCount', h1Count: 'h1Count', h1First: 'h1First', paragraphCount: 'paragraphCount', internalLinkCount: 'internalLinkCount' },
  MEDIA: { imageCount: 'imageCount', imageMissingAltCount: 'imageMissingAltCount', imageMissingDimensionsCount: 'imageMissingDimensionsCount' },
  I18N: { hreflangEntries: 'hreflangEntries', lang: 'lang', canonical: 'canonical' },
  CWV: { responseTimeMs: 'responseTimeMs', headBlockingScriptCount: 'headBlockingScriptCount', imageMissingDimensionsCount: 'imageMissingDimensionsCount' },
  REDIRECT: { redirectCount: 'redirectCount', redirectChain: 'redirectChain', url: 'url', targetUrl: 'targetUrl' },
  NORMALIZE: { url: 'url', targetUrl: 'targetUrl', canonical: 'canonical', queryParamKeys: 'queryParamKeys' },
  HOST: { url: 'url', statusCode: 'statusCode', contentType: 'contentType' },
  RENDER: { renderMode: 'renderMode', title: 'title', description: 'description' },
  GATE: { indexable: 'indexable', statusCode: 'statusCode', pageType: 'pageType' },
  OTHER: { url: 'url', pageType: 'pageType', indexable: 'indexable' },
}

function trimSignal(value: unknown, path: string): unknown {
  if (typeof value === 'string')
    return value.slice(0, 400)

  if (path === 'schema' && Array.isArray(value)) {
    return value.slice(0, 3).map((item) => {
      const entity = item as Record<string, unknown>
      return {
        type: entity['@type'],
        sample: JSON.stringify(entity).slice(0, 200),
      }
    })
  }

  if (Array.isArray(value))
    return value.slice(0, 20)

  return value
}

export function collectRuleKnowledgePacket(violation: Violation, page: CheckPageRecord): RuleKnowledgePacket {
  const dimension = violation.dimension.toUpperCase() as SignalDimension
  const schema = SIGNAL_DEFINITIONS[dimension] ?? SIGNAL_DEFINITIONS.OTHER

  const signals: RuleSignals = {
    url: page.url,
    pageType: page.pageType,
    indexable: page.indexable,
  }

  for (const [key, path] of Object.entries(schema)) {
    const value = trimSignal(get(page, path), path)
    if (value !== undefined)
      signals[key] = value
  }

  return {
    ruleId: violation.ruleId,
    message: violation.message,
    signals,
  }
}
