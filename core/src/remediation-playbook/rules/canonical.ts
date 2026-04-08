import type { SeoRemediation } from '../types'

export const canonicalRemediations: SeoRemediation[] = [
  {
    ruleId: 'SEO-CANONICAL-001',
    goal: 'Ensure the canonical URL is globally unique and locatable.',
    expectedState: 'A <link rel="canonical"> tag with an absolute URL (including protocol and domain).',
    example: {
      description: 'Absolute canonical URL',
      payload: '<link rel="canonical" href="https://www.example.com/shop/item-123">',
    },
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
    example: {
      description: 'Clean canonical without tracking params',
      payload: '<link rel="canonical" href="https://www.example.com/product">',
    },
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
    example: {
      description: 'Matching canonical and final URL',
      payload: 'URL: https://example.com/p/1\nCanonical: <link rel="canonical" href="https://example.com/p/1">',
    },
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
    example: {
      description: 'Unique canonical tag in head',
      payload: '<head>\n  <link rel="canonical" href="...">\n  <!-- no other canonicals here -->\n</head>',
    },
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
    example: {
      description: 'Converged canonical for filtered page',
      payload: 'Current URL: /list?color=red&size=m\nCanonical: <link rel="canonical" href="https://example.com/list">',
    },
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
    example: {
      description: 'Paginated canonical self-reference',
      payload: 'Current URL: /list?page=3\nCanonical: <link rel="canonical" href="https://example.com/list?page=3">',
    },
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
