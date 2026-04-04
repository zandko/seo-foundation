import { resolveSnippetProfile } from './rule-profile'
import { SNIPPET_BY_PROFILE } from './snippets.registry'

export function snippetByRule(ruleId: string): string {
  const profile = resolveSnippetProfile(ruleId)
  return SNIPPET_BY_PROFILE[profile]
}
