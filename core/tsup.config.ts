import { defineConfig } from 'tsup'

export default defineConfig({
  entry: {
    audit: 'src/cli/audit.ts',
    generate: 'src/cli/generate.ts',
    discover: 'src/cli/discover.ts',
  },
  format: ['cjs'],
  outDir: '../skills/seo-audit/scripts',
  bundle: true,
  noExternal: [/.*/],
  clean: true,
  sourcemap: false,
  minify: false,
  splitting: false,
  treeshake: false,
  target: 'node20',
  outExtension() {
    return { js: '.cjs' }
  }
})
