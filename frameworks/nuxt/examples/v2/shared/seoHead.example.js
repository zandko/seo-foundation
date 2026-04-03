function absoluteCanonical(pathOrUrl, origin) {
  try {
    return new URL(pathOrUrl).toString()
  }
  catch {
    return new URL(pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`, origin).toString()
  }
}

function robotsContent(indexable) {
  return indexable ? 'index,follow,max-image-preview:large' : 'noindex,nofollow'
}

function safeJsonLd(node) {
  return JSON.stringify(node).replace(/</g, '\\u003c')
}

exports.buildSeoHead = function buildSeoHead(input, ctx) {
  const origin = (ctx && ctx.$config && ctx.$config.siteUrl) || 'https://www.example.com'
  const canonical = absoluteCanonical(input.canonicalPathOrUrl, origin)
  const robots = robotsContent(input.indexable !== false)
  const schemaList = Array.isArray(input.schema) ? input.schema : input.schema ? [input.schema] : []

  return {
    title: input.title,
    meta: [
      { hid: 'description', name: 'description', content: input.description },
      { hid: 'robots', name: 'robots', content: robots },
    ],
    link: [{ hid: 'canonical', rel: 'canonical', href: canonical }],
    script: schemaList.map((item, index) => ({
      hid: `seo-schema-${index}`,
      type: 'application/ld+json',
      json: JSON.parse(safeJsonLd(item)),
    })),
  }
}
