#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { loadBuiltUrlsFromFile, writeUrlListFile } from '../src/build-urls.mjs'
import { parseArgs } from '../src/args.mjs'
import { resolveWorkspaceRoot, deriveProjectKeyFromRoutes, resolveArtifactRoot, resolveProjectArtifactPath } from '../src/artifact-layout.mjs'

function usage() {
  console.log('Usage: build --routes <routes.json> [--origin https://www.example.com] [--output-root .outputs] [--out <path>] [--max-urls 1000]')
}

function main() {
  const args = parseArgs(process.argv.slice(2))
  if (args.help || args.h) {
    usage()
    process.exit(0)
  }

  if (!args.routes) {
    usage()
    process.exit(2)
  }

  const cwd = process.cwd()
  const workspaceRoot = resolveWorkspaceRoot(cwd)
  const routesPath = path.resolve(cwd, String(args.routes))
  const origin = String(args.origin || '')
  const maxUrls = Number(args['max-urls'] || 0)
  const outputRoot = resolveArtifactRoot(workspaceRoot, String(args['output-root'] || '.outputs'))

  if (!fs.existsSync(routesPath)) {
    console.error(`[build] routes file not found: ${routesPath}`)
    process.exit(2)
  }

  const project = deriveProjectKeyFromRoutes(routesPath)
  const outPath = args.out
    ? path.resolve(cwd, String(args.out))
    : resolveProjectArtifactPath(outputRoot, project, 'urls.txt')

  const urls = loadBuiltUrlsFromFile(routesPath, { originOverride: origin, maxUrls })
  if (urls.length === 0) {
    console.error('[build] no urls generated')
    process.exit(2)
  }

  writeUrlListFile(outPath, urls)
  console.log(`[build] generated=${urls.length} out=${outPath}`)
}

main()
