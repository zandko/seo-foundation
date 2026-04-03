export function parseFileRouteSegment(seg, {
  routeGroup = 'keep', // keep | skip
  catchAll = 'map', // map | skip
  underscoreDynamic = false,
} = {}) {
  const segment = String(seg || '')
  if (!segment)
    return { value: '', skipAll: false }

  if (routeGroup === 'skip' && /^\(.+\)$/.test(segment))
    return { value: '', skipAll: false }

  if (/^\[\[\.\.\..+\]\]$/.test(segment)) {
    if (catchAll === 'skip')
      return { value: '', skipAll: true }
    return { value: `{${segment.slice(5, -2)}}`, skipAll: false }
  }
  if (/^\[\.\.\..+\]$/.test(segment)) {
    if (catchAll === 'skip')
      return { value: '', skipAll: true }
    return { value: `{${segment.slice(4, -1)}}`, skipAll: false }
  }

  if (/^\[\[.+\]\]$/.test(segment))
    return { value: `{${segment.slice(2, -2)}}`, skipAll: false }
  if (/^\[.+\]$/.test(segment))
    return { value: `{${segment.slice(1, -1)}}`, skipAll: false }
  if (underscoreDynamic && /^_.+/.test(segment))
    return { value: `{${segment.slice(1)}}`, skipAll: false }

  return { value: segment, skipAll: false }
}
