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

exports.buildSeoPayload = function buildSeoPayload(input, { origin }) {
  const canonical = absoluteCanonical(input.canonicalPathOrUrl, origin)
  const schemaList = Array.isArray(input.schema) ? input.schema : input.schema ? [input.schema] : []

  return {
    title: input.title,
    description: input.description,
    canonical,
    robots: robotsContent(input.indexable !== false),
    schemaJson: schemaList.map(item => safeJsonLd(item)),
  }
}
