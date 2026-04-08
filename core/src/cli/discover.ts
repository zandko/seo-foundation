#!/usr/bin/env node
import { parseArgs } from './arg-parser'
import { parseDiscoverCliOptions } from './options'
import { executeDiscoverCommand, EXIT_CODE_USAGE } from '../commands'
import { formatErrorDetails } from '../shared/error'

function usage() {
  console.log('Usage: discover --project-root <path> [--route-source egg|nuxt|nextjs] [--origin https://www.example.com] [--output-root .outputs] [--out <path>]')
}

function main() {
  const parsedArgs = parseArgs(process.argv.slice(2))
  const args = parseDiscoverCliOptions(parsedArgs)
  if (args.help) {
    usage()
    process.exit(0)
  }
  const result = executeDiscoverCommand({ args, cwd: process.cwd() })
  if (result.exitCode === EXIT_CODE_USAGE && !args.projectRoot)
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
  console.error(`[discover] ${formatErrorDetails(error, 'unexpected error')}`)
  process.exit(1)
}
