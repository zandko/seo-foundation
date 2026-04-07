import _traverse, { type NodePath, type Visitor } from '@babel/traverse'
import * as t from '@babel/types'
import { parseSourceAst, staticNodeText } from './ast'

// Fix ESM/CJS interop for @babel/traverse
const traverse = (typeof (_traverse as unknown as { default?: typeof _traverse }).default === 'function'
  ? (_traverse as unknown as { default: typeof _traverse }).default
  : _traverse) as typeof _traverse

const HTTP_ROUTE_METHODS = new Set([
  'get',
  'post',
  'put',
  'delete',
  'patch',
  'options',
  'head',
  'all',
])

function memberPropertyName(member: t.MemberExpression): string {
  if (member.computed) {
    if (t.isStringLiteral(member.property))
      return member.property.value
    return ''
  }
  return t.isIdentifier(member.property) ? member.property.name : ''
}

function isRouterObject(node: t.Expression | t.Super): boolean {
  if (t.isIdentifier(node, { name: 'router' }))
    return true

  if (!t.isMemberExpression(node) || node.computed)
    return false

  return t.isIdentifier(node.object, { name: 'app' })
    && t.isIdentifier(node.property, { name: 'router' })
}

function callMethodName(node: t.CallExpression): string {
  if (!t.isMemberExpression(node.callee))
    return ''
  if (!isRouterObject(node.callee.object))
    return ''
  return memberPropertyName(node.callee)
}

function routePathFromResourceArgs(args: readonly t.Expression[]): string {
  const second = staticNodeText(args[1])
  if (second)
    return second

  const first = staticNodeText(args[0])
  if (first.startsWith('/'))
    return first

  return ''
}

function normalizeResourceBase(pathname: string): string {
  const value = pathname.trim()
  if (!value)
    return ''
  return value.replace(/\/+$/, '') || '/'
}

export function extractEggRoutesFromSource(source: string): string[] {
  const routes: string[] = []
  const ast = parseSourceAst(source)

  const visitor: Visitor = {
    CallExpression(path: NodePath<t.CallExpression>) {
      const node = path.node
      const method = callMethodName(node).toLowerCase()
      if (!method)
        return

      const args = node.arguments.filter((arg): arg is t.Expression => t.isExpression(arg))
      if (HTTP_ROUTE_METHODS.has(method) || method === 'redirect') {
        const route = staticNodeText(args[0])
        if (route)
          routes.push(route)
        return
      }

      if (method === 'resource' || method === 'resources') {
        const base = normalizeResourceBase(routePathFromResourceArgs(args))
        if (!base)
          return
        routes.push(base)
        routes.push(`${base === '/' ? '' : base}/:id`)
      }
    },
  }

  traverse(ast, visitor)

  return routes
}
