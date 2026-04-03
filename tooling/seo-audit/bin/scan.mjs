#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { scanRouteConfig } from '../src/scan-routes.mjs'
import { parseArgs } from '../src/args.mjs'
import { resolveWorkspaceRoot, deriveProjectKeyFromRoot, resolveArtifactRoot, resolveProjectArtifactPath, writeJsonFile } from '../src/artifact-layout.mjs'

function usage() {
  console.log('Usage: scan --project-root <path> [--origin https://www.example.com] [--output-root .outputs] [--out <path>]')
}

function main() {
  const args = parseArgs(process.argv.slice(2))
  if (args.help || args.h) {
    usage()
    process.exit(0)
  }
  if (!args['project-root']) {
    usage()
    process.exit(2)
  }

  const cwd = process.cwd()
  const workspaceRoot = resolveWorkspaceRoot(cwd)
  const projectRoot = path.resolve(cwd, String(args['project-root']))
  const origin = String(args.origin || 'https://www.example.com')
  const outputRoot = resolveArtifactRoot(workspaceRoot, String(args['output-root'] || '.outputs'))

  if (!fs.existsSync(projectRoot)) {
    console.error(`[scan] project-root not found: ${projectRoot}`)
    process.exit(2)
  }

  const config = scanRouteConfig({ projectRoot, origin })
  const project = deriveProjectKeyFromRoot(projectRoot)
  const outPath = args.out
    ? path.resolve(cwd, String(args.out))
    : resolveProjectArtifactPath(outputRoot, project, 'routes.json')

  writeJsonFile(outPath, config)

  console.log(`[scan] source=${config?._meta?.source || 'auto'} static=${config.static.length} dynamic=${config.routes.length}`)
  console.log(`[scan] out=${outPath}`)
}

main()
