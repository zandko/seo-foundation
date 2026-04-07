import path from 'node:path'
import { mkdirSync, writeFileSync } from 'node:fs'
import { uniq } from 'lodash-es'
import { readProjectNameFromUrlFile, readUrlsFromFile, runSeoCheck, summarizeViolationDimensions } from '../audit'
import { renderActionPlanMarkdown } from '../action-plan'
import { loadBuiltUrlsFromFile } from '../route-sources'
import { applyHostRules, collectHostAudit, HOST_AUDIT_MAX_BYTES, renderHostAuditMarkdown } from '../host-audit'
import { buildAuditReportDocument, buildAuditSummaryLine } from '../reporting'
import { generateAiRemediation, LLMProvider, type LanguageModel, DEFAULT_AI_MODEL, DEFAULT_AI_PROVIDER, type AiRemediationResult } from '../ai-remediation'
import {
  resolveWorkspaceRoot,
  deriveProjectKeyFromRoutes,
  deriveProjectKeyFromUrls,
  resolveArtifactRoot,
  resolveProjectArtifactPath,
  toSafeSlug,
  writeJsonFile,
} from '../output-artifacts'
import { failureResult, successResult, usageResult } from './result'
import type { AuditCliOptions } from '../cli/options'
import type { HostAuditResult } from '../host-audit/types'
import type { SeoReport } from '../shared/types'
import type { CommandExecutionResult } from './types'

interface ExecuteAuditCommandInput {
  args: AuditCliOptions
  cwd: string
}

interface AuditPaths {
  rulesPath: string
  outPath: string
  actionPlanPath: string
}

interface AuditArtifacts {
  urls: string[]
  hostAudit: HostAuditResult
  mergedReport: SeoReport
  actionPlan: string
  aiResult: AiRemediationResult
  result: Awaited<ReturnType<typeof runSeoCheck>>
}

function emptyHostAudit(): HostAuditResult {
  return {
    summary: { hostCount: 0, robotsOkCount: 0, sitemapOkCount: 0, warningCount: 0 },
    checks: [],
  }
}

function resolveInputUrls(args: AuditCliOptions, cwd: string): string[] {
  const fromText = args.urls
    ? readUrlsFromFile(path.resolve(cwd, args.urls), { origin: args.origin, maxPages: args.maxPages })
    : []
  const fromConfig = args.routes
    ? loadBuiltUrlsFromFile(path.resolve(cwd, args.routes), { originOverride: args.origin, maxUrls: args.maxPages })
    : []
  return uniq([...fromText, ...fromConfig])
}

function resolveProjectName(args: AuditCliOptions, cwd: string, urls: string[]): string {
  const project = args.project
    || (args.urls ? readProjectNameFromUrlFile(path.resolve(cwd, args.urls)) : '')
    || (args.routes ? deriveProjectKeyFromRoutes(path.resolve(cwd, args.routes)) : '')
    || deriveProjectKeyFromUrls(urls)
  return toSafeSlug(project, 'project')
}

function resolveRulesPath(args: AuditCliOptions, cwd: string, workspaceRoot: string): string {
  return args.rules
    ? path.resolve(cwd, args.rules)
    : path.resolve(workspaceRoot, 'rulemaps/seo-rule-map.latest.json')
}

function resolveCheckPaths(
  args: AuditCliOptions,
  cwd: string,
  workspaceRoot: string,
  projectName: string,
): AuditPaths {
  const rulesPath = resolveRulesPath(args, cwd, workspaceRoot)
  const outputRoot = resolveArtifactRoot(workspaceRoot, args.outputRoot)
  const outPath = args.out
    ? path.resolve(cwd, args.out)
    : resolveProjectArtifactPath(outputRoot, projectName, 'audit-report.json')
  const actionPlanPath = path.join(path.dirname(outPath), 'action-plan.md')

  return {
    rulesPath,
    outPath,
    actionPlanPath,
  }
}

/**
 * Parses ai-model string like "qwen:qwen-plus" or just "gpt-4o"
 */
