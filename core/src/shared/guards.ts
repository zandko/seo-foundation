import { castArray, compact, isPlainObject } from 'lodash-es'

export function asRecord(value: unknown): Record<string, unknown> | null {
  if (!isPlainObject(value))
    return null
  return value as Record<string, unknown>
}

export function asArray<T>(value: T | T[] | undefined | null): T[] {
  if (value === undefined || value === null)
    return []
  return castArray(value)
}

export function nonEmpty(value: unknown): boolean {
  return typeof value === 'string' && value.trim().length > 0
}

export function lowerSet(items: unknown): Set<string> {
  return new Set(compact(castArray(items).map(item => String(item ?? '').toLowerCase())))
}
