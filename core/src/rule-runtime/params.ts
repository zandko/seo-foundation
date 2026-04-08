import { z } from 'zod'
import { asRecord } from '../shared/guards'
import type { RuntimeRule } from './types'

export const NON_NEGATIVE_NUMBER_SCHEMA = z.number().nonnegative()
export const RATIO_SCHEMA = z.number().min(0).max(1)

export function requiredNumberParam(rule: RuntimeRule, key: string): number {
  const params = asRecord(rule.runtime.params)
  const value = params?.[key]
  if (typeof value !== 'number' || !Number.isFinite(value))
    throw new Error(`[audit] invalid runtime param for ${rule.id}: ${key}`)
  return value
}
