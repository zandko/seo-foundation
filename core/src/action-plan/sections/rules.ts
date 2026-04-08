import {
  createChecklist,
  createCodeBlock,
  createHeading,
  createParagraph,
} from '../../shared/markdown'
import type { ActionPlanContext } from '../types'
import type { Content } from 'mdast'

export function renderRuleActionSection(context: ActionPlanContext): Content[] {
  const nodes: Content[] = [createHeading(2, 'Remediation Checklist')]

  if (context.ruleGroups.length === 0) {
    nodes.push(createParagraph('✅ All SEO checks passed.'))
    return nodes
  }

  const aiResult = context.input.aiRemediation

  for (const group of context.ruleGroups) {
    const first = group.violations[0]
    const ruleId = group.ruleId
    const playbook = context.remediations.get(ruleId)
    const aiItem = aiResult?.items.find(item => item.ruleId === ruleId)

    // 1. Title
    nodes.push(createHeading(3, `${ruleId}: ${playbook?.goal || first.message || 'SEO Issue'}`))

    // 2. Direct Description (Minimal)
    const summaryText = aiItem?.summary 
      || playbook?.expectedState 
      || first.message 
      || 'SEO configuration requirement.'
    
    nodes.push(createParagraph(summaryText))

    // 3. URLs
    const affectedUrls = [...new Set(group.violations.map(v => v.url))]
    const displayUrls = affectedUrls.slice(0, 10)
    
    nodes.push(createParagraph(`Affected URLs (${affectedUrls.length}):`))
    nodes.push(createChecklist(displayUrls))
    
    if (affectedUrls.length > 10) {
      nodes.push(createParagraph(`*... and ${affectedUrls.length - 10} more.*`))
    }

    // 4. Fix
    nodes.push(createParagraph('Suggested Fix:'))
    
    if (aiItem) {
      nodes.push(createCodeBlock('html', aiItem.patch))
    } else if (playbook?.example) {
      nodes.push(createCodeBlock('html', playbook.example.payload))
    } else {
      nodes.push(createParagraph('Refer to documentation.'))
    }
  }

  return nodes
}
