import mri from 'mri'
import type { CliArgs } from '../shared/types'

function normalizeArgValue(value: unknown): string | boolean {
  if (Array.isArray(value))
    return normalizeArgValue(value[value.length - 1])
  if (typeof value === 'boolean')
    return value
  if (typeof value === 'string')
    return value
  if (typeof value === 'number')
    return String(value)
  return true
}

export function parseArgs(argv: string[]): CliArgs {
  const parsed = mri(argv, {
    alias: {
      h: 'help',
    },
  })

  const normalized: CliArgs = {}
  for (const [key, value] of Object.entries(parsed)) {
    if (key === '_')
      continue
    normalized[key] = normalizeArgValue(value)
  }

  return normalized
}
