export function toSeverityRank(severity: string): number {
  return severity === 'P0' ? 0 : 1
}
