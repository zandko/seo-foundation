<script>
const { buildSeoHead } = require('../shared/seoHead.example')

export default {
  head() {
    const article = {
      slug: 'how-to-source-in-yiwu',
      title: 'How to Source in Yiwu',
      excerpt: 'Practical sourcing guide for global buyers.',
      publishedAt: '2026-01-01',
    }
    return buildSeoHead({
      title: article.title + ' | Chinagoods Insights',
      description: article.excerpt,
      canonicalPathOrUrl: '/insights/' + article.slug,
      indexable: true,
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        datePublished: article.publishedAt,
      },
    }, this)
  },
}
</script>

<template>
  <main>
    <h1>content page template</h1>
  </main>
</template>
