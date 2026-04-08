import { test } from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import { spawnSync } from 'node:child_process'

const tsxLoaderPath = path.join(process.cwd(), 'node_modules', 'tsx', 'dist', 'loader.mjs')

function runEvaluateScript(script) {
  return spawnSync(
    process.execPath,
    ['--import', tsxLoaderPath, '-e', script],
    {
      cwd: process.cwd(),
      encoding: 'utf8',
    },
  )
}

test('passRate should account for cross-page violations', () => {
  const code = `
import { evaluatePages } from './src/rule-runtime/evaluate.ts'

const basePage = {
  targetUrl: 'https://example.com/base',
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
  title: 'Shared Title',
  description: 'Shared Description',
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
  twitterCard: 'summary_large_image',
  twitterTitle: 'Twitter Title',
  twitterDescription: 'Twitter Description',
  viewport: 'width=device-width, initial-scale=1',
  charset: 'utf-8',
  hasMetaRefresh: false,
  hreflangCount: 0,
  lang: 'en',
  imageCount: 0,
  imageMissingAltCount: 0,
  imageMissingDimensionsCount: 0,
  imageLazyCount: 0,
  internalLinkCount: 0,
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
  contentFingerprint: 'same-fingerprint',
  urlHasQuery: false,
  queryParamCount: 0,
  queryParamKeys: [],
}

const pages = [
  {
    ...basePage,
    url: 'https://example.com/a',
    canonical: 'https://example.com/a',
  },
  {
    ...basePage,
    url: 'https://example.com/b',
    canonical: 'https://example.com/b',
  },
]

const runtimeRules = [
  {
    id: 'SEO-CONTENT-004',
    category: 'content',
    severity: 'P1',
    blocking: false,
    runtime: { scope: 'cross-page', evaluator: 'duplicate_title_across_pages' },
  },
  {
    id: 'SEO-CONTENT-005',
    category: 'content',
    severity: 'P1',
    blocking: false,
    runtime: { scope: 'cross-page', evaluator: 'duplicate_description_across_pages' },
  },
  {
    id: 'SEO-CONTENT-006',
    category: 'content',
    severity: 'P1',
    blocking: false,
    runtime: { scope: 'cross-page', evaluator: 'duplicate_fingerprint_across_pages', params: { minWords: 80 } },
  },
]

const result = evaluatePages(pages, {
  minPassRate: 0.995,
  runtimeRules,
  scoreBase: 100,
  severityPenalties: { p0: 4, p1: 2, p2: 1 },
})
console.log(JSON.stringify({
  checked: result.checked,
  passed: result.passed,
  passRate: result.passRate,
  ruleIds: result.violations.map(item => item.ruleId).sort(),
  dimensions: [...new Set(result.violations.map(item => item.dimension))].sort(),
}))
`

  const output = runEvaluateScript(code)
  assert.equal(output.status, 0, output.stderr)

  const parsed = JSON.parse(output.stdout.trim())
  assert.equal(parsed.checked, 2)
  assert.equal(parsed.passed, 0)
  assert.equal(parsed.passRate, 0)
  assert.ok(parsed.ruleIds.includes('SEO-CONTENT-004'))
  assert.ok(parsed.ruleIds.includes('SEO-CONTENT-005'))
  assert.ok(parsed.ruleIds.includes('SEO-CONTENT-006'))
  assert.deepEqual(parsed.dimensions, ['content'])
})

test('passedGate should be evaluated by configured gate runtime rules', () => {
  const code = `
import { evaluatePages } from './src/rule-runtime/evaluate.ts'

const page = {
  targetUrl: 'https://example.com/base',
  url: 'https://example.com/base',
  canonical: '',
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
  imageCount: 0,
  imageMissingAltCount: 0,
  imageMissingDimensionsCount: 0,
  imageLazyCount: 0,
  internalLinkCount: 0,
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

const runtimeRules = [
  {
    id: 'SEO-CONTRACT-002',
    category: 'contract',
    severity: 'P1',
    blocking: true,
    runtime: { scope: 'page', evaluator: 'canonical_non_empty' },
  },
  {
    id: 'SEO-GATE-001',
    category: 'gate',
    severity: 'P0',
    blocking: true,
    runtime: { scope: 'gate', evaluator: 'gate_zero_p0' },
  },
]

const result = evaluatePages([page], {
  minPassRate: 0.995,
  runtimeRules,
  scoreBase: 100,
  severityPenalties: { p0: 4, p1: 2, p2: 1 },
})
console.log(JSON.stringify({
  blockingCount: result.blockingCount,
  p0Count: result.p0Count,
  passedGate: result.passedGate,
}))
`

  const output = runEvaluateScript(code)
  assert.equal(output.status, 0, output.stderr)

  const parsed = JSON.parse(output.stdout.trim())
  assert.equal(parsed.blockingCount, 1)
  assert.equal(parsed.p0Count, 0)
  assert.equal(parsed.passedGate, true)
})

test('gate pass-rate rule should respect runtime minPassRate override', () => {
  const code = `
import { evaluatePages } from './src/rule-runtime/evaluate.ts'

function makePage(url, canonical) {
  return {
    targetUrl: url,
    url,
    canonical,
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
    imageCount: 0,
    imageMissingAltCount: 0,
    imageMissingDimensionsCount: 0,
    imageLazyCount: 0,
    internalLinkCount: 0,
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
    contentFingerprint: url,
    urlHasQuery: false,
    queryParamCount: 0,
    queryParamKeys: [],
  }
}

const pages = [
  makePage('https://example.com/a', 'https://example.com/a'),
  makePage('https://example.com/b', ''),
]

const runtimeRules = [
  {
    id: 'SEO-CONTRACT-002',
    category: 'contract',
    severity: 'P1',
    blocking: false,
    runtime: { scope: 'page', evaluator: 'canonical_non_empty' },
  },
  {
    id: 'SEO-GATE-002',
    category: 'gate',
    severity: 'P0',
    blocking: true,
    runtime: { scope: 'gate', evaluator: 'gate_pass_rate_min', params: { minPassRate: 0.995 } },
  },
]

const withoutOverride = evaluatePages(pages, {
  minPassRate: 0.995,
  runtimeRules,
  scoreBase: 100,
  severityPenalties: { p0: 4, p1: 2, p2: 1 },
})

const withOverride = evaluatePages(pages, {
  minPassRate: 0.5,
  minPassRateOverride: 0.5,
  runtimeRules,
  scoreBase: 100,
  severityPenalties: { p0: 4, p1: 2, p2: 1 },
})

console.log(JSON.stringify({
  passRate: withoutOverride.passRate,
  withoutOverridePassed: withoutOverride.passedGate,
  withOverridePassed: withOverride.passedGate,
}))
`

  const output = runEvaluateScript(code)
  assert.equal(output.status, 0, output.stderr)

  const parsed = JSON.parse(output.stdout.trim())
  assert.equal(parsed.passRate, 0.5)
  assert.equal(parsed.withoutOverridePassed, false)
  assert.equal(parsed.withOverridePassed, true)
})
