import { DEFAULT_AI_MODEL, DEFAULT_AI_PROVIDER } from './constants'
import { compact } from 'lodash-es'
import { AiRemediationAgent } from './agent'
import { collectRuleKnowledgePacket } from './context'
import { initModels } from './models'
import type { AiRemediationOptions, AiRemediationResult } from './types'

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

  const contextPackets = compact(report.violations.slice(0, 5).map((violation) => {
    const page = pagesByUrl.get(violation.url)
    return page ? collectRuleKnowledgePacket(violation, page) : null
  }))

  if (contextPackets.length === 0)
    return { enabled, attempted: false, items: [] }

  try {
    const modelInstance = initModels({ model }, provider)
    const agent = new AiRemediationAgent(modelInstance)
    const items = await agent.generateFixes(contextPackets)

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
      items: [],
      error: error instanceof Error ? error.message : String(error)
    }
  }
}
