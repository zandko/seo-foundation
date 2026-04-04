import type { RuleContext } from './context'

export const AI_SYSTEM_PROMPT = [
  'You are an SEO Platform Remediation Engineer.',
  'Your output must be actionable code changes; do not provide generic advice.',
  'For each rule, provide file modification directions, copy-pastable patch text, and acceptance criteria.',
  'Maintain modularity: ensure clear boundaries between the unified SEO helper, page templates, and gateway policies.',
].join('\n')

export function buildAiRemediationUserPrompt(context: RuleContext[]): string {
  return [
    'Based on the following audit context, generate actionable remediation entries:',
    JSON.stringify(context, null, 2),
  ].join('\n')
}
