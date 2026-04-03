import type { GetServerSidePropsContext, InferGetServerSidePropsType } from 'next'
import { SeoHead, type SeoPage } from '../shared/seo.pages-router.example'

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const brand = String(context.params?.brand || 'acme')
  return {
    props: {
      title: brand + ' Official Wholesale Store | Chinagoods',
      description: 'Discover ' + brand + ' catalog, factory profile and hot products.',
      canonicalPathOrUrl: '/brand/' + brand,
      indexable: true,
      schema: [
        { '@context': 'https://schema.org', '@type': 'WebPage', name: brand },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [] },
      ],
    },
  }
}

const Page: SeoPage = (props: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  return (
    <main>
      <SeoHead {...props} />
      <h1>brand page template</h1>
    </main>
  )
}

export default Page
