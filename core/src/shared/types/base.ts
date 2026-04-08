export type Severity = 'P0' | 'P1'

export type CliArgs = Record<string, string | boolean>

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
