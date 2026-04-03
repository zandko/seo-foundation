<script setup lang="ts">
import { usePageSeo } from '../shared/usePageSeo.example'

const route = useRoute()
const categoryName = computed(() => String(route.params.category || 'electronics'))

usePageSeo({
  title: 'Wholesale ' + categoryName.value + ' Suppliers | Chinagoods',
  description: 'Browse verified ' + categoryName.value + ' suppliers and products in Yiwu market.',
  canonicalPathOrUrl: route.path,
  indexable: true,
  schema: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: categoryName.value }, { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [] }],
})
</script>

<template>
  <main>
    <h1>plp page template</h1>
  </main>
</template>
