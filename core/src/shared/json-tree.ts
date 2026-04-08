import { asRecord } from './guards'

export type JsonObjectVisitor = (record: Record<string, unknown>) => void

export function visitJsonObjects(root: unknown, visitor: JsonObjectVisitor): void {
  const stack: unknown[] = [root]

  while (stack.length > 0) {
    const node = stack.pop()
    if (!node)
      continue

    if (Array.isArray(node)) {
      for (const item of node)
        stack.push(item)
      continue
    }

    const record = asRecord(node)
    if (!record)
      continue

    visitor(record)
    for (const value of Object.values(record))
      stack.push(value)
  }
}
