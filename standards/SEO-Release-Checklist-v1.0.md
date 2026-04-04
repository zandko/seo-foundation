# SEO Pre-release Checklist v1.0 (One-Pager)

## Document Control

| Field | Value |
| --- | --- |
| Document ID | SEO-REL-CK-v1.0 |
| Version | v1.0 |
| Status | Official Version |
| Effective Date | 2026-04-03 |
| Last Updated | 2026-04-03 |
| Archive Class | SEO-Standards |
| Authority Level | L3 (Release Checklist) |
| Approval Status | Approved for Archive |

## Revision History

| Version | Date | Change Type | Notes |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | Initial | Official Archive Version |

**Goal**: Quickly determine if the "Minimum SEO Shippable Standard" is met before going live.

## 1. Hard Gate Criteria (Must Meet All)

- `P0 = 0`
- `passRate >= 99.5%`

## 2. Basic Page Fields (Required per Page)

- `url`: Absolute URL
- `pageType`: `pdp | plp | brand | campaign | content | generic`
- `indexable`: Boolean
- `title`: Non-empty
- `canonical`: Non-empty and absolute URL
- `robots`: No `index/noindex` conflict
- `description`: Must be non-empty when `indexable=true`

## 3. schema Requirements (Index Pages)

- schema is mandatory when `indexable=true` and `pageType!=generic`
- Each schema must include:
  - `@context`
  - `@type`
- `@context` must equal `https://schema.org`
- `pageType` should match schema types:
  - `pdp` -> `Product`
  - `plp` -> `CollectionPage + BreadcrumbList`
  - `brand` -> `WebPage + BreadcrumbList`
  - `campaign` -> `WebPage`
  - `content` -> `Article/BlogPosting + BreadcrumbList`

## 4. Rendering Requirements

- `renderMode=csr-only` is not allowed for outputting critical SEO tags.

## 5. canonical Special Checks

- Must not be a relative path.
- Must not contain tracking parameters: `utm_*`, `spm`, `from`.
- Must match the final URL after normalization.
- Number of canonical tags per page should be 0 or 1 (1 recommended).
- For pagination pages (with `page` parameter), canonical should retain the current page number parameter.

## 6. Indexability & Accessibility Checks

- Page status code must be `200`.
- `content-type` must be HTML (`text/html` or `application/xhtml+xml`).
- Index pages must not contain `noindex` in `meta robots` or `X-Robots-Tag`.
- Use of `meta refresh` is discouraged.
- Filter/sort parameter pages are recommended to be `noindex`, or have canonical converged to the parameter-free main address.

## 7. Social & Content Checks

- `og:title` and `og:description` should be complete.
- `twitter:card` should be complete.
- `wordCount` for index pages should be `>= 80`.
- The page should have one and only one H1.
- Missing image alt ratio should be `<= 20%`.
- Missing image dimensions ratio should be `<= 50%`.
- If both JSON-LD and microdata are output on the same page, type semantics should remain consistent.
- Response time should be `<= 1200ms` (lab proxy).
- Head blocking scripts should be 0.
- Redirection hops should be `<= 2`, and `https -> http` is prohibited.
- Index pages should use unified HTTPS and consistent main domain format (www or non-www).
- `robots.txt` and `sitemap.xml` should be accessible, and no site-wide blocking should exist.

## 8. Rapid Evaluation Order (Recommended)

1.  Check if all `P0` violations are cleared.
2.  Check if `passRate` meets the threshold.
3.  Check if schema-related `P1` violations are concentrated.
4.  Check if recurring violations are decreasing.

## 9. Common Failures -> Remediation Directions

- `SEO-CONTRACT-001`: Empty title -> Use unified template title fallback.
- `SEO-CONTRACT-002`: Empty canonical -> Use unified canonical generation function.
- `SEO-CONTRACT-003`: Empty description on index page -> Use description template fallback.
- `SEO-CONTRACT-004`: robots conflict -> Unify robots strategy.
- `SEO-CANONICAL-001`: canonical not an absolute URL -> Complete domain and protocol.
- `SEO-CANONICAL-003`: canonical inconsistent with final URL -> Unify canonical generation source.
- `SEO-CANONICAL-004`: Duplicate canonical -> Unify head output entry point.
- `SEO-CANONICAL-006`: Pagination page missing page number in canonical -> Retain current page parameter.
- `SEO-INDEX-001`: Status code not 200 -> Fix routing or redirection chain.
- `SEO-INDEX-002`: Content type not HTML -> Fix gateway/rendering output.
- `SEO-INDEX-003`: Index page is noindex -> Clean up meta/header instructions.
- `SEO-INDEX-004`: meta refresh -> Change to server-side redirection.
- `SEO-INDEX-005`: Unclear index strategy for filter pages -> Set noindex or converge canonical.
- `SEO-CWV-001/002/003`: Performance proxy risks -> Optimize response, script loading, and image dimensions.
- `SEO-REDIRECT-001/002`: Redirect chain issues -> Converge hops and remove protocol downgrade.
- `SEO-NORMALIZE-001/002/003`: Normalization conflicts -> Unify protocol and main domain with 301 convergence.
- `SEO-HOST-001~006`: Site basic signal anomalies -> Fix robots/sitemap and coverage.
- `SEO-SCHEMA-002`: Missing `@context/@type` -> Add mandatory validation to schema constructor.
- `SEO-SCHEMA-004`: context not schema.org -> Use fixed constants.
- `SEO-SCHEMA-006`: JSON-LD parse error -> Fix syntax and escaping.
- `SEO-SCHEMA-007`: Missing core JSON-LD fields -> Complete core fields based on pageType.
- `SEO-SCHEMA-008`: microdata missing itemtype -> Complete itemscope/itemtype.
- `SEO-SCHEMA-009`: JSON-LD and microdata type conflict -> Unify structured type mapping.
- `SEO-SOCIAL-001`: Missing OG -> Unify OG output logic.
- `SEO-SOCIAL-002`: Missing Twitter card -> Complete card configuration.
- `SEO-CONTENT-001`: Thin content -> Supplement main content.
- `SEO-CONTENT-002/003`: H1 anomalies -> Adjust to a single main heading.
- `SEO-MEDIA-001/002`: Missing image info -> Supplement alt and dimensions.
- `SEO-RENDER-001`: CSR only -> Change to SSR/prerender for outputting critical tags.
