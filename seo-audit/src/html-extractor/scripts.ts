import type { CheerioAPI } from 'cheerio'
import { nodeAttrLower, nodeAttrText } from './dom'

export function extractHeadScriptStats($: CheerioAPI): {
  headScriptCount: number
  headBlockingScriptCount: number
} {
  const scripts = $('head script')
  let blocking = 0

  scripts.each((_, node) => {
    const hasSrc = Boolean(nodeAttrText($, node, 'src'))
    if (!hasSrc)
      return

    const hasAsync = $(node).attr('async') !== undefined
    const hasDefer = $(node).attr('defer') !== undefined
    const type = nodeAttrLower($, node, 'type')
    const isModule = type === 'module'
    if (!hasAsync && !hasDefer && !isModule)
      blocking += 1
  })

  return {
    headScriptCount: scripts.length,
    headBlockingScriptCount: blocking,
  }
}
