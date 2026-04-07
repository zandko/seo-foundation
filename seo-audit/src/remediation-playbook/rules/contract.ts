import type { SeoRemediation } from '../types'

export const contractRemediations: SeoRemediation[] = [
  {
    ruleId: 'SEO-CONTRACT-001',
    goal: 'Ensure the page has a unique and descriptive title for search engine display.',
    expectedState: 'A non-empty <title> tag within the <head> section of the HTML.',
    remediationLogic: [
      'Implement a fallback mechanism to ensure every page outputs a title.',
      'Construct titles using primary semantic keywords of the page.',
      'Ensure the title is rendered on the server-side (SSR) to be visible in the first byte.',
    ],
    verificationPoints: [
      'View page source and search for <title>.',
      'Check if the title accurately reflects the page content.',
    ],
  },
  {
    ruleId: 'SEO-CONTRACT-002',
    goal: 'Declare the primary indexed address of the page to prevent duplicate content issues.',
    expectedState: 'A <link rel="canonical"> tag with a non-empty href attribute.',
    remediationLogic: [
      'Every crawlable page must declare its canonical URL.',
      'The canonical URL should point to the most authoritative version of the content.',
    ],
    verificationPoints: [
      'Check for <link rel="canonical"> in the HTML head.',
      'Ensure the href is not empty and is an absolute URL.',
    ],
  },
  {
    ruleId: 'SEO-CONTRACT-003',
    goal: 'Provide a summary of the page content for search result snippets.',
    expectedState: 'A <meta name="description"> tag with unique, descriptive content.',
    remediationLogic: [
      'Generate descriptions based on the page content summary.',
      'For indexable pages, description is mandatory.',
      'Avoid using generic placeholders that are identical across multiple pages.',
    ],
    verificationPoints: [
      'Check <meta name="description"> in the HTML head.',
      'Ensure the description length is within recommended limits.',
    ],
  },
  {
    ruleId: 'SEO-CONTRACT-004',
    goal: 'Prevent contradictory indexing instructions that confuse search engines.',
    expectedState: 'Robots instructions must not contain both "index" and "noindex".',
    remediationLogic: [
      'Review the logic that generates the meta robots tag or X-Robots-Tag header.',
      'Ensure a single, clear instruction is provided per page.',
    ],
    verificationPoints: [
      'Search for "robots" in meta tags and response headers.',
      'Verify there are no mutually exclusive directives.',
    ],
  },
  {
    ruleId: 'SEO-CONTRACT-005',
    goal: 'Classify the page correctly to apply the appropriate SEO rule set.',
    expectedState: 'A valid pageType enumeration assigned to the page metadata.',
    remediationLogic: [
      'Ensure every page is assigned a type from the allowed set (pdp, plp, brand, etc.).',
      'Use this classification to drive specific schema and content requirements.',
    ],
    verificationPoints: [
      'Verify the pageType attribute in the audit report.',
      'Confirm it matches the actual purpose of the page.',
    ],
  },
]
