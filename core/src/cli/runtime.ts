import { EXIT_CODE_USAGE } from '../commands/constants'
import type { CommandExecutionResult } from '../commands/types'
import { formatErrorDetails } from '../shared/error'
import { parseArgs } from './arg-parser'
import type { CliArgs } from '../shared/types'

interface RunCliOptions<TArgs extends { help: boolean }> {
  usage: string
  parseOptions: (args: CliArgs) => TArgs
  execute: (input: { args: TArgs, cwd: string }) => Promise<CommandExecutionResult> | CommandExecutionResult
  showUsageOnUsageCode?: (args: TArgs, result: CommandExecutionResult) => boolean
}

function printUsage(usage: string): void {
  console.log(usage)
}

function printExecutionResult(result: CommandExecutionResult): void {
  for (const line of result.stdout)
    console.log(line)
  for (const line of result.stderr)
    console.error(line)
}

export async function runCli<TArgs extends { help: boolean }>(options: RunCliOptions<TArgs>): Promise<void> {
  const parsed = parseArgs(process.argv.slice(2))
  const args = options.parseOptions(parsed)

  if (args.help) {
    printUsage(options.usage)
    process.exit(0)
  }

  const result = await options.execute({ args, cwd: process.cwd() })
  const shouldShowUsage = result.exitCode === EXIT_CODE_USAGE
    && (options.showUsageOnUsageCode?.(args, result) ?? result.stderr.length === 0)

  if (shouldShowUsage)
    printUsage(options.usage)

  printExecutionResult(result)
  process.exit(result.exitCode)
}

export function runCliAndHandleErrors(main: () => Promise<void>, command: string): void {
  main().catch((error) => {
    console.error(`[${command}] ${formatErrorDetails(error, 'unexpected error')}`)
    process.exit(1)
  })
}
