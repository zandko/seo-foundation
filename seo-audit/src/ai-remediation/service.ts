import { DEFAULT_AI_MODEL } from './constants'
import { requestAiRemediationFixes } from './agent'
import { buildRuleContext } from './context'
import type { AiRemediationOptions, AiRemediationResult } from './types'

export async function generateAiRemediation({
  enabled = false,
  report,
  pages = [],
  model = DEFAULT_AI_MODEL,
}: AiRemediationOptions): Promise<AiRemediationResult> {
  if (!enabled) {
    return {
      enabled: false,
      attempted: false,
      items: [],
      skippedReason: 'disabled',
    }
  }

  const context = buildRuleContext(report, pages)
  if (context.length === 0) {
    return {
      enabled: true,
      attempted: false,
      items: [],
      skippedReason: 'no-violations',
    }
  }

  try {
    const items = await requestAiRemediationFixes({ model, context })
    return {
      enabled: true,
      attempted: true,
      model,
      items,
    }
  }
  catch (error) {
    return {
      enabled: true,
      attempted: true,
      model,
      items: [],
      error: error instanceof Error ? error.message : String(error),
    }
  }
}
