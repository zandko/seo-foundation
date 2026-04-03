function inferPageType(urlValue = '') {
  let pathname = ''
  try {
    pathname = new URL(urlValue).pathname.toLowerCase()
  }
  catch {
    pathname = String(urlValue || '').toLowerCase()
  }

  if (/\/product\//.test(pathname) || /\/item\//.test(pathname))
    return 'pdp'
  if (/\/category\//.test(pathname) || /\/search/.test(pathname) || /\/list\//.test(pathname))
    return 'plp'
  if (/\/brand\//.test(pathname))
    return 'brand'
  if (/\/campaign\//.test(pathname) || /\/activity\//.test(pathname))
    return 'campaign'
  if (/\/blog\//.test(pathname) || /\/article\//.test(pathname) || /\/news\//.test(pathname))
    return 'content'
  return 'generic'
}

function inferIndexable(robots = '') {
  const tokens = String(robots)
    .toLowerCase()
    .split(',')
    .map(item => item.trim())
    .filter(Boolean)
  return !tokens.includes('noindex')
}

function queryParamKeys(urlValue = '') {
  try {
    const url = new URL(urlValue)
    return [...new Set([...url.searchParams.keys()].map(key => key.toLowerCase()))]
  }
  catch {
    return []
  }
}

export function buildCheckPageRecord({ targetUrl, fetched, extracted }) {
  const finalUrl = fetched.finalUrl || targetUrl
  const canonical = extracted.canonical || finalUrl
  const robots = extracted.robots || 'index,follow'
  const pageType = inferPageType(finalUrl)
  const indexable = inferIndexable(robots)
  const queryKeys = queryParamKeys(finalUrl)

  return {
    url: finalUrl,
    targetUrl,
    statusCode: Number(fetched.status || 0),
    contentType: String(fetched.contentType || ''),
    responseTimeMs: Number(fetched.responseTimeMs || 0),
    htmlBytes: Number(fetched.htmlBytes || 0),
    redirectCount: Number(fetched.redirectCount || 0),
    redirectChain: Array.isArray(fetched.redirectChain) ? fetched.redirectChain : [],
    xRobotsTag: String(fetched.xRobotsTag || ''),
    fetchOk: Boolean(fetched.ok),
    fetchError: String(fetched.error || ''),
    pageType,
    indexable,
    title: extracted.title || '',
    description: extracted.description || '',
    canonical,
    canonicalCount: Number(extracted.canonicalCount || 0),
    robots,
    schema: extracted.schema,
    jsonldParseErrorCount: Number(extracted.jsonldParseErrorCount || 0),
    jsonldTypes: Array.isArray(extracted.jsonldTypes) ? extracted.jsonldTypes : [],
    h1Count: Number(extracted.h1Count || 0),
    h2Count: Number(extracted.h2Count || 0),
    h3Count: Number(extracted.h3Count || 0),
    h1First: extracted.h1First || '',
    ogTitle: extracted.ogTitle || '',
    ogDescription: extracted.ogDescription || '',
    ogImage: extracted.ogImage || '',
    twitterCard: extracted.twitterCard || '',
    twitterTitle: extracted.twitterTitle || '',
    twitterDescription: extracted.twitterDescription || '',
    viewport: extracted.viewport || '',
    charset: extracted.charset || '',
    hasMetaRefresh: Boolean(extracted.hasMetaRefresh),
    hreflangCount: Number(extracted.hreflangCount || 0),
    lang: extracted.lang || '',
    imageCount: Number(extracted.imageCount || 0),
    imageMissingAltCount: Number(extracted.imageMissingAltCount || 0),
    imageMissingDimensionsCount: Number(extracted.imageMissingDimensionsCount || 0),
    imageLazyCount: Number(extracted.imageLazyCount || 0),
    internalLinkCount: Number(extracted.internalLinkCount || 0),
    externalLinkCount: Number(extracted.externalLinkCount || 0),
    linkNofollowCount: Number(extracted.linkNofollowCount || 0),
    internalLinks: Array.isArray(extracted.internalLinks) ? extracted.internalLinks : [],
    paragraphCount: Number(extracted.paragraphCount || 0),
    listCount: Number(extracted.listCount || 0),
    tableCount: Number(extracted.tableCount || 0),
    microdataItemScopeCount: Number(extracted.microdataItemScopeCount || 0),
    microdataItemTypeCount: Number(extracted.microdataItemTypeCount || 0),
    microdataItemPropCount: Number(extracted.microdataItemPropCount || 0),
    microdataMissingTypeCount: Number(extracted.microdataMissingTypeCount || 0),
    microdataTypes: Array.isArray(extracted.microdataTypes) ? extracted.microdataTypes : [],
    headScriptCount: Number(extracted.headScriptCount || 0),
    headBlockingScriptCount: Number(extracted.headBlockingScriptCount || 0),
    hreflangEntries: Array.isArray(extracted.hreflangEntries) ? extracted.hreflangEntries : [],
    wordCount: Number(extracted.wordCount || 0),
    contentFingerprint: extracted.contentFingerprint || '',
    urlHasQuery: queryKeys.length > 0,
    queryParamCount: queryKeys.length,
    queryParamKeys: queryKeys,
  }
}
