#!/usr/bin/env node
import { parseArgs } from './arg-parser'
import { parseAuditCliOptions } from './options'
import { executeAuditCommand, EXIT_CODE_USAGE } from '../commands'
import { formatErrorDetails } from '../shared/error'

function usage() {
  console.log('Usage: audit (--urls <urls.txt> | --routes <routes.json>) [--origin https://www.example.com] [--rules <rulemap.json>] [--output-root .outputs] [--project <name>] [--out <path>] [--skip-host-audit] [--fail-on-gate] [--ai-remediation] [--ai-model openai:gpt-4.1-mini]')
}

async function main() {
  const parsedArgs = parseArgs(process.argv.slice(2))
  const args = parseAuditCliOptions(parsedArgs)
  if (args.help) {
    usage()
    process.exit(0)
  }

  if (!args.urls && !args.routes) {
    usage()
    process.exit(2)
  }

  const result = await executeAuditCommand({ args, cwd: process.cwd() })
  if (result.exitCode === EXIT_CODE_USAGE && result.stderr.length === 0)
    usage()

  for (const line of result.stdout)
    console.log(line)
  for (const line of result.stderr)
    console.error(line)

  process.exit(result.exitCode)
}

main().catch((error) => {
  console.error(`[audit] ${formatErrorDetails(error, 'unexpected error')}`)
  process.exit(1)
})
