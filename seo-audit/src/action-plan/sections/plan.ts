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
      ? `Batch 1（发布阻断）: 先清零 P0 规则：${p0Rules.map(item => `${item.ruleId}(${item.count})`).join('、')}`
      : 'Batch 1（发布阻断）: 当前无 P0 规则。',
    p1Rules.length > 0
      ? `Batch 2（质量修复）: 按数量修复 P1 Top5：${p1Rules.slice(0, 5).map(item => `${item.ruleId}(${item.count})`).join('、')}`
      : 'Batch 2（质量修复）: 当前无 P1 规则。',
  ]

  const nodes: Content[] = [
    createHeading(2, '发布批次（直接执行）'),
    createBulletList(rolloutItems),
    createHeading(2, '规则 Top'),
    createBulletList(context.dimensionSummary.topRules.map(item => `${item.ruleId}: ${item.count}`)),
    createHeading(2, '规则级执行手册（可直接抄工单）'),
  ]

  if (context.ruleTasks.length === 0) {
    nodes.push(createBulletList(['无违规，无需修复。']))
    return nodes
  }

  for (const details of context.ruleTasks.slice(0, RULE_TOP_LIMIT)) {
    nodes.push(createHeading(3, `[${details.severity}] ${details.ruleId} (${details.count})`))
    nodes.push(createBulletList([
      `目标: ${details.goal}`,
      `影响 URL 数: ${details.urlCount}`,
      `统一改动模块: ${details.module}`,
      `改动文件（候选）: ${details.fileHints.join('、')}`,
      `本地验收命令: ${details.verifyCommands.join(' | ')}`,
    ]))
    nodes.push(createParagraph('执行步骤:'))
    nodes.push(createOrderedList(details.steps))
    nodes.push(createParagraph('代码模板:'))
    nodes.push(createCodeBlock('ts', details.snippet))
    nodes.push(createParagraph('验收标准:'))
    nodes.push(createBulletList(details.acceptance))
  }

  return nodes
}
