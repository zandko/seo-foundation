import path from 'node:path'
import { z } from 'zod'
import { parseEggRoutes } from './parsers/egg'
import { parseNextRoutes } from './parsers/nextjs'
import { parseNuxtRoutes } from './parsers/nuxt'
import { detectRouteSource } from './source-detector'
import { buildRouteConfig } from './template'

const routeSourceSchema = z.enum(['egg', 'nuxt', 'nextjs'])
type RouteSource = z.infer<typeof routeSourceSchema>

const discoverRouteConfigOptionsSchema = z.object({
  projectRoot: z.string().trim().min(1),
  routeSource: z.string().trim().optional(),
  origin: z.string().trim().default('https://www.example.com'),
})

const ROUTE_PARSERS: Record<RouteSource, (projectRoot: string) => string[]> = {
  egg: parseEggRoutes,
  nuxt: parseNuxtRoutes,
  nextjs: parseNextRoutes,
}

export function discoverRouteConfig({
  projectRoot,
  routeSource = '',
  origin = 'https://www.example.com',
}: z.input<typeof discoverRouteConfigOptionsSchema>) {
  const input = discoverRouteConfigOptionsSchema.parse({ projectRoot, routeSource, origin })
  const detectedSource = input.routeSource || detectRouteSource(input.projectRoot)
  const detected = routeSourceSchema.catch('egg').parse(detectedSource)
  const projectName = path.basename(input.projectRoot)

  const parser = ROUTE_PARSERS[detected]
  const templates = parser(input.projectRoot)
  return buildRouteConfig(projectName, input.origin, templates, detected)
}
