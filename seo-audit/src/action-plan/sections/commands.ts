import { flatMap, uniq } from 'lodash-es'
import {
  CMD_GENERATE_URLS,
  CMD_AUDIT_ROUTES_GATE,
  CMD_DISCOVER_ROUTES,
  verifyCommandsByRule,
} from '../../remediation-playbook'
import { RULE_TOP_LIMIT } from '../constants'
import { createBulletList, createHeading } from '../../shared/markdown'
import type { ActionPlanContext } from '../types'
import type { Content } from 'mdast'

const BASELINE_COMMANDS = [
  CMD_DISCOVER_ROUTES,
  CMD_GENERATE_URLS,
  CMD_AUDIT_ROUTES_GATE,
]

export function renderCommandsSection(context: ActionPlanContext): Content[] {
  const topRuleIds = context.ruleStats.slice(0, RULE_TOP_LIMIT).map(item => item.ruleId)
  const ruleCommands = flatMap(topRuleIds, ruleId => verifyCommandsByRule(ruleId))
  const commands = uniq([...BASELINE_COMMANDS, ...ruleCommands])
  return [
    createHeading(2, 'Execution Commands (Copy Directly)'),
    createBulletList(commands.map(command => `\`${command}\``)),
  ]
}
