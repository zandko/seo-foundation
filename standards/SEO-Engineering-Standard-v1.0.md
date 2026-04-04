# SEO Engineering Standard v1.0 (Execution Version)

## Document Control

| Field | Value |
| --- | --- |
| Document ID | SEO-STD-v1.0 |
| Version | v1.0 |
| Status | Official Version |
| Effective Date | 2026-04-03 |
| Last Updated | 2026-04-03 |
| Archive Class | SEO-Standards |
| Authority Level | L1 (Execution Standard) |
| Approval Status | Approved for Archive |

## Revision History

| Version | Date | Change Type | Notes |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | Initial | Official Archive Version |

Related Documentation:
- Pre-release Checklist: `standards/SEO-Release-Checklist-v1.0.md`
- Full Rule Handbook: `standards/SEO-Rule-Handbook-v1.0.md`
- Failure Example Library (by Page Type): `standards/SEO-Failure-Examples-by-PageType-v1.0.md`
- Glossary: `standards/SEO-Glossary-v1.0.md`

## 1. Goals & Outcome Metrics

This version focuses on three goals:
- Unified and executable rules.
- Automated validation of page SEO output.
- Rapid conversion of failure results into remediation actions.

Outcome Metrics (Recommended):
- Core Template Coverage (PDP/PLP/Brand/Campaign/Content) `>= 80%`
- Indexing rate increase relative to baseline `>= 20%`
- SEO source traffic increase relative to baseline `>= 15%`

## 2. Terminology & Levels

- `MUST`: Mandatory requirement.
- `SHOULD`: Recommended requirement.
- `MAY`: Optional.

Issue Levels:
- `P0`: Blocking.
- `P1`: Must be resolved within the current iteration.
- `P2`: Targeted for future iterations.

## 3. Legacy Code & New Development

Legacy Code Remediation (MUST):
1. Refactor by template, avoiding per-page patches.
2. Priority: `PDP > PLP > Brand > Campaign > Content`.
3. Regularly re-run `check` to continuously converge issues.

New Development Admission (MUST):
1. Declare `pageType` and `indexable`.
2. Integrate with the unified SEO helper.
3. Pass `check` after changes.

## 4. Page Contract (Hard Constraints)

Index Pages (MUST):
- `title` is non-empty.
- `description` is non-empty.
- `canonical` is non-empty and an absolute URL.
- `robots` has no `index/noindex` conflict.
- Non-`generic` pages must output schema.

Pages (MUST NOT):
- canonical contains tracking parameters (`utm_*`/`spm`/`from`).
- Use illegal `pageType`.
- Use CSR-only injection for critical SEO tags.

## 5. Schema Rules

- Every schema MUST contain `@context` and `@type`.
- `@context` MUST be `https://schema.org`.
- Page type and schema type SHOULD match:
  - `pdp` -> `Product`
  - `plp` -> `CollectionPage + BreadcrumbList`
  - `brand` -> `WebPage + BreadcrumbList`
  - `campaign` -> `WebPage`
  - `content` -> `Article/BlogPosting + BreadcrumbList`

## 6. Execution Requirements

Unified Validation:
- Use `pnpm seo:audit`.
- Use rule version `rulemaps/seo-rule-map.latest.json`.

Success Criteria (MUST meet both):
- `P0 = 0`
- `passRate >= 99.5%`

## 7. LLM Usage Boundaries

LLM MUST be used for:
- Converting failure reports into remediation suggestions.
- Generating meta/schema drafts for new pages (requires manual confirmation).

LLM MUST NOT be used for:
- Skipping `audit` to directly determine pass status.
- Fabricating business facts.
- Replacing manual acceptance.

## 8. Metrics (Weekly)

- `Number of P0s`
- `passRate`
- `Average Remediation Time`
- `LLM Suggestion Adoption Rate`
- `Recurring Violation Rate`

## 9. Rule IDs (v1.0)

