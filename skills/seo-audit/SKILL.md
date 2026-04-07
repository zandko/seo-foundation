---
name: seo-audit
description: Use when performing comprehensive SEO audits on a project's source code or specific URLs to identify P0 and P1 compliance violations.
---

# SEO Audit

Automate the SEO Audit CLI to identify violations and accessibility issues in a project or set of URLs. This skill uses a self-contained CLI toolkit.

## When to Use

- When starting a new SEO audit on a codebase.
- When verifying if recent changes introduced SEO regressions.
- When you need a list of P0 (blocking) and P1 (recommended) SEO issues.
- When you have a single URL or multiple URLs to check for SEO compliance.

## Workflow

Follow the staged process to ensure dynamic routes are properly handled:

### 1. Discover (Source Code Analysis)
- **Action**: Discover potential routes from source code.
- **Command**: `node scripts/discover.cjs --project-root [projectPath] --origin [origin]`
- **Next Step**: Review `.outputs/routes.json` with the developer before proceeding.

### 2. Generate (URL Generation)
- **Action**: Convert refined routes into a flat list of URLs.
- **Command**: `node scripts/generate.cjs --routes .outputs/routes.json --origin [origin]`

### 3. Audit (Auditing & Reporting)
- **Action**: Audit the generated URLs and present findings.
- **Command**: `node scripts/audit.cjs --rules references/seo-rule-map.v1.0.json --urls [.outputs/urls.txt|URL] --origin [origin]`
- **Output**: Present all violations from `.outputs/action-plan.md`.

## Resources

- **Rule Map**: `references/seo-rule-map.v1.0.json` (The definitive source for audit logic)
- **Action Plan**: `.outputs/action-plan.md` (The generated remediation guide)
