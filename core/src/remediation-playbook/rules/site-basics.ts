import type { SeoRemediation } from '../types'

export const siteBasicsRemediations: SeoRemediation[] = [
  {
    ruleId: 'SEO-REDIRECT-001',
    goal: 'Speed up crawling and improve user experience by minimizing redirect hops.',
    expectedState: 'The redirect chain length is 2 hops or less.',
    example: {
      description: 'Direct 301 redirect',
      payload: 'Source: /old-page -> 301 -> Target: /new-page (1 hop)',
    },
    remediationLogic: [
      'Update links to point directly to the final destination URL.',
      'Audit historical redirect rules and consolidate multi-step chains.',
    ],
    verificationPoints: [
      'Use a redirect checker tool to trace the URL path.',
    ],
  },
  {
    ruleId: 'SEO-REDIRECT-002',
    goal: 'Maintain a secure browsing environment and prevent signal loss.',
    expectedState: 'The redirect chain does not downgrade from HTTPS to HTTP.',
    example: {
      description: 'Secure redirect chain',
      payload: 'https://site.com/a -> 301 -> https://site.com/b',
    },
    remediationLogic: [
      'Ensure all redirects point to HTTPS versions of URLs.',
      'Check server or CDN configurations for accidental HTTP fallback.',
    ],
    verificationPoints: [
      'Follow the redirect path and monitor the protocol at each step.',
    ],
  },
  {
    ruleId: 'SEO-NORMALIZE-001',
    goal: 'Ensure all indexed pages are served over a secure connection.',
    expectedState: 'The final URL of all indexable pages uses the "https" protocol.',
    example: {
      description: 'HTTPS enforcement',
      payload: 'HTTP/1.1 301 Moved Permanently\nLocation: https://www.example.com/',
    },
    remediationLogic: [
      'Enforce HTTPS sitewide.',
      'Redirect all HTTP traffic to HTTPS via 301 redirects.',
    ],
    verificationPoints: [
      'Attempt to access the page via HTTP and ensure it redirects to HTTPS.',
    ],
  },
  {
    ruleId: 'SEO-NORMALIZE-002',
    goal: 'Consolidate site authority into a single domain format.',
    expectedState: 'Consistency in using either "www" or "non-www" across the site.',
    example: {
      description: 'Canonical domain redirect',
      payload: 'Access: example.com -> 301 -> https://www.example.com/',
    },
    remediationLogic: [
      'Choose a primary domain format and redirect the alternative to it.',
      'Ensure all internal links and canonical tags use the primary format.',
    ],
    verificationPoints: [
      'Verify that accessing the alternative domain (e.g., non-www) redirects to the primary.',
    ],
  },
  {
    ruleId: 'SEO-NORMALIZE-003',
    goal: 'Prevent duplicate indexing of the same content under different protocols.',
    expectedState: 'Only one protocol version (preferably HTTPS) is indexable for a given path.',
    example: {
      description: 'Single protocol access',
      payload: 'https://site.com/page (200 OK)\nhttp://site.com/page (301 -> https://...)',
    },
    remediationLogic: [
      'Ensure that the same path does not return 200 OK for both HTTP and HTTPS simultaneously.',
      'Use 301 redirects to converge to the primary version.',
    ],
    verificationPoints: [
      'Check if both http:// and https:// versions of a URL are independently accessible.',
    ],
  },
  {
    ruleId: 'SEO-HOST-001',
    goal: 'Allow search engines to discover crawl rules for the site.',
    expectedState: 'The /robots.txt file is accessible and returns a 200 status code.',
    example: {
      description: 'Valid robots.txt location',
      payload: 'https://www.example.com/robots.txt (200 OK)',
    },
    remediationLogic: [
      'Ensure robots.txt is correctly placed in the site root.',
      'Fix server permissions or routing issues that might block access to this file.',
    ],
    verificationPoints: [
      'Access your-domain.com/robots.txt in a browser.',
    ],
  },
  {
    ruleId: 'SEO-HOST-002',
    goal: 'Help search engines find and crawl all important pages efficiently.',
    expectedState: 'The sitemap file is accessible at the declared URL.',
    example: {
      description: 'Sitemap accessibility',
      payload: 'https://www.example.com/sitemap.xml (200 OK)',
    },
    remediationLogic: [
      'Verify the sitemap URL path is correct and the file is published.',
      'Ensure the server does not return 404 or timeout for the sitemap request.',
    ],
    verificationPoints: [
      'Access the sitemap URL directly and verify it loads.',
    ],
  },
  {
    ruleId: 'SEO-HOST-003',
    goal: 'Ensure search engine crawlers are allowed to access the site.',
    expectedState: 'The robots.txt file does not contain a sitewide "Disallow: /" directive.',
    example: {
      description: 'Standard permissive robots.txt',
      payload: 'User-agent: *\nAllow: /',
    },
    remediationLogic: [
      'Remove global disallow rules in robots.txt for production environments.',
    ],
    verificationPoints: [
      'Verify robots.txt does not block the entire site root.',
    ],
  },
  {
    ruleId: 'SEO-HOST-004',
    goal: 'Allow search engines to access resources needed for page rendering.',
    expectedState: 'robots.txt does not block critical static asset directories (JS, CSS, Images).',
    example: {
      description: 'Allowing static assets',
      payload: 'User-agent: *\nAllow: /_next/static/\nAllow: /assets/',
    },
    remediationLogic: [
      'Ensure crawl access to directories used by the framework (e.g., /_next/, /_nuxt/, /assets/).',
    ],
    verificationPoints: [
      'Check robots.txt for "Disallow" rules targeting static asset paths.',
    ],
  },
  {
    ruleId: 'SEO-HOST-005',
    goal: 'Ensure the sitemap is correctly interpreted by search engine parsers.',
    expectedState: 'The sitemap file is a valid XML document following the sitemap protocol.',
    example: {
      description: 'Valid sitemap XML',
      payload: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>...</loc></url>\n</urlset>',
    },
    remediationLogic: [
      'Fix XML syntax errors or structural issues in the sitemap generator.',
      'Ensure it uses the correct <urlset> or <sitemapindex> tags.',
    ],
    verificationPoints: [
      'Use an XML validator or search engine sitemap tool to check for errors.',
    ],
  },
  {
    ruleId: 'SEO-HOST-006',
    goal: 'Improve the discoverability of important pages.',
    expectedState: 'The sitemap.xml file covers a significant portion of indexable URLs.',
    example: {
      description: 'Comprehensive sitemap coverage',
      payload: 'Sitemap count: 5000 URLs\nTotal indexable URLs: 6000 URLs',
    },
    remediationLogic: [
      'Audit the sitemap generation logic to include missing critical indexable pages.',
    ],
    verificationPoints: [
      'Compare the list of URLs in the sitemap with the total set of indexable pages.',
    ],
  },
]
