import { DEFAULT_CHECK_USER_AGENT } from './constants'
import type { FetchMeta, RedirectHop } from '../shared/types'
import { formatErrorDetails } from '../shared/error'
import {
  ACCEPT_HTML,
  fetchWithDefaults,
  isRedirectStatus,
  resolveRedirectUrl,
  responseHeader,
  responseHeaderLower,
} from '../shared/http'

interface FetchHtmlOptions {
  timeoutMs?: number
  userAgent?: string
  maxRedirects?: number
}

export interface FetchHtmlResult extends FetchMeta {
  xRobotsTag: string
  html: string
  responseTimeMs: number
  htmlBytes: number
  redirectCount: number
  redirectChain: RedirectHop[]
}

export async function fetchHtmlWithTimeout(
  url: string,
  { timeoutMs = 10000, userAgent = DEFAULT_CHECK_USER_AGENT, maxRedirects = 8 }: FetchHtmlOptions = {},
): Promise<FetchHtmlResult> {
  try {
    const startedAt = Date.now()
    let currentUrl = url
    let response: Response | null = null
    const redirectChain: RedirectHop[] = []
    const visited = new Set([url])

    for (let hops = 0; hops <= maxRedirects; hops += 1) {
      response = await fetchWithDefaults(currentUrl, {
        timeoutMs,
        userAgent,
        accept: ACCEPT_HTML,
        redirect: 'manual',
      })
      if (!isRedirectStatus(response.status))
        break
      const location = responseHeader(response, 'location')
      const nextUrl = resolveRedirectUrl(currentUrl, location)
      if (!location || !nextUrl)
        break
      redirectChain.push({ from: currentUrl, to: nextUrl, status: response.status })
      if (visited.has(nextUrl)) {
        return {
          ok: false,
          status: response.status,
          finalUrl: currentUrl,
          contentType: responseHeader(response, 'content-type'),
          xRobotsTag: responseHeaderLower(response, 'x-robots-tag'),
          html: '',
          error: 'redirect loop detected',
          responseTimeMs: Date.now() - startedAt,
          htmlBytes: 0,
          redirectCount: redirectChain.length,
          redirectChain,
        }
      }
      visited.add(nextUrl)
      currentUrl = nextUrl
      if (hops === maxRedirects) {
        return {
          ok: false,
          status: response.status,
          finalUrl: currentUrl,
          contentType: responseHeader(response, 'content-type'),
          xRobotsTag: responseHeaderLower(response, 'x-robots-tag'),
          html: '',
          error: `too many redirects (> ${maxRedirects})`,
          responseTimeMs: Date.now() - startedAt,
          htmlBytes: 0,
          redirectCount: redirectChain.length,
          redirectChain,
        }
      }
    }

    const finalResponse = response
    if (!finalResponse)
      throw new Error('empty response')

    const html = await finalResponse.text()
    return {
      ok: true,
      status: finalResponse.status,
      finalUrl: currentUrl,
      contentType: responseHeader(finalResponse, 'content-type'),
      xRobotsTag: responseHeaderLower(finalResponse, 'x-robots-tag'),
      html,
      error: '',
      responseTimeMs: Date.now() - startedAt,
      htmlBytes: Buffer.byteLength(html, 'utf8'),
      redirectCount: redirectChain.length,
      redirectChain,
    }
  }
  catch (error) {
    return {
      ok: false,
      status: 0,
      finalUrl: url,
      contentType: '',
      xRobotsTag: '',
      html: '',
      error: formatErrorDetails(error, 'fetch failed'),
      responseTimeMs: 0,
      htmlBytes: 0,
      redirectCount: 0,
      redirectChain: [],
    }
  }
}
