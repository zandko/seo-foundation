# SEO Glossary v1.0

## Document Control

| Field | Value |
| --- | --- |
| Document ID | SEO-GLOSSARY-v1.0 |
| Version | v1.0 |
| Status | Stable |
| Effective Date | 2026-04-03 |
| Last Updated | 2026-04-03 |
| Archive Class | SEO-Standards |
| Authority Level | Reference |
| Approval Status | Approved for Archive |

## Revision History

| Version | Date | Change Type | Notes |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | Initial | Official Archive Version |

## Key Terms

### blocking Violation

A violation that results in a release failure. Typically corresponds to `P0` where the rule has `blocking=true`.

### passRate

Pass Rate. Defined as: `passed / checked`.

### P0 / P1 / P2

- `P0`: Blocking
- `P1`: Non-blocking, but remediation is mandatory
- `P2`: Optimization items for future iterations

### pageType

Page type enumeration: `pdp | plp | brand | campaign | content | generic`.

### indexable

Whether the page is allowed to be indexed. `true` indicates an indexable page, `false` indicates a non-indexable page.

### canonical

Canonical URL. Used to determine the primary indexed address of the page; must be an absolute URL.

### robots

Index instruction string. Must not have conflicting `index` and `noindex` states.

### schema

JSON-LD structured data, which can be an object or an array. The minimum fields for each schema are `@context` and `@type`.

### renderMode

Page rendering mode. `csr-only` represents client-side rendering only, which does not meet the visibility requirements for critical SEO tags.

### baseline

Trend comparison baseline. Typically the results from the previous report of the same project.

### recurringViolationRate

Recurring Violation Rate. The proportion of currently active violations that also appeared in the baseline.
