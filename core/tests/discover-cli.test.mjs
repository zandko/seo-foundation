import { test } from 'node:test'
import { afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { tmpdir } from 'node:os'
import { spawnSync } from 'node:child_process'

const discoverScriptPath = path.resolve(process.cwd(), '../skills/seo-audit/scripts/discover.cjs')
const tempDirs = []

function makeTempDir(prefix) {
  const dirPath = mkdtempSync(path.join(tmpdir(), prefix))
  tempDirs.push(dirPath)
  return dirPath
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dirPath = tempDirs.pop()
    if (dirPath)
      rmSync(dirPath, { recursive: true, force: true })
  }
})

function runDiscover(args, cwd) {
  return spawnSync(
    process.execPath,
    [discoverScriptPath, ...args],
    { cwd, encoding: 'utf8' },
  )
}

test('discover should fail when route source cannot be detected', () => {
  const rootDir = makeTempDir('sar-discover-unknown-')
  const projectRoot = path.join(rootDir, 'project')
  mkdirSync(projectRoot, { recursive: true })

  const output = runDiscover(
    ['--project-root', projectRoot, '--out', path.join(rootDir, 'routes.json')],
    process.cwd(),
  )

  assert.equal(output.status, 1)
  assert.match(output.stderr, /unable to detect route source automatically/)
})

test('discover should work with explicit --route-source', () => {
  const rootDir = makeTempDir('sar-discover-next-')
  const projectRoot = path.join(rootDir, 'project')
  const outputPath = path.join(rootDir, 'routes.json')

  mkdirSync(path.join(projectRoot, 'app'), { recursive: true })
  writeFileSync(path.join(projectRoot, 'app', 'page.tsx'), 'export default function Page() { return null }\n', 'utf8')

  const output = runDiscover(
    [
      '--project-root',
      projectRoot,
      '--route-source',
      'nextjs',
      '--origin',
      'https://example.com',
      '--out',
      outputPath,
    ],
    process.cwd(),
  )

  assert.equal(output.status, 0)

  const routes = JSON.parse(readFileSync(outputPath, 'utf8'))
  assert.equal(routes._meta.source, 'nextjs')
  assert.deepEqual(routes.static, ['/'])
})
