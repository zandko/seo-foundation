import type { HostAuditResult } from '../host-audit'
import { DEFAULT_DIMENSION_COUNTS } from '../shared/constants'
import type { AiRemediationResult } from '../ai-remediation'
import type {
  CheckPageRecord,
  CheckSnapshot,
  DimensionSummary,
  SeoReport,
} from '../shared/types'

interface AuditReportMeta {
  project: string
  generatedAt: string
  checkedUrls: number
  rulesPath: string
}

interface AuditReportSummary {
  checked: number
  passRate: number
  p0Count: number
  p1Count: number
  p2Count: number
  passedGate: boolean
  scores: SeoReport['scores']
  hostAudit: HostAuditResult['summary']
  crawlSummary: SeoReport['crawlSummary']
  dimensionSummary: DimensionSummary
}

export interface AuditReportDocument {
  _meta: AuditReportMeta
  summary: AuditReportSummary
  report: SeoReport
  pages: CheckPageRecord[]
  snapshots: CheckSnapshot[]
  hostAudit: HostAuditResult
  remediation: string
  aiRemediation: AiRemediationResult
}

interface BuildAuditReportDocumentInput {
  project: string
  generatedAt: string
  checkedUrls: number
  rulesPath: string
  report: SeoReport
  pages: CheckPageRecord[]
  snapshots: CheckSnapshot[]
  hostAudit: HostAuditResult
  remediation: string
  aiRemediation: AiRemediationResult
}

export function buildAuditReportDocument(input: BuildAuditReportDocumentInput): AuditReportDocument {
  const dimensionSummary: DimensionSummary = input.report.dimensionSummary ?? {
    byDimension: { ...DEFAULT_DIMENSION_COUNTS },
    topRules: [],
  }

  return {
    _meta: {
      project: input.project,
      generatedAt: input.generatedAt,
      checkedUrls: input.checkedUrls,
      rulesPath: input.rulesPath,
    },
    summary: {
      checked: input.report.checked,
      passRate: input.report.passRate,
      p0Count: input.report.p0Count,
      p1Count: input.report.p1Count,
      p2Count: input.report.p2Count,
      passedGate: input.report.passedGate,
      scores: input.report.scores,
      hostAudit: input.hostAudit.summary,
      crawlSummary: input.report.crawlSummary,
      dimensionSummary,
    },
    report: input.report,
    pages: input.pages,
    snapshots: input.snapshots,
    hostAudit: input.hostAudit,
    remediation: input.remediation,
    aiRemediation: input.aiRemediation,
  }
}

export function buildAuditSummaryLine(report: SeoReport, checkedUrls: number): string {
  const passRatePercent = (report.passRate * 100).toFixed(2)
  const seoScore = report.scores.seoScoreAvg
  const result = report.passedGate ? 'PASS' : 'FAIL'
  return `[audit] urls=${checkedUrls} passRate=${passRatePercent}% p0=${report.p0Count} p1=${report.p1Count} p2=${report.p2Count} seoScore=${seoScore} result=${result}`
}
