---
name: seo-audit
description: Enterprise-grade SEO Audit & Automated Remediation Toolkit (SAR). Use this to close the gap between finding and fixing SEO issues.
---

# SEO-Audit-Remediation

This skill provides a structured process for auditing project SEO and applying automated fixes using the SAR toolkit.
 It is NOT fully automatic; it requires user validation between stages to prevent scanning irrelevant or excessive URLs.

## Workflow & Constraints

### Stage 1: Route Discovery
- **Goal**: Analyze source code to find all static and dynamic routes.
- **Action**: Run the `discover` script.
- **Command**: `node scripts/discover.cjs --project-root <path> --origin <url> --output-root .outputs`
- **Mandatory User Intervention**: 
    - After discovery, you **MUST** ask the user to review `.outputs/routes.json`.
    - **Instructions for User**: "Please check the routes.json. You can manually add real IDs for dynamic parameters (e.g., replace :id with a real product ID) or delete routes you don't want to audit."
    - **DO NOT** proceed to the next stage until the user confirms the routes are ready.

### Stage 2: URL Generation
- **Goal**: Expand the route map into a flat list of testable URLs.
- **Prerequisite**: Stage 1 must be confirmed and `routes.json` must be present.
- **Action**: Run the `generate` script.
- **Command**: `node scripts/generate.cjs --routes .outputs/routes.json --origin <url> --output-root .outputs`
- **Output**: Produces `.outputs/urls.txt`.

### Stage 3: Audit & Remediation
- **Goal**: Perform the actual SEO scan and generate a remediation checklist.
- **Prerequisite**: Stage 2 must be completed and `urls.txt` must be present.
- **Action**: Run the `audit` script with AI remediation enabled.
- **Command**: `node scripts/audit.cjs --rules references/seo-rule-map.v1.0.json --urls .outputs/urls.txt --origin <url> --output-root .outputs --ai-remediation`
- **Completion**: Present the `Remediation Checklist` from `.outputs/action-plan.md` to the user and offer to apply fixes.

## Key Parameters

| Parameter | Purpose | Default |
| :--- | :--- | :--- |
| `--project-root` | Path to the source code to analyze. | Current Directory |
| `--origin` | The base URL for the audit (e.g., https://example.com). | http://localhost:3000 |
| `--output-root` | Where to save artifacts like routes.json and action-plan.md. | `.outputs` |
| `--ai-remediation` | Enable AI-powered custom fix suggestions. | Disabled |
| `--rules` | Path to the SEO rule map JSON. | `references/seo-rule-map.v1.0.json` |

## Best Practices

1. **Verify first**: Before starting, check if `.env` has the necessary AI API keys (OPENAI_API_KEY or QWEN_API_KEY) if `--ai-remediation` is intended.
2. **Incremental Fixes**: After generating the `Remediation Checklist`, tackle fixes one by one using the checklist as a guide.
3. **Re-Audit**: Once fixes are applied, re-run Stage 3 (`audit`) to verify the status.
