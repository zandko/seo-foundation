<script>
const { buildSeoHead } = require('../shared/seoHead.example')

export default {
  head() {
    const product = { id: '123', slug: 'demo-product', name: 'Demo Product', sku: 'SKU-001', price: '99.00' }
    return buildSeoHead({
      title: product.name + ' | Chinagoods',
      description: 'Buy ' + product.name + ' with wholesale pricing and fast sourcing on Chinagoods.',
      canonicalPathOrUrl: '/product/' + product.slug + '-' + product.id,
      indexable: true,
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        sku: product.sku,
        offers: { '@type': 'Offer', priceCurrency: 'USD', price: product.price },
      },
    }, this)
  },
}
</script>

<template>
  <main>
    <h1>pdp page template</h1>
  </main>
</template>
