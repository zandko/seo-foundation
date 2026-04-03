import fs from 'node:fs'
import path from 'node:path'

export function pathExists(filePath) {
  try {
    return fs.existsSync(filePath)
  }
  catch {
    return false
  }
}

export function readJsonFile(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'))
}

export function readTextFile(filePath) {
  return fs.readFileSync(filePath, 'utf8')
}

export function findFirstExistingPath(baseDir, relativePaths) {
  for (const rel of relativePaths) {
    const abs = path.join(baseDir, rel)
    if (pathExists(abs))
      return abs
  }
  return ''
}

export function collectExistingDirectories(dirPaths) {
  const seen = new Set()
  const output = []
  for (const item of dirPaths) {
    const abs = path.resolve(item)
    if (seen.has(abs))
      continue
    seen.add(abs)
    if (pathExists(abs))
      output.push(abs)
  }
  return output
}

export function walkFileTree(rootDir, collector) {
  const stack = [rootDir]
  while (stack.length > 0) {
    const current = stack.pop()
    if (!pathExists(current))
      continue
    const stat = fs.statSync(current)
    if (stat.isDirectory()) {
      const names = fs.readdirSync(current)
      for (const name of names) {
        if (name.startsWith('.'))
          continue
        stack.push(path.join(current, name))
      }
      continue
    }
    collector(current)
  }
}
