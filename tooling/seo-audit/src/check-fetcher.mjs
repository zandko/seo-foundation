import { DEFAULT_CHECK_USER_AGENT } from './check-constants.mjs'

function formatFetchError(error) {
  const message = error instanceof Error ? error.message : String(error || '')
  const cause = error && typeof error === 'object' ? error.cause : null
  const causeCode = cause && typeof cause === 'object' && 'code' in cause
    ? String(cause.code || '')
    : ''
  const causeMessage = cause && typeof cause === 'object' && 'message' in cause
    ? String(cause.message || '')
    : ''

  const details = [message, causeCode, causeMessage]
    .map(item => String(item || '').trim())
    .filter(Boolean)
  return details.length > 0 ? details.join(' | ') : 'fetch failed'
}

const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308])

function resolveRedirectUrl(fromUrl, location) {
  try {
    return new URL(String(location || ''), fromUrl).toString()
  }
  catch {
    return ''
  }
}

export async function fetchHtmlWithTimeout(url, { timeoutMs = 10000, userAgent = DEFAULT_CHECK_USER_AGENT, maxRedirects = 8 } = {}) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const startedAt = Date.now()
    let currentUrl = url
    let response = null
    const redirectChain = []
    const visited = new Set([String(url)])

    for (let hops = 0; hops <= maxRedirects; hops += 1) {
      response = await fetch(currentUrl, {
        redirect: 'manual',
        signal: controller.signal,
        headers: {
          'user-agent': userAgent,
          accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8',
        },
      })
      if (!REDIRECT_STATUSES.has(response.status))
        break
      const location = String(response.headers.get('location') || '').trim()
      const nextUrl = resolveRedirectUrl(currentUrl, location)
      if (!location || !nextUrl)
        break
      redirectChain.push({ from: currentUrl, to: nextUrl, status: response.status })
      if (visited.has(nextUrl)) {
        return {
          ok: false,
          status: response.status,
          finalUrl: currentUrl,
          contentType: String(response.headers.get('content-type') || ''),
          xRobotsTag: String(response.headers.get('x-robots-tag') || '').trim().toLowerCase(),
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
          contentType: String(response.headers.get('content-type') || ''),
          xRobotsTag: String(response.headers.get('x-robots-tag') || '').trim().toLowerCase(),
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
      contentType: String(finalResponse.headers.get('content-type') || ''),
      xRobotsTag: String(finalResponse.headers.get('x-robots-tag') || '').trim().toLowerCase(),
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
      error: formatFetchError(error),
      responseTimeMs: 0,
      htmlBytes: 0,
      redirectCount: 0,
      redirectChain: [],
    }
  }
  finally {
    clearTimeout(timer)
  }
}
