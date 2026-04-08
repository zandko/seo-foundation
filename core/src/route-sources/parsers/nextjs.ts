import path from 'node:path'
import { flatMap } from 'lodash-es'
import { pathExists } from '../../shared/fs'
import { buildRoutePathFromRelative, toRelativeUnixPath } from '../path'
import { scanFiles, uniqueNonEmpty } from './files'

type NextRouteMode = 'app' | 'pages'

function nextPathFromFile(baseRoot: string, filePath: string, mode: NextRouteMode): string {
  const rel = toRelativeUnixPath(baseRoot, filePath)
  if (mode === 'app') {
    if (!/(^|\/)page\.(js|jsx|ts|tsx|mdx)$/.test(rel))
      return ''
    const route = rel.replace(/(^|\/)page\.(js|jsx|ts|tsx|mdx)$/, '')
    return buildRoutePathFromRelative(route, {
      segmentOptions: {
        routeGroup: 'skip',
        catchAll: 'map',
        underscoreDynamic: false,
      },
    })
  }

  if (!/\.(js|jsx|ts|tsx|mdx)$/.test(rel))
    return ''
  if (rel.startsWith('api/'))
    return ''
  if (/^_app\.|^_document\.|^_error\./.test(rel))
    return ''

  let route = rel.replace(/\.(js|jsx|ts|tsx|mdx)$/, '')
  route = route.replace(/\/index$/, '')
  return buildRoutePathFromRelative(route, {
    segmentOptions: {
      routeGroup: 'skip',
      catchAll: 'map',
      underscoreDynamic: false,
    },
  })
}

function collectRoutesForMode(baseRoot: string, pattern: string, mode: NextRouteMode): string[] {
  if (!pathExists(baseRoot))
    return []
  return scanFiles(baseRoot, pattern)
    .map(filePath => nextPathFromFile(baseRoot, filePath, mode))
    .filter(Boolean)
}

export function parseNextRoutes(projectRoot: string): string[] {
  const roots = [
    { root: path.join(projectRoot, 'app'), pattern: '**/page.{js,jsx,ts,tsx,mdx}', mode: 'app' as const },
    { root: path.join(projectRoot, 'pages'), pattern: '**/*.{js,jsx,ts,tsx,mdx}', mode: 'pages' as const },
  ]
  const routes = flatMap(roots, item => collectRoutesForMode(item.root, item.pattern, item.mode))

  return uniqueNonEmpty(routes)
}
