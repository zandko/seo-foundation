// app/controller/product.js
const { Controller } = require('egg')

class ProductController extends Controller {
  async show() {
    const { ctx } = this
    const product = { id: '123', slug: 'demo-product', name: 'Demo Product', sku: 'SKU-001', price: '99.00' }
    ctx.state.seo = ctx.helper.buildSeoPayload({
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
    }, { origin: ctx.app.config.siteUrl })

    await ctx.render('product/detail.njk', { product })
  }
}

module.exports = ProductController
