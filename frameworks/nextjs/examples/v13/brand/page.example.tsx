import type { Metadata } from 'next'
import { buildMetadata, safeJsonLd } from '../shared/seo.server.example'

type Params = { brand: string }

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return buildMetadata({
    title: params.brand + ' Official Wholesale Store | Chinagoods',
    description: 'Discover ' + params.brand + ' catalog, factory profile and hot products.',
    canonicalPathOrUrl: '/brand/' + params.brand,
    indexable: true,
  })
}

export default async function Page({ params }: { params: Params }) {
  const schema = [{ '@context': 'https://schema.org', '@type': 'WebPage', name: params.brand }, { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [] }]
  const schemaList = Array.isArray(schema) ? schema : [schema]

  return (
    <main>
      <h1>brand page template</h1>
      {schemaList.map((item, index) => (
        <script
          key={
            'brand-schema-' + index
          }
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(item) }}
        />
      ))}
    </main>
  )
}
