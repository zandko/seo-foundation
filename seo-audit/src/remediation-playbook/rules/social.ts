import type { SeoRemediation } from '../types'

export const socialRemediations: SeoRemediation[] = [
  {
    ruleId: 'SEO-SOCIAL-001',
    goal: 'Ensure the page looks professional when shared on social media platforms (Facebook, LinkedIn, etc.).',
    expectedState: 'The presence of <meta property="og:title"> and <meta property="og:description"> tags.',
    example: {
      description: 'Open Graph metadata',
      payload: '<meta property="og:title" content="iPhone 15 Pro">\n<meta property="og:description" content="Buy the new iPhone 15 Pro.">',
    },
    remediationLogic: [
      'Populate Open Graph (OG) tags with the page title and summary.',
      'Synchronize OG content with the standard SEO title and meta description.',
    ],
    verificationPoints: [
      'Check the HTML head for "og:" properties.',
      'Use the Facebook Sharing Debugger.',
    ],
  },
  {
    ruleId: 'SEO-SOCIAL-002',
    goal: 'Optimize the presentation of content when shared on X (formerly Twitter).',
    expectedState: 'The presence of a <meta name="twitter:card"> tag.',
    example: {
      description: 'Twitter Card metadata',
      payload: '<meta name="twitter:card" content="summary_large_image">',
    },
    remediationLogic: [
      'Assign a card type (e.g., summary_large_image).',
      'Optionally include twitter:title and twitter:description if they differ from OG values.',
    ],
    verificationPoints: [
      'Search for "twitter:card" in the meta tags.',
    ],
  },
]
