import type { HreflangEntry, JsonObject } from '../shared/types'

export type AttrMap = Record<string, string>

export interface ExtractSeoFieldsOptions {
  baseUrl?: string
}

export interface ExtractSeoFieldsOutput {
  title: string
  description: string
  robots: string
  canonical: string
  canonicalCount: number
  schema: JsonObject[]
  jsonldParseErrorCount: number
  jsonldTypes: string[]
  h1Count: number
  h2Count: number
  h3Count: number
  h1First: string
  ogTitle: string
  ogDescription: string
  ogImage: string
  twitterCard: string
  twitterTitle: string
  twitterDescription: string
  viewport: string
  charset: string
  hasMetaRefresh: boolean
  hreflangCount: number
  lang: string
  imageCount: number
  imageMissingAltCount: number
  imageMissingDimensionsCount: number
  imageLazyCount: number
  internalLinkCount: number
  externalLinkCount: number
  linkNofollowCount: number
  internalLinks: string[]
  paragraphCount: number
  listCount: number
  tableCount: number
  microdataItemScopeCount: number
  microdataItemTypeCount: number
  microdataItemPropCount: number
  microdataMissingTypeCount: number
  microdataTypes: string[]
  headScriptCount: number
  headBlockingScriptCount: number
  hreflangEntries: HreflangEntry[]
  wordCount: number
  contentFingerprint: string
}
