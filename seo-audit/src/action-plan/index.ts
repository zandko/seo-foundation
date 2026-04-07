import type { Content } from 'mdast'
import { renderMarkdown } from '../shared/markdown'
import { buildActionPlanContext } from './context'
import { renderSummarySection } from './sections/summary'
import { renderUrlTodoSection } from './sections/url-todo'
import { renderRemediationDetailsSection } from './sections/remediations'
import { renderAiRemediationSection } from './sections/ai'
import type { ActionPlanInput } from './types'

export function renderActionPlanMarkdown(input: ActionPlanInput): string {
  const context = buildActionPlanContext(input)
  const nodes: Content[] = []

  // 1. Summary of violations
  nodes.push(...renderSummarySection(context))
  
  // 2. Direct action items per URL
  nodes.push(...renderUrlTodoSection(context))

  // 3. AI tailored suggestions (New!)
  nodes.push(...renderAiRemediationSection(context))
  
  // 4. Deep dive into SEO requirements (The standard reference)
  nodes.push(...renderRemediationDetailsSection(context))

  return renderMarkdown(nodes)
}
