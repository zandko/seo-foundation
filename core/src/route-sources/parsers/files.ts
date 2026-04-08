import fg from 'fast-glob'
import { uniq } from 'lodash-es'
import { pathExists } from '../../shared/fs'

const DEFAULT_GLOB_OPTIONS = {
  absolute: true,
  onlyFiles: true,
  dot: false,
} as const

export function scanFiles(cwd: string, patterns: string | string[]): string[] {
  if (!pathExists(cwd))
    return []

  return fg.sync(patterns, {
    cwd,
    ...DEFAULT_GLOB_OPTIONS,
  })
}

export function uniqueNonEmpty(values: string[]): string[] {
  return uniq(values.filter(Boolean))
}
