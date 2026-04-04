import { defineConfig } from 'tsup'

export default defineConfig({
  entry: {
    audit: 'src/cli/audit.ts',
    generate: 'src/cli/generate.ts',
    discover: 'src/cli/discover.ts',
  },
  format: ['esm'],
  target: 'node20',
  outDir: 'dist',
  clean: true,
  sourcemap: true,
  minify: false,
  splitting: false,
  treeshake: false,
})
