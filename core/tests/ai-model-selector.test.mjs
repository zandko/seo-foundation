import { test } from 'node:test'
import assert from 'node:assert/strict'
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

test('ai model selector should parse provider:model and inferred model', () => {
  const code = `
import { parseAiModelSpecifier } from './src/ai-remediation/model-selector.ts'
const explicit = parseAiModelSpecifier('qwen:qwen-plus')
const inferred = parseAiModelSpecifier('gpt-4o-mini')
console.log(JSON.stringify({ explicit, inferred }))
`

  const output = runScript(code)
  assert.equal(output.status, 0, output.stderr)
  const parsed = JSON.parse(output.stdout.trim())
  assert.equal(parsed.explicit.provider, 'qwen')
  assert.equal(parsed.explicit.model, 'qwen-plus')
  assert.equal(parsed.inferred.provider, 'openai')
  assert.equal(parsed.inferred.model, 'gpt-4o-mini')
})

test('ai model selector should fail for invalid model-provider combination', () => {
  const code = `
import { parseAiModelSpecifier } from './src/ai-remediation/model-selector.ts'
try {
  parseAiModelSpecifier('openai:qwen-plus')
  console.log('UNEXPECTED_SUCCESS')
}
catch (error) {
  console.log(String(error))
}
`

  const output = runScript(code)
  assert.equal(output.status, 0, output.stderr)
  assert.match(output.stdout, /invalid --ai-model/)
  assert.doesNotMatch(output.stdout, /UNEXPECTED_SUCCESS/)
})
