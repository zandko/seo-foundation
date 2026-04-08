import { z } from 'zod'
import type { CliArgs } from '../shared/types'

const BOOLEAN_TRUE_VALUES = new Set(['1', 'true', 'yes', 'on'])

const stringArgSchema = z.preprocess(value => (typeof value === 'string' ? value.trim() : ''), z.string())

const booleanArgSchema = z.preprocess((value) => {
  if (typeof value === 'boolean')
    return value
  if (typeof value !== 'string')
    return false
  return BOOLEAN_TRUE_VALUES.has(value.trim().toLowerCase())
}, z.boolean())

function numberArgSchema(fallback: number): z.ZodType<number> {
  return z.preprocess((value) => {
    if (typeof value !== 'string' || value.trim() === '')
      return Number.NaN
    return Number(value)
  }, z.number().finite()).catch(fallback)
}

function optionalRatioArgSchema(): z.ZodType<number | undefined> {
  return z.preprocess((value) => {
    if (typeof value === 'undefined' || value === null)
      return undefined
    if (typeof value !== 'string')
      return value
    const trimmed = value.trim()
    if (trimmed === '')
      return undefined
    return Number(trimmed)
  }, z.number().finite().min(0).max(1).optional())
}

export interface CommonCliOptions {
  help: boolean
  outputRoot: string
  out: string
}

export interface AuditCliOptions extends CommonCliOptions {
  urls: string
  routes: string
  rules: string
  project: string
  origin: string
  timeoutMs: number
  concurrency: number
  maxPages: number
  minPassRate?: number
  userAgent: string
  skipHostAudit: boolean
  failOnGate: boolean
  aiRemediation: boolean
  aiModel: string
}

export interface GenerateCliOptions extends CommonCliOptions {
  routes: string
  origin: string
  maxUrls: number
}

export interface DiscoverCliOptions extends CommonCliOptions {
  projectRoot: string
  routeSource: string
  origin: string
}

const auditCliArgsSchema = z.object({
  help: booleanArgSchema.optional().default(false),
  h: booleanArgSchema.optional().default(false),
  urls: stringArgSchema.optional().default(''),
  routes: stringArgSchema.optional().default(''),
  rules: stringArgSchema.optional().default(''),
  project: stringArgSchema.optional().default(''),
  origin: stringArgSchema.optional().default(''),
  'timeout-ms': numberArgSchema(10000),
  concurrency: numberArgSchema(5),
  'max-pages': numberArgSchema(0),
  'min-pass-rate': optionalRatioArgSchema(),
  'user-agent': stringArgSchema.optional().default(''),
  'skip-host-audit': booleanArgSchema.optional().default(false),
  'fail-on-gate': booleanArgSchema.optional().default(false),
  'ai-remediation': booleanArgSchema.optional().default(false),
  'ai-model': stringArgSchema.optional().default(''),
  'output-root': stringArgSchema.optional().default('.outputs'),
  out: stringArgSchema.optional().default(''),
})

export function parseAuditCliOptions(args: CliArgs): AuditCliOptions {
  const parsed = auditCliArgsSchema.parse(args)
  return {
    help: parsed.help || parsed.h,
    urls: parsed.urls,
    routes: parsed.routes,
    rules: parsed.rules,
    project: parsed.project,
    origin: parsed.origin,
    timeoutMs: parsed['timeout-ms'],
    concurrency: parsed.concurrency,
    maxPages: parsed['max-pages'],
    minPassRate: parsed['min-pass-rate'],
    userAgent: parsed['user-agent'],
    skipHostAudit: parsed['skip-host-audit'],
    failOnGate: parsed['fail-on-gate'],
    aiRemediation: parsed['ai-remediation'],
    aiModel: parsed['ai-model'],
    outputRoot: parsed['output-root'],
    out: parsed.out,
  }
}

const generateCliArgsSchema = z.object({
  help: booleanArgSchema.optional().default(false),
  h: booleanArgSchema.optional().default(false),
  routes: stringArgSchema.optional().default(''),
  origin: stringArgSchema.optional().default(''),
  'max-urls': numberArgSchema(0),
  'output-root': stringArgSchema.optional().default('.outputs'),
  out: stringArgSchema.optional().default(''),
})

export function parseGenerateCliOptions(args: CliArgs): GenerateCliOptions {
  const parsed = generateCliArgsSchema.parse(args)
  return {
    help: parsed.help || parsed.h,
    routes: parsed.routes,
    origin: parsed.origin,
    maxUrls: parsed['max-urls'],
    outputRoot: parsed['output-root'],
    out: parsed.out,
  }
}

const discoverCliArgsSchema = z.object({
  help: booleanArgSchema.optional().default(false),
  h: booleanArgSchema.optional().default(false),
  'project-root': stringArgSchema.optional().default(''),
  'route-source': stringArgSchema.optional().default(''),
  origin: stringArgSchema.optional().default('https://www.example.com'),
  'output-root': stringArgSchema.optional().default('.outputs'),
  out: stringArgSchema.optional().default(''),
})

export function parseDiscoverCliOptions(args: CliArgs): DiscoverCliOptions {
  const parsed = discoverCliArgsSchema.parse(args)
  return {
    help: parsed.help || parsed.h,
    projectRoot: parsed['project-root'],
    routeSource: parsed['route-source'],
    origin: parsed.origin,
    outputRoot: parsed['output-root'],
    out: parsed.out,
  }
}
