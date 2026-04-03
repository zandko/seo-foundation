import path from 'node:path'
import { pathExists, walkFileTree } from './fs-utils.mjs'
import { parseFileRouteSegment } from './route-segment.mjs'

function nextPathFromFile(baseRoot, filePath, mode) {
  const rel = path.relative(baseRoot, filePath).replace(/\\/g, '/')
  if (mode === 'app') {
    if (!/\/page\.(js|jsx|ts|tsx|mdx)$/.test(`/${rel}`))
      return ''
    let route = rel.replace(/\/page\.(js|jsx|ts|tsx|mdx)$/, '')
    if (!route)
      route = ''
    const segments = route.split('/').filter(Boolean).map((seg) => {
      const parsed = parseFileRouteSegment(seg, {
        routeGroup: 'skip',
        catchAll: 'map',
        underscoreDynamic: false,
      })
      return parsed.value
    })
    return segments.length === 0 ? '/' : `/${segments.join('/')}`
  }

  if (!/\.(js|jsx|ts|tsx|mdx)$/.test(rel))
    return ''
  if (rel.startsWith('api/'))
    return ''
  if (/^_app\.|^_document\.|^_error\./.test(rel))
    return ''

  let route = rel.replace(/\.(js|jsx|ts|tsx|mdx)$/, '')
  route = route.replace(/\/index$/, '')
  const segments = route.split('/').filter(Boolean).map((seg) => {
    const parsed = parseFileRouteSegment(seg, {
      routeGroup: 'skip',
      catchAll: 'map',
      underscoreDynamic: false,
    })
    return parsed.value
  })
  return segments.length === 0 ? '/' : `/${segments.join('/')}`
}

export function parseNextRoutes(projectRoot) {
  const routes = []
  const appRoot = path.join(projectRoot, 'app')
  const pagesRoot = path.join(projectRoot, 'pages')

  if (pathExists(appRoot)) {
    walkFileTree(appRoot, (filePath) => {
      const route = nextPathFromFile(appRoot, filePath, 'app')
      if (route)
        routes.push(route)
    })
  }
  if (pathExists(pagesRoot)) {
    walkFileTree(pagesRoot, (filePath) => {
      const route = nextPathFromFile(pagesRoot, filePath, 'pages')
      if (route)
        routes.push(route)
    })
  }

  return [...new Set(routes)]
}
