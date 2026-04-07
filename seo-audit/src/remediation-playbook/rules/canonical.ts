import type { SeoRemediation } from '../types'

export const canonicalRemediations: SeoRemediation[] = [
  {
    ruleId: 'SEO-CANONICAL-001',
    goal: 'Ensure the canonical URL is globally unique and locatable.',
    expectedState: 'A <link rel="canonical"> tag with an absolute URL (including protocol and domain).',
    remediationLogic: [
      'Always use absolute URLs for canonical tags.',
      'Append the correct protocol (https) and the official domain name.',
    ],
    verificationPoints: [
      'Search for rel="canonical" in the source code.',
      'Confirm the href attribute starts with http:// or https://.',
    ],
  },
  {
    ruleId: 'SEO-CANONICAL-002',
    goal: 'Prevent analytics or tracking parameters from diluting index authority.',
    expectedState: 'The canonical URL does not contain tracking parameters like utm_*, spm, or from.',
    remediationLogic: [
      'Sanitize the URL used for the canonical tag by stripping non-semantic query parameters.',
      'Maintain only the essential parameters required to identify the content.',
    ],
    verificationPoints: [
      'Inspect the canonical href for strings like "utm_source".',
      'Confirm it is a clean version of the URL.',
    ],
  },
  {
    ruleId: 'SEO-CANONICAL-003',
    goal: 'Consolidate multiple URL versions into a single primary indexed address.',
    expectedState: 'The canonical URL matches the final normalized URL of the page.',
    remediationLogic: [
      'Generate the canonical URL based on the unique identity of the data entity.',
      'Remove tracking parameters and non-essential query strings.',
      'Converge trailing slashes and ensure protocol consistency.',
    ],
    verificationPoints: [
      'Compare the browser URL with the URL in the canonical tag.',
      'They should point to the same location after normalization.',
    ],
  },
  {
    ruleId: 'SEO-CANONICAL-004',
    goal: 'Provide a single, clear signal to search engines about the primary URL.',
    expectedState: 'Exactly one <link rel="canonical"> tag exists on the page.',
    remediationLogic: [
      'Unify the head injection logic to prevent multiple modules from outputting canonical tags.',
      'Prohibit duplicate injection at both the layout and page levels.',
    ],
    verificationPoints: [
      'Count the number of rel="canonical" tags in the HTML source.',
      'Ensure the count is 1.',
    ],
  },
  {
    ruleId: 'SEO-CANONICAL-005',
    goal: 'Aggregate authority from filtered or sorted views to the main category or search page.',
    expectedState: 'The canonical URL points to the parameter-free base address for faceted pages.',
    remediationLogic: [
      'For pages with sort or filter parameters, converge the canonical to the main listing URL.',
      'Only allow parameters that change the core content (like pagination) if applicable.',
    ],
    verificationPoints: [
      'Visit a filtered listing page (e.g., ?color=red).',
      'Verify the canonical does not include the color parameter.',
    ],
  },
  {
    ruleId: 'SEO-CANONICAL-006',
    goal: 'Ensure paginated content is indexed as distinct but related pages.',
    expectedState: 'The canonical URL retains the current page number parameter for pagination.',
    remediationLogic: [
      'For paginated sets, the canonical of each page (page 2, 3, etc.) should point to itself.',
      'Do not converge all paginated pages to the first page.',
    ],
    verificationPoints: [
      'Go to page 2 of a list.',
      'Verify the canonical URL includes "page=2".',
    ],
  },
]
