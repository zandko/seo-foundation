// app/controller/campaign.js
const { Controller } = require('egg')

class CampaignController extends Controller {
  async show() {
    const { ctx } = this
    const campaign = String(ctx.params.campaign || 'mid-year-sale')
    ctx.state.seo = ctx.helper.buildSeoPayload({
      title: campaign + ' | Official Campaign | Chinagoods',
      description: 'Join ' + campaign + ' and get limited-time wholesale opportunities.',
      canonicalPathOrUrl: '/campaign/' + campaign,
      indexable: true,
      schema: { '@context': 'https://schema.org', '@type': 'WebPage', name: campaign },
    }, { origin: ctx.app.config.siteUrl })

    await ctx.render('campaign/detail.njk', { campaign })
  }
}

module.exports = CampaignController
