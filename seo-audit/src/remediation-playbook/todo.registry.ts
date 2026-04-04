import { normalizeComparableUrl } from '../shared/url'
import { TARGET_CONTENT_WORD_COUNT, TARGET_RESPONSE_TIME_MS } from './constants'
import { schemaTypeList, schemaTypesFor, shortText } from './utils'
import type { TodoLineBuilder } from './todo.types'

export const TODO_LINE_BUILDERS: Readonly<Record<string, TodoLineBuilder>> = {
  'SEO-CONTRACT-001': ({ page }) =>
    `Change title from ${shortText(page.title)} to a non-empty and unique title.`,
  'SEO-CONTRACT-003': ({ page }) =>
    `Change description from ${shortText(page.description)} to a unique semantic description.`,
  'SEO-INDEX-003': ({ page }) =>
    `Remove noindex (meta/X-Robots-Tag); current robots=${shortText(page.robots)}, x-robots=${shortText(page.xRobotsTag)}.`,
  'SEO-CANONICAL-003': ({ page, url }) =>
    `Change canonical from ${shortText(page.canonical)} to ${normalizeComparableUrl(url)}.`,
  'SEO-SCHEMA-002': ({ message }) =>
    `Complete missing schema fields; evidence: ${shortText(message)}.`,
  'SEO-SCHEMA-005': ({ page }) => {
    const pageType = page.pageType || 'generic'
    const expectedTypes = schemaTypesFor(pageType)
    return `Align schema @type with pageType=${pageType}; must include at least: ${expectedTypes.join(', ')}.`
  },
  'SEO-SCHEMA-009': ({ page }) =>
    `Unify JSON-LD and microdata types; current: ${schemaTypeList(page).join(', ') || '(none)'}.`,
  'SEO-CWV-003': ({ page }) =>
    `Complete missing width/height for images; currently missing ${page.imageMissingDimensionsCount || 0}/${page.imageCount || 0}.`,
  'SEO-CONTENT-001': ({ page }) =>
    `Supplement main content; current wordCount=${page.wordCount || 0}, target >= ${TARGET_CONTENT_WORD_COUNT}.`,
  'SEO-CONTENT-002': ({ page }) =>
    `Adjust H1 to a single primary heading; current h1Count=${page.h1Count || 0}.`,
  'SEO-CONTENT-005': () =>
    'Rewrite description to avoid duplication across pages.',
  'SEO-SOCIAL-001': ({ page }) =>
    `Supplement missing og:title and og:description; current og:title=${shortText(page.ogTitle)}.`,
  'SEO-SOCIAL-002': ({ page }) =>
    `Supplement missing twitter:card; current value=${shortText(page.twitterCard)}.`,
  'SEO-I18N-003': ({ url }) =>
    `Add self-reference to hreflang set: ${normalizeComparableUrl(url)}.`,
  'SEO-CWV-001': ({ page }) =>
    `Optimize first byte response time; current responseTimeMs=${page.responseTimeMs || 0}, target <= ${TARGET_RESPONSE_TIME_MS}.`,
  'SEO-CWV-002': ({ page }) =>
    `Remove head blocking scripts; current count=${page.headBlockingScriptCount || 0}.`,
}

export const DEFAULT_TODO_LINE_BUILDER: TodoLineBuilder = ({ message }) =>
  `Fix according to rules: ${shortText(message || 'Refer to the unified remediation playbook.')}`
