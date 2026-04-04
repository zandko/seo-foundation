import type { Content } from 'mdast'
import { renderMarkdown } from '../shared/markdown'
import { buildActionPlanContext } from './context'
import { renderAiSection } from './sections/ai'
import { renderCommandsSection } from './sections/commands'
import { renderPlanSection } from './sections/plan'
import { renderSummarySection } from './sections/summary'
import { renderTaskJsonSection } from './sections/tasks-json'
import { renderUrlTodoSection } from './sections/url-todo'
import type { ActionPlanInput } from './types'

export function renderActionPlanMarkdown(input: ActionPlanInput): string {
  const context = buildActionPlanContext(input)
  const nodes: Content[] = []

  nodes.push(...renderSummarySection(context))
  nodes.push(...renderCommandsSection(context))
  nodes.push(...renderPlanSection(context))
  nodes.push(...renderUrlTodoSection(context))
  nodes.push(...renderTaskJsonSection(context))

  if (context.input.report.violations.length > 0) {
    nodes.push(...renderAiSection(context))
  }

  return renderMarkdown(nodes)
}