function parseAiModelArg(input: string): { provider: LLMProvider, model: LanguageModel } {
  if (!input) return { provider: DEFAULT_AI_PROVIDER, model: DEFAULT_AI_MODEL }
  
  const parts = input.split(':')
  if (parts.length === 2) {
    return { 
      provider: parts[0] as LLMProvider, 
      model: parts[1] as LanguageModel 
    }
  }
  
  return { provider: DEFAULT_AI_PROVIDER, model: input as LanguageModel }
}

async function collectHostAuditForAudit(args: AuditCliOptions, urls: string[]): Promise<HostAuditResult> {
  if (args.skipHostAudit)
    return emptyHostAudit()

  return collectHostAudit(urls, {
    timeoutMs: args.timeoutMs,
    maxBytes: HOST_AUDIT_MAX_BYTES,
    userAgent: args.userAgent || undefined,
  })
}

async function buildAuditArtifacts(
  args: AuditCliOptions,
  urls: string[],
  rulesPath: string,
): Promise<AuditArtifacts> {
  const result = await runSeoCheck({
    urls,
    rulesPath,
    timeoutMs: args.timeoutMs,
    concurrency: args.concurrency,
    userAgent: args.userAgent || undefined,
    minPassRate: args.minPassRate > 0 ? args.minPassRate : undefined,
  })

  const hostAudit = await collectHostAuditForAudit(args, urls)
  const mergedReport = applyHostRules(result.report, hostAudit)
  mergedReport.dimensionSummary = summarizeViolationDimensions(mergedReport.violations)

  // 1. Resolve AI Model Config
  const { provider, model } = parseAiModelArg(args.aiModel)

  // 2. Generate AI Remediation
  const aiResult = await generateAiRemediation({
    enabled: args.aiRemediation,
    report: mergedReport,
    pages: result.pages,
    provider,
    model,
  })

  // 3. Render Action Plan with AI suggestions
  const renderedActions = renderActionPlanMarkdown({
    report: mergedReport,
    pages: result.pages,
    aiRemediation: aiResult,
  })
  
  const hostAuditMarkdown = renderHostAuditMarkdown(hostAudit)
  const actionPlan = hostAuditMarkdown ? `${renderedActions}\n${hostAuditMarkdown}` : renderedActions

  return {
    urls,
    hostAudit,
    mergedReport,
    actionPlan,
    aiResult,
    result,
  }
}

function writeAuditArtifacts(paths: AuditPaths, reportDocument: any, actionPlan: string): void {
  // Use 'unknown' for reportDocument here as it's a transient object for JSON write
  writeJsonFile(paths.outPath, reportDocument)
  mkdirSync(path.dirname(paths.actionPlanPath), { recursive: true })
  writeFileSync(paths.actionPlanPath, actionPlan, 'utf8')
}

export async function executeAuditCommand({ args, cwd }: ExecuteAuditCommandInput): Promise<CommandExecutionResult> {
  if (!args.urls && !args.routes)
    return usageResult()

  const workspaceRoot = resolveWorkspaceRoot(cwd)
  const urls = resolveInputUrls(args, cwd)
  if (urls.length === 0)
    return usageResult(['[audit] no valid urls found'])

  const projectName = resolveProjectName(args, cwd, urls)
  const paths = resolveCheckPaths(args, cwd, workspaceRoot, projectName)
  const artifacts = await buildAuditArtifacts(args, urls, paths.rulesPath)

  const reportDocument = buildAuditReportDocument({
    project: projectName,
    generatedAt: new Date().toISOString(),
    checkedUrls: urls.length,
    rulesPath: paths.rulesPath,
    report: artifacts.mergedReport,
    pages: artifacts.result.pages,
    snapshots: artifacts.result.snapshots,
    hostAudit: artifacts.hostAudit,
    remediation: artifacts.actionPlan,
    aiRemediation: artifacts.aiResult,
  })

  writeAuditArtifacts(paths, reportDocument, artifacts.actionPlan)

  const stdout = [
    buildAuditSummaryLine(artifacts.mergedReport, urls.length),
    `[audit] out=${paths.outPath}`,
    `[audit] actions=${paths.actionPlanPath}`,
  ]

  if (args.failOnGate && !artifacts.mergedReport.passedGate)
    return failureResult(stdout)

  return successResult(stdout)
}
