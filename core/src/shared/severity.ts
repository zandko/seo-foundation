export function toSeverityRank(severity: string): number {
  if (severity === 'P0')
    return 0
  if (severity === 'P1')
    return 1
  if (severity === 'P2')
    return 2
  return 3
}
