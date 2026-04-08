import path from 'node:path'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { findUpSync } from 'find-up'
import slugify from 'slugify'
import { parseUrl } from '../shared/url'

interface ProjectMetaSource {
  _meta?: {
    project?: string
  }
  project?: string
}

interface ResolveArtifactFilePathOptions {
  cwd: string
  workspaceRoot: string
  project: string
  fileName: string
  outputRoot?: string
  out?: string
}

export function toSafeSlug(input: unknown, fallback = 'default'): string {
  const value = slugify(String(input ?? ''), {
    lower: true,
    strict: true,
    trim: true,
    replacement: '-',
  })
  return value || fallback
}

export function resolveArtifactRoot(baseDir: string, outputRoot = '.outputs'): string {
  return path.resolve(baseDir, outputRoot)
}

export function resolveProjectArtifactPath(outputRoot: string, project: string, fileName: string): string {
  return path.join(outputRoot, toSafeSlug(project, 'project'), fileName)
}

export function resolveArtifactFilePath({
  cwd,
  workspaceRoot,
  project,
  fileName,
  outputRoot = '.outputs',
  out,
}: ResolveArtifactFilePathOptions): string {
  if (out)
    return path.resolve(cwd, out)
  return resolveProjectArtifactPath(
    resolveArtifactRoot(workspaceRoot, outputRoot),
    project,
    fileName,
  )
}

export function resolveWorkspaceRoot(startDir = process.cwd()): string {
  const current = path.resolve(startDir)

  const workspacePath = findUpSync('pnpm-workspace.yaml', { cwd: current })
    || findUpSync((directory) => {
      const pkgPath = path.join(directory, 'package.json')
      if (!existsSync(pkgPath))
        return undefined
      try {
        const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'))
        return pkg?.workspaces ? pkgPath : undefined
      }
      catch {
        return undefined
      }
    }, { cwd: current })

  if (!workspacePath)
    return current

  return path.dirname(workspacePath)
}

export function tryReadJsonFile<T = unknown>(filePath: string): T | null {
  try {
    return JSON.parse(readFileSync(filePath, 'utf8')) as T
  }
  catch {
    return null
  }
}

export function deriveProjectKeyFromRoot(projectRoot: string): string {
  return toSafeSlug(path.basename(projectRoot), 'project')
}

export function deriveProjectKeyFromRoutes(routesPath: string): string {
  const raw = tryReadJsonFile<ProjectMetaSource>(routesPath)
  if (!raw || typeof raw !== 'object')
    return toSafeSlug(path.basename(routesPath, path.extname(routesPath)), 'project')
  const candidate = raw._meta?.project ?? raw.project ?? ''
  if (candidate)
    return toSafeSlug(candidate, 'project')
  return toSafeSlug(path.basename(routesPath, path.extname(routesPath)), 'project')
}

export function deriveProjectKeyFromUrls(urls: string[]): string {
  for (const item of urls) {
    const host = parseUrl(item)?.hostname ?? ''
    if (host)
      return toSafeSlug(host.replace(/\./g, '-'), 'project')
  }
  return 'manual'
}

export function writeJsonFile(filePath: string, value: unknown): void {
  mkdirSync(path.dirname(filePath), { recursive: true })
  writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`, 'utf8')
}
