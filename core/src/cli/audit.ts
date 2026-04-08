#!/usr/bin/env node
import { parseAuditCliOptions } from './options'
import { executeAuditCommand } from '../commands/audit'
import { runCli, runCliAndHandleErrors } from './runtime'

async function main(): Promise<void> {
  await runCli({
    usage: 'Usage: audit (--urls <urls.txt> | --routes <routes.json>) [--origin https://www.example.com] [--rules <rulemap.json>] [--output-root .outputs] [--project <name>] [--out <path>] [--skip-host-audit] [--fail-on-gate] [--ai-remediation] [--ai-model qwen:qwen-plus]',
    parseOptions: parseAuditCliOptions,
    execute: executeAuditCommand,
  })
}

runCliAndHandleErrors(main, 'audit')
