<script setup lang="ts">
import { usePageSeo } from '../shared/usePageSeo.example'

const route = useRoute()
const article = ref({ slug: 'how-to-source-in-yiwu', title: 'How to Source in Yiwu', excerpt: 'Practical sourcing guide for global buyers.', publishedAt: '2026-01-01' })

usePageSeo({
  title: article.value.title + ' | Chinagoods Insights',
  description: article.value.excerpt,
  canonicalPathOrUrl: '/insights/' + article.value.slug,
  indexable: true,
  schema: { '@context': 'https://schema.org', '@type': 'Article', headline: article.value.title, datePublished: article.value.publishedAt, author: { '@type': 'Organization', name: 'Chinagoods' } },
})
</script>

<template>
  <main>
    <h1>content page template</h1>
  </main>
</template>
