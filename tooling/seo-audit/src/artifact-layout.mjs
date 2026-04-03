import fs from 'node:fs'
import path from 'node:path'

export function toSafeSlug(input, fallback = 'default') {
  const v = String(input || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return v || fallback
}

export function resolveArtifactRoot(cwd, outputRoot = '.outputs') {
  return path.resolve(cwd, String(outputRoot || '.outputs'))
}

export function resolveProjectArtifactPath(outputRoot, project, fileName) {
  return path.join(outputRoot, toSafeSlug(project, 'project'), fileName)
}

function hasWorkspaceMarker(dirPath) {
  if (fs.existsSync(path.join(dirPath, 'pnpm-workspace.yaml')))
    return true
  const pkgPath = path.join(dirPath, 'package.json')
  if (!fs.existsSync(pkgPath))
    return false
  try {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'))
    return Boolean(pkg?.workspaces)
  }
  catch {
    return false
  }
}

export function resolveWorkspaceRoot(startDir = process.cwd()) {
  let current = path.resolve(String(startDir || process.cwd()))
  while (true) {
    if (hasWorkspaceMarker(current))
      return current
    const parent = path.dirname(current)
    if (parent === current)
      return path.resolve(String(startDir || process.cwd()))
    current = parent
  }
}

export function tryReadJsonFile(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'))
  }
  catch {
    return null
  }
}

export function deriveProjectKeyFromRoot(projectRoot) {
  return toSafeSlug(path.basename(String(projectRoot || '')), 'project')
}

export function deriveProjectKeyFromRoutes(routesPath) {
  const raw = tryReadJsonFile(routesPath)
  if (!raw || typeof raw !== 'object')
    return toSafeSlug(path.basename(routesPath, path.extname(routesPath)), 'project')
  const candidate = raw?._meta?.project || raw?.project || ''
  if (candidate)
    return toSafeSlug(candidate, 'project')
  return toSafeSlug(path.basename(routesPath, path.extname(routesPath)), 'project')
}

export function deriveProjectKeyFromUrls(urls) {
  for (const item of Array.isArray(urls) ? urls : []) {
    try {
      const host = new URL(item).hostname
      if (host)
        return toSafeSlug(host.replace(/\./g, '-'), 'project')
    }
    catch {
      continue
    }
  }
  return 'manual'
}

export function writeJsonFile(filePath, value) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`, 'utf8')
}
