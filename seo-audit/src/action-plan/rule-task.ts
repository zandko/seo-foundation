import {
  acceptanceByRule,
  fileHintsByRule,
  goalByRule,
  moduleByRule,
  snippetByRule,
  stepsByRule,
  verifyCommandsByRule,
} from '../remediation-playbook'
import type { CheckPageRecord, RuleStat, Severity } from '../shared/types'

export interface RuleTaskDetails {
  ruleId: string
  severity: Severity
  count: number
  urlCount: number
  sampleUrl: string
  goal: string
  module: string
  fileHints: readonly string[]
  verifyCommands: readonly string[]
  steps: string[]
  acceptance: string[]
  snippet: string
}

interface RuleTaskRuntime {
  sampleUrl: string
  sampleMessage: string
  samplePage: CheckPageRecord | undefined
}

function buildRuleTaskRuntime(
  pagesByUrl: Map<string, CheckPageRecord>,
  stat: RuleStat,
): RuleTaskRuntime {
  const sampleUrl = stat.sample.url
  return {
    sampleUrl,
    sampleMessage: stat.sample.message,
    samplePage: pagesByUrl.get(sampleUrl),
  }
}

export function buildRuleTaskDetails(
  pagesByUrl: Map<string, CheckPageRecord>,
  stat: RuleStat,
): RuleTaskDetails {
  const runtime = buildRuleTaskRuntime(pagesByUrl, stat)

  return {
    ruleId: stat.ruleId,
    severity: stat.severity,
    count: stat.count,
    urlCount: stat.urls.size,
    sampleUrl: runtime.sampleUrl,
    goal: goalByRule(stat.ruleId),
    module: moduleByRule(stat.ruleId),
    fileHints: fileHintsByRule(stat.ruleId),
    verifyCommands: verifyCommandsByRule(stat.ruleId),
    steps: stepsByRule(stat.ruleId, {
      url: runtime.sampleUrl,
      page: runtime.samplePage,
      message: runtime.sampleMessage,
    }),
    acceptance: acceptanceByRule(stat.ruleId, { url: runtime.sampleUrl }),
    snippet: snippetByRule(stat.ruleId),
  }
}
