import type { Metadata } from 'next'
import { buildMetadata, safeJsonLd } from '../shared/seo.server.example'

type Params = { slug: string }

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return buildMetadata({
    title: 'How to Source in Yiwu | Chinagoods Insights',
    description: 'Practical sourcing guide for global buyers.',
    canonicalPathOrUrl: '/insights/' + params.slug,
    indexable: true,
  })
}

export default async function Page({ params }: { params: Params }) {
  const schema = { '@context': 'https://schema.org', '@type': 'Article', headline: 'How to Source in Yiwu', datePublished: '2026-01-01', author: { '@type': 'Organization', name: 'Chinagoods' } }
  const schemaList = Array.isArray(schema) ? schema : [schema]

  return (
    <main>
      <h1>content page template</h1>
      {schemaList.map((item, index) => (
        <script
          key={
            'content-schema-' + index
          }
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(item) }}
        />
      ))}
    </main>
  )
}
