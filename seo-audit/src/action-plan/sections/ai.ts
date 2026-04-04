import { AI_EXECUTION_GUIDE_COMMAND } from '../../ai-remediation'
import {
  createBulletList,
  createCodeBlock,
  createHeading,
  createParagraph,
} from '../../shared/markdown'
import type { ActionPlanContext } from '../types'
import type { Content } from 'mdast'

export function renderAiSection(context: ActionPlanContext): Content[] {
  const nodes: Content[] = [createHeading(2, 'AI Remediation (Optional)')]
  const aiRemediation = context.input.aiRemediation

  if (aiRemediation?.enabled && aiRemediation.attempted && aiRemediation.error) {
    nodes.push(createBulletList([
      `AI Generation Failed: ${aiRemediation.error}`,
      'Please remediate according to the rule-level manual above before troubleshooting AI dependencies or model configurations.',
    ]))
    return nodes
  }

  if (aiRemediation?.enabled && aiRemediation.items.length > 0) {
    nodes.push(createBulletList([`Enabled Model: ${aiRemediation.model || 'ai-model'}`]))

    for (const item of aiRemediation.items) {
      nodes.push(createHeading(3, item.ruleId))
      const itemBullets = [`AI Remediation Summary: ${item.summary}`]

      if (item.fileHints.length > 0)
        itemBullets.push(`File Suggestions: ${item.fileHints.join(', ')}`)

      nodes.push(createBulletList(itemBullets))
      nodes.push(createParagraph('AI Patch:'))
      nodes.push(createCodeBlock('diff', item.patch.trim() || '# empty patch'))
      nodes.push(createParagraph('AI Acceptance:'))
      nodes.push(createBulletList(item.acceptance))
    }
    return nodes
  }

  if (context.input.showAiGuide) {
    nodes.push(createBulletList([
      `Enablement: \`${AI_EXECUTION_GUIDE_COMMAND}\``,
      'Environment Variables: `OPENAI_API_KEY`',
    ]))
  }

  return nodes
}
