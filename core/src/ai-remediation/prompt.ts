import type { RuleKnowledgePacket } from './context'

export const AI_SYSTEM_PROMPT = `You are a World-Class SEO Expert. Analyze the provided violations and signals to generate concise, actionable fixes.

For each rule, provide:
1. SUMMARY: A one-sentence diagnostic of the specific issue (why it's failing).
2. PATCH: A direct code snippet (HTML/JSON-LD/Header) to resolve it.

Guidelines:
- Technical precision: focus on the root cause.
- Be concise: no filler or conversational text.
- Framework-agnostic: suggest standard HTML/Headers unless framework signals are clear.`

export function buildAiRemediationUserPrompt(context: RuleKnowledgePacket[]): string {
  return [
    'Analyze the following SEO violations and provided page signals to generate fixes:',
    'JSON Context:',
    JSON.stringify(context, null, 2),
  ].join('\n')
}
