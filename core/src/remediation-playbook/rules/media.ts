import type { SeoRemediation } from '../types'

export const mediaRemediations: SeoRemediation[] = [
  {
    ruleId: 'SEO-MEDIA-001',
    goal: 'Improve accessibility and help search engines understand the content of images.',
    expectedState: 'The majority of indexable images (>= 80%) contain non-empty "alt" attributes.',
    example: {
      description: 'Image with descriptive alt text',
      payload: '<img src="/shoes.jpg" alt="Pair of red running shoes on a white background">',
    },
    remediationLogic: [
      'Provide descriptive alternative text for all meaningful images.',
      'Leave alt attributes empty ("") only for purely decorative images.',
    ],
    verificationPoints: [
      'Inspect <img> tags for the "alt" attribute.',
      'Ensure the alt text accurately describes the image.',
    ],
  },
  {
    ruleId: 'SEO-MEDIA-002',
    goal: 'Assist crawlers in estimating rendering cost and prevent layout shift.',
    expectedState: 'Images have explicit width and height attributes or defined aspect ratios.',
    example: {
      description: 'Image with dimensions',
      payload: '<img src="/logo.png" width="200" height="50" alt="Company Logo">',
    },
    remediationLogic: [
      'Define the intrinsic dimensions of images in the HTML attributes.',
    ],
    verificationPoints: [
      'Verify "width" and "height" attributes on <img> tags.',
    ],
  },
]
