import { RULE_CATEGORY_VALUES, type DimensionKey } from './types'

const DIMENSION_KEYS: readonly DimensionKey[] = [...RULE_CATEGORY_VALUES, 'other']

export const DEFAULT_DIMENSION_COUNTS: Record<DimensionKey, number> = Object.fromEntries(
  DIMENSION_KEYS.map(key => [key, 0]),
) as Record<DimensionKey, number>
