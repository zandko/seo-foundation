export function parseArgs(argv) {
  const args = {}
  for (let i = 0; i < argv.length; i += 1) {
    const key = argv[i]
    if (!key?.startsWith('--'))
      continue
    if (key === '--')
      continue
    const name = key.slice(2)
    const value = argv[i + 1]
    if (!value || value.startsWith('--')) {
      args[name] = true
      continue
    }
    args[name] = value
    i += 1
  }
  return args
}
