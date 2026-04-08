import path from 'node:path'
import _traverse, { type NodePath, type Visitor } from '@babel/traverse'
import * as t from '@babel/types'
import { collectExistingDirectories, findFirstExistingPath, readTextFile } from '../../shared/fs'
import { parseSourceAst, staticNodeText } from './ast'

// Fix ESM/CJS interop for @babel/traverse
const traverse = (typeof (_traverse as unknown as { default?: typeof _traverse }).default === 'function'
  ? (_traverse as unknown as { default: typeof _traverse }).default
  : _traverse) as typeof _traverse

export interface NuxtConfigHints {
  srcDir: string
  pagesDir: string
}

function findNuxtConfigPath(projectRoot: string): string {
  return findFirstExistingPath(projectRoot, [
    'nuxt.config.ts',
    'nuxt.config.js',
    'nuxt.config.mjs',
    'nuxt.config.cjs',
  ])
}

function propertyName(node: t.ObjectProperty): string {
  if (t.isIdentifier(node.key))
    return node.key.name
  if (t.isStringLiteral(node.key))
    return node.key.value
  return ''
}

function configObjectFromCall(call: t.CallExpression): t.ObjectExpression | null {
  const first = call.arguments[0]
  if (!first || !t.isExpression(first))
    return null
  if (t.isObjectExpression(first))
    return first
  if (t.isArrowFunctionExpression(first) || t.isFunctionExpression(first)) {
    if (t.isObjectExpression(first.body))
      return first.body
    if (t.isBlockStatement(first.body)) {
      for (const statement of first.body.body) {
        if (!t.isReturnStatement(statement))
          continue
        if (statement.argument && t.isObjectExpression(statement.argument))
          return statement.argument
      }
    }
  }
  return null
}

function configObjectFromExport(node: t.ExportDefaultDeclaration['declaration']): t.ObjectExpression | null {
  if (t.isObjectExpression(node))
    return node
  if (!t.isCallExpression(node))
    return null

  const calleeName = t.isIdentifier(node.callee) ? node.callee.name : ''
  if (calleeName !== 'defineNuxtConfig')
    return null

  return configObjectFromCall(node)
}

export function parseNuxtConfigHints(projectRoot: string): NuxtConfigHints {
  const filePath = findNuxtConfigPath(projectRoot)
  if (!filePath)
    return { srcDir: '', pagesDir: '' }

  try {
    const source = readTextFile(filePath)
    const ast = parseSourceAst(source)

    const hints: NuxtConfigHints = {
      srcDir: '',
      pagesDir: '',
    }

    const visitor: Visitor = {
      ExportDefaultDeclaration(path: NodePath<t.ExportDefaultDeclaration>) {
        const configObject = configObjectFromExport(path.node.declaration)
        if (!configObject)
          return

        for (const property of configObject.properties) {
          if (!t.isObjectProperty(property))
            continue
          const key = propertyName(property)
          if (!key)
            continue

          const value = property.value
          if (key === 'srcDir') {
            hints.srcDir = staticNodeText(value).trim()
            continue
          }
          if (key === 'pages')
            hints.pagesDir = staticNodeText(value).trim()
        }
      },
    }

    traverse(ast, visitor)
    return hints
  }
  catch {
    return { srcDir: '', pagesDir: '' }
  }
}

export function resolveNuxtPagesRoots(projectRoot: string): string[] {
  const hints = parseNuxtConfigHints(projectRoot)
  const srcDir = hints.srcDir
    ? path.resolve(projectRoot, hints.srcDir)
    : ''
  const customPages = hints.pagesDir
    ? path.resolve(projectRoot, hints.pagesDir)
    : ''

  const candidates = [
    path.join(projectRoot, 'pages'),
    path.join(projectRoot, 'app', 'pages'),
    path.join(projectRoot, 'src', 'pages'),
    path.join(projectRoot, 'src', 'app', 'pages'),
  ]
  if (srcDir) {
    candidates.push(path.join(srcDir, 'pages'))
    candidates.push(path.join(srcDir, 'app', 'pages'))
  }
  if (customPages)
    candidates.push(customPages)

  return collectExistingDirectories(candidates)
}
