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

export const PAGE_QUERY_KEYS: ReadonlySet<string> = new Set([
  'page',
  'p',
  'pageindex',
  'page_no',
])

export const CONTENT_MIN_WORD_COUNT = 80
export const FINGERPRINT_MIN_WORD_COUNT = CONTENT_MIN_WORD_COUNT
export const CWV_RESPONSE_TIME_THRESHOLD_MS = 1200
export const CWV_IMAGE_DIMENSION_MISSING_RATIO_THRESHOLD = 0.2
export const MEDIA_IMAGE_ALT_MISSING_RATIO_THRESHOLD = 0.2
export const MEDIA_IMAGE_DIMENSION_MISSING_RATIO_THRESHOLD = 0.5
