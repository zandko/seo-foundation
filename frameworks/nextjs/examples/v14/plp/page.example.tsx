import type { Metadata } from 'next'
import { buildMetadata, safeJsonLd } from '../shared/seo.server.example'

type Params = { category: string }

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return buildMetadata({
    title: 'Wholesale ' + params.category + ' Suppliers | Chinagoods',
    description: 'Browse verified ' + params.category + ' suppliers and products in Yiwu market.',
    canonicalPathOrUrl: '/category/' + params.category,
    indexable: true,
  })
}

export default async function Page({ params }: { params: Params }) {
  const schema = [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: params.category }, { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [] }]
  const schemaList = Array.isArray(schema) ? schema : [schema]

  return (
    <main>
      <h1>plp page template</h1>
      {schemaList.map((item, index) => (
        <script
          key={
            'plp-schema-' + index
          }
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(item) }}
        />
      ))}
    </main>
  )
}
