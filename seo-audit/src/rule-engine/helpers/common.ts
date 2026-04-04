import { castArray, compact } from 'lodash-es'

export function nonEmpty(value: unknown): boolean {
  return typeof value === 'string' && value.trim().length > 0
}

export function lowerSet(items: unknown): Set<string> {
  return new Set(compact(castArray(items).map(item => String(item || '').toLowerCase())))
}
