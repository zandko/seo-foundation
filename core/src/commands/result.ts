import { EXIT_CODE_FAILURE, EXIT_CODE_SUCCESS, EXIT_CODE_USAGE } from './constants'
import type { CommandExecutionResult } from './types'

export function usageResult(stderr: string[] = []): CommandExecutionResult {
  return {
    exitCode: EXIT_CODE_USAGE,
    stdout: [],
    stderr,
  }
}

export function successResult(stdout: string[], stderr: string[] = []): CommandExecutionResult {
  return {
    exitCode: EXIT_CODE_SUCCESS,
    stdout,
    stderr,
  }
}

export function failureResult(stdout: string[] = [], stderr: string[] = []): CommandExecutionResult {
  return {
    exitCode: EXIT_CODE_FAILURE,
    stdout,
    stderr,
  }
}
