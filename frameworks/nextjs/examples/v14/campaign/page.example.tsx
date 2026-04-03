import type { Metadata } from 'next'
import { buildMetadata, safeJsonLd } from '../shared/seo.server.example'

type Params = { campaign: string }

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return buildMetadata({
    title: params.campaign + ' | Official Campaign | Chinagoods',
    description: 'Join ' + params.campaign + ' and get limited-time wholesale opportunities.',
    canonicalPathOrUrl: '/campaign/' + params.campaign,
    indexable: true,
  })
}

export default async function Page({ params }: { params: Params }) {
  const schema = { '@context': 'https://schema.org', '@type': 'WebPage', name: params.campaign }
  const schemaList = Array.isArray(schema) ? schema : [schema]

  return (
    <main>
      <h1>campaign page template</h1>
      {schemaList.map((item, index) => (
        <script
          key={
            'campaign-schema-' + index
          }
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(item) }}
        />
      ))}
    </main>
  )
}
