import { compact } from 'lodash-es'

export function robotsTokens(value = ''): string[] {
  return compact(
    String(value)
      .toLowerCase()
      .split(/[\s,]+/)
      .map(item => item.trim()),
  )
}

export function hasNoindex(value = ''): boolean {
  return robotsTokens(value).includes('noindex')
}

export function hasRobotsConflict(value = ''): boolean {
  const tokens = robotsTokens(value)
  return tokens.includes('index') && tokens.includes('noindex')
}
