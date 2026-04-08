import { flatMap } from 'lodash-es'
import { resolveNuxtPagesRoots } from './nuxt-config'
import { scanFiles, uniqueNonEmpty } from './files'
import { nuxtRoutePathFromFile } from './nuxt-path'

export function parseNuxtRoutes(projectRoot: string): string[] {
  const pagesRoots = resolveNuxtPagesRoots(projectRoot)
  if (pagesRoots.length === 0)
    return []

  const routes = flatMap(pagesRoots, (pagesRoot) => {
    return scanFiles(pagesRoot, '**/*.{vue,js,ts,jsx,tsx,mjs}')
      .map(filePath => nuxtRoutePathFromFile(pagesRoot, filePath))
      .filter(Boolean)
  })
  return uniqueNonEmpty(routes)
}
