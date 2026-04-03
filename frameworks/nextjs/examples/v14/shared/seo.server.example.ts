import type { Metadata } from 'next'

type JsonLdNode = Record<string, unknown>

type SeoInput = {
  title: string
  description: string
  canonicalPathOrUrl: string
  indexable: boolean
}

function siteOrigin() {
  return String(process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || 'https://www.example.com').replace(/\/$/, '')
}

function absoluteCanonical(pathOrUrl: string) {
  try {
    return new URL(pathOrUrl).toString()
  }
  catch {
    return new URL(pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`, siteOrigin()).toString()
  }
}

export function buildMetadata(input: SeoInput): Metadata {
  const canonical = absoluteCanonical(input.canonicalPathOrUrl)
  return {
    title: input.title,
    description: input.description,
    alternates: { canonical },
    robots: input.indexable
      ? { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } }
      : { index: false, follow: false },
  }
}

export function safeJsonLd(node: JsonLdNode) {
  return JSON.stringify(node).replace(/</g, '\\u003c')
}
