<script>
const { buildSeoHead } = require('../shared/seoHead.example')

export default {
  head() {
    const category = String(this.$route.params.category || 'electronics')
    return buildSeoHead({
      title: 'Wholesale ' + category + ' Suppliers | Chinagoods',
      description: 'Browse verified ' + category + ' suppliers and products in Yiwu market.',
      canonicalPathOrUrl: this.$route.path,
      indexable: true,
      schema: [
        { '@context': 'https://schema.org', '@type': 'CollectionPage', name: category },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [] },
      ],
    }, this)
  },
}
</script>

<template>
  <main>
    <h1>plp page template</h1>
  </main>
</template>
