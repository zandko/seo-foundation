import { compact } from 'lodash-es'

export function tokenizeLower(value = ''): string[] {
  return compact(
    String(value)
    .toLowerCase()
    .split(/\s+/)
    .map(item => item.trim()),
  )
}
