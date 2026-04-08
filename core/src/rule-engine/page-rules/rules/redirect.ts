import { urlProtocol } from '../../helpers'
import type { PageRule } from '../types'
import { createPageViolation } from './common'

export const redirectRules: PageRule = (context) => {
  const violations = []

  if (context.page.redirectCount > 2)
    violations.push(createPageViolation(context, 'SEO-REDIRECT-001', 'P1', `Excessive redirection hops: ${context.page.redirectCount}`))

  const hasProtocolDowngrade = context.page.redirectChain.some((hop) => {
    const from = urlProtocol(hop.from)
    const to = urlProtocol(hop.to)
    return from === 'https:' && to === 'http:'
  })
  if (hasProtocolDowngrade)
    violations.push(createPageViolation(context, 'SEO-REDIRECT-002', 'P1', 'Redirection chain contains https -> http protocol downgrade'))

  return violations
}
