import type { GetServerSidePropsContext, InferGetServerSidePropsType } from 'next'
import { SeoHead, type SeoPage } from '../shared/seo.pages-router.example'

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const campaign = String(context.params?.campaign || 'mid-year-sale')
  return {
    props: {
      title: campaign + ' | Official Campaign | Chinagoods',
      description: 'Join ' + campaign + ' and get limited-time wholesale opportunities.',
      canonicalPathOrUrl: '/campaign/' + campaign,
      indexable: true,
      schema: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: campaign }],
    },
  }
}

const Page: SeoPage = (props: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  return (
    <main>
      <SeoHead {...props} />
      <h1>campaign page template</h1>
    </main>
  )
}

export default Page
