import { buildRoutePathFromRelative, toRelativeUnixPath } from '../path'

const PAGE_FILE_REG = /\.(vue|js|ts|jsx|tsx|mjs)$/

export function nuxtRoutePathFromFile(pagesRoot: string, filePath: string): string {
  const rel = toRelativeUnixPath(pagesRoot, filePath)
  if (!PAGE_FILE_REG.test(rel))
    return ''

  // Ignore directories starting with underscore (Nuxt convention for non-pages)
  // but allow files starting with underscore (Nuxt 2 convention for dynamic routes)
  if (rel.split('/').slice(0, -1).some(segment => segment.startsWith('_')))
    return ''

  let noExt = rel.replace(PAGE_FILE_REG, '')
  noExt = noExt.replace(/^index$/i, '')
  noExt = noExt.replace(/\/index$/i, '')
  return buildRoutePathFromRelative(noExt, {
    segmentOptions: {
      routeGroup: 'skip',
      catchAll: 'skip',
      underscoreDynamic: true,
    },
    skipOnSegmentSkipAll: true,
    rootWhenEmpty: true,
  })
}
