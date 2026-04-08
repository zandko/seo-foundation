# SEO Audit CLI

URL-first SEO auditing tool (developed in TypeScript, executed as Node.js JS artifacts after bundling).

## Commands

- `discover`: Scan project routes and generate `routes.json`.
- `generate`: Generate `urls.txt` based on `routes.json`.
- `audit`: Crawl URLs and generate audit results.

## Runtime Mechanism

- **Source**: `src/**/*.ts`
- **Type Constraints**: TypeScript `strict: true`
- **Bundler**: `tsup`
- **Run via**: `node ./dist/*.js`

## Directories

- `src/cli/*`: CLI entry (argument parsing + result output).
- `src/commands/*`: Command orchestration layer (discover/generate/audit).
- `src/route-sources/*`: Route discovery and URL generation.
- `src/output-artifacts/*`: Output directory and file path planning.
- `src/audit/*`: Page crawling, page modeling, and audit execution.
- `src/rule-engine/*`: Page-level and cross-page rule engine.
- `src/action-plan/*`: Remediation action plan (Markdown) rendering.
- `src/remediation-playbook/*`: Rule remediation playbook (steps, commands, acceptance).
- `src/reporting/*`: `audit-report.json` assembly.
- `src/host-audit/*`: robots/sitemap site basic checks.
- `src/html-extractor/*`: HTML SEO signal extraction.
- `src/shared/*`: Common types, utilities, and constants.
- `src/ai-remediation/*`: AI remediation suggestion generation.

Detailed Architecture: See `ARCHITECTURE.md`.

## Quick Start

```bash
pnpm -C seo-audit bundle
node ./seo-audit/dist/discover.js --project-root /abs/path/to/your-project --origin https://www.example.com
node ./seo-audit/dist/generate.js --routes .outputs/<project>/routes.json
node ./seo-audit/dist/audit.js --urls .outputs/<project>/urls.txt
```

One-step audit (without separate `generate` execution):

```bash
node ./seo-audit/dist/audit.js --routes seo-audit/examples/routes.sample.json --origin https://www.example.com
```

## Input Arguments

- `discover`
  - `--project-root`: Project root directory (Required).
  - `--origin`: Default origin (Optional).
  - `--output-root`: Output root directory, defaults to `.outputs`.
  - `--out`: Override default output file path.

- `generate`
  - `--routes`: Route configuration file (Required).
  - `--origin`: Override origin in route configuration (Optional).
  - `--max-urls`: Limit maximum number of generated URLs (Optional).
  - `--output-root`: Output root directory, defaults to `.outputs`.
  - `--out`: Override default output file path.

- `audit`
  - `--urls`: URL text file.
  - `--routes`: Route configuration file.
  - `--origin`: Complete domain for relative input paths (Optional).
  - `--rules`: Rule mapping file path (Optional, defaults to `rulemaps/seo-rule-map.latest.json`).
  - `--project`: Project name (Optional).
  - `--timeout-ms`: Crawl timeout (Optional).
  - `--concurrency`: Concurrency (Optional).
  - `--max-pages`: Maximum pages to check (Optional).
  - `--min-pass-rate`: Override default pass rate threshold (Optional).
  - `--user-agent`: Override default User-Agent (Optional).
  - `--skip-host-audit`: Skip robots/sitemap site basic checks (Optional).
  - `--fail-on-gate`: Return non-zero exit code on gate failure.
  - `--ai-remediation`: Enable AI generation of executable patches (Optional).
  - `--ai-model`: AI model name, defaults to `openai:gpt-4.1-mini`.
  - `--output-root`: Output root directory, defaults to `.outputs`.
  - `--out`: Override default output file path.

## Default Outputs

- `.outputs/<project>/routes.json`
- `.outputs/<project>/urls.txt`
- `.outputs/<project>/audit-report.json`
- `.outputs/<project>/action-plan.md`
- `dist/discover.js`
- `dist/generate.js`
- `dist/audit.js`

## Key Third-party Dependencies

- `mri`: CLI argument parsing.
- `zod`: Argument and data structure validation.
- `cheerio`: HTML parsing.
- `normalize-url`: URL normalization.
- `fast-glob`: Route file scanning.
- `fast-xml-parser`: sitemap XML parsing.
- `robots-parser`: robots rule parsing.
- `p-map`: Concurrent execution.
- `slugify`: Project key standardization.
- `url-template` / `path-to-regexp` / `fast-cartesian`: Route template and parameter expansion.
- `lodash-es`: Collection processing.
- `@babel/parser` + `@babel/traverse`: Egg route AST parsing.
- `mdast-util-to-markdown` + `mdast-util-gfm`: Markdown rendering.
- `langchain` / `@langchain/openai`: AI remediation suggestion generation.
