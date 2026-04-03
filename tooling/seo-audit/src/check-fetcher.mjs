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

export async function fetchHtmlWithTimeout(url, { timeoutMs = 10000, userAgent = DEFAULT_CHECK_USER_AGENT } = {}) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'user-agent': userAgent,
        accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8',
      },
    })
    const html = await response.text()
    return {
      ok: true,
      status: response.status,
      finalUrl: response.url || url,
      contentType: String(response.headers.get('content-type') || ''),
      html,
      error: '',
    }
  }
  catch (error) {
    return {
      ok: false,
      status: 0,
      finalUrl: url,
      contentType: '',
      html: '',
      error: formatFetchError(error),
    }
  }
  finally {
    clearTimeout(timer)
  }
}
