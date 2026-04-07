import {
  createBulletList,
  createCodeBlock,
  createHeading,
  createParagraph,
} from '../../shared/markdown'
import type { ActionPlanContext } from '../types'
import type { Content } from 'mdast'

export function renderRemediationDetailsSection(context: ActionPlanContext): Content[] {
  if (context.remediations.size === 0)
    return []

  const nodes: Content[] = [createHeading(2, 'SEO Remediation Reference')]

  for (const [ruleId, detail] of context.remediations.entries()) {
    nodes.push(createHeading(3, `${ruleId}: ${detail.goal}`))
    
    nodes.push(createParagraph(`**Expected State:** ${detail.expectedState}`))
    
    nodes.push(createParagraph('**Recommended Logic:**'))
    nodes.push(createBulletList(detail.remediationLogic))
    
    nodes.push(createParagraph(`**Correct Example (${detail.example.description}):**`))
    nodes.push(createCodeBlock('html', detail.example.payload))
    
    nodes.push(createParagraph('**Verification:**'))
    nodes.push(createBulletList(detail.verificationPoints))
  }

  return nodes
}
