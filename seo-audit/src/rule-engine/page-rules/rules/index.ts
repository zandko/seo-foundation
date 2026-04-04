import type { PageRule } from '../types'
import { canonicalRules } from './canonical'
import { contentRules } from './content'
import { contractRules } from './contract'
import { cwvRules } from './cwv'
import { indexRules } from './indexability'
import { mediaRules } from './media'
import { normalizeRules } from './normalize'
import { redirectRules } from './redirect'
import { renderRules } from './render'
import { schemaRules } from './schema'
import { socialRules } from './social'

export const PAGE_RULES: readonly PageRule[] = [
  contractRules,
  canonicalRules,
  indexRules,
  schemaRules,
  redirectRules,
  normalizeRules,
  cwvRules,
  socialRules,
  contentRules,
  mediaRules,
  renderRules,
]
