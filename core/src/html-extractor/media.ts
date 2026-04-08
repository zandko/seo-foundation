import type { CheerioAPI } from 'cheerio'
import { nodeAttrLower, nodeAttrText } from './dom'

export function extractImageStats($: CheerioAPI): {
  imageCount: number
  imageMissingAltCount: number
  imageMissingDimensionsCount: number
  imageLazyCount: number
} {
  const images = $('img')
  let missingAlt = 0
  let missingDimensions = 0
  let lazy = 0

  images.each((_, node) => {
    if (!nodeAttrText($, node, 'alt'))
      missingAlt += 1
    if (!nodeAttrText($, node, 'width') || !nodeAttrText($, node, 'height'))
      missingDimensions += 1
    if (nodeAttrLower($, node, 'loading') === 'lazy')
      lazy += 1
  })

  return {
    imageCount: images.length,
    imageMissingAltCount: missingAlt,
    imageMissingDimensionsCount: missingDimensions,
    imageLazyCount: lazy,
  }
}
