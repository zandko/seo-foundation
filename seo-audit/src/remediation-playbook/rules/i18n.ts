import type { SeoRemediation } from '../types'

export const i18nRemediations: SeoRemediation[] = [
  {
    ruleId: 'SEO-I18N-001',
    goal: 'Clearly define the language and regional targeting of the page.',
    expectedState: 'The "hreflang" attribute uses valid ISO 639-1 language and ISO 3166-1 regional codes.',
    remediationLogic: [
      'Standardize language tags (e.g., "en-US", "zh-Hans").',
      'Ensure "x-default" is used for pages that do not target a specific language.',
    ],
    verificationPoints: [
      'Check <link rel="alternate" hreflang="..."> tags.',
    ],
  },
  {
    ruleId: 'SEO-I18N-002',
    goal: 'Ensure language variants are discoverable and locatable.',
    expectedState: 'The "hreflang" href attribute is an absolute URL.',
    remediationLogic: [
      'Avoid relative paths in hreflang declarations.',
      'Always include the protocol and domain for cross-region links.',
    ],
    verificationPoints: [
      'Confirm hreflang links start with "https://".',
    ],
  },
  {
    ruleId: 'SEO-I18N-003',
    goal: 'Establish a complete network of related language versions.',
    expectedState: 'The hreflang set includes a self-referencing entry for the current page.',
    remediationLogic: [
      'When outputting language variants, the current page must also list its own language and URL.',
    ],
    verificationPoints: [
      'Verify the current URL is present in the hreflang list.',
    ],
  },
  {
    ruleId: 'SEO-I18N-004',
    goal: 'Avoid conflicting signals between language versions and the primary canonical URL.',
    expectedState: 'The hreflang list contains the URL specified in the canonical tag.',
    remediationLogic: [
      'Ensure the canonical address is recognized as one of the valid language versions.',
    ],
    verificationPoints: [
      'Compare the canonical href with the hreflang hrefs.',
    ],
  },
]
