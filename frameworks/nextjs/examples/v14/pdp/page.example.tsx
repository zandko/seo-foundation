import type { Metadata } from 'next'
import { buildMetadata, safeJsonLd } from '../shared/seo.server.example'

type Params = { slug: string }

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return buildMetadata({
    title: 'Demo Product | Chinagoods',
    description: 'Buy Demo Product with wholesale pricing and fast sourcing on Chinagoods.',
    canonicalPathOrUrl: '/product/' + params.slug,
    indexable: true,
  })
}

export default async function Page({ params }: { params: Params }) {
  const schema = { '@context': 'https://schema.org', '@type': 'Product', name: 'Demo Product', sku: 'SKU-001', offers: { '@type': 'Offer', priceCurrency: 'USD', price: '99.00' } }
  const schemaList = Array.isArray(schema) ? schema : [schema]

  return (
    <main>
      <h1>pdp page template</h1>
      {schemaList.map((item, index) => (
        <script
          key={
            'pdp-schema-' + index
          }
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(item) }}
        />
      ))}
    </main>
  )
}
