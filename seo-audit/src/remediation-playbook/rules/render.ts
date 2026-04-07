import type { SeoRemediation } from '../types'

export const renderRemediations: SeoRemediation[] = [
  {
    ruleId: 'SEO-RENDER-001',
    goal: 'Ensure critical SEO tags are visible to search engine crawlers that do not execute JavaScript.',
    expectedState: 'The first byte of the HTML (SSR) contains title, meta description, and canonical tags.',
    example: {
      description: 'SSR HTML source (visible via View Source)',
      payload: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Visible Title</title>\n  <meta name="description" content="...">\n</head>',
    },
    remediationLogic: [
      'Shift the rendering of critical SEO metadata from the client-side to the server-side.',
      'Ensure the initial response from the server is not a "shell" but contains the actual page metadata.',
    ],
    verificationPoints: [
      'Disable JavaScript in the browser and reload the page.',
      'Check if the metadata is still present in the DOM.',
      'Use "view-source" to verify the raw HTML content.',
    ],
  },
]
