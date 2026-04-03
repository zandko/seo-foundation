import path from 'node:path'
import { pathExists, findFirstExistingPath, readTextFile, collectExistingDirectories, walkFileTree } from './fs-utils.mjs'
import { parseFileRouteSegment } from './route-segment.mjs'

const PAGE_FILE_REG = /\.(vue|js|ts|jsx|tsx|mjs)$/

function nuxtPathFromFile(pagesRoot, filePath) {
  const rel = path.relative(pagesRoot, filePath).replace(/\\/g, '/')
  if (!PAGE_FILE_REG.test(rel))
    return ''
  if (rel.includes('/_'))
    return ''

  let noExt = rel.replace(PAGE_FILE_REG, '')
  noExt = noExt.replace(/^index$/i, '')
  noExt = noExt.replace(/\/index$/i, '')
  if (!noExt)
    return '/'

  let shouldSkip = false
  const segments = noExt
    .split('/')
    .map((seg) => {
      const parsed = parseFileRouteSegment(seg, {
        routeGroup: 'skip',
        catchAll: 'skip',
        underscoreDynamic: true,
      })
      if (parsed.skipAll) {
        shouldSkip = true
        return parsed.value
      }
      return parsed.value
    })
    .filter(Boolean)

  if (shouldSkip)
    return ''

  return `/${segments.join('/')}`
}

function findNuxtConfigPath(projectRoot) {
  return findFirstExistingPath(projectRoot, [
    'nuxt.config.ts',
    'nuxt.config.js',
    'nuxt.config.mjs',
    'nuxt.config.cjs',
  ])
}

function parseNuxtConfigHints(projectRoot) {
  const filePath = findNuxtConfigPath(projectRoot)
  if (!filePath)
    return { srcDir: '', pagesDir: '' }

  try {
    const source = readTextFile(filePath)
    const srcDirHit = source.match(/\bsrcDir\s*:\s*['"`]([^'"`]+)['"`]/)
    const pagesDirHit = source.match(/\bpages\s*:\s*['"`]([^'"`]+)['"`]/)
    return {
      srcDir: srcDirHit ? String(srcDirHit[1]).trim() : '',
      pagesDir: pagesDirHit ? String(pagesDirHit[1]).trim() : '',
    }
  }
  catch {
    return { srcDir: '', pagesDir: '' }
  }
}

function nuxtPagesRoots(projectRoot) {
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

export function parseNuxtRoutes(projectRoot) {
  const pagesRoots = nuxtPagesRoots(projectRoot)
  if (pagesRoots.length === 0)
    return []

  const routes = []
  for (const pagesRoot of pagesRoots) {
    walkFileTree(pagesRoot, (filePath) => {
      const route = nuxtPathFromFile(pagesRoot, filePath)
      if (route)
        routes.push(route)
    })
  }
  return [...new Set(routes)]
}
