#!/usr/bin/env node
import { parseArgs } from './arg-parser'
import { parseGenerateCliOptions } from './options'
import { executeGenerateCommand, EXIT_CODE_USAGE } from '../commands'
import { formatErrorDetails } from '../shared/error'

function usage() {
  console.log('Usage: generate --routes <routes.json> [--origin https://www.example.com] [--output-root .outputs] [--out <path>] [--max-urls 1000]')
}

function main() {
  const parsedArgs = parseArgs(process.argv.slice(2))
  const args = parseGenerateCliOptions(parsedArgs)
  if (args.help) {
    usage()
    process.exit(0)
  }

  const result = executeGenerateCommand({ args, cwd: process.cwd() })
  if (result.exitCode === EXIT_CODE_USAGE && !args.routes)
    usage()

  for (const line of result.stdout)
    console.log(line)
  for (const line of result.stderr)
    console.error(line)

  process.exit(result.exitCode)
}

try {
  main()
}
catch (error) {
  console.error(`[generate] ${formatErrorDetails(error, 'unexpected error')}`)
  process.exit(1)
}
