import type { SeoRemediation } from '../types'

export const indexabilityRemediations: SeoRemediation[] = [
  {
    ruleId: 'SEO-INDEX-001',
    goal: 'Ensure search engine crawlers can successfully access and fetch the page content.',
    expectedState: 'The server returns an HTTP 200 OK status code.',
    example: {
      description: 'Healthy HTTP response',
      payload: 'HTTP/1.1 200 OK\nContent-Type: text/html',
    },
    remediationLogic: [
      'Eliminate 4xx (not found) and 5xx (server error) response states.',
      'Convert long redirection chains into direct links to the final destination.',
      'Ensure the URL does not point to a dead or broken endpoint.',
    ],
    verificationPoints: [
      'Check the Network tab in browser developer tools or use "curl -I".',
      'Verify the final status code is 200.',
    ],
  },
  {
    ruleId: 'SEO-INDEX-002',
    goal: 'Provide content in a format that search engines can easily parse and index.',
    expectedState: 'The Content-Type header contains "text/html" or "application/xhtml+xml".',
    example: {
      description: 'Correct Content-Type header',
      payload: 'Content-Type: text/html; charset=utf-8',
    },
    remediationLogic: [
      'Ensure the application returns standard HTML instead of JSON or plain text for indexable routes.',
      'Configure the web server or gateway to output the correct MIME type.',
    ],
    verificationPoints: [
      'Check the Content-Type header in the HTTP response.',
      'Confirm it matches the expected HTML format.',
    ],
  },
  {
    ruleId: 'SEO-INDEX-003',
    goal: 'Prevent accidental blocking of valuable pages from search engine indices.',
    expectedState: 'No "noindex" instructions in <meta name="robots"> or X-Robots-Tag HTTP headers.',
    example: {
      description: 'Permissive index instruction',
      payload: '<meta name="robots" content="index, follow">',
    },
    remediationLogic: [
      'Remove "noindex" from the meta robots tag for pages intended for search results.',
      'Ensure HTTP response headers do not contain conflicting X-Robots-Tag: noindex.',
    ],
    verificationPoints: [
      'Search for "noindex" in the HTML source and HTTP response headers.',
    ],
  },
  {
    ruleId: 'SEO-INDEX-004',
    goal: 'Ensure crawl stability by avoiding client-side auto-refresh mechanisms.',
    expectedState: 'The page does not contain <meta http-equiv="refresh"> tags.',
    example: {
      description: 'Incorrect usage (to be removed)',
      payload: '<meta http-equiv="refresh" content="0; url=https://example.com/new-page">',
    },
    remediationLogic: [
      'Use server-side 301/302 redirects instead of meta refresh for URL forwarding.',
      'Remove any legacy auto-refresh tags used for session management or redirection.',
    ],
    verificationPoints: [
      'Search for "http-equiv=\"refresh\"" in the source code.',
    ],
  },
  {
    ruleId: 'SEO-INDEX-005',
    goal: 'Manage index bloating by ensuring low-value parameter pages are not indexed.',
    expectedState: 'Filter or sort pages are either noindex or have their canonical converged.',
    example: {
      description: 'Noindex for low-value filter combinations',
      payload: '<meta name="robots" content="noindex, follow">',
    },
    remediationLogic: [
      'Apply "noindex" to pages with excessive filter combinations.',
      'Alternatively, ensure the canonical tag points to the clean, parameter-free version of the URL.',
    ],
    verificationPoints: [
      'Verify the robots meta tag or canonical tag on a faceted URL.',
    ],
  },
]
