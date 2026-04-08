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

test('ai context should use dimension-specific signals for content rules', () => {
  const code = `
import { collectRuleKnowledgePacket } from './src/ai-remediation/context.ts'

const page = {
  targetUrl: 'https://example.com/a',
  url: 'https://example.com/a',
  canonical: 'https://example.com/a',
  statusCode: 200,
  contentType: 'text/html; charset=utf-8',
  responseTimeMs: 100,
  htmlBytes: 1000,
  redirectCount: 0,
  redirectChain: [],
  xRobotsTag: '',
  fetchOk: true,
  fetchError: '',
  pageType: 'generic',
  indexable: true,
  title: 'Title',
  description: 'Description',
  canonicalCount: 1,
  robots: 'index,follow',
  schema: [],
  jsonldParseErrorCount: 0,
  jsonldTypes: [],
  h1Count: 1,
  h2Count: 0,
  h3Count: 0,
  h1First: 'Heading',
  ogTitle: 'OG Title',
  ogDescription: 'OG Description',
  ogImage: 'https://example.com/og.jpg',
  twitterCard: 'summary',
  twitterTitle: 'Twitter Title',
  twitterDescription: 'Twitter Description',
  viewport: 'width=device-width, initial-scale=1',
  charset: 'utf-8',
  hasMetaRefresh: false,
  hreflangCount: 0,
  lang: 'en',
  imageCount: 2,
  imageMissingAltCount: 0,
  imageMissingDimensionsCount: 0,
  imageLazyCount: 0,
  internalLinkCount: 3,
  externalLinkCount: 0,
  linkNofollowCount: 0,
  internalLinks: [],
  paragraphCount: 5,
  listCount: 0,
  tableCount: 0,
  microdataItemScopeCount: 0,
  microdataItemTypeCount: 0,
  microdataItemPropCount: 0,
  microdataMissingTypeCount: 0,
  microdataTypes: [],
  headScriptCount: 0,
  headBlockingScriptCount: 0,
  hreflangEntries: [],
  wordCount: 200,
  contentFingerprint: 'fingerprint',
  urlHasQuery: false,
  queryParamCount: 0,
  queryParamKeys: [],
}

const violation = {
  ruleId: 'SEO-CONTENT-001',
  dimension: 'content',
  severity: 'P1',
  blocking: false,
  url: page.url,
  pageType: page.pageType,
  message: 'Low information volume in main content',
}

const packet = collectRuleKnowledgePacket(violation, page)
console.log(JSON.stringify({
  keys: Object.keys(packet.signals).sort(),
}))
`

  const output = runScript(code)
  assert.equal(output.status, 0, output.stderr)
  const parsed = JSON.parse(output.stdout.trim())

  assert.ok(parsed.keys.includes('wordCount'))
  assert.ok(parsed.keys.includes('h1Count'))
  assert.ok(parsed.keys.includes('internalLinkCount'))
  assert.equal(parsed.keys.includes('title'), false)
})
