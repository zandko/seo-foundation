import { partition } from 'lodash-es'
import { RULE_TOP_LIMIT } from '../constants'
import {
  createBulletList,
  createCodeBlock,
  createHeading,
  createOrderedList,
  createParagraph,
} from '../../shared/markdown'
import type { ActionPlanContext } from '../types'
import type { Content } from 'mdast'

export function renderPlanSection(context: ActionPlanContext): Content[] {
  const [p0Rules, p1Rules] = partition(context.ruleStats, item => item.severity === 'P0')
  const rolloutItems = [
    p0Rules.length > 0
      ? `Batch 1 (Release Blocking): Clear P0 rules first: ${p0Rules.map(item => `${item.ruleId}(${item.count})`).join(', ')}`
      : 'Batch 1 (Release Blocking): No P0 rules found.',
    p1Rules.length > 0
      ? `Batch 2 (Quality Remediation): Fix Top 5 P1 rules by count: ${p1Rules.slice(0, 5).map(item => `${item.ruleId}(${item.count})`).join(', ')}`
      : 'Batch 2 (Quality Remediation): No P1 rules found.',
  ]

  const nodes: Content[] = [
    createHeading(2, 'Release Batches (Execute Directly)'),
    createBulletList(rolloutItems),
    createHeading(2, 'Top Rules'),
    createBulletList(context.dimensionSummary.topRules.map(item => `${item.ruleId}: ${item.count}`)),
    createHeading(2, 'Rule-Level Remediation Playbook (Ready for Tickets)'),
  ]

  if (context.ruleTasks.length === 0) {
    nodes.push(createBulletList(['No violations found. No remediation required.']))
    return nodes
  }

  for (const details of context.ruleTasks.slice(0, RULE_TOP_LIMIT)) {
    nodes.push(createHeading(3, `[${details.severity}] ${details.ruleId} (${details.count})`))
    nodes.push(createBulletList([
      `Goal: ${details.goal}`,
      `Impacted URLs: ${details.urlCount}`,
      `Unified Module: ${details.module}`,
      `Files to Modify (Candidates): ${details.fileHints.join(', ')}`,
      `Local Verification Commands: ${details.verifyCommands.join(' | ')}`,
    ]))
    nodes.push(createParagraph('Steps:'))
    nodes.push(createOrderedList(details.steps))
    nodes.push(createParagraph('Code Snippet:'))
    nodes.push(createCodeBlock('ts', details.snippet))
    nodes.push(createParagraph('Acceptance Criteria:'))
    nodes.push(createBulletList(details.acceptance))
  }

  return nodes
}
