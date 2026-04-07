import type { BaseChatModel } from '@langchain/core/language_models/chat_models'
import { createAgent } from 'langchain'
import { AI_SYSTEM_PROMPT } from './prompt'
import { buildAiRemediationUserPrompt } from './prompt'
import { aiRemediationSchema } from './schema'
import type { RuleContext } from './context'
import type { AiFix } from './types'

interface RequestAiRemediationFixesOptions {
  model: BaseChatModel
  context: RuleContext[]
}

export async function requestAiRemediationFixes({
  model,
  context,
}: RequestAiRemediationFixesOptions): Promise<AiFix[]> {
  const agent = createAgent({
    model,
    systemPrompt: AI_SYSTEM_PROMPT,
    responseFormat: aiRemediationSchema,
  })

  const result = await agent.invoke({
    messages: [
      {
        role: 'user',
        content: buildAiRemediationUserPrompt(context),
      },
    ],
  })

  const fixes = result.structuredResponse?.fixes ?? []
  return fixes.map(fix => ({
    ruleId: fix.ruleId,
    summary: fix.summary,
    fileHints: fix.fileHints ?? [],
    patch: fix.patch,
    acceptance: fix.acceptance ?? [],
  }))
}
