export type RouteParamSampleValue = string | number

const DEFAULT_ROUTE_PARAM_SAMPLES: RouteParamSampleValue[] = ['demo-a', 'demo-b']

export function sampleValuesForKey(key: string): RouteParamSampleValue[] {
  const normalizedKey = key.toLowerCase()
  if (normalizedKey.includes('page'))
    return [1, 2, 3]
  if (normalizedKey.includes('keyword') || normalizedKey === 'q' || normalizedKey.includes('query'))
    return ['demo', 'hot']
  if (normalizedKey.includes('slug'))
    return ['demo-a', 'demo-b']
  if (normalizedKey.includes('type'))
    return ['hot', 'new']
  if (normalizedKey.includes('lang'))
    return ['en', 'es']
  if (normalizedKey.includes('id'))
    return ['1001', '1002']
  return DEFAULT_ROUTE_PARAM_SAMPLES
}
