import type { SnippetProfile } from './taxonomy'

const CANONICAL_SNIPPET = [
  'export function buildCanonical(finalUrl: string) {',
  '  const url = new URL(finalUrl)',
  "  url.hash = ''",
  '  const path = (url.pathname || "/").replace(/\\/+$/, "") || "/"',
  '  return `${url.protocol}//${url.host}${path}`',
  '}',
  '',
  '// Consume at the page layer; do not concatenate canonical manually.',
  'const canonical = buildCanonical(finalUrl)',
].join('\n')

const CONTRACT_META_SNIPPET = [
  'export function buildSeoMeta(input: {',
  '  title: string',
  '  description: string',
  '  finalUrl: string',
  '}) {',
  "  if (!input.title?.trim()) throw new Error('SEO title is required')",
  "  if (!input.description?.trim()) throw new Error('SEO description is required')",
  '  return {',
  '    title: input.title.trim(),',
  '    description: input.description.trim(),',
  '    canonical: buildCanonical(input.finalUrl),',
  '  }',
  '}',
].join('\n')

const SCHEMA_SNIPPET = [
  'type SchemaNode = Record<string, unknown>',
  '',
  'export function normalizeSchema(nodes: SchemaNode[]) {',
  '  return nodes',
  '    .filter(Boolean)',
  '    .map((node) => ({',
  "      '@context': 'https://schema.org',",
  "      ...node,",
  "      '@type': node['@type'] || 'WebPage',",
  '    }))',
  '}',
].join('\n')

const SOCIAL_SNIPPET = [
  'export function buildSocialMeta(input: { title: string, description: string }) {',
  '  return {',
  '    ogTitle: input.title,',
  '    ogDescription: input.description,',
  "    twitterCard: 'summary_large_image',",
  '  }',
  '}',
].join('\n')

const IMAGE_SNIPPET = [
  '<img',
  '  src={image.src}',
  '  alt={image.alt || image.name}',
  '  width={image.width}',
  '  height={image.height}',
  '  loading="lazy"',
  '/>',
].join('\n')

const HREFLANG_SNIPPET = [
  'export function buildHreflangEntries(currentUrl: string, alternates: Array<{ lang: string, href: string }>) {',
  '  const map = new Map(alternates.map(item => [item.href, item]))',
  "  if (!map.has(currentUrl)) map.set(currentUrl, { lang: 'en', href: currentUrl })",
  '  return [...map.values()]',
  '}',
].join('\n')

const CONTENT_SNIPPET = [
  'export function renderMainTitle(title: string) {',
  '  return `<h1>${title}</h1>`',
  '}',
  '',
  '// Call renderMainTitle exactly once in the page template.',
].join('\n')

const INDEX_SNIPPET = [
  'export function robotsForPage(indexable: boolean) {',
  "  return indexable ? 'index,follow,max-image-preview:large' : 'noindex,nofollow'",
  '}',
  '',
  '// Synchronize response headers.',
  '// X-Robots-Tag: index,follow',
].join('\n')

const CWV_SNIPPET = [
  '<script src="/vendor.js" defer></script>',
  '<script type="module" src="/app.js"></script>',
  '',
  '// Remove synchronous blocking scripts from the head.',
].join('\n')

export const SNIPPET_BY_PROFILE: Readonly<Record<SnippetProfile, string>> = {
  canonical: CANONICAL_SNIPPET,
  contractMeta: CONTRACT_META_SNIPPET,
  schema: SCHEMA_SNIPPET,
  social: SOCIAL_SNIPPET,
  image: IMAGE_SNIPPET,
  hreflang: HREFLANG_SNIPPET,
  content: CONTENT_SNIPPET,
  index: INDEX_SNIPPET,
  cwv: CWV_SNIPPET,
}
