export const REDIRECT_STATUS_CODES = new Set([301, 302, 303, 307, 308])
export const ACCEPT_HTML = 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8'
export const ACCEPT_ANY = '*/*'
export const DEFAULT_CHECK_USER_AGENT = 'SeoCheckBot/1.0 (+https://example.com/seo-audit)'

export interface HttpRequestOptions {
  timeoutMs?: number
  userAgent: string
  accept: string
  redirect?: 'follow' | 'error' | 'manual'
}

export function isRedirectStatus(status: number): boolean {
  return REDIRECT_STATUS_CODES.has(status)
}

export function responseHeader(response: Response, name: string): string {
  return (response.headers.get(name) ?? '').trim()
}

export function responseHeaderLower(response: Response, name: string): string {
  return responseHeader(response, name).toLowerCase()
}

export function resolveRedirectUrl(fromUrl: string, location: string): string {
  try {
    return new URL(location, fromUrl).toString()
  }
  catch {
    return ''
  }
}

export async function fetchWithDefaults(
  url: string,
  {
    timeoutMs = 10000,
    userAgent,
    accept,
    redirect = 'follow',
  }: HttpRequestOptions,
): Promise<Response> {
  return fetch(url, {
    redirect,
    signal: AbortSignal.timeout(timeoutMs),
    headers: {
      'user-agent': userAgent,
      accept,
    },
  })
}
