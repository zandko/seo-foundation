import path from 'node:path'
import { detectRouteSource } from './route-source-detector.mjs'
import { parseEggRoutes } from './parser-egg.mjs'
import { parseNuxtRoutes } from './parser-nuxt.mjs'
import { parseNextRoutes } from './parser-nextjs.mjs'
import { buildRouteConfig } from './route-template.mjs'

const ROUTE_PARSERS = {
  egg: parseEggRoutes,
  nuxt: parseNuxtRoutes,
  nextjs: parseNextRoutes,
}

export function scanRouteConfig({
  projectRoot,
  routeSource = '',
  origin = 'https://www.example.com',
}) {
  const detected = routeSource || detectRouteSource(projectRoot)
  const projectName = path.basename(projectRoot)

  const parser = ROUTE_PARSERS[detected] || parseEggRoutes
  const templates = parser(projectRoot)
  return buildRouteConfig(projectName, origin, templates, detected)
}
