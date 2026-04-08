import type { SeoRemediation } from '../types'

export const contentRemediations: SeoRemediation[] = [
  {
    ruleId: 'SEO-CONTENT-001',
    goal: 'Provide sufficient text volume for search engines to understand the page topic.',
    expectedState: 'The primary content area contains at least 80 words of unique text.',
    example: {
      description: 'Sufficient content volume',
      payload: '<body>\n  <main>\n    <h1>Product Name</h1>\n    <p>... at least 80 words of descriptive text ...</p>\n  </main>\n</body>',
    },
    remediationLogic: [
      'Supplement thin pages with descriptive text, item attributes, or FAQs.',
      'Focus on high-quality, relevant copy that adds value to the user.',
    ],
    verificationPoints: [
      'Extract the text content from the primary DOM container.',
      'Perform a word count check.',
    ],
  },
  {
    ruleId: 'SEO-CONTENT-002',
    goal: 'Establish a clear semantic hierarchy for the page topic.',
    expectedState: 'Exactly one <h1> tag containing the primary heading of the page.',
    example: {
      description: 'Single H1 heading',
      payload: '<h1>Main Page Topic</h1>',
    },
    remediationLogic: [
      'Identify the main topic of the page and wrap it in an <h1> tag.',
      'Remove any additional <h1> tags to prevent signal dispersion.',
    ],
    verificationPoints: [
      'Search the HTML source for "<h1>".',
      'Confirm there is only one occurrence per page.',
    ],
  },
  {
    ruleId: 'SEO-CONTENT-003',
    goal: 'Maintain a single, focused primary heading for each page.',
    expectedState: 'The <h1> tag is unique.',
    example: {
      description: 'Unique H1 in hierarchy',
      payload: '<h1>Primary Topic</h1>\n<h2>Sub Topic</h2>',
    },
    remediationLogic: [
      'Consolidate multiple main headings into a single <h1>.',
      'Convert secondary headings to <h2> through <h6>.',
    ],
    verificationPoints: [
      'Confirm the total count of <h1> tags equals 1.',
    ],
  },
  {
    ruleId: 'SEO-CONTENT-004',
    goal: 'Distinguish each page in search results to avoid internal competition.',
    expectedState: 'The page title is unique within the site check set.',
    example: {
      description: 'Unique titles for similar pages',
      payload: 'Page A: <title>Red Shoes - Shop</title>\nPage B: <title>Blue Shoes - Shop</title>',
    },
    remediationLogic: [
      'Inject differentiating variables (e.g., product name, category name) into page titles.',
      'Avoid using the same boilerplate title for multiple URLs.',
    ],
    verificationPoints: [
      'Compare titles of similar pages.',
      'Ensure they are not identical.',
    ],
  },
  {
    ruleId: 'SEO-CONTENT-005',
    goal: 'Provide unique snippets for each page in search results.',
    expectedState: 'The meta description is unique within the site check set.',
    example: {
      description: 'Unique descriptions',
      payload: 'Page A: <meta name="description" content="Buy red shoes...">\nPage B: <meta name="description" content="Buy blue shoes...">',
    },
    remediationLogic: [
      'Generate descriptions that reflect the specific content of each URL.',
      'Avoid duplicating the same description across entire categories or directories.',
    ],
    verificationPoints: [
      'Audit the descriptions across multiple URLs.',
    ],
  },
  {
    ruleId: 'SEO-CONTENT-006',
    goal: 'Avoid thin or boilerplate content that adds little value to the search index.',
    expectedState: 'The main content text is substantially different from other pages.',
    example: {
      description: 'Distinctive body content',
      payload: 'Page A text fingerprint: abc...\nPage B text fingerprint: xyz...',
    },
    remediationLogic: [
      'Ensure templates do not result in pages that are identical except for header/footer.',
      'Increase the ratio of unique text to shared boilerplate.',
    ],
    verificationPoints: [
      'Check for "high duplication" warnings in the audit report.',
    ],
  },
  {
    ruleId: 'SEO-CONTENT-007',
    goal: 'Improve crawl efficiency and site health by avoiding broken internal links.',
    expectedState: 'All internal <a> tags point to valid, 200 OK URLs.',
    example: {
      description: 'Healthy internal link',
      payload: '<a href="/valid-path">Check our product</a>',
    },
    remediationLogic: [
      'Fix or remove internal links that result in 404 (Not Found) or 500 (Error).',
      'Update links that point to unnecessary redirection chains.',
    ],
    verificationPoints: [
      'Run a broken link checker or review the internal link audit report.',
    ],
  },
]
