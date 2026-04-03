import path from 'node:path'
import { pathExists, findFirstExistingPath, readJsonFile } from './fs-utils.mjs'

function hasNuxtConfig(projectRoot) {
  return Boolean(findFirstExistingPath(projectRoot, ['nuxt.config.ts', 'nuxt.config.js', 'nuxt.config.mjs', 'nuxt.config.cjs']))
}

function hasNextConfig(projectRoot) {
  return Boolean(findFirstExistingPath(projectRoot, ['next.config.js', 'next.config.mjs']))
}

export function detectRouteSource(projectRoot) {
  const pkgPath = path.join(projectRoot, 'package.json')
  if (pathExists(pkgPath)) {
    try {
      const pkg = readJsonFile(pkgPath)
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

  return 'egg'
}
