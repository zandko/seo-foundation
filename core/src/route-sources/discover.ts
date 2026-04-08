import path from 'node:path'
import { z } from 'zod'
import { parseEggRoutes } from './parsers/egg'
import { parseNextRoutes } from './parsers/nextjs'
import { parseNuxtRoutes } from './parsers/nuxt'
import { detectRouteSource, type RouteSource } from './source-detector'
import { buildRouteConfig } from './template'

const routeSourceSchema = z.enum(['egg', 'nuxt', 'nextjs'])

const discoverRouteConfigOptionsSchema = z.object({
  projectRoot: z.string().trim().min(1),
  routeSource: z.string().trim().optional().default(''),
  origin: z.string().trim().default('https://www.example.com'),
})

const ROUTE_PARSERS: Record<RouteSource, (projectRoot: string) => string[]> = {
  egg: parseEggRoutes,
  nuxt: parseNuxtRoutes,
  nextjs: parseNextRoutes,
}

function resolveRouteSource(projectRoot: string, routeSource = ''): RouteSource {
  const explicit = routeSource.trim()
  if (explicit)
    return routeSourceSchema.parse(explicit)

  const autoDetected = detectRouteSource(projectRoot)
  if (autoDetected)
    return autoDetected

  throw new Error(
    'unable to detect route source automatically; please pass --route-source egg|nuxt|nextjs',
  )
}

export function discoverRouteConfig({
  projectRoot,
  routeSource = '',
  origin = 'https://www.example.com',
}: z.input<typeof discoverRouteConfigOptionsSchema>) {
  const input = discoverRouteConfigOptionsSchema.parse({ projectRoot, routeSource, origin })
  const detected = resolveRouteSource(input.projectRoot, input.routeSource)
  const projectName = path.basename(input.projectRoot)

  const parser = ROUTE_PARSERS[detected]
  const templates = parser(input.projectRoot)
  return buildRouteConfig(projectName, input.origin, templates, detected)
}
