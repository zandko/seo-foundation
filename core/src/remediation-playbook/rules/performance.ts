import type { SeoRemediation } from '../types'

export const performanceRemediations: SeoRemediation[] = [
  {
    ruleId: 'SEO-CWV-001',
    goal: 'Minimize the time to first byte (TTFB) to improve Largest Contentful Paint (LCP).',
    expectedState: 'The page response time is below 1200ms.',
    example: {
      description: 'Fast TTFB metric',
      payload: 'TTFB: 450ms\nTarget: < 1200ms',
    },
    remediationLogic: [
      'Optimize server-side processing and database queries.',
      'Implement effective caching strategies (CDN, edge caching, or server-side cache).',
      'Reduce the size of the initial HTML payload.',
    ],
    verificationPoints: [
      'Use Chrome DevTools Lighthouse or PageSpeed Insights.',
      'Check TTFB in the Network panel.',
    ],
  },
  {
    ruleId: 'SEO-CWV-002',
    goal: 'Reduce blocking time to improve page interactivity and user experience.',
    expectedState: 'Scripts in the <head> section are non-blocking (using "defer" or "async").',
    example: {
      description: 'Non-blocking script tag',
      payload: '<script src="/app.js" defer></script>',
    },
    remediationLogic: [
      'Apply the "defer" attribute to external scripts.',
      'Use "async" only for independent scripts.',
      'Move non-critical third-party scripts to the end of the body.',
    ],
    verificationPoints: [
      'Inspect <script> tags in the <head>.',
    ],
  },
  {
    ruleId: 'SEO-CWV-003',
    goal: 'Eliminate Cumulative Layout Shift (CLS) for a stable visual experience.',
    expectedState: 'Missing dimensions for images account for less than 20% of the total.',
    example: {
      description: 'Responsive image with reserved space',
      payload: '<img src="/hero.jpg" width="1200" height="600" style="aspect-ratio: 2/1; width: 100%; height: auto;">',
    },
    remediationLogic: [
      'Reserve space for all visual elements before they load.',
      'Provide width and height for every image and video element.',
    ],
    verificationPoints: [
      'Check CLS scores in the Performance tab of Chrome DevTools.',
    ],
  },
]
