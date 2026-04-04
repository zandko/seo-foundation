import path from 'node:path'
import slash from 'slash'
import { parseFileRouteSegment, type ParseRouteSegmentOptions } from './segment'

interface BuildRoutePathOptions {
  segmentOptions: ParseRouteSegmentOptions
  skipOnSegmentSkipAll?: boolean
  rootWhenEmpty?: boolean
}

export function toRelativeUnixPath(baseRoot: string, filePath: string): string {
  return slash(path.relative(baseRoot, filePath))
}

export function buildRoutePathFromRelative(
  relativePath: string,
  {
    segmentOptions,
    skipOnSegmentSkipAll = true,
    rootWhenEmpty = true,
  }: BuildRoutePathOptions,
): string {
  if (!relativePath)
    return rootWhenEmpty ? '/' : ''

  let shouldSkip = false
  const segments = relativePath
    .split('/')
    .filter(Boolean)
    .map((segment) => {
      const parsed = parseFileRouteSegment(segment, segmentOptions)
      if (parsed.skipAll)
        shouldSkip = true
      return parsed.value
    })
    .filter(Boolean)

  if (skipOnSegmentSkipAll && shouldSkip)
    return ''

  if (segments.length === 0)
    return rootWhenEmpty ? '/' : ''

  return `/${segments.join('/')}`
}
