import type { NextPage } from 'next'
import Head from 'next/head'

type JsonLdNode = Record<string, unknown>

type SeoHeadProps = {
  title: string
  description: string
  canonicalPathOrUrl: string
  indexable: boolean
  schema?: JsonLdNode[]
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

function robotsContent(indexable: boolean) {
  return indexable ? 'index,follow,max-image-preview:large' : 'noindex,nofollow'
}

function safeJsonLd(node: JsonLdNode) {
  return JSON.stringify(node).replace(/</g, '\\u003c')
}

export function SeoHead(props: SeoHeadProps) {
  const canonical = absoluteCanonical(props.canonicalPathOrUrl)
  const schemaList = props.schema || []
  return (
    <Head>
      <title>{props.title}</title>
      <meta name="description" content={props.description} />
      <meta name="robots" content={robotsContent(props.indexable)} />
      <link rel="canonical" href={canonical} />
      {schemaList.map((item, index) => (
        <script key={`seo-schema-${index}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(item) }} />
      ))}
    </Head>
  )
}

export type SeoPage = NextPage
