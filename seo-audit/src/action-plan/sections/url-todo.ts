import { RULE_FIX } from '../../audit'
import { collectRuleViolationGroups } from '../collect'
import { createBulletList, createChecklist, createHeading } from '../../shared/markdown'
import type { ActionPlanContext } from '../types'
import type { Content } from 'mdast'

export function renderUrlTodoSection(context: ActionPlanContext): Content[] {
  const nodes: Content[] = [createHeading(2, 'URL-Level Todo (Direct Fixes)')]

  if (context.input.report.violations.length === 0) {
    nodes.push(createBulletList(['No violations found. No remediation required.']))
    return nodes
  }

  for (const urlGroup of context.urlGroups) {
    nodes.push(createHeading(3, urlGroup.url))
    const page = context.pagesByUrl.get(urlGroup.url)
    const ruleChecklistItems: string[] = []

    if (page) {
      nodes.push(createBulletList([`Page Profile: pageType=${page.pageType}, indexable=${page.indexable}, h1Count=${page.h1Count}, wordCount=${page.wordCount}`]))
    }

    const orderedRules = collectRuleViolationGroups(urlGroup.violations)
    for (const ruleGroup of orderedRules) {
      const first = ruleGroup.violations[0]
      const fixMessage = first.message || RULE_FIX[ruleGroup.ruleId] || 'Fix this item according to the Rule Handbook.'
      ruleChecklistItems.push(`${ruleGroup.ruleId} (${first.severity}): ${fixMessage}`)
    }

    nodes.push(createChecklist(ruleChecklistItems))
  }

  return nodes
}

