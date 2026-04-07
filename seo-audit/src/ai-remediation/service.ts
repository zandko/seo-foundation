import { DEFAULT_AI_MODEL, DEFAULT_AI_PROVIDER } from './constants'
import { requestAiRemediationFixes } from './agent'
import { buildRuleContext } from './context'
import { initModels } from './models'
import type { AiRemediationOptions, AiRemediationResult } from './types'

export async function generateAiRemediation({
  enabled = false,
  report,
  pages = [],
  provider = DEFAULT_AI_PROVIDER,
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
    const modelInstance = initModels({ model }, provider)
    
    const items = await requestAiRemediationFixes({ 
      model: modelInstance, 
      context 
    })

    return {
      enabled: true,
      attempted: true,
      model: `${provider}:${model}`,
      items,
    }
  }
  catch (error) {
    return {
      enabled: true,
      attempted: true,
      model: `${provider}:${model}`,
      items: [],
      error: error instanceof Error ? error.message : String(error),
    }
  }
}
