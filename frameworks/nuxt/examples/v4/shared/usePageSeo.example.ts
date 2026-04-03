import type { MaybeRef } from 'vue'

type JsonLdNode = Record<string, unknown>

type SeoInput = {
  title: string
  description: string
  canonicalPathOrUrl: string
  indexable: boolean
  schema?: JsonLdNode | JsonLdNode[]
}

function siteOrigin() {
  const config = useRuntimeConfig()
  const raw = String(config.public.siteUrl || '').trim()
  if (!raw)
    throw new Error('Missing `runtimeConfig.public.siteUrl` for SEO canonical generation')
  return raw.replace(/\/$/, '')
}

function absoluteCanonical(pathOrUrl: string, origin: string) {
  try {
    return new URL(pathOrUrl).toString()
  }
  catch {
    return new URL(pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`, origin).toString()
  }
}

function robotsContent(indexable: boolean) {
  return indexable ? 'index,follow,max-image-preview:large' : 'noindex,nofollow'
}

function safeJsonLd(node: JsonLdNode) {
  return JSON.stringify(node).replace(/</g, '\\u003c')
}

export function usePageSeo(input: MaybeRef<SeoInput>) {
  // Nuxt 4 still recommends composable-based SSR SEO output.
  const value = unref(input)
  const origin = siteOrigin()
  const canonical = absoluteCanonical(value.canonicalPathOrUrl, origin)
  const robots = robotsContent(value.indexable)
  const schemaList = Array.isArray(value.schema) ? value.schema : value.schema ? [value.schema] : []

  useServerSeoMeta({
    title: value.title,
    description: value.description,
    robots,
  })

  useHead({
    link: [{ rel: 'canonical', href: canonical }],
    script: schemaList.map((item, index) => ({
      key: `seo-schema-${index}`,
      type: 'application/ld+json',
      children: safeJsonLd(item),
    })),
  })
}