- `SEO-CONTRACT-001`: title Non-empty
- `SEO-CONTRACT-002`: canonical Non-empty
- `SEO-CONTRACT-003`: Index Page description Non-empty
- `SEO-CONTRACT-004`: robots No Conflict
- `SEO-CONTRACT-005`: pageType Must Be Valid
- `SEO-CANONICAL-001`: canonical Must Be Absolute URL
- `SEO-CANONICAL-002`: canonical Must Not Contain Tracking Params
- `SEO-CANONICAL-003`: canonical Should Match Final URL
- `SEO-CANONICAL-004`: canonical Tag Must Be Unique
- `SEO-CANONICAL-005`: Parameter Page canonical Convergence Recommended
- `SEO-CANONICAL-006`: Pagination Page canonical Retains Page Param
- `SEO-INDEX-001`: Page Status Code Must Be 200
- `SEO-INDEX-002`: Page Content Type Must Be HTML
- `SEO-INDEX-003`: Index Page Must Not Be Blocked by noindex
- `SEO-INDEX-004`: meta refresh Discouraged
- `SEO-INDEX-005`: Filter/Sort Parameter Page Index Strategy
- `SEO-SCHEMA-001`: Index Page (Non-generic) Should Have schema
- `SEO-SCHEMA-002`: schema Must Contain @context/@type
- `SEO-SCHEMA-004`: schema @context Must Be schema.org
- `SEO-SCHEMA-005`: schema Type Should Match pageType
- `SEO-SCHEMA-006`: JSON-LD Must Be Parsable
- `SEO-SCHEMA-007`: JSON-LD Core Fields Complete
- `SEO-SCHEMA-008`: microdata itemscope/type Completeness
- `SEO-SCHEMA-009`: JSON-LD and microdata Type Consistency
- `SEO-SOCIAL-001`: OG Core Fields Complete
- `SEO-SOCIAL-002`: Twitter Card Complete
- `SEO-CONTENT-001`: Page Main Content Lower Limit
- `SEO-CONTENT-002`: Page Must Have H1
- `SEO-CONTENT-003`: H1 Should Be Unique
- `SEO-CONTENT-004`: title Should Not Be Duplicate
- `SEO-CONTENT-005`: description Should Not Be Duplicate
- `SEO-CONTENT-006`: Main Content Should Not Be Highly Duplicate
- `SEO-CONTENT-007`: Internal Link Target Health
- `SEO-MEDIA-001`: Image alt Coverage
- `SEO-MEDIA-002`: Image Dimension Information Complete
- `SEO-I18N-001`: Valid hreflang Language Code
- `SEO-I18N-002`: hreflang href Must Be Absolute URL
- `SEO-I18N-003`: hreflang Should Contain self Reference
- `SEO-I18N-004`: hreflang Consistent with canonical
- `SEO-CWV-001`: Response Time Proxy LCP Risk
- `SEO-CWV-002`: Head Blocking Script Proxy INP Risk
- `SEO-CWV-003`: Missing Image Dimensions Proxy CLS Risk
- `SEO-REDIRECT-001`: Redirection Hop Limit
- `SEO-REDIRECT-002`: Prohibit Protocol Downgrade Redirection
- `SEO-NORMALIZE-001`: Unified HTTPS for Index Pages
- `SEO-NORMALIZE-002`: Unified Main Domain Format
- `SEO-NORMALIZE-003`: Unified Protocol Version
- `SEO-HOST-001`: robots.txt Accessible
- `SEO-HOST-002`: sitemap Accessible
- `SEO-HOST-003`: robots Must Not Block Entire Site
- `SEO-HOST-004`: robots Should Not Block Static Resources
- `SEO-HOST-005`: Valid sitemap Structure
- `SEO-HOST-006`: sitemap Coverage Lower Limit
- `SEO-RENDER-001`: SEO Tags Not CSR-only Injected
- `SEO-GATE-001`: P0 Blocking
- `SEO-GATE-002`: Pass Rate Threshold >= 99.5%

Note:
- This document is a summary of execution standards.
- For detailed rule definitions, failure examples, and remediation paths, please refer to `SEO-Rule-Handbook-v1.0.md`.
