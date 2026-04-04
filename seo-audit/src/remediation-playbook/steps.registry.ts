import { normalizeComparableUrl } from '../shared/url'
import { TARGET_CONTENT_WORD_COUNT, TARGET_RESPONSE_TIME_MS } from './constants'
import { schemaTypeList, schemaTypesFor, shortText } from './utils'
import type { StepBuilder } from './steps.types'

export const STEP_BUILDERS: Readonly<Record<string, StepBuilder>> = {
  'SEO-CONTRACT-001': ({ url }) => [
    '在统一 SEO builder 中将 `title` 设为必填字段，空值直接抛错阻断构建。',
    `给当前页面补齐标题文案并接入模板变量，目标 URL: ${url || '(unknown)'}`,
    '移除页面层手写 title，统一走 builder 输出。',
  ],
  'SEO-CONTRACT-003': ({ page }) => [
    '在 SEO builder 中将 `description` 设为索引页必填字段。',
    `当前 description: ${shortText(page.description)}；直接替换为页面语义描述。`,
    '建立 description 去重规则（同模板必须注入差异化变量）。',
  ],
  'SEO-INDEX-003': ({ url }) => [
    '在 robots 统一函数中按 indexable 产出 robots，禁止页面侧单独覆盖。',
    '同步修正响应头 X-Robots-Tag，避免与 meta robots 冲突。',
    `复验 URL ${url || '(unknown)'}，确认页面不再输出 noindex。`,
  ],
  'SEO-CANONICAL-003': ({ page, url }) => [
    '统一由 finalUrl 生成 canonical，不允许页面自行拼接。',
    `当前 canonical: ${shortText(page.canonical)}；目标 canonical: ${normalizeComparableUrl(url)}`,
    '对旧路径配置 301 到目标 canonical，消除错误主索引地址。',
  ],
  'SEO-SCHEMA-002': ({ url }) => [
    '所有 JSON-LD 进入输出前，先走 schema 归一化函数。',
    '归一化函数必须强制注入 @context=https://schema.org 与 @type。',
    `复验 URL ${url || '(unknown)'} 的每一条 schema。`,
  ],
  'SEO-SCHEMA-005': ({ page }) => {
    const pageType = page.pageType || 'generic'
    const expectedTypes = schemaTypesFor(pageType)
    return [
      `按 pageType=${pageType} 绑定 schema 模板，目标类型: ${expectedTypes.join(', ')}`,
      '把页面零散 schema 输出收敛到统一模板映射表。',
      '保留主实体 schema，删除与 pageType 无关的噪声类型。',
    ]
  },
  'SEO-SCHEMA-009': ({ page }) => [
    '将 JSON-LD 与 microdata 的类型映射收敛到同一配置源。',
    `当前类型信号: ${schemaTypeList(page).join(', ') || '(none)'}`,
    '若同时输出两套结构化数据，至少保留一个类型重叠。',
  ],
  'SEO-CWV-003': ({ page }) => [
    '统一图片组件要求 width/height 或 aspect-ratio 必填。',
    `当前缺失比例: ${(page.imageMissingDimensionsCount || 0)}/${(page.imageCount || 0)}`,
    '批量回填图片尺寸元数据并重跑页面渲染。',
  ],
  'SEO-CONTENT-001': ({ page }) => [
    '给页面主内容模块补齐核心信息区块（文字、参数、FAQ 等）。',
    `当前 wordCount=${page.wordCount || 0}，目标值>=${TARGET_CONTENT_WORD_COUNT}。`,
    '内容数据来自业务实体，禁止仅靠模板占位文案。',
  ],
  'SEO-CONTENT-002': ({ page }) => [
    '在页面主内容区固定输出 1 个 H1，移除重复主标题。',
    `当前 h1Count=${page.h1Count || 0}，目标值=1。`,
    'H1 与 title 语义对齐，禁止使用装饰性文本作为主标题。',
  ],
  'SEO-I18N-003': ({ url }) => [
    '使用统一 hreflang 生成器输出语言集合。',
    `当前 URL ${url || '(unknown)'} 必须追加 self 条目。`,
    'canonical 与 hreflang 统一由同一 URL 源生成，避免不一致。',
  ],
  'SEO-SOCIAL-001': ({ page }) => [
    '在 SEO builder 中把 og:title、og:description 绑定到 title/description。',
    `当前 OG 状态: og:title=${shortText(page.ogTitle)} | og:description=${shortText(page.ogDescription)}`,
    '页面层删除零散 OG 输出，统一使用公共函数。',
  ],
  'SEO-SOCIAL-002': ({ url }) => [
    '统一默认输出 `twitter:card=summary_large_image`。',
    '若页面有专属社媒卡片，仍在统一函数内覆盖，不允许页面直出。',
    `复验 URL ${url || '(unknown)'} 的 twitter:card。`,
  ],
  'SEO-CWV-001': ({ page }) => [
    '为页面配置缓存策略与边缘缓存，降低首包耗时。',
    `当前 responseTimeMs=${page.responseTimeMs || 0}，目标<=${TARGET_RESPONSE_TIME_MS}。`,
    '压缩关键依赖并减少首包数据体积。',
  ],
  'SEO-CWV-002': ({ page }) => [
    '将 head 中同步脚本改为 defer/async/module。',
    `当前阻塞脚本数: ${page.headBlockingScriptCount || 0}，目标值=0。`,
    '第三方脚本按优先级延迟加载，避免首屏阻塞。',
  ],
}

export const DEFAULT_STEP_BUILDER: StepBuilder = ({ ruleId, url, message }) => [
  `按规则 ${ruleId} 在统一 SEO 入口修复，不在页面层散改。`,
  `目标 URL: ${url || '(unknown)'}`,
  `失败证据: ${shortText(message)}`,
]
