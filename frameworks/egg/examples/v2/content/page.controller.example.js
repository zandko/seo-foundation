// app/controller/content.js
const { Controller } = require('egg')

class ContentController extends Controller {
  async show() {
    const { ctx } = this
    const article = {
      slug: String(ctx.params.slug || 'how-to-source-in-yiwu'),
      title: 'How to Source in Yiwu',
      excerpt: 'Practical sourcing guide for global buyers.',
      publishedAt: '2026-01-01',
    }

    ctx.state.seo = ctx.helper.buildSeoPayload({
      title: article.title + ' | Chinagoods Insights',
      description: article.excerpt,
      canonicalPathOrUrl: '/insights/' + article.slug,
      indexable: true,
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        datePublished: article.publishedAt,
        author: { '@type': 'Organization', name: 'Chinagoods' },
      },
    }, { origin: ctx.app.config.siteUrl })

    await ctx.render('content/detail.njk', { article })
  }
}

module.exports = ContentController
