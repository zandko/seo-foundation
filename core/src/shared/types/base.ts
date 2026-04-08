export type Severity = 'P0' | 'P1' | 'P2'

export type CliArgs = Record<string, string | boolean>

export const RULE_CATEGORY_VALUES = [
  'contract',
  'index',
  'canonical',
  'schema',
  'social',
  'content',
  'media',
  'i18n',
  'cwv',
  'redirect',
  'normalize',
  'host',
  'render',
  'gate',
] as const

export type DimensionKey =
  | 'contract'
  | 'index'
  | 'canonical'
  | 'schema'
  | 'social'
  | 'content'
  | 'media'
  | 'i18n'
  | 'cwv'
  | 'redirect'
  | 'normalize'
  | 'host'
  | 'render'
  | 'gate'
  | 'other'

export type RuleCategory = (typeof RULE_CATEGORY_VALUES)[number]

export type JsonObject = Record<string, unknown>

export interface HreflangEntry {
  hreflang: string
  href: string
}

export interface RedirectHop {
  from: string
  to: string
  status?: number
}

export interface FetchMeta {
  ok: boolean
  status: number
  finalUrl: string
  contentType: string
  error: string
}
