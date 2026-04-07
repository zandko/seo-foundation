import type { CheckPageRecord, SeoReport } from '../shared/types'
import type { LanguageModel, LLMProvider } from './constants'

export interface AiFix {
  ruleId: string
  summary: string
  fileHints: string[]
  patch: string
  acceptance: string[]
}

export interface AiRemediationResult {
  enabled: boolean
  attempted: boolean
  model?: string
  items: AiFix[]
  skippedReason?: string
  error?: string
}

export interface AiRemediationOptions {
  enabled?: boolean
  report: SeoReport
  pages?: CheckPageRecord[]
  provider?: LLMProvider
  model?: LanguageModel
}
