import path from 'node:path'
import { existsSync } from 'node:fs'
import { discoverRouteConfig } from '../route-sources'
import {
  deriveProjectKeyFromRoot,
  resolveArtifactRoot,
  resolveProjectArtifactPath,
  resolveWorkspaceRoot,
  writeJsonFile,
} from '../output-artifacts'
import { successResult, usageResult } from './result'
import type { DiscoverCliOptions } from '../cli/options'
import type { CommandExecutionResult } from './types'

interface ExecuteDiscoverCommandInput {
  args: DiscoverCliOptions
  cwd: string
}

export function executeDiscoverCommand({ args, cwd }: ExecuteDiscoverCommandInput): CommandExecutionResult {
  if (!args.projectRoot)
    return usageResult()

  const workspaceRoot = resolveWorkspaceRoot(cwd)
  const projectRoot = path.resolve(cwd, args.projectRoot)
  const outputRoot = resolveArtifactRoot(workspaceRoot, args.outputRoot)

  if (!existsSync(projectRoot))
    return usageResult([`[discover] project-root not found: ${projectRoot}`])

  const config = discoverRouteConfig({
    projectRoot,
    routeSource: args.routeSource,
    origin: args.origin,
  })
  const project = deriveProjectKeyFromRoot(projectRoot)
  const outPath = args.out
    ? path.resolve(cwd, args.out)
    : resolveProjectArtifactPath(outputRoot, project, 'routes.json')

  writeJsonFile(outPath, config)

  return successResult([
    `[discover] source=${config?._meta?.source || 'auto'} static=${config.static.length} dynamic=${config.routes.length}`,
    `[discover] out=${outPath}`,
  ])
}
