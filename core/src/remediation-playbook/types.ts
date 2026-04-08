export interface SeoRemediation {
  ruleId: string
  /**
   * The SEO objective of this rule.
   */
  goal: string
  /**
   * The required state of the output (HTML or HTTP Headers).
   */
  expectedState: string
  /**
   * Concrete example of the correct implementation.
   */
  example: {
    description: string
    payload: string
  }
  /**
   * The abstract logic required to fix the issue.
   * Frame-agnostic (e.g., "Always use absolute URLs").
   */
  remediationLogic: string[]
  /**
   * How to verify the fix manually or via tools.
   */
  verificationPoints: string[]
}

export interface RuleContext {
  url?: string
  message?: string
  [key: string]: unknown
}
