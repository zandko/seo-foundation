import { get } from 'lodash-es'
import type { CheckPageRecord, Violation } from '../shared/types'

/**
 * AI-specific signals.
 * We leverage 'Partial<CheckPageRecord>' to keep it DRY,
 * while using a specialized interface to allow for transformed data.
 */
export interface RuleSignals extends Partial<CheckPageRecord> {
  // We can add specific AI-only signals here if needed
  [key: string]: unknown 
}

/**
 * The Packet fed to AI.
 * We 'Pick' the essential fields from the standard 'Violation' type.
 */
export interface RuleKnowledgePacket extends Pick<Violation, 'ruleId' | 'message'> {
  signals: RuleSignals
}

/**
 * Comprehensive Signal Registry.
 * Paths match the keys in CheckPageRecord.
 */
const SIGNAL_DEFINITIONS: Record<string, Record<string, string>> = {
  CONTRACT: { title: 'title', description: 'description', h1: 'h1Text', excerpt: 'bodyTextExcerpt' },
  SCHEMA: { jsonld: 'jsonld', microdata: 'microdataTypes', pageType: 'pageType', headings: 'headings' },
  CANONICAL: { canonical: 'canonical', canonicalCount: 'canonicalCount', queryParams: 'queryParamKeys' },
  INDEX: { robots: 'robots', xRobots: 'xRobotsTag', statusCode: 'statusCode', contentType: 'contentType', hasRefresh: 'hasMetaRefresh' },
  SOCIAL: { ogTitle: 'ogTitle', ogDescription: 'ogDescription', twitterCard: 'twitterCard' },
  I18N: { hreflang: 'hreflang', canonical: 'canonical' },
  MEDIA: { imgCount: 'imageCount', missingAlt: 'imageMissingAltCount', missingDim: 'imageMissingDimensionsCount' },
  CWV: { ttfb: 'responseTimeMs', scripts: 'headBlockingScriptCount', cls: 'imageMissingDimensionsCount' },
  HOST: { robotsTxt: 'robots.content', sitemapUrl: 'sitemap.url', sitemapIsXml: 'sitemap.isXml' },
  REDIRECT: { count: 'redirectCount', chain: 'redirectChain' },
  RENDER: { mode: 'renderMode' }
}

export class AiContextCollector {
  /**
   * Refined collector that reuses base types while performing AI-specific pruning.
   */
  static collect(violation: Violation, page: CheckPageRecord): RuleKnowledgePacket {
    const dimension = violation.ruleId.split('-')[1]?.toUpperCase() || 'CONTRACT'
    const schema = SIGNAL_DEFINITIONS[dimension] || SIGNAL_DEFINITIONS.CONTRACT

    // 1. Initial signals from core page data (DRY)
    const signals: RuleSignals = {
      url: page.url,
      pageType: page.pageType,
      indexable: page.indexable
    }

    // 2. Dynamic extraction & Transformation
    for (const [key, path] of Object.entries(schema)) {
      let val: unknown = get(page, path)

      // Strategic pruning for Token efficiency
      if (path === 'bodyTextExcerpt' && typeof val === 'string') {
        val = val.slice(0, 400)
      } else if (path === 'jsonld' && Array.isArray(val)) {
        val = val.map(s => {
          const type = (s as Record<string, unknown>)['@type']
          return `@type: ${type}, content: ${JSON.stringify(s).slice(0, 200)}`
        })
      }

      if (val !== undefined) {
        signals[key] = val
      }
    }

    return {
      ruleId: violation.ruleId,
      message: violation.message,
      signals
    }
  }
}
