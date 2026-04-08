import { DEFAULT_AI_MODEL, DEFAULT_AI_PROVIDER } from './constants'
import { AiRemediationAgent } from './agent'
import { AiContextCollector, type RuleKnowledgePacket } from './context'
import { initModels } from './models'
import type { AiRemediationOptions, AiRemediationResult } from './types'

/**
 * Type Guard to filter out null packets and inform TypeScript of the narrowed type.
 */
function isNotNullPacket(packet: RuleKnowledgePacket | null): packet is RuleKnowledgePacket {
  return packet !== null
}

export async function generateAiRemediation({
  enabled = false,
  report,
  pages = [],
  provider = DEFAULT_AI_PROVIDER,
  model = DEFAULT_AI_MODEL,
}: AiRemediationOptions): Promise<AiRemediationResult> {
  if (!enabled || report.violations.length === 0) {
    return { enabled, attempted: false, items: [] }
  }

  const pagesByUrl = new Map(pages.map(p => [p.url, p]))
  
  // 1. Decoupled Context Collection with Type Guard
  const contextPackets: RuleKnowledgePacket[] = report.violations
    .slice(0, 5) // Token budget: prioritize first 5
    .map(v => {
      const page = pagesByUrl.get(v.url)
      return page ? AiContextCollector.collect(v, page) : null
    })
    .filter(isNotNullPacket)

  if (contextPackets.length === 0) return { enabled, attempted: false, items: [] }

  try {
    // 2. Factory-based Model Initialization
    // Note: ensure the order matches initModels(provider, fields)
    const modelInstance = initModels({ model }, provider)
    
    // 3. Agent-based Reasoning
    const agent = new AiRemediationAgent(modelInstance)
    const items = await agent.generateFixes(contextPackets)

    return {
      enabled: true,
      attempted: true,
      model: `${provider}:${model}`,
      items: items.map(item => ({
        ...item,
        fileHints: item.fileHints || [],
        acceptance: item.acceptance || []
      }))
    }
  }
  catch (error) {
    return {
      enabled: true,
      attempted: true,
      items: [],
      error: error instanceof Error ? error.message : String(error)
    }
  }
}
