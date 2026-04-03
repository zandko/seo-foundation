<script setup lang="ts">
import { usePageSeo } from '../shared/usePageSeo.example'

const route = useRoute()
const campaign = computed(() => String(route.params.campaign || 'mid-year-sale'))

usePageSeo({
  title: campaign.value + ' | Official Campaign | Chinagoods',
  description: 'Join ' + campaign.value + ' and get limited-time wholesale opportunities.',
  canonicalPathOrUrl: route.path,
  indexable: true,
  schema: { '@context': 'https://schema.org', '@type': 'WebPage', name: campaign.value },
})
</script>

<template>
  <main>
    <h1>campaign page template</h1>
  </main>
</template>
