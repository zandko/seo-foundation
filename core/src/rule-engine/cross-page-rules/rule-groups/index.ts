import type { CrossPageCollector } from './common'
import { collectCanonicalParamViolations } from './canonical'
import { collectDuplicateContentViolations } from './duplicates'
import { collectI18nViolations } from './i18n'
import { collectInternalLinkViolations } from './internal-links'
import { collectNormalizeViolations } from './normalize'

export const CROSS_PAGE_COLLECTORS: readonly CrossPageCollector[] = [
  collectDuplicateContentViolations,
  collectI18nViolations,
  collectInternalLinkViolations,
  collectCanonicalParamViolations,
  collectNormalizeViolations,
]
