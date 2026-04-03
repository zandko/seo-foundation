import type { GetServerSidePropsContext, InferGetServerSidePropsType } from 'next'
import { SeoHead, type SeoPage } from '../shared/seo.pages-router.example'

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const category = String(context.params?.category || 'electronics')
  return {
    props: {
      title: 'Wholesale ' + category + ' Suppliers | Chinagoods',
      description: 'Browse verified ' + category + ' suppliers and products in Yiwu market.',
      canonicalPathOrUrl: '/category/' + category,
      indexable: true,
      schema: [
        { '@context': 'https://schema.org', '@type': 'CollectionPage', name: category },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [] },
      ],
    },
  }
}

const Page: SeoPage = (props: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  return (
    <main>
      <SeoHead {...props} />
      <h1>plp page template</h1>
    </main>
  )
}

export default Page
