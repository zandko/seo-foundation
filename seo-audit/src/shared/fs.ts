import path from 'node:path'
import { existsSync, readFileSync } from 'node:fs'
import { uniq } from 'lodash-es'

export function pathExists(filePath: string): boolean {
  return existsSync(filePath)
}

export function readJsonFile<T = unknown>(filePath: string): T {
  return JSON.parse(readFileSync(filePath, 'utf8')) as T
}

export function readTextFile(filePath: string): string {
  return readFileSync(filePath, 'utf8')
}

export function findFirstExistingPath(baseDir: string, relativePaths: string[]): string {
  const candidate = relativePaths
    .map(rel => path.join(baseDir, rel))
    .find(pathExists)
  return candidate || ''
}

export function collectExistingDirectories(dirPaths: string[]): string[] {
  return uniq(dirPaths.map(item => path.resolve(item))).filter(pathExists)
}
