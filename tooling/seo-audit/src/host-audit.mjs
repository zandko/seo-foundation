import { DEFAULT_CHECK_USER_AGENT } from './check-constants.mjs'

const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308])

function normalizeUrlKey(value = '') {
  try {
    const url = new URL(value)
    const host = url.host.toLowerCase()
    const path = (url.pathname || '/').replace(/\/+$/, '') || '/'
    return `${host}${path}`.toLowerCase()
  }
  catch {
    return ''
  }
}

function originsFromUrls(urls = []) {
  const set = new Set()
  for (const item of urls) {
    try {
      const url = new URL(item)
      set.add(url.origin)
    }
    catch {}
  }
  return [...set]
}

async function fetchText(url, { timeoutMs = 10000, maxBytes = 300000, userAgent = DEFAULT_CHECK_USER_AGENT } = {}) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'user-agent': userAgent,
        accept: '*/*',
      },
    })
    const text = await response.text()
    const truncated = text.length > maxBytes ? text.slice(0, maxBytes) : text
    return {
      ok: true,
      status: response.status,
      finalUrl: response.url || url,
      contentType: String(response.headers.get('content-type') || ''),
      body: truncated,
      error: '',
    }
  }
  catch (error) {
    const message = error instanceof Error ? error.message : String(error || 'fetch failed')
    return {
      ok: false,
      status: 0,
      finalUrl: url,
      contentType: '',
      body: '',
      error: message,
    }
  }
  finally {
    clearTimeout(timer)
  }
}

function parseSitemapUrlsFromRobots(body = '', origin = '') {
  const urls = []
  const lines = String(body || '').split(/\r?\n/)
  for (const line of lines) {
    const hit = line.match(/^\s*sitemap\s*:\s*(.+)$/i)
    if (!hit)
      continue
    const raw = String(hit[1] || '').trim()
    if (!raw)
      continue
    try {
      urls.push(new URL(raw, origin).toString())
    }
    catch {}
  }
  return [...new Set(urls)]
}

function robotsGlobalDisallow(body = '') {
  const text = String(body || '')
  const blocks = text.split(/(?=^\s*user-agent\s*:)/gim)
  for (const block of blocks) {
    if (!/^\s*user-agent\s*:\s*\*\s*$/im.test(block))
      continue
    if (/^\s*disallow\s*:\s*\/\s*$/im.test(block))
      return true
  }
  return false
}

function robotsBlocksStatic(body = '') {
  return /^\s*disallow\s*:\s*\/(_next|_nuxt|static|assets|js|css)\b/im.test(String(body || ''))
}

function looksLikeSitemapXml(body = '') {
  const text = String(body || '').toLowerCase()
  return text.includes('<urlset') || text.includes('<sitemapindex')
}

function extractSitemapLocs(body = '') {
  const values = []
  const text = String(body || '')
  for (const hit of text.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)) {
    values.push(String(hit[1] || '').trim())
  }
  return [...new Set(values)]
}

function buildCoverageRatio(checkedUrls = [], sitemapLocs = []) {
  const checked = [...new Set(checkedUrls.map(normalizeUrlKey).filter(Boolean))]
  if (checked.length === 0)
    return 1
  const sitemapSet = new Set(sitemapLocs.map(normalizeUrlKey).filter(Boolean))
  const covered = checked.filter(item => sitemapSet.has(item)).length
  return covered / checked.length
}

function isRedirectStatus(status) {
  return REDIRECT_STATUSES.has(Number(status || 0))
}

