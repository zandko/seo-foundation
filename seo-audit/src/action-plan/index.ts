import type { Content } from 'mdast'
import { renderMarkdown } from '../shared/markdown'
import { buildActionPlanContext } from './context'
import { renderSummarySection } from './sections/summary'
import { renderUrlTodoSection } from './sections/url-todo'
import type { ActionPlanInput } from './types'

export function renderActionPlanMarkdown(input: ActionPlanInput): string {
  const context = buildActionPlanContext(input)
  const nodes: Content[] = []

  nodes.push(...renderSummarySection(context))
  nodes.push(...renderUrlTodoSection(context))

  return renderMarkdown(nodes)
}
