<script>
const { buildSeoHead } = require('../shared/seoHead.example')

export default {
  head() {
    const campaign = String(this.$route.params.campaign || 'mid-year-sale')
    return buildSeoHead({
      title: campaign + ' | Official Campaign | Chinagoods',
      description: 'Join ' + campaign + ' and get limited-time wholesale opportunities.',
      canonicalPathOrUrl: this.$route.path,
      indexable: true,
      schema: { '@context': 'https://schema.org', '@type': 'WebPage', name: campaign },
    }, this)
  },
}
</script>

<template>
  <main>
    <h1>campaign page template</h1>
  </main>
</template>
