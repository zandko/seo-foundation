import { TASK_JSON_LIMIT } from '../constants'
import { createCodeBlock, createHeading } from '../../shared/markdown'
import type { ActionPlanContext } from '../types'
import type { RuleTaskDetails } from '../rule-task'
import type { Content } from 'mdast'

interface TaskJsonItem {
  ruleId: string
  severity: string
  count: number
  urlCount: number
  goal: string
  module: string
  fileHints: readonly string[]
  verifyCommands: readonly string[]
  steps: string[]
  acceptance: string[]
}

function toTaskJsonItem(details: RuleTaskDetails): TaskJsonItem {
  return {
    ruleId: details.ruleId,
    severity: details.severity,
    count: details.count,
    urlCount: details.urlCount,
    goal: details.goal,
    module: details.module,
    fileHints: details.fileHints,
    verifyCommands: details.verifyCommands,
    steps: details.steps,
    acceptance: details.acceptance,
  }
}

export function renderTaskJsonSection(context: ActionPlanContext): Content[] {
  const nodes: Content[] = [createHeading(2, 'Task JSON (For Scripts/Ticket Systems)')]

  if (context.ruleTasks.length === 0) {
    nodes.push(createCodeBlock('json', '[]'))
    return nodes
  }

  const tasks = context.ruleTasks
    .slice(0, TASK_JSON_LIMIT)
    .map(toTaskJsonItem)

  nodes.push(createCodeBlock('json', JSON.stringify(tasks, null, 2)))
  return nodes
}
