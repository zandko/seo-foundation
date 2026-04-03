// app/controller/brand.js
const { Controller } = require('egg')

class BrandController extends Controller {
  async show() {
    const { ctx } = this
    const brand = String(ctx.params.brand || 'acme')
    ctx.state.seo = ctx.helper.buildSeoPayload({
      title: brand + ' Official Wholesale Store | Chinagoods',
      description: 'Discover ' + brand + ' catalog, factory profile and hot products.',
      canonicalPathOrUrl: '/brand/' + brand,
      indexable: true,
      schema: [
        { '@context': 'https://schema.org', '@type': 'WebPage', name: brand },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [] },
      ],
    }, { origin: ctx.app.config.siteUrl })

    await ctx.render('brand/detail.njk', { brand })
  }
}

module.exports = BrandController
