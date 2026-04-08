import type { SeoRemediation } from '../types'

export const gateRemediations: SeoRemediation[] = [
  {
    ruleId: 'SEO-GATE-001',
    goal: 'Ensure that no critical SEO issues are deployed to the production environment.',
    expectedState: 'The count of active P0 (blocking) violations is zero.',
    example: {
      description: 'Clean release status',
      payload: 'P0 Violations: 0\nResult: PASS',
    },
    remediationLogic: [
      'Prioritize and resolve all violations marked as P0 severity.',
      'Common P0 issues include missing titles, broken status codes, or site-wide crawl blocks.',
    ],
    verificationPoints: [
      'Check the "Summary" section of the audit report.',
      'Ensure "p0Count" is 0.',
    ],
  },
  {
    ruleId: 'SEO-GATE-002',
    goal: 'Maintain a high baseline of SEO quality across the entire site.',
    expectedState: 'The overall site pass rate meets or exceeds the 99.5% threshold.',
    example: {
      description: 'High pass rate summary',
      payload: 'Pass Rate: 99.8%\nResult: PASS',
    },
    remediationLogic: [
      'Resolve high-frequency P1 issues that affect multiple pages.',
      'Continuous monitoring and remediation of long-tail failures are required to reach the threshold.',
    ],
    verificationPoints: [
      'Verify the "passRate" value in the summary line.',
      'Ensure the final result status is "PASS".',
    ],
  },
]

export const GATE_RULE_IDS = gateRemediations.map(item => item.ruleId)
