import path from 'node:path'
import { z } from 'zod'
import { findFirstExistingPath, pathExists, readJsonFile } from '../shared/fs'

const packageJsonLikeSchema = z.object({
  dependencies: z.record(z.string(), z.unknown()).optional(),
  devDependencies: z.record(z.string(), z.unknown()).optional(),
})

function hasNuxtConfig(projectRoot: string): boolean {
  return Boolean(findFirstExistingPath(projectRoot, ['nuxt.config.ts', 'nuxt.config.js', 'nuxt.config.mjs', 'nuxt.config.cjs']))
}

function hasNextConfig(projectRoot: string): boolean {
  return Boolean(findFirstExistingPath(projectRoot, ['next.config.js', 'next.config.mjs']))
}

export type RouteSource = 'egg' | 'nuxt' | 'nextjs'

export function detectRouteSource(projectRoot: string): RouteSource | null {
  const pkgPath = path.join(projectRoot, 'package.json')
  if (pathExists(pkgPath)) {
    try {
      const pkg = packageJsonLikeSchema.parse(readJsonFile<unknown>(pkgPath))
      const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) }
      if (deps.egg || Object.keys(deps).some(key => key.startsWith('egg-')))
        return 'egg'
      if (deps.nuxt || deps['@nuxt/kit'] || hasNuxtConfig(projectRoot))
        return 'nuxt'
      if (deps.next || hasNextConfig(projectRoot))
        return 'nextjs'
    }
    catch {
      // ignore and fallback to file-system detection
    }
  }

  if (pathExists(path.join(projectRoot, 'app/router.js')))
    return 'egg'
  if (pathExists(path.join(projectRoot, 'pages')) && hasNuxtConfig(projectRoot))
    return 'nuxt'
  if (pathExists(path.join(projectRoot, 'app')) || pathExists(path.join(projectRoot, 'pages')))
    return 'nextjs'

  return null
}
