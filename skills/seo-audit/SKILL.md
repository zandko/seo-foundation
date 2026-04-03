---
name: seo-audit
description: Use when performing comprehensive SEO audits on a project's source code or specific URLs to identify P0 and P1 compliance violations.
---

# SEO Audit

Automate the SEO Audit CLI to identify violations and accessibility issues in a project or set of URLs.

## When to Use

- When starting a new SEO audit on a codebase.
- When verifying if recent changes introduced SEO regressions.
- When you need a list of P0 (blocking) and P1 (recommended) SEO issues.
- When you have a single URL or multiple URLs to check for SEO compliance.

## Workflow

Follow the staged process to ensure dynamic routes are properly handled:

### 1. Scan (Source Code Analysis)
- **Action**: Discover potential routes from source code.
- **Command**: `node scripts/run-seo-cli.cjs scan [projectPath] [origin]`
- **Next Step**: Review `.outputs/routes.json` with the developer before proceeding.

### 2. Build (URL Generation)
- **Action**: Convert refined routes into a flat list of URLs.
- **Command**: `node scripts/run-seo-cli.cjs build [projectPath] [origin]`

### 3. Check (Auditing & Reporting)
- **Action**: Audit the generated URLs and present findings.
- **Command**: `node scripts/run-seo-cli.cjs check [projectPath|URL] [origin]`
- **Output**: Present all violations from `.outputs/check-actions.md`.

## Contextual References

For detailed rule information and remediation steps:
- `standards/SEO-Rule-Handbook-v1.0.md`
- `standards/SEO-Failure-Examples-by-PageType-v1.0.md`
