import type { GetServerSidePropsContext, InferGetServerSidePropsType } from 'next'
import { SeoHead, type SeoPage } from '../shared/seo.pages-router.example'

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const slug = String(context.params?.slug || 'demo-product-123')
  return {
    props: {
      title: 'Demo Product | Chinagoods',
      description: 'Buy Demo Product with wholesale pricing and fast sourcing on Chinagoods.',
      canonicalPathOrUrl: '/product/' + slug,
      indexable: true,
      schema: [{ '@context': 'https://schema.org', '@type': 'Product', name: 'Demo Product', sku: 'SKU-001', offers: { '@type': 'Offer', priceCurrency: 'USD', price: '99.00' } }],
    },
  }
}

const Page: SeoPage = (props: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  return (
    <main>
      <SeoHead {...props} />
      <h1>pdp page template</h1>
    </main>
  )
}

export default Page
