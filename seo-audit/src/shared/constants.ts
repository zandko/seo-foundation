import type { DimensionKey } from './types'

export const DEFAULT_DIMENSION_COUNTS: Record<DimensionKey, number> = {
  contract: 0,
  index: 0,
  canonical: 0,
  schema: 0,
  social: 0,
  content: 0,
  media: 0,
  i18n: 0,
  cwv: 0,
  redirect: 0,
  normalize: 0,
  host: 0,
  render: 0,
  gate: 0,
  other: 0,
}

export const DIMENSION_RULE_MARKERS: ReadonlyArray<readonly [Exclude<DimensionKey, 'other'>, string]> = [
  ['contract', 'CONTRACT'],
  ['index', 'INDEX'],
  ['canonical', 'CANONICAL'],
  ['schema', 'SCHEMA'],
  ['social', 'SOCIAL'],
  ['content', 'CONTENT'],
  ['media', 'MEDIA'],
  ['i18n', 'I18N'],
  ['cwv', 'CWV'],
  ['redirect', 'REDIRECT'],
  ['normalize', 'NORMALIZE'],
  ['host', 'HOST'],
  ['render', 'RENDER'],
  ['gate', 'GATE'],
]
