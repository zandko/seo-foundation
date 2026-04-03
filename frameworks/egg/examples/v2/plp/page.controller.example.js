// app/controller/category.js
const { Controller } = require('egg')

class CategoryController extends Controller {
  async show() {
    const { ctx } = this
    const category = String(ctx.params.category || 'electronics')
    ctx.state.seo = ctx.helper.buildSeoPayload({
      title: 'Wholesale ' + category + ' Suppliers | Chinagoods',
      description: 'Browse verified ' + category + ' suppliers and products in Yiwu market.',
      canonicalPathOrUrl: '/category/' + category,
      indexable: true,
      schema: [
        { '@context': 'https://schema.org', '@type': 'CollectionPage', name: category },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [] },
      ],
    }, { origin: ctx.app.config.siteUrl })

    await ctx.render('category/list.njk', { category })
  }
}

module.exports = CategoryController
