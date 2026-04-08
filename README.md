# SEO-Audit-Remediation (SAR)

A unified SEO engineering baseline across repositories, currently maintaining the latest version (v1.0).

## Objectives

- **Unified Rules**: A single set of rules covering all page types.
- **Executable**: Rules can be automatically verified by scripts to produce reports.
- **Sustainable**: Failure results can automatically generate inputs for remediation suggestions.

## Directory Structure

- `standards/`: SEO engineering standards (v1.0 only).
- `rulemaps/v1.0/`: Machine-readable rule mappings (YAML/JSON).
- `frameworks/`: Implementation reference documentation and examples.
- `core/`: URL-first SEO auditing source code (`discover`/`generate`/`audit`).
- `skills/seo-audit/scripts/`: Bundled CLI runtime artifacts.

## Architectural Boundaries

1.  **`standards/` (Rule Definition Layer)**
    - **Responsibility**: Define `MUST`/`SHOULD` requirements, issue levels, and release gate thresholds.
    - **Prohibited**: Do not include specific business implementation code.

2.  **`rulemaps/` (Rule Mapping Layer)**
    - **Responsibility**: Structure Rule IDs into machine-readable configurations.
    - **Prohibited**: Do not include business logic or page templates.

3.  **`frameworks/` (Implementation Reference Layer)**
    - **Responsibility**: Provide reusable implementation examples and map them to the unified SEO input contract.
    - **Prohibited**: Do not rewrite rule definitions.

4.  **`core/` + `skills/seo-audit/scripts/` (Execution Layer)**
    - **Responsibility**: Execute `discover`/`generate`/`audit` and output structured results.
    - **Prohibited**: Do not couple with specific project business logic.

## Core Data Flows

1.  `discover`: Scan project routes and generate `routes.json`.
2.  `generate`: Expand route parameters and generate `urls.txt`.
3.  `audit`: Crawl pages and output `audit-report.json` and `action-plan.md` based on rules.

## Minimum Input Contract

- `url`
- `pageType`: `pdp | plp | brand | campaign | content | generic`
- `indexable`
- `title`
- `description`
- `canonical`
- `robots`
- `schema` (Optional, JSON-LD array)

## Usage Order

1.  Read `standards/SEO-Archive-Catalog-v1.0.md` (Archive Index).
2.  Read `standards/SEO-Archive-Spec-v1.0.md` (Archive Specification).
3.  Read `standards/SEO-Engineering-Standard-v1.0.md` (Execution Standard).
4.  Read `standards/SEO-Rule-Handbook-v1.0.md` (Full Rule Descriptions).
5.  Read `standards/SEO-Glossary-v1.0.md` (Unified Terminology).
6.  Read `standards/SEO-Release-Checklist-v1.0.md` (Pre-release One-Pager).
7.  Read `standards/SEO-Failure-Examples-by-PageType-v1.0.md` (Remediation Examples).
8.  Read `rulemaps/v1.0/README.md` and `rulemaps/v1.0/SEO-Rule-Interpretation-v1.0.md` (Evaluation Criteria).
9.  Read `frameworks/README.md`, then refer to `frameworks/<stack>/README.md`.
10. For URL-first (one command), run: `pnpm seo:audit --routes <routes.json> --origin <domain>` (Defaults to `.outputs/`).
11. To run in two steps:
    - First: `pnpm seo:generate --routes <routes.json> --origin <domain>`.
    - Then: `pnpm seo:audit --urls .outputs/<project>/urls.txt`.
12. See `core/README.md` for detailed parameters and examples.

## Quick Command

```bash
pnpm seo:audit --routes core/examples/routes.sample.json \
  --origin https://www.your-domain.com
```

## Engineering Quality Gate

```bash
pnpm seo:verify
```

This runs strict type checks and test suites for the core execution engine.
The same verification is enforced in CI for every push/PR.

## Current Default Version

- **Standard**: `v1.0`
- **Rule Mapping**: `rulemaps/v1.0/SEO-Rule-Map-v1.0.yaml`
- **Thresholds**: `P0 = 0` and `passRate >= 99.5%`

## Tool Entry (Initial Version)

- **URL-first Auditor**: `pnpm seo:audit`

## Open Source Files

- `LICENSE`
- `CONTRIBUTING.md`
- `CODE_OF_CONDUCT.md`
- `SECURITY.md`

Recommended starting point: Copy a configuration from `core/examples/`.
