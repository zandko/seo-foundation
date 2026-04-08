#!/usr/bin/env node
import { parseGenerateCliOptions } from './options'
import { executeGenerateCommand } from '../commands/generate'
import { runCli, runCliAndHandleErrors } from './runtime'

async function main(): Promise<void> {
  await runCli({
    usage: 'Usage: generate --routes <routes.json> [--origin https://www.example.com] [--output-root .outputs] [--out <path>] [--max-urls 1000]',
    parseOptions: parseGenerateCliOptions,
    execute: executeGenerateCommand,
  })
}

runCliAndHandleErrors(main, 'generate')
