<script setup lang="ts">
import { usePageSeo } from '../shared/usePageSeo.example'

const route = useRoute()
const brand = computed(() => String(route.params.brand || 'acme'))

usePageSeo({
  title: brand.value + ' Official Wholesale Store | Chinagoods',
  description: 'Discover ' + brand.value + ' catalog, factory profile and hot products.',
  canonicalPathOrUrl: route.path,
  indexable: true,
  schema: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: brand.value }, { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [] }],
})
</script>

<template>
  <main>
    <h1>brand page template</h1>
  </main>
</template>
