<script>
const { buildSeoHead } = require('../shared/seoHead.example')

export default {
  head() {
    const brand = String(this.$route.params.brand || 'acme')
    return buildSeoHead({
      title: brand + ' Official Wholesale Store | Chinagoods',
      description: 'Discover ' + brand + ' catalog, factory profile and hot products.',
      canonicalPathOrUrl: this.$route.path,
      indexable: true,
      schema: [
        { '@context': 'https://schema.org', '@type': 'WebPage', name: brand },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [] },
      ],
    }, this)
  },
}
</script>

<template>
  <main>
    <h1>brand page template</h1>
  </main>
</template>
