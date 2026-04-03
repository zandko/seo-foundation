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

export function buildCheckPageRecord({ targetUrl, fetched, extracted }) {
  const finalUrl = fetched.finalUrl || targetUrl
  const canonical = extracted.canonical || finalUrl
  const robots = extracted.robots || 'index,follow'
  const pageType = inferPageType(finalUrl)
  const indexable = inferIndexable(robots)

  return {
    url: finalUrl,
    pageType,
    indexable,
    title: extracted.title || '',
    description: extracted.description || '',
    canonical,
    robots,
    schema: extracted.schema,
  }
}
