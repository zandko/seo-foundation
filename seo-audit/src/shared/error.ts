import { serializeError } from 'serialize-error'
import { compact, get } from 'lodash-es'

interface ErrorShape {
  message?: unknown
  code?: unknown
  cause?: unknown
}

export function formatErrorDetails(error: unknown, fallback = 'operation failed'): string {
  const serialized = serializeError(error) as ErrorShape
  const toText = (value: unknown) => String(value || '').trim()
  const details = compact([
    toText(serialized.message),
    toText(serialized.code),
    toText(get(serialized, 'cause.message')),
    toText(get(serialized, 'cause.code')),
  ])

  return details.length > 0 ? details.join(' | ') : fallback
}
