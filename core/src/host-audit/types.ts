import type { FetchMeta } from '../shared/types'

export interface FetchTextOptions {
  timeoutMs?: number
  maxBytes?: number
  userAgent?: string
}

export interface FetchTextResult extends FetchMeta {
  body: string
}

export interface HostRobotsCheck {
  ok: boolean
  status: number
  finalUrl: string
  error: string
  hasGlobalDisallow: boolean
  blocksStatic: boolean
}

export interface HostSitemapCheck {
  ok: boolean
  status: number
  sourceUrl: string
  finalUrl: string
  error: string
  isXml: boolean
  locCount: number
  coverageRatio: number
}

export interface HostAuditCheck {
  origin: string
  robots: HostRobotsCheck
  sitemap: HostSitemapCheck
  warnings: HostAuditWarning[]
}

export interface HostAuditWarning {
  ruleId: string
  message: string
}

export interface HostAuditSummary {
  hostCount: number
  robotsOkCount: number
  sitemapOkCount: number
  warningCount: number
}

export interface HostAuditResult {
  summary: HostAuditSummary
  checks: HostAuditCheck[]
}
