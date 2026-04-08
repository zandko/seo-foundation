export const UNKNOWN_VIOLATION_URL = '(unknown)'
export const DEFAULT_VIOLATION_PAGE_TYPE = 'generic'

export function normalizeViolationUrl(url: string | null | undefined): string {
  const value = url?.trim()
  return value ? value : UNKNOWN_VIOLATION_URL
}

export function normalizeViolationPageType(pageType: string | null | undefined): string {
  const value = pageType?.trim()
  return value ? value : DEFAULT_VIOLATION_PAGE_TYPE
}
