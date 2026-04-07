import type { Content } from 'mdast'
import { renderMarkdown } from '../shared/markdown'
import { buildActionPlanContext } from './context'
import { renderSummarySection } from './sections/summary'
import { renderRuleActionSection } from './sections/rules'
import type { ActionPlanInput } from './types'

export function renderActionPlanMarkdown(input: ActionPlanInput): string {
  const context = buildActionPlanContext(input)
  const nodes: Content[] = []

  // 1. Summary of violations
  nodes.push(...renderSummarySection(context))

  // 2. Actionable Fixes (Grouped by Rule, Includes AI & Playbook)
  nodes.push(...renderRuleActionSection(context))

  return renderMarkdown(nodes)
}

