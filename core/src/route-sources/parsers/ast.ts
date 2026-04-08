import { parse } from '@babel/parser'
import * as t from '@babel/types'

const AST_PLUGINS = [
  'typescript',
  'jsx',
  'importAttributes',
  'topLevelAwait',
] as const

export function parseSourceAst(source: string): t.File {
  return parse(source, {
    sourceType: 'unambiguous',
    errorRecovery: true,
    plugins: [...AST_PLUGINS],
  })
}

export function staticNodeText(node: t.Node | null | undefined): string {
  if (!node)
    return ''
  if (t.isStringLiteral(node))
    return node.value
  if (t.isTemplateLiteral(node) && node.expressions.length === 0)
    return node.quasis.map(item => item.value.cooked ?? '').join('')
  return ''
}
