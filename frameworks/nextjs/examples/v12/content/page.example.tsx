import type { GetServerSidePropsContext, InferGetServerSidePropsType } from 'next'
import { SeoHead, type SeoPage } from '../shared/seo.pages-router.example'

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const slug = String(context.params?.slug || 'how-to-source-in-yiwu')
  return {
    props: {
      title: 'How to Source in Yiwu | Chinagoods Insights',
      description: 'Practical sourcing guide for global buyers.',
      canonicalPathOrUrl: '/insights/' + slug,
      indexable: true,
      schema: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'How to Source in Yiwu', datePublished: '2026-01-01', author: { '@type': 'Organization', name: 'Chinagoods' } }],
    },
  }
}

const Page: SeoPage = (props: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  return (
    <main>
      <SeoHead {...props} />
      <h1>content page template</h1>
    </main>
  )
}

export default Page
