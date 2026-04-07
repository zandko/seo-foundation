import path from 'node:path'
import { existsSync } from 'node:fs'
import { loadBuiltUrlsFromFile, writeUrlListFile } from '../route-sources'
import {
  deriveProjectKeyFromRoutes,
  resolveArtifactRoot,
  resolveProjectArtifactPath,
  resolveWorkspaceRoot,
} from '../output-artifacts'
import { successResult, usageResult } from './result'
import type { GenerateCliOptions } from '../cli/options'
import type { CommandExecutionResult } from './types'

interface ExecuteGenerateCommandInput {
  args: GenerateCliOptions
  cwd: string
}

export function executeGenerateCommand({ args, cwd }: ExecuteGenerateCommandInput): CommandExecutionResult {
  if (!args.routes)
    return usageResult()

  const workspaceRoot = resolveWorkspaceRoot(cwd)
  const routesPath = path.resolve(cwd, args.routes)
  const outputRoot = resolveArtifactRoot(workspaceRoot, args.outputRoot)

  if (!existsSync(routesPath))
    return usageResult([`[generate] routes file not found: ${routesPath}`])

  const project = deriveProjectKeyFromRoutes(routesPath)
  const outPath = args.out
    ? path.resolve(cwd, args.out)
    : resolveProjectArtifactPath(outputRoot, project, 'urls.txt')

  const urls = loadBuiltUrlsFromFile(routesPath, { originOverride: args.origin, maxUrls: args.maxUrls })
  if (urls.length === 0)
    return usageResult(['[generate] no urls generated'])

  writeUrlListFile(outPath, urls, project)
  return successResult([`[generate] generated=${urls.length} out=${outPath}`])
}
