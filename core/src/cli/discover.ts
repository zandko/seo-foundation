#!/usr/bin/env node
import { parseDiscoverCliOptions } from './options'
import { executeDiscoverCommand } from '../commands/discover'
import { runCli, runCliAndHandleErrors } from './runtime'

async function main(): Promise<void> {
  await runCli({
    usage: 'Usage: discover --project-root <path> [--route-source egg|nuxt|nextjs] [--origin https://www.example.com] [--output-root .outputs] [--out <path>]',
    parseOptions: parseDiscoverCliOptions,
    execute: executeDiscoverCommand,
  })
}

runCliAndHandleErrors(main, 'discover')
