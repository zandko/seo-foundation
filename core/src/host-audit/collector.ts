import { DEFAULT_CHECK_USER_AGENT } from '../audit'
import { sumBy } from 'lodash-es'
import pMap from 'p-map'
import { isRedirectStatus } from '../shared/http'
import { originsFromUrls, urlsOfOrigin } from '../shared/url'
import { HOST_AUDIT_CONCURRENCY, HOST_AUDIT_MAX_BYTES, HOST_AUDIT_TIMEOUT_MS } from './constants'
import { fetchText } from './fetch'
import { countHostWarnings } from './policy'
import { parseSitemapUrlsFromRobots, robotsBlocksStatic, robotsGlobalDisallow } from './robots'
import { buildCoverageRatio, extractSitemapLocs, looksLikeSitemapXml } from './sitemap'
import type { FetchTextOptions, FetchTextResult, HostAuditCheck, HostAuditResult } from './types'

type SitemapProbeResult = FetchTextResult & { sourceUrl: string }

function createFailedSitemapResult(url: string): SitemapProbeResult {
  return {
    ok: false,
    status: 0,
    finalUrl: url,
    sourceUrl: url,
    contentType: '',
    body: '',
    error: 'sitemap fetch failed',
  }
}

async function probeSitemapCandidates(urls: string[], options: FetchTextOptions): Promise<SitemapProbeResult> {
  let firstProbe: SitemapProbeResult | null = null

  for (const sitemapUrl of urls) {
    const probe = await fetchText(sitemapUrl, options)
    const result = { ...probe, sourceUrl: sitemapUrl }
    if (!firstProbe)
      firstProbe = result

    if (probe.ok && probe.status >= 200 && probe.status < 400 && !isRedirectStatus(probe.status))
      return result
  }

  return firstProbe || createFailedSitemapResult(urls[0] || '')
}

export async function collectHostAudit(
  urls: string[],
  {
    timeoutMs = HOST_AUDIT_TIMEOUT_MS,
    maxBytes = HOST_AUDIT_MAX_BYTES,
    userAgent = DEFAULT_CHECK_USER_AGENT,
  }: FetchTextOptions = {},
): Promise<HostAuditResult> {
  const origins = originsFromUrls(urls)
  const checks = await pMap(origins, async (origin): Promise<HostAuditCheck> => {
    const urlsPerOrigin = urlsOfOrigin(urls, origin)
    const options: FetchTextOptions = { timeoutMs, maxBytes, userAgent }
    const robotsUrl = `${origin}/robots.txt`
    const robotsFetch = await fetchText(robotsUrl, options)

    const robotsStatusOk = robotsFetch.ok
      && !isRedirectStatus(robotsFetch.status)
      && robotsFetch.status >= 200
      && robotsFetch.status < 400

    const sitemapCandidates = robotsStatusOk
      ? parseSitemapUrlsFromRobots(robotsFetch.body, origin)
      : []
    const sitemapUrls = sitemapCandidates.length > 0
      ? sitemapCandidates
      : [`${origin}/sitemap.xml`]

    const sitemap = await probeSitemapCandidates(sitemapUrls, options)
    const sitemapLocs = extractSitemapLocs(sitemap.body)
    const coverageRatio = sitemap.ok ? buildCoverageRatio(urlsPerOrigin, sitemapLocs) : 0

    return {
      origin,
      robots: {
        ok: robotsStatusOk,
        status: robotsFetch.status,
        finalUrl: robotsFetch.finalUrl,
        error: robotsFetch.error,
        hasGlobalDisallow: robotsGlobalDisallow(robotsFetch.body, origin),
        blocksStatic: robotsBlocksStatic(robotsFetch.body, origin),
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
    }
  }, { concurrency: HOST_AUDIT_CONCURRENCY })

  const summary = {
    hostCount: checks.length,
    robotsOkCount: checks.filter(item => item.robots.ok).length,
    sitemapOkCount: checks.filter(item => item.sitemap.ok).length,
    warningCount: sumBy(checks, countHostWarnings),
  }

  return { summary, checks }
}
