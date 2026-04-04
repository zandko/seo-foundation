import path from 'node:path'
import { flatMap } from 'lodash-es'
import slash from 'slash'
import { pathExists, readTextFile } from '../../shared/fs'
import { extractEggRoutesFromSource } from './egg-ast'
import { scanFiles, uniqueNonEmpty } from './files'

const ROUTE_FILE_CANDIDATES = ['app/router.js', 'app/router.ts', 'app/router.mjs', 'app/router.cjs']
const ROUTER_FILE_GLOB = '**/*.{js,ts,mjs,cjs}'
const ROUTER_FILE_REG = /router\.(js|ts|mjs|cjs)$/

function collectPrimaryRouteFiles(projectRoot: string): string[] {
  const candidateFiles = ROUTE_FILE_CANDIDATES
    .map(candidate => path.join(projectRoot, candidate))
    .filter(pathExists)

  const moduleDirs = [
    path.join(projectRoot, 'app', 'router'),
    path.join(projectRoot, 'app', 'routers'),
  ]
  const moduleFiles = flatMap(moduleDirs, (dir) => {
    if (!pathExists(dir))
      return []
    return scanFiles(dir, ROUTER_FILE_GLOB)
  })

  return uniqueNonEmpty([...candidateFiles, ...moduleFiles])
}

function collectFallbackRouteFiles(projectRoot: string): string[] {
  const appRoot = path.join(projectRoot, 'app')
  if (!pathExists(appRoot))
    return []

  const files = scanFiles(appRoot, ROUTER_FILE_GLOB)
  return files.filter((filePath) => {
    const normalized = slash(filePath)
    return normalized.includes('/router') || normalized.includes('/routers') || ROUTER_FILE_REG.test(normalized)
  })
}

export function parseEggRoutes(projectRoot: string): string[] {
  const primaryFiles = collectPrimaryRouteFiles(projectRoot)
  const routeFiles = primaryFiles.length > 0 ? primaryFiles : collectFallbackRouteFiles(projectRoot)
  const routes = flatMap(routeFiles, filePath => extractEggRoutesFromSource(readTextFile(filePath)))
  return uniqueNonEmpty(routes)
}
