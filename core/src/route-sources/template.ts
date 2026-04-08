import { uniqBy } from 'lodash-es'
import { z } from 'zod'
import { sampleValuesForKey } from './sample-params'
import { toRouteTemplate, type ParsedRouteTemplate } from './template-parser'

interface DynamicRouteConfig {
  template: string
  params: Record<string, Array<string | number>>
}

interface RouteConfigOutput {
  _meta: {
    project: string
    source: string
    generatedBy: 'discover'
    note: string
  }
  origin: string
  static: string[]
  routes: DynamicRouteConfig[]
}

const buildRouteConfigInputSchema = z.object({
  projectName: z.string().trim().min(1),
  origin: z.string().trim().min(1),
  templates: z.array(z.string()),
  source: z.string().trim().min(1),
})

function buildDynamicRouteConfig(parsedTemplate: ParsedRouteTemplate): DynamicRouteConfig {
  return {
    template: parsedTemplate.template,
    params: Object.fromEntries(
      parsedTemplate.keys.map(key => [key, sampleValuesForKey(key)]),
    ) as Record<string, Array<string | number>>,
  }
}

function buildRouteLists(templates: string[]): { staticRoutes: string[], dynamicRoutes: DynamicRouteConfig[] } {
  const staticRoutes: string[] = []
  const dynamicRoutes: DynamicRouteConfig[] = []

  const parsedTemplates = templates
    .map(toRouteTemplate)
    .filter((item): item is ParsedRouteTemplate => Boolean(item))
  const normalizedTemplates = uniqBy(parsedTemplates, item => item.template)

  for (const parsedTemplate of normalizedTemplates) {
    if (parsedTemplate.keys.length === 0) {
      staticRoutes.push(parsedTemplate.template)
      continue
    }

    dynamicRoutes.push(buildDynamicRouteConfig(parsedTemplate))
  }

  return { staticRoutes, dynamicRoutes }
}

function normalizeStaticRoutes(staticRoutes: string[]): string[] {
  return staticRoutes.includes('/') ? staticRoutes : ['/', ...staticRoutes]
}

export function buildRouteConfig(projectName: string, origin: string, templates: string[], source = 'auto'): RouteConfigOutput {
  const input = buildRouteConfigInputSchema.parse({
    projectName,
    origin,
    templates,
    source,
  })

  const { staticRoutes, dynamicRoutes } = buildRouteLists(input.templates)

  return {
    _meta: {
      project: input.projectName,
      source: input.source,
      generatedBy: 'discover',
      note: 'Replace sample params with real business values before audit.',
    },
    origin: input.origin,
    static: normalizeStaticRoutes(staticRoutes),
    routes: dynamicRoutes,
  }
}
