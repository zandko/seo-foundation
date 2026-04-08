import { parseUrl } from './url'

export const VALID_PAGE_TYPES = [
  'pdp',
  'plp',
  'brand',
  'campaign',
  'content',
  'generic',
] as const

export type PageType = typeof VALID_PAGE_TYPES[number]

export const VALID_PAGE_TYPE_SET = new Set<string>(VALID_PAGE_TYPES)

export const PAGE_SCHEMA_TYPES: Readonly<Record<PageType, readonly string[]>> = {
  pdp: ['Product'],
  plp: ['CollectionPage', 'BreadcrumbList'],
  brand: ['WebPage', 'BreadcrumbList'],
  campaign: ['WebPage'],
  content: ['Article', 'BlogPosting', 'BreadcrumbList'],
  generic: ['WebPage'],
}

export function getPageSchemaTypes(pageType: string): readonly string[] {
  if (pageType in PAGE_SCHEMA_TYPES)
    return PAGE_SCHEMA_TYPES[pageType as keyof typeof PAGE_SCHEMA_TYPES]
  return PAGE_SCHEMA_TYPES.generic
}

const PAGE_TYPE_RULES: ReadonlyArray<{ type: Exclude<PageType, 'generic'>, pattern: RegExp }> = [
  { type: 'pdp', pattern: /\/(product|item)\// },
  { type: 'plp', pattern: /\/(category|search|list)(\/|$)/ },
  { type: 'brand', pattern: /\/brand\// },
  { type: 'campaign', pattern: /\/(campaign|activity)\// },
  { type: 'content', pattern: /\/(blog|article|news)\// },
]

function urlPathname(urlValue = ''): string {
  const parsed = parseUrl(urlValue)
  if (parsed)
    return parsed.pathname.toLowerCase()
  return String(urlValue ?? '').toLowerCase()
}

export function inferPageTypeFromUrl(urlValue = ''): PageType {
  const pathname = urlPathname(urlValue)
  const matched = PAGE_TYPE_RULES.find(item => item.pattern.test(pathname))
  return matched?.type ?? 'generic'
}
