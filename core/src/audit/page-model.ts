import type { ExtractSeoFieldsOutput } from '../html-extractor'
import { hasNoindex } from '../rule-engine'
import { inferPageTypeFromUrl } from '../shared/page-types'
import type { CheckPageRecord } from '../shared/types'
import { extractQueryParamKeys } from '../shared/url'
import type { FetchHtmlResult } from './fetcher'

interface BuildCheckPageRecordInput {
  targetUrl: string
  fetched: FetchHtmlResult
  extracted: ExtractSeoFieldsOutput
}

export function buildCheckPageRecord({ targetUrl, fetched, extracted }: BuildCheckPageRecordInput): CheckPageRecord {
  const finalUrl = fetched.finalUrl || targetUrl
  const canonical = extracted.canonical || finalUrl
  const robots = extracted.robots || 'index,follow'
  const pageType = inferPageTypeFromUrl(finalUrl)
  const hasIndexBlock = hasNoindex(robots) || hasNoindex(fetched.xRobotsTag)
  const indexable = !hasIndexBlock
  const queryKeys = extractQueryParamKeys(finalUrl)

  return {
    url: finalUrl,
    targetUrl,
    statusCode: fetched.status,
    contentType: fetched.contentType,
    responseTimeMs: fetched.responseTimeMs,
    htmlBytes: fetched.htmlBytes,
    redirectCount: fetched.redirectCount,
    redirectChain: fetched.redirectChain,
    xRobotsTag: fetched.xRobotsTag,
    fetchOk: fetched.ok,
    fetchError: fetched.error,
    pageType,
    indexable,
    title: extracted.title,
    description: extracted.description,
    canonical,
    canonicalCount: extracted.canonicalCount,
    robots,
    schema: extracted.schema,
    jsonldParseErrorCount: extracted.jsonldParseErrorCount,
    jsonldTypes: extracted.jsonldTypes,
    h1Count: extracted.h1Count,
    h2Count: extracted.h2Count,
    h3Count: extracted.h3Count,
    h1First: extracted.h1First,
    ogTitle: extracted.ogTitle,
    ogDescription: extracted.ogDescription,
    ogImage: extracted.ogImage,
    twitterCard: extracted.twitterCard,
    twitterTitle: extracted.twitterTitle,
    twitterDescription: extracted.twitterDescription,
    viewport: extracted.viewport,
    charset: extracted.charset,
    hasMetaRefresh: extracted.hasMetaRefresh,
    hreflangCount: extracted.hreflangCount,
    lang: extracted.lang,
    imageCount: extracted.imageCount,
    imageMissingAltCount: extracted.imageMissingAltCount,
    imageMissingDimensionsCount: extracted.imageMissingDimensionsCount,
    imageLazyCount: extracted.imageLazyCount,
    internalLinkCount: extracted.internalLinkCount,
    externalLinkCount: extracted.externalLinkCount,
    linkNofollowCount: extracted.linkNofollowCount,
    internalLinks: extracted.internalLinks,
    paragraphCount: extracted.paragraphCount,
    listCount: extracted.listCount,
    tableCount: extracted.tableCount,
    microdataItemScopeCount: extracted.microdataItemScopeCount,
    microdataItemTypeCount: extracted.microdataItemTypeCount,
    microdataItemPropCount: extracted.microdataItemPropCount,
    microdataMissingTypeCount: extracted.microdataMissingTypeCount,
    microdataTypes: extracted.microdataTypes,
    headScriptCount: extracted.headScriptCount,
    headBlockingScriptCount: extracted.headBlockingScriptCount,
    hreflangEntries: extracted.hreflangEntries,
    wordCount: extracted.wordCount,
    contentFingerprint: extracted.contentFingerprint,
    urlHasQuery: queryKeys.length > 0,
    queryParamCount: queryKeys.length,
    queryParamKeys: queryKeys,
  }
}
