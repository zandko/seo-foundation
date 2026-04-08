import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import fastCartesian from 'fast-cartesian'
import { uniq, zipObject } from 'lodash-es'
import { parseTemplate } from 'url-template'
import { z } from 'zod'
import { asArray } from '../shared/guards'
import { normalizeOrigin, toAbsoluteUrl } from '../shared/url'

type RouteParams = Record<string, Array<string | number> | string | number>

interface RouteConfigItem {
  template: string
  params?: RouteParams
}

interface BuiltRouteConfig {
  origin?: string
  static?: string[]
  routes?: RouteConfigItem[]
}

interface BuildOptions {
  originOverride?: string
  maxUrls?: number
}

const routeParamValueSchema = z.union([z.string(), z.number()])
const routeParamsSchema = z.record(z.string(), z.union([routeParamValueSchema, z.array(routeParamValueSchema)]))
const routeConfigItemSchema = z.object({
  template: z.string().trim().min(1),
  params: routeParamsSchema.optional(),
})
const builtRouteConfigSchema = z.object({
  origin: z.string().optional(),
  static: z.array(z.string()).default([]),
  routes: z.array(routeConfigItemSchema).default([]),
})

function cartesian(params: RouteParams): Array<Record<string, string | number>> {
  const keys = Object.keys(params)
  if (keys.length === 0)
    return [{}]

  const valueMatrix = keys.map((key) => {
    const raw = params[key]
    return asArray(raw)
  })

  return fastCartesian(valueMatrix).map(values => zipObject(keys, values) as Record<string, string | number>)
}

export function buildUrlsFromRoutes(config: BuiltRouteConfig, { originOverride = '', maxUrls = 0 }: BuildOptions = {}): string[] {
  const normalizedConfig = builtRouteConfigSchema.parse(config)
  const preferredOrigin = originOverride.trim() ? originOverride : (normalizedConfig.origin ?? '')
  const origin = normalizeOrigin(preferredOrigin)
  const staticList = normalizedConfig.static
  const routes = normalizedConfig.routes

  const urls: string[] = []
  for (const item of staticList) {
    const url = toAbsoluteUrl(item, origin)
    if (url)
      urls.push(url)
  }

  for (const route of routes) {
    const template = parseTemplate(route.template)
    const rows = cartesian(route.params ?? {})
    for (const row of rows) {
      const rendered = template.expand(row)
      const url = toAbsoluteUrl(rendered, origin)
      if (url)
        urls.push(url)
    }
  }

  const deduped = uniq(urls)
  if (maxUrls > 0)
    return deduped.slice(0, maxUrls)
  return deduped
}

export function loadBuiltUrlsFromFile(filePath: string, options: BuildOptions = {}): string[] {
  const raw = builtRouteConfigSchema.parse(JSON.parse(readFileSync(filePath, 'utf8')))
  return buildUrlsFromRoutes(raw, options)
}

export function writeUrlListFile(filePath: string, urls: string[], projectName?: string): void {
  const lines = uniq(urls).filter(Boolean)
  const content = [
    projectName ? `# project: ${projectName}` : '',
    ...lines,
  ].filter(Boolean).join('\n')

  mkdirSync(path.dirname(filePath), { recursive: true })
  writeFileSync(filePath, `${content}\n`, 'utf8')
}
