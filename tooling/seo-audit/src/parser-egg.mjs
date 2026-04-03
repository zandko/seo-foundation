import path from 'node:path'
import { pathExists, readTextFile, walkFileTree } from './fs-utils.mjs'

const ROUTE_FILE_CANDIDATES = ['app/router.js', 'app/router.ts', 'app/router.mjs', 'app/router.cjs']
const ROUTER_EXT_REG = /\.(js|ts|mjs|cjs)$/

function extractEggRoutesFromSource(source) {
  const routes = []

  // router.get('/path', ...), app.router.post('/path', ...)
  const methodReg = /(?:^|[^\w$])(?:router|app\.router)\.(?:get|post|put|delete|patch|options|head|all)\(\s*['"`]([^'"`]+)['"`]/gm
  let hit
  while ((hit = methodReg.exec(source)) !== null) {
    routes.push(hit[1])
  }

  // router.redirect('/from', '/to')
  const redirectReg = /(?:^|[^\w$])(?:router|app\.router)\.redirect\(\s*['"`]([^'"`]+)['"`]/gm
  while ((hit = redirectReg.exec(source)) !== null) {
    routes.push(hit[1])
  }

  // router.resources('posts', '/posts', controller.posts)
  // router.resource('post', '/post', controller.post)
  const resourcesReg = /(?:^|[^\w$])(?:router|app\.router)\.resources?\(\s*['"`][^'"`]+['"`]\s*,\s*['"`]([^'"`]+)['"`]/gm
  while ((hit = resourcesReg.exec(source)) !== null) {
    const base = hit[1]
    routes.push(base)
    routes.push(`${base.replace(/\/$/, '')}/:id`)
  }

  return routes
}

export function parseEggRoutes(projectRoot) {
  const routeFiles = new Set()

  for (const candidate of ROUTE_FILE_CANDIDATES) {
    const abs = path.join(projectRoot, candidate)
    if (pathExists(abs))
      routeFiles.add(abs)
  }

  const moduleDirs = [
    path.join(projectRoot, 'app', 'router'),
    path.join(projectRoot, 'app', 'routers'),
  ]
  for (const dir of moduleDirs) {
    if (!pathExists(dir))
      continue
    walkFileTree(dir, (filePath) => {
      if (ROUTER_EXT_REG.test(filePath))
        routeFiles.add(filePath)
    })
  }

  // Fallback: some projects keep modular router files in custom app/*router* names.
  if (routeFiles.size === 0) {
    const appRoot = path.join(projectRoot, 'app')
    if (pathExists(appRoot)) {
      walkFileTree(appRoot, (filePath) => {
        if (!ROUTER_EXT_REG.test(filePath))
          return
        const normalized = filePath.replace(/\\/g, '/')
        if (normalized.includes('/router') || normalized.includes('/routers') || /router\.(js|ts|mjs|cjs)$/.test(normalized))
          routeFiles.add(filePath)
      })
    }
  }

  const all = []
  for (const filePath of routeFiles) {
    all.push(...extractEggRoutesFromSource(readTextFile(filePath)))
  }
  return [...new Set(all)]
}
