import { DEFAULT_CHECK_USER_AGENT } from '../audit'
import { formatErrorDetails } from '../shared/error'
import { ACCEPT_ANY, fetchWithDefaults, responseHeader } from '../shared/http'
import { HOST_AUDIT_MAX_BYTES, HOST_AUDIT_TIMEOUT_MS } from './constants'
import type { FetchTextOptions, FetchTextResult } from './types'

export async function fetchText(
  url: string,
  {
    timeoutMs = HOST_AUDIT_TIMEOUT_MS,
    maxBytes = HOST_AUDIT_MAX_BYTES,
    userAgent = DEFAULT_CHECK_USER_AGENT,
  }: FetchTextOptions = {},
): Promise<FetchTextResult> {
  try {
    const response = await fetchWithDefaults(url, {
      timeoutMs,
      userAgent,
      accept: ACCEPT_ANY,
      redirect: 'follow',
    })

    const text = await response.text()
    const truncated = text.length > maxBytes ? text.slice(0, maxBytes) : text
    return {
      ok: true,
      status: response.status,
      finalUrl: response.url || url,
      contentType: responseHeader(response, 'content-type'),
      body: truncated,
      error: '',
    }
  }
  catch (error) {
    return {
      ok: false,
      status: 0,
      finalUrl: url,
      contentType: '',
      body: '',
      error: formatErrorDetails(error, 'fetch failed'),
    }
  }
}
