import { normalizeComparableUrl } from '../shared/url'
import { TARGET_CONTENT_WORD_COUNT, TARGET_RESPONSE_TIME_MS } from './constants'
import { schemaTypeList, schemaTypesFor, shortText } from './utils'
import type { TodoLineBuilder } from './todo.types'

export const TODO_LINE_BUILDERS: Readonly<Record<string, TodoLineBuilder>> = {
  'SEO-CONTRACT-001': ({ page }) =>
    `将 title 从 ${shortText(page.title)} 改为非空且唯一标题。`,
  'SEO-CONTRACT-003': ({ page }) =>
    `将 description 从 ${shortText(page.description)} 改为页面语义描述（唯一）。`,
  'SEO-INDEX-003': ({ page }) =>
    `移除 noindex（meta/X-Robots-Tag），当前 robots=${shortText(page.robots)}，x-robots=${shortText(page.xRobotsTag)}。`,
  'SEO-CANONICAL-003': ({ page, url }) =>
    `将 canonical 从 ${shortText(page.canonical)} 改为 ${normalizeComparableUrl(url)}。`,
  'SEO-SCHEMA-002': ({ message }) =>
    `补齐 schema 最小字段，失败证据: ${shortText(message)}。`,
  'SEO-SCHEMA-005': ({ page }) => {
    const pageType = page.pageType || 'generic'
    const expectedTypes = schemaTypesFor(pageType)
    return `将 schema @type 对齐 pageType=${pageType}，至少包含: ${expectedTypes.join(', ')}。`
  },
  'SEO-SCHEMA-009': ({ page }) =>
    `统一 JSON-LD 与 microdata 类型，当前: ${schemaTypeList(page).join(', ') || '(none)'}。`,
  'SEO-CWV-003': ({ page }) =>
    `给图片补齐 width/height，当前缺失=${page.imageMissingDimensionsCount || 0}/${page.imageCount || 0}。`,
  'SEO-CONTENT-001': ({ page }) =>
    `补充主体内容，当前 wordCount=${page.wordCount || 0}，目标>=${TARGET_CONTENT_WORD_COUNT}。`,
  'SEO-CONTENT-002': ({ page }) =>
    `将 H1 调整为唯一主标题，当前 h1Count=${page.h1Count || 0}。`,
  'SEO-CONTENT-005': () =>
    '重写 description，避免与其他页面重复。',
  'SEO-SOCIAL-001': ({ page }) =>
    `补齐 og:title 与 og:description，当前 og:title=${shortText(page.ogTitle)}。`,
  'SEO-SOCIAL-002': ({ page }) =>
    `补齐 twitter:card，当前值=${shortText(page.twitterCard)}。`,
  'SEO-I18N-003': ({ url }) =>
    `在 hreflang 集合加入 self：${normalizeComparableUrl(url)}。`,
  'SEO-CWV-001': ({ page }) =>
    `优化首包耗时，当前 responseTimeMs=${page.responseTimeMs || 0}，目标<=${TARGET_RESPONSE_TIME_MS}。`,
  'SEO-CWV-002': ({ page }) =>
    `移除 head 阻塞脚本，当前数量=${page.headBlockingScriptCount || 0}。`,
}

export const DEFAULT_TODO_LINE_BUILDER: TodoLineBuilder = ({ message }) =>
  `按规则修复：${shortText(message || '参照统一修复手册执行。')}`
