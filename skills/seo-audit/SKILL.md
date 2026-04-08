---
name: seo-audit
description: Enterprise-grade SEO Audit & Automated Remediation Toolkit (SAR). Use this to close the gap between finding and fixing SEO issues.
---

# SEO-Audit-Remediation

This skill provides a deterministic, stage-based workflow for SEO auditing with SAR.
It is NOT fully automatic; it requires user validation between stages to prevent scanning irrelevant or excessive URLs.

## Non-Negotiable Stage Contract

1. Always run in order: `discover -> generate -> audit`.
2. Never skip a stage unless the user explicitly provides the required previous artifact.
3. Never guess the next input path. Pass the exact artifact path from the previous stage.
4. If `--out` is used, the custom output path becomes the canonical path for the next stage.
5. File name is not a parser contract; the command arguments are. Still, keep defaults unless the user asks to override.

## Stage 0: Preflight

- Confirm `project-root` and `origin`.
- Prefer defaults:
  - output root: `.outputs`
  - rules: `references/seo-rule-map.v1.0.json`

## Stage 1: Route Discovery (`discover`)

- Goal: analyze source code and produce a route contract.
- Command:
  - `node scripts/discover.cjs --project-root <path> --origin <url> --output-root .outputs`
  - or with explicit output: `... --out <routes-path>`
- Expected artifact:
  - default: `.outputs/<project>/routes.json`
  - or custom `--out` path

Mandatory checkpoint:

- Stop after Stage 1 and ask the user to review `routes.json`.
- Required instruction to user:
  - verify dynamic params (replace placeholders with real IDs if needed),
  - delete routes they do not want audited.
- Do not continue until user confirms.

## Stage 2: URL Generation (`generate`)

- Prerequisite: confirmed `routes` artifact from Stage 1.
- Command:
  - `node scripts/generate.cjs --routes <routes-path> --origin <url> --output-root .outputs`
  - or with explicit output: `... --out <urls-path>`
- Expected artifact:
  - default: `.outputs/<project>/urls.txt`
  - or custom `--out` path

Format contract:

- URL list is line-delimited text (default name `urls.txt`).
- If renamed (for example `urls.json`), do not infer format from extension; still pass it via `--urls <path>` in Stage 3.

## Stage 3: Audit & Remediation (`audit`)

- Prerequisite: `urls` artifact from Stage 2 (or user-provided equivalent).
- Command:
  - `node scripts/audit.cjs --rules references/seo-rule-map.v1.0.json --urls <urls-path> --origin <url> --output-root .outputs`
- Expected artifacts:
  - `.outputs/<project>/audit-report.json`
  - `.outputs/<project>/action-plan.md`

Completion protocol:

- Summarize high-priority findings first (P0/P1 + blocking).
- Present remediation checklist from `action-plan.md`.
- If fixes are applied, suggest re-running Stage 3 for verification.

## Key Parameters

| Parameter | Purpose | Default |
| :--- | :--- | :--- |
| `--project-root` | Path to the source code to analyze. | Current Directory |
| `--origin` | The base URL for the audit (e.g., https://example.com). | http://localhost:3000 |
| `--output-root` | Where to save artifacts like routes.json and action-plan.md. | `.outputs` |
| `--rules` | Path to the SEO rule map JSON. | `references/seo-rule-map.v1.0.json` |
| `--out` | Explicit output path for current stage artifact. | Unset |

## Safety Rules

1. Never run `generate` without a reviewed routes artifact.
2. Never run `audit` with guessed URL file paths.
3. If user customizes output names/paths, echo the exact resolved paths before moving to next stage.
4. Keep the user in the loop at stage boundaries; this workflow is intentionally human-gated.
