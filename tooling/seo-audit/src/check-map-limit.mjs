export async function runWithConcurrencyMap(items, limit, worker) {
  const size = Math.max(1, Number(limit) || 1)
  const result = new Array(items.length)
  let cursor = 0

  const runners = Array.from({ length: Math.min(size, items.length) }).map(async () => {
    while (cursor < items.length) {
      const index = cursor
      cursor += 1
      result[index] = await worker(items[index], index)
    }
  })

  await Promise.all(runners)
  return result
}

