import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'

const tsxLoaderPath = path.join(process.cwd(), 'node_modules', 'tsx', 'dist', 'loader.mjs')

function runScript(script) {
  return spawnSync(
    process.execPath,
    ['--import', tsxLoaderPath, '-e', script],
    {
      cwd: process.cwd(),
      encoding: 'utf8',
    },
  )
}

test('rulemap runtime config should be complete and executable', () => {
  const code = `
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { parseRuntimeRuleMap } from './src/rule-runtime/rules.ts'

const ruleMapPath = path.resolve(process.cwd(), '../rulemaps/v1.0/SEO-Rule-Map-v1.0.json')
const ruleMap = JSON.parse(readFileSync(ruleMapPath, 'utf8'))
const parsed = parseRuntimeRuleMap(ruleMap)

console.log(JSON.stringify({
  totalRules: parsed.rules.length,
  pageRules: parsed.buckets.pageRules.length,
  crossPageRules: parsed.buckets.crossPageRules.length,
  hostRules: parsed.buckets.hostRules.length,
  gateRules: parsed.buckets.gateRules.length,
}))
`

  const output = runScript(code)
  assert.equal(output.status, 0, output.stderr)

  const parsed = JSON.parse(output.stdout.trim())
  const scopedTotal = parsed.pageRules + parsed.crossPageRules + parsed.hostRules + parsed.gateRules

  assert.equal(scopedTotal, parsed.totalRules)
  assert.ok(parsed.pageRules > 0)
  assert.ok(parsed.crossPageRules > 0)
  assert.ok(parsed.hostRules > 0)
  assert.ok(parsed.gateRules > 0)
})

function collectTypeScriptFiles(rootDir) {
  const files = []
  const entries = readdirSync(rootDir)
  for (const entry of entries) {
    const fullPath = path.join(rootDir, entry)
    const stat = statSync(fullPath)
    if (stat.isDirectory()) {
      files.push(...collectTypeScriptFiles(fullPath))
      continue
    }
    if (fullPath.endsWith('.ts'))
      files.push(fullPath)
  }
  return files
}

test('runtime execution modules should not hardcode rule IDs', () => {
  const pattern = /SEO-[A-Z0-9-]+-\\d{3}/g
  const roots = [
    path.join(process.cwd(), 'src', 'rule-runtime'),
    path.join(process.cwd(), 'src', 'host-audit'),
  ]
  const offenderEntries = []

  for (const root of roots) {
    for (const filePath of collectTypeScriptFiles(root)) {
      const content = readFileSync(filePath, 'utf8')
      const matches = [...content.matchAll(pattern)].map(item => item[0])
      if (matches.length > 0)
        offenderEntries.push(`${path.relative(process.cwd(), filePath)} => ${matches.join(', ')}`)
    }
  }

  assert.deepEqual(offenderEntries, [], `hardcoded rule IDs found:\\n${offenderEntries.join('\\n')}`)
})

test('rulemap and standard manifest should stay consistent', () => {
  const ruleMapPath = path.resolve(process.cwd(), '../rulemaps/v1.0/SEO-Rule-Map-v1.0.json')
  const manifestPath = path.resolve(process.cwd(), '../rulemaps/v1.0/SEO-Standard-Manifest-v1.0.json')
  const ruleMap = JSON.parse(readFileSync(ruleMapPath, 'utf8'))
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))

  const ruleMapIds = new Set(ruleMap.rules.map(item => item.id))
  const manifestIds = new Set(manifest.supports?.ruleIds || [])
  const missingInManifest = [...ruleMapIds].filter(id => !manifestIds.has(id)).sort()
  const missingInRuleMap = [...manifestIds].filter(id => !ruleMapIds.has(id)).sort()

  assert.deepEqual(missingInManifest, [], `rulemap IDs missing in manifest: ${missingInManifest.join(', ')}`)
  assert.deepEqual(missingInRuleMap, [], `manifest IDs missing in rulemap: ${missingInRuleMap.join(', ')}`)
  assert.equal(manifest.gates?.minPassRate, ruleMap.thresholds?.minPassRate)
  assert.equal(manifest.gates?.scoreBase, ruleMap.thresholds?.scoreBase)
  assert.deepEqual(manifest.gates?.severityPenalties, ruleMap.thresholds?.severityPenalties)
})

test('rulemap IDs should be covered by remediation playbook', () => {
  const code = `
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { getRemediation } from './src/remediation-playbook/index.ts'

const ruleMapPath = path.resolve(process.cwd(), '../rulemaps/v1.0/SEO-Rule-Map-v1.0.json')
const ruleMap = JSON.parse(readFileSync(ruleMapPath, 'utf8'))
const missing = ruleMap.rules
  .map(item => item.id)
  .filter(id => !getRemediation(id))
  .sort()

console.log(JSON.stringify({ missing }))
`

  const output = runScript(code)
  assert.equal(output.status, 0, output.stderr)
  const parsed = JSON.parse(output.stdout.trim())
  assert.deepEqual(parsed.missing, [], `rulemap IDs missing remediation: ${parsed.missing.join(', ')}`)
})

test('rulemap scope/category combinations should stay valid', () => {
  const ruleMapPath = path.resolve(process.cwd(), '../rulemaps/v1.0/SEO-Rule-Map-v1.0.json')
  const ruleMap = JSON.parse(readFileSync(ruleMapPath, 'utf8'))

  const scopeCategoryMismatches = ruleMap.rules
    .filter((rule) => {
      if (rule.runtime?.scope === 'host')
        return rule.category !== 'host'
      if (rule.runtime?.scope === 'gate')
        return rule.category !== 'gate'
      return false
    })
    .map(rule => `${rule.id}(${rule.runtime.scope}->${rule.category})`)

  assert.deepEqual(
    scopeCategoryMismatches,
    [],
    `invalid scope/category combinations: ${scopeCategoryMismatches.join(', ')}`,
  )
})
