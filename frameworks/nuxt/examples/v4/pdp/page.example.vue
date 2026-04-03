<script setup lang="ts">
import { usePageSeo } from '../shared/usePageSeo.example'

const route = useRoute()
const product = ref({ id: '123', slug: 'demo-product', name: 'Demo Product', sku: 'SKU-001', price: '99.00' })

usePageSeo({
  title: product.value.name + ' | Chinagoods',
  description: 'Buy ' + product.value.name + ' with wholesale pricing and fast sourcing on Chinagoods.',
  canonicalPathOrUrl: '/product/' + product.value.slug + '-' + product.value.id,
  indexable: true,
  schema: { '@context': 'https://schema.org', '@type': 'Product', name: product.value.name, sku: product.value.sku, offers: { '@type': 'Offer', priceCurrency: 'USD', price: product.value.price } },
})
</script>

<template>
  <main>
    <h1>pdp page template</h1>
  </main>
</template>
