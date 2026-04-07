import type { SeoRemediation } from '../types'

export const schemaRemediations: SeoRemediation[] = [
  {
    ruleId: 'SEO-SCHEMA-001',
    goal: 'Improve visibility in search results through rich snippets.',
    expectedState: 'At least one valid JSON-LD or Microdata schema present on indexable pages.',
    example: {
      description: 'Basic WebPage schema',
      payload: '<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "WebPage",\n  "name": "Home"\n}\n</script>',
    },
    remediationLogic: [
      'Inject structured data that describes the core entity of the page.',
      'Ensure the schema is present in the initial HTML response.',
    ],
    verificationPoints: [
      'Use the Google Rich Results Test.',
      'Check for <script type="application/ld+json">.',
    ],
  },
  {
    ruleId: 'SEO-SCHEMA-002',
    goal: 'Ensure structured data is syntactically correct and recognized.',
    expectedState: 'JSON-LD scripts must contain both "@context" and "@type".',
    example: {
      description: 'Correct JSON-LD structure',
      payload: '{\n  "@context": "https://schema.org",\n  "@type": "Product",\n  "name": "Example"\n}',
    },
    remediationLogic: [
      'Validate that every JSON-LD object has a valid @context (https://schema.org).',
      'Assign a specific @type from the Schema.org vocabulary.',
    ],
    verificationPoints: [
      'Inspect the <script type="application/ld+json"> content.',
    ],
  },
  {
    ruleId: 'SEO-SCHEMA-004',
    goal: 'Adhere to modern security and data standards.',
    expectedState: 'The @context attribute is set to "https://schema.org" (using HTTPS).',
    example: {
      description: 'HTTPS schema context',
      payload: '"@context": "https://schema.org"',
    },
    remediationLogic: [
      'Update legacy schema contexts from http://schema.org to https://schema.org.',
    ],
    verificationPoints: [
      'Search for "http://schema.org" in the structured data scripts.',
    ],
  },
  {
    ruleId: 'SEO-SCHEMA-005',
    goal: 'Align the structured data semantics with the page category.',
    expectedState: 'The schema @type matches the designated pageType (e.g., Product for pdp).',
    example: {
      description: 'Product schema for PDP',
      payload: 'pageType: pdp -> @type: "Product"',
    },
    remediationLogic: [
      'Map the primary entity type to the relevant page category.',
    ],
    verificationPoints: [
      'Verify the @type value corresponds to the intended category.',
    ],
  },
  {
    ruleId: 'SEO-SCHEMA-006',
    goal: 'Ensure structured data can be parsed and consumed by search engines.',
    expectedState: 'Zero JSON-LD syntax errors.',
    example: {
      description: 'Valid JSON-LD without trailing commas',
      payload: '{\n  "name": "Apple",\n  "color": "Red"\n}',
    },
    remediationLogic: [
      'Fix common JSON errors such as unescaped characters, trailing commas, or incorrect nesting.',
    ],
    verificationPoints: [
      'Paste the LD+JSON into a JSON validator.',
    ],
  },
  {
    ruleId: 'SEO-SCHEMA-007',
    goal: 'Provide complete entity information for high-quality rich results.',
    expectedState: 'Core fields (like price for Product, or headline for Article) are present.',
    example: {
      description: 'Product with price and currency',
      payload: '"offers": {\n  "@type": "Offer",\n  "price": "99.99",\n  "priceCurrency": "USD"\n}',
    },
    remediationLogic: [
      'Identify required fields for each schema type and ensure they are populated with real data.',
    ],
    verificationPoints: [
      'Check for missing field warnings in the Schema Markup Validator.',
    ],
  },
  {
    ruleId: 'SEO-SCHEMA-008',
    goal: 'Provide clear type definitions when using Microdata.',
    expectedState: 'Every element with an "itemscope" attribute also has an "itemtype".',
    example: {
      description: 'Correct Microdata usage',
      payload: '<div itemscope itemtype="https://schema.org/Product">\n  <span itemprop="name">iPhone</span>\n</div>',
    },
    remediationLogic: [
      'Explicitly declare the itemtype for every itemscope to clarify what the data represents.',
    ],
    verificationPoints: [
      'Search for "itemscope" in the HTML and confirm "itemtype" is present on the same node.',
    ],
  },
]
