import { normalizeComparableUrl } from '../shared/url'
import { TARGET_CONTENT_WORD_COUNT, TARGET_RESPONSE_TIME_MS } from './constants'
import { schemaTypeList, schemaTypesFor, shortText } from './utils'
import type { StepBuilder } from './steps.types'

export const STEP_BUILDERS: Readonly<Record<string, StepBuilder>> = {
  'SEO-CONTRACT-001': ({ url }) => [
    'Set `title` as a mandatory field in the unified SEO builder; throw an error to block the build if it is empty.',
    `Supplement title copy for the current page and integrate template variables; target URL: ${url || '(unknown)'}.`,
    'Remove manual titles from the page layer and unify output through the builder.',
  ],
  'SEO-CONTRACT-003': ({ page }) => [
    'Set `description` as a mandatory field for indexable pages in the SEO builder.',
    `Current description: ${shortText(page.description)}; replace directly with a semantic description of the page.`,
    'Establish description deduplication rules (ensure differentiation variables are injected for the same template).',
  ],
  'SEO-INDEX-003': ({ url }) => [
    'Output robots based on indexability in the unified robots function; prohibit manual overrides at the page layer.',
    'Synchronously correct the X-Robots-Tag response header to avoid conflicts with meta robots.',
    `Verify URL ${url || '(unknown)'} to ensure the page no longer outputs noindex.`,
  ],
  'SEO-CANONICAL-003': ({ page, url }) => [
    'Generate canonical uniformly from finalUrl; do not allow manual concatenation at the page layer.',
    `Current canonical: ${shortText(page.canonical)}; target canonical: ${normalizeComparableUrl(url)}.`,
    'Configure 301 redirects from old paths to the target canonical to eliminate incorrect primary index addresses.',
  ],
  'SEO-SCHEMA-002': ({ url }) => [
    'Pass all JSON-LD through a schema normalization function before outputting.',
    'The normalization function must enforce injection of @context=https://schema.org and @type.',
    `Verify every schema for URL ${url || '(unknown)'}.`,
  ],
  'SEO-SCHEMA-005': ({ page }) => {
    const pageType = page.pageType || 'generic'
    const expectedTypes = schemaTypesFor(pageType)
    return [
      `Bind schema templates based on pageType=${pageType}; target types: ${expectedTypes.join(', ')}.`,
      'Consolidate scattered schema outputs into a unified template mapping table.',
      'Retain primary entity schemas and remove noise types unrelated to the pageType.',
    ]
  },
  'SEO-SCHEMA-009': ({ page }) => [
    'Consolidate JSON-LD and microdata type mappings into a single configuration source.',
    `Current type signals: ${schemaTypeList(page).join(', ') || '(none)'}.`,
    'If outputting two sets of structured data simultaneously, ensure at least one overlapping type.',
  ],
  'SEO-CWV-003': ({ page }) => [
    'Update the unified image component to require width/height or aspect-ratio.',
    `Current missing ratio: ${(page.imageMissingDimensionsCount || 0)}/${(page.imageCount || 0)}.`,
    'Batch supplement image dimension metadata and re-run page rendering.',
  ],
  'SEO-CONTENT-001': ({ page }) => [
    'Supplement the primary content module with core information blocks (text, parameters, FAQs, etc.).',
    `Current wordCount=${page.wordCount || 0}, target >= ${TARGET_CONTENT_WORD_COUNT}.`,
    'Ensure content data is sourced from business entities; relying solely on template placeholders is prohibited.',
  ],
  'SEO-CONTENT-002': ({ page }) => [
    'Ensure exactly one H1 is output in the primary content area; remove duplicate main headings.',
    `Current h1Count=${page.h1Count || 0}, target = 1.`,
    'Align H1 semantics with the title; prohibit the use of decorative text as the main heading.',
  ],
  'SEO-I18N-003': ({ url }) => [
    'Use a unified hreflang generator to output the language set.',
    `A self-reference must be appended for the current URL ${url || '(unknown)'}.`,
    'Generate canonical and hreflang from the same URL source to avoid inconsistencies.',
  ],
  'SEO-SOCIAL-001': ({ page }) => [
    'Bind og:title and og:description to the title and description in the SEO builder.',
    `Current OG state: og:title=${shortText(page.ogTitle)} | og:description=${shortText(page.ogDescription)}.`,
    'Remove scattered OG outputs from the page layer and use common functions instead.',
  ],
  'SEO-SOCIAL-002': ({ url }) => [
    'Unify default output to `twitter:card=summary_large_image`.',
    'If a page has a specific social card, override it within the unified function; do not allow direct output from the page.',
    `Verify twitter:card for URL ${url || '(unknown)'}.`,
  ],
  'SEO-CWV-001': ({ page }) => [
    'Configure caching strategies and edge caching to reduce first-byte response time.',
    `Current responseTimeMs=${page.responseTimeMs || 0}, target <= ${TARGET_RESPONSE_TIME_MS}.`,
    'Compress critical dependencies and reduce the size of the first-byte data.',
  ],
  'SEO-CWV-002': ({ page }) => [
    'Change sync scripts in the head to defer/async/module.',
    `Current blocking script count: ${page.headBlockingScriptCount || 0}, target = 0.`,
    'Lazy-load third-party scripts based on priority to avoid first-screen blocking.',
  ],
}

export const DEFAULT_STEP_BUILDER: StepBuilder = ({ ruleId, url, message }) => [
  `Fix at the unified SEO entry point according to rule ${ruleId}; do not make scattered changes at the page layer.`,
  `Target URL: ${url || '(unknown)'}`,
  `Evidence: ${shortText(message)}`,
]