export async function collectHostAudit(urls, { timeoutMs = 10000, maxBytes = 300000, userAgent = DEFAULT_CHECK_USER_AGENT } = {}) {
  const origins = originsFromUrls(urls)
  const checks = []

  for (const origin of origins) {
    const urlsOfOrigin = urls.filter((item) => {
      try {
        return new URL(item).origin === origin
      }
      catch {
        return false
      }
    })
    const robotsUrl = `${origin}/robots.txt`
    const robotsFetch = await fetchText(robotsUrl, { timeoutMs, maxBytes, userAgent })
    const robotsStatusOk = robotsFetch.ok && !isRedirectStatus(robotsFetch.status) && robotsFetch.status >= 200 && robotsFetch.status < 400
    const sitemapCandidates = robotsStatusOk
      ? parseSitemapUrlsFromRobots(robotsFetch.body, origin)
      : []
    const sitemapUrls = sitemapCandidates.length > 0 ? sitemapCandidates : [`${origin}/sitemap.xml`]

    let sitemapFetch = null
    for (const sitemapUrl of sitemapUrls) {
      const probe = await fetchText(sitemapUrl, { timeoutMs, maxBytes, userAgent })
      if (!sitemapFetch)
        sitemapFetch = { ...probe, sourceUrl: sitemapUrl }
      if (probe.ok && probe.status >= 200 && probe.status < 400 && !isRedirectStatus(probe.status)) {
        sitemapFetch = { ...probe, sourceUrl: sitemapUrl }
        break
      }
    }

    const sitemap = sitemapFetch || {
      ok: false,
      status: 0,
      finalUrl: sitemapUrls[0],
      sourceUrl: sitemapUrls[0],
      contentType: '',
      body: '',
      error: 'sitemap fetch failed',
    }

    const sitemapLocs = extractSitemapLocs(sitemap.body)
    const coverageRatio = sitemap.ok ? buildCoverageRatio(urlsOfOrigin, sitemapLocs) : 0

    checks.push({
      origin,
      robots: {
        ok: robotsStatusOk,
        status: robotsFetch.status,
        finalUrl: robotsFetch.finalUrl,
        error: robotsFetch.error,
        hasGlobalDisallow: robotsGlobalDisallow(robotsFetch.body),
        blocksStatic: robotsBlocksStatic(robotsFetch.body),
      },
      sitemap: {
        ok: sitemap.ok && sitemap.status >= 200 && sitemap.status < 400,
        status: sitemap.status,
        sourceUrl: sitemap.sourceUrl,
        finalUrl: sitemap.finalUrl,
        error: sitemap.error,
        isXml: looksLikeSitemapXml(sitemap.body),
        locCount: sitemapLocs.length,
        coverageRatio,
      },
    })
  }

  const summary = {
    hostCount: checks.length,
    robotsOkCount: checks.filter(item => item.robots.ok).length,
    sitemapOkCount: checks.filter(item => item.sitemap.ok).length,
    warningCount: checks.reduce((sum, item) => {
      let count = 0
      if (!item.robots.ok)
        count += 1
      if (!item.sitemap.ok)
        count += 1
      if (item.robots.hasGlobalDisallow)
        count += 1
      if (item.robots.blocksStatic)
        count += 1
      if (item.sitemap.ok && !item.sitemap.isXml)
        count += 1
      if (item.sitemap.ok && item.sitemap.coverageRatio < 0.3)
        count += 1
      return sum + count
    }, 0),
  }

  return { summary, checks }
}

function createHostViolation(ruleId, severity, message, origin) {
  return {
    ruleId,
    severity,
    blocking: severity === 'P0',
    url: origin || '(host)',
    pageType: 'site',
    message,
  }
}

export function applyHostRules(report, hostAudit) {
  const checks = Array.isArray(hostAudit?.checks) ? hostAudit.checks : []
  const extra = []

  for (const item of checks) {
    if (!item.robots.ok)
      extra.push(createHostViolation('SEO-HOST-001', 'P1', 'robots.txt 不可访问', item.origin))
    if (!item.sitemap.ok)
      extra.push(createHostViolation('SEO-HOST-002', 'P1', 'sitemap 不可访问', item.origin))
    if (item.robots.hasGlobalDisallow)
      extra.push(createHostViolation('SEO-HOST-003', 'P0', 'robots.txt 存在全站 Disallow: /', item.origin))
    if (item.robots.blocksStatic)
      extra.push(createHostViolation('SEO-HOST-004', 'P1', 'robots.txt 可能屏蔽静态资源', item.origin))
    if (item.sitemap.ok && !item.sitemap.isXml)
      extra.push(createHostViolation('SEO-HOST-005', 'P1', 'sitemap 不是合法 XML', item.origin))
    if (item.sitemap.ok && item.sitemap.coverageRatio < 0.3) {
      extra.push(createHostViolation('SEO-HOST-006', 'P1', `sitemap 覆盖率偏低: ${(item.sitemap.coverageRatio * 100).toFixed(2)}%`, item.origin))
    }
  }

  if (extra.length === 0)
    return report

  const mergedViolations = [...report.violations, ...extra]
  const p0Count = mergedViolations.filter(item => item.severity === 'P0').length
  const p1Count = mergedViolations.filter(item => item.severity === 'P1').length
  const blockingCount = p0Count
  const passedGate = blockingCount === 0 && report.passRate >= Number(report.minPassRate || 0.995)

  return {
    ...report,
    violations: mergedViolations,
    p0Count,
    p1Count,
    blockingCount,
    passedGate,
  }
}

export function renderHostAuditMarkdown(hostAudit) {
  const checks = Array.isArray(hostAudit?.checks) ? hostAudit.checks : []
  if (checks.length === 0)
    return ''

  return `## 站点基础检查\n\n${checks.map(item => [
    `### ${item.origin}`,
    `- robots: ${item.robots.ok ? `OK (${item.robots.status})` : `FAIL (${item.robots.error || item.robots.status})`}`,
    `- sitemap: ${item.sitemap.ok ? `OK (${item.sitemap.status})` : `FAIL (${item.sitemap.error || item.sitemap.status})`}`,
    `- robotsDisallowAll: ${item.robots.hasGlobalDisallow ? 'yes' : 'no'}`,
    `- robotsBlocksStatic: ${item.robots.blocksStatic ? 'yes' : 'no'}`,
    `- sitemapXml: ${item.sitemap.isXml ? 'yes' : 'no'}`,
    `- sitemapCoverage: ${(Number(item.sitemap.coverageRatio || 0) * 100).toFixed(2)}%`,
  ].join('\n')).join('\n\n')}\n`
}
