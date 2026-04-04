import { castArray, isPlainObject } from 'lodash-es'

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
