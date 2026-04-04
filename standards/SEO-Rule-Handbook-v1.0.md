# SEO Rule Handbook v1.0 (Full Specification)

## Document Control

| Field | Value |
| --- | --- |
| Document ID | SEO-RULE-HB-v1.0 |
| Version | v1.0 |
| Status | Official Version |
| Effective Date | 2026-04-03 |
| Last Updated | 2026-04-03 |
| Archive Class | SEO-Standards |
| Authority Level | L2 (Rule Handbook) |
| Approval Status | Approved for Archive |

## Revision History

| Version | Date | Change Type | Notes |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | Initial | Official Archive Version |

Related Quick Reads:
- Pre-release Checklist: `standards/SEO-Release-Checklist-v1.0.md`
- Failure Example Library: `standards/SEO-Failure-Examples-by-PageType-v1.0.md`
- Glossary: `standards/SEO-Glossary-v1.0.md`

## 1. What Problems Does This Handbook Solve?

This document does one thing: it defines SEO rules as a "unified standard for everyone to understand and execute."  
Each rule includes:
- Goal
- Trigger
- Success Criteria
- Failure Example
- Severity and Blocking Status
- Remediation Path

## 2. Evaluation Criteria (General Principles)

- Page inputs follow unified fields: `url pageType indexable title description canonical robots schema`
- Severity levels: `P0` Blocking, `P1` Non-blocking but remediation is mandatory
- Release gate criteria (must meet both):
  - `blocking Violations = 0`
  - `passRate >= 99.5%`

## 3. Unified Field Definitions

- `url`: Absolute URL of the page
- `pageType`: `pdp | plp | brand | campaign | content | generic`
- `indexable`: Whether the page is indexable (Boolean)
- `title`: Page title
- `description`: Page description
- `canonical`: Canonical URL
- `robots`: Indexing instructions
- `schema`: JSON-LD object or array

## 4. Expected Mapping: pageType and schema

- `pdp`: `Product`
- `plp`: `CollectionPage + BreadcrumbList`
- `brand`: `WebPage + BreadcrumbList`
- `campaign`: `WebPage`
- `content`: `Article/BlogPosting + BreadcrumbList`

## 5. Rule Overview (Quick Reference)

| Rule ID | Name | Severity | Blocking |
| --- | --- | --- | --- |
| SEO-CONTRACT-001 | title Non-empty | P0 | true |
| SEO-CONTRACT-002 | canonical Non-empty | P0 | true |
| SEO-CONTRACT-003 | Index Page description Non-empty | P0 | true |
| SEO-CONTRACT-004 | robots No Conflicts | P0 | true |
| SEO-CONTRACT-005 | Valid pageType | P0 | true |
| SEO-CANONICAL-001 | canonical Must Be Absolute URL | P0 | true |
| SEO-CANONICAL-002 | canonical Without Tracking Params | P1 | false |
| SEO-CANONICAL-003 | canonical Should Match Final URL | P1 | false |
| SEO-CANONICAL-004 | Unique canonical Tag | P1 | false |
| SEO-CANONICAL-005 | Parameter Page canonical Convergence | P1 | false |
| SEO-CANONICAL-006 | Pagination Page canonical Retains Page Param | P1 | false |
| SEO-INDEX-001 | Page Status Code Must Be 200 | P0 | true |
| SEO-INDEX-002 | Page Content Type Must Be HTML | P0 | true |
| SEO-INDEX-003 | Index Page Must Not Be Blocked by noindex | P0 | true |
| SEO-INDEX-004 | meta refresh Discouraged | P1 | false |
| SEO-INDEX-005 | Filter/Sort Parameter Page Index Strategy | P1 | false |
| SEO-SCHEMA-001 | Index Page schema Exists | P1 | false |
| SEO-SCHEMA-002 | schema Contains @context/@type | P0 | true |
| SEO-SCHEMA-004 | schema @context Must Be schema.org | P0 | true |
| SEO-SCHEMA-005 | schema Type Should Match pageType | P1 | false |
| SEO-SCHEMA-006 | JSON-LD Must Be Parsable | P1 | false |
| SEO-SCHEMA-007 | JSON-LD Core Fields Complete | P1 | false |
| SEO-SCHEMA-008 | microdata itemscope/type Completeness | P1 | false |
| SEO-SCHEMA-009 | JSON-LD and microdata Type Consistency | P1 | false |
| SEO-SOCIAL-001 | OG Core Fields Complete | P1 | false |
| SEO-SOCIAL-002 | Twitter Card Complete | P1 | false |
| SEO-CONTENT-001 | Page Main Content Lower Limit | P1 | false |
| SEO-CONTENT-002 | Page Must Have H1 | P1 | false |
| SEO-CONTENT-003 | H1 Should Be Unique | P1 | false |
| SEO-CONTENT-004 | title Should Not Be Duplicate | P1 | false |
| SEO-CONTENT-005 | description Should Not Be Duplicate | P1 | false |
| SEO-CONTENT-006 | Main Content Should Not Be Highly Duplicate | P1 | false |
| SEO-CONTENT-007 | Internal Link Target Health | P1 | false |
| SEO-MEDIA-001 | Image alt Coverage | P1 | false |
| SEO-MEDIA-002 | Image Dimensions Completeness | P1 | false |
| SEO-I18N-001 | Valid hreflang Language Code | P1 | false |
| SEO-I18N-002 | hreflang href Must Be Absolute URL | P1 | false |
| SEO-I18N-003 | hreflang Should Contain self Reference | P1 | false |
| SEO-I18N-004 | hreflang Consistent with canonical | P1 | false |
| SEO-CWV-001 | Response Time Proxy LCP Risk | P1 | false |
| SEO-CWV-002 | Head Blocking Script Proxy INP Risk | P1 | false |
| SEO-CWV-003 | Missing Image Dimensions Proxy CLS Risk | P1 | false |
| SEO-REDIRECT-001 | Redirection Hop Limit | P1 | false |
| SEO-REDIRECT-002 | Prohibit Protocol Downgrade Redirection | P1 | false |
| SEO-NORMALIZE-001 | Unified HTTPS for Index Pages | P1 | false |
| SEO-NORMALIZE-002 | Unified Main Domain Format | P1 | false |
| SEO-NORMALIZE-003 | Unified Protocol Version | P1 | false |
| SEO-HOST-001 | robots.txt Accessible | P1 | false |
| SEO-HOST-002 | sitemap Accessible | P1 | false |
| SEO-HOST-003 | robots Must Not Block Entire Site | P0 | true |
| SEO-HOST-004 | robots Should Not Block Static Resources | P1 | false |
| SEO-HOST-005 | Valid sitemap Structure | P1 | false |
| SEO-HOST-006 | sitemap Coverage Lower Limit | P1 | false |
| SEO-RENDER-001 | SEO Tags Not CSR-only Injected | P0 | true |
| SEO-GATE-001 | P0 Blocking | P0 | true |
| SEO-GATE-002 | Pass Rate Threshold >= 99.5% | P0 | true |

## 6. Detailed Rule Descriptions (Full)

### SEO-CONTRACT-001

- **Goal**: Ensure the page has a readable and indexable title.
- **Trigger**: Any page.
- **Success Criteria**: `title` is non-empty and has a length > 0 after trimming whitespace.
- **Failure Example**: `title=""`
- **Severity**: `P0`, Blocking.
- **Remediation Path**: Output title uniformly in templates to avoid per-page ad-hoc concatenation.

### SEO-CONTRACT-002

- **Goal**: Declare a canonical URL for every page.
- **Trigger**: Any page.
- **Success Criteria**: `canonical` is non-empty.
- **Failure Example**: `canonical=""`
- **Severity**: `P0`, Blocking.
- **Remediation Path**: Provide a unified canonical generation function.

### SEO-CONTRACT-003

- **Goal**: Indexable pages must have description information.
- **Trigger**: `indexable=true`.
- **Success Criteria**: `description` is non-empty.
- **Failure Example**: Indexable page with `description=""`.
- **Severity**: `P0`, Blocking.
- **Remediation Path**: Provide a description fallback strategy at the template level.

### SEO-CONTRACT-004

- **Goal**: Prevent contradictory robots instructions.
- **Trigger**: Any page.
- **Success Criteria**: `robots` does not contain both `index` and `noindex` simultaneously.
- **Failure Example**: `robots="index,noindex,follow"`
- **Severity**: `P0`, Blocking.
- **Remediation Path**: Unify robots generation logic.

### SEO-CONTRACT-005

- **Goal**: Page types are identifiable and manageable.
- **Trigger**: Any page.
- **Success Criteria**: `pageType` is within the enumerated set.
- **Failure Example**: `pageType="unknown"`
- **Severity**: `P0`, Blocking.
- **Remediation Path**: Unify pageType enumeration at both routing and template levels.

### SEO-CANONICAL-001

- **Goal**: canonical must be globally uniquely locatable.
- **Trigger**: Pages with canonical.
- **Success Criteria**: canonical is an absolute URL (`http/https`).
- **Failure Example**: `canonical="/product/123"`
- **Severity**: `P0`, Blocking.
- **Remediation Path**: Unify completion of domain and protocol.

### SEO-CANONICAL-002

- **Goal**: Avoid canonical with tracking parameters polluting the index.
- **Trigger**: Pages with canonical.
- **Success Criteria**: canonical does not contain `utm_*`, `spm`, `from`.
- **Failure Example**: `...?utm_source=ad`
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Perform canonical parameter cleaning before output.

### SEO-CANONICAL-003

- **Goal**: Ensure canonical points to the primary index address of the current page.
- **Trigger**: Both canonical and final URL are normalizable.
- **Success Criteria**: normalize(canonical) is consistent with normalize(finalUrl).
- **Failure Example**: canonical points to an old path or an incorrect site path.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Unify canonical generation logic to avoid multi-point template concatenation.

### SEO-CANONICAL-004

- **Goal**: Avoid canonical signal conflicts.
- **Trigger**: Page outputs canonical tag.
- **Success Criteria**: Number of canonical tags <= 1.
- **Failure Example**: Layout and page components repeat canonical output.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Unify head exit point and prohibit duplicate injection.

### SEO-CANONICAL-005

- **Goal**: Parameter pages should converge canonical to the main address.
- **Trigger**: `indexable=true` and existence of non-pagination query parameters.
- **Success Criteria**: canonical does not include query parameters.
- **Failure Example**: `canonical=https://site/list?color=red&page=2`
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Output a unified parameter-free main URL for parameter page canonical.

### SEO-CANONICAL-006

- **Goal**: Pagination pages should maintain page number semantics in canonical.
- **Trigger**: `indexable=true` with only pagination parameters and `page>1`.
- **Success Criteria**: canonical includes the current page number parameter.
- **Failure Example**: `/list?page=3` canonical points to `/list`.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Retain current page number parameter for pagination page canonical.

### SEO-INDEX-001

- **Goal**: Ensure the page can be stably crawled.
- **Trigger**: Any page.
- **Success Criteria**: HTTP status code is 200.
- **Failure Example**: 301/302 redirection chains, 404, 500.
- **Severity**: `P0`, Blocking.
- **Remediation Path**: Fix routing and redirection strategies to converge to the final 200 URL.

### SEO-INDEX-002

- **Goal**: Ensure the page is output in HTML format.
- **Trigger**: Any page.
- **Success Criteria**: content-type contains `text/html` or `application/xhtml+xml`.
- **Failure Example**: Returns JSON or plain text error page.
- **Severity**: `P0`, Blocking.
- **Remediation Path**: Fix content type output at gateway and rendering layers.

### SEO-INDEX-003

- **Goal**: Prevent indexable pages from being accidentally blocked by noindex.
- **Trigger**: `indexable=true`.
- **Success Criteria**: Neither `meta robots` nor `X-Robots-Tag` contains `noindex`.
- **Failure Example**: `noindex` exists in page head or response header.
- **Severity**: `P0`, Blocking.
- **Remediation Path**: Unify robots and response header strategies, configured based on environment allowlists.

### SEO-INDEX-004

- **Goal**: Avoid client-side refresh jumps affecting crawl stability.
- **Trigger**: Page contains `meta http-equiv=refresh`.
- **Success Criteria**: Do not use meta refresh.
- **Failure Example**: Redirecting via meta refresh after page load.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Use server-side 301/302 or application routing redirects instead.

### SEO-INDEX-005

- **Goal**: Control index bloating of filter/sort parameter pages.
- **Trigger**: `indexable=true` and existence of non-pagination query parameters.
- **Success Criteria**: Page is noindex, or canonical converges to the parameter-free main address.
- **Failure Example**: Filter page is indexable and canonical retains filter parameters.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Output noindex or converge canonical for filter pages.

### SEO-SCHEMA-001

- **Goal**: Indexable pages have basic structured data.
- **Trigger**: `indexable=true` and `pageType != generic`.
- **Success Criteria**: At least one `schema` exists.
- **Failure Example**: `schema=[]`.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Default template outputs basic schema.

### SEO-SCHEMA-002

- **Goal**: Basic structure of structured data is complete.
- **Trigger**: Pages with schema.
- **Success Criteria**: Every schema has `@context` and `@type`.
- **Failure Example**: `{ "@type":"Product" }`.
- **Severity**: `P0`, Blocking.
- **Remediation Path**: Schema constructor enforces minimum fields.

### SEO-SCHEMA-004

- **Goal**: Unified semantic space for schema.
- **Trigger**: Pages with schema.
- **Success Criteria**: `@context === "https://schema.org"`.
- **Failure Example**: `"http://schema.org"` or other contexts.
- **Severity**: `P0`, Blocking.
- **Remediation Path**: Use unified constants, prohibiting arbitrary business-side overrides.

### SEO-SCHEMA-005

- **Goal**: Schema type is consistent with page intent.
- **Trigger**: `indexable=true` and existence of schema.
- **Success Criteria**: Schema `@type` includes the expected type for that pageType.
- **Failure Example**: `pageType=pdp` but schema does not have `Product`.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Bind schema templates based on pageType.

### SEO-SCHEMA-006

- **Goal**: Ensure JSON-LD can be parsed and consumed.
- **Trigger**: JSON-LD script exists.
- **Success Criteria**: `jsonld_parse_error_count = 0`.
- **Failure Example**: JSON-LD syntax errors (commas, quotes, brackets).
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Fix JSON-LD syntax and add pre-build validation.

### SEO-SCHEMA-007

- **Goal**: Ensure completeness of core semantics in structured data.
- **Trigger**: `indexable=true` and existence of schema.
- **Success Criteria**: Primary entity covers core fields (e.g., `name/description/offers`).
- **Failure Example**: Product missing `offers.priceCurrency`.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Solidify schema template fields based on pageType.

### SEO-SCHEMA-008

- **Goal**: Ensure completeness of basic semantics in microdata.
- **Trigger**: `itemscope` exists.
- **Success Criteria**: itemscope nodes declare itemtype.
- **Failure Example**: Uses only itemscope/itemprop, missing itemtype.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Explicitly define itemtype for each itemscope.

### SEO-SCHEMA-009

- **Goal**: Avoid semantic conflicts between JSON-LD and microdata.
- **Trigger**: Both JSON-LD and microdata exist on the page.
- **Success Criteria**: At least one overlapping type signal exists between the two.
- **Failure Example**: JSON-LD outputs Product, microdata outputs Article.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Unify source of structured data output and type mapping.

### SEO-SOCIAL-001

- **Goal**: Improve consistency of social distribution snippets.
- **Trigger**: `indexable=true`.
- **Success Criteria**: `og:title` and `og:description` are non-empty.
- **Failure Example**: Only outputs title, no OG output.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Unify OG generation function.

### SEO-SOCIAL-002

- **Goal**: Improve Twitter card compatibility.
- **Trigger**: `indexable=true`.
- **Success Criteria**: `twitter:card` is non-empty.
- **Failure Example**: Missing `twitter:card`.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Default output to `summary_large_image` (or platform standard value).

### SEO-CONTENT-001

- **Goal**: Avoid thin content pages.
- **Trigger**: `indexable=true`.
- **Success Criteria**: `wordCount >= 80`.
- **Failure Example**: Body content almost empty, only shell content.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Supplement main information blocks.

### SEO-CONTENT-002

- **Goal**: Ensure page main title exists.
- **Trigger**: Any page.
- **Success Criteria**: `h1Count >= 1`.
- **Failure Example**: No H1.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Supplement H1 consistent with the page topic.

### SEO-CONTENT-003

- **Goal**: Avoid main title signal dispersion.
- **Trigger**: Any page.
- **Success Criteria**: `h1Count <= 1`.
- **Failure Example**: Multiple H1s co-exist.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Converge to a unique H1.

### SEO-MEDIA-001

- **Goal**: Improve image understandability.
- **Trigger**: `imageCount > 0`.
- **Success Criteria**: `imageMissingAltRatio <= 0.2`.
- **Failure Example**: Large number of images missing alt tags.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Batch supplement alt text.

### SEO-MEDIA-002

- **Goal**: Improve rendering stability.
- **Trigger**: `imageCount > 0`.
- **Success Criteria**: `imageMissingDimensionsRatio <= 0.5`.
- **Failure Example**: Large number of images missing width/height.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Output fixed dimensions or placeholder ratios.

### SEO-CONTENT-004

- **Goal**: Avoid title duplication causing decreased page distinctiveness.
- **Trigger**: Duplicate titles exist in the current check set.
- **Success Criteria**: title is unique within the check set.
- **Failure Example**: Multiple pages share the same title.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Introduce page differentiation variables into title templates.

### SEO-CONTENT-005

- **Goal**: Avoid description duplication.
- **Trigger**: Duplicate descriptions exist in the current check set.
- **Success Criteria**: description is unique within the check set.
- **Failure Example**: List page and detail page share the same description.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Generate description based on page semantics.

### SEO-CONTENT-006

- **Goal**: Reduce proportion of duplicate main content.
- **Trigger**: Main content fingerprint duplication in the current check set.
- **Success Criteria**: Main content fingerprint is unique within the check set.
- **Failure Example**: Large number of template shell pages with almost identical main content.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Supplement page-specific main content.

### SEO-CONTENT-007

- **Goal**: Ensure internal link usability.
- **Trigger**: Internal link targets of the page fall within the check set.
- **Success Criteria**: Target page status codes are healthy.
- **Failure Example**: Internal link points to a 404/crawl failed page.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Fix broken links or update redirection strategies.

### SEO-I18N-001

- **Goal**: Ensure valid hreflang syntax.
- **Trigger**: hreflang exists.
- **Success Criteria**: Language code complies with standards or is `x-default`.
- **Failure Example**: `hreflang="cn_en"`.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Unify hreflang language code format.

### SEO-I18N-002

- **Goal**: Ensure hreflang targets are locatable.
- **Trigger**: hreflang exists.
- **Success Criteria**: href is an absolute URL.
- **Failure Example**: `href="/en/product/1"`.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Output absolute URLs for hreflang.

### SEO-I18N-003

- **Goal**: Ensure complete self-referencing in hreflang.
- **Trigger**: hreflang exists.
- **Success Criteria**: hreflang set includes the current page URL.
- **Failure Example**: Missing self entry for the current language page.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Output a hreflang set containing self for each page.

### SEO-I18N-004

- **Goal**: Avoid conflicts between canonical and hreflang.
- **Trigger**: hreflang exists and canonical is comparable.
- **Success Criteria**: hreflang set covers the canonical URL.
- **Failure Example**: URL pointed to by canonical is not declared in hreflang.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Unify source of canonical and hreflang generation.

### SEO-CWV-001

- **Goal**: Rapidly identify performance risks for the first byte.
- **Trigger**: Page response time is available.
- **Success Criteria**: `responseTimeMs <= 1200`.
- **Failure Example**: Page response consistently > 1200ms.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Optimize first byte response, caching, and critical resource loading.

### SEO-CWV-002

- **Goal**: Reduce interaction risks caused by blocking scripts.
- **Trigger**: Head scripts are parsable.
- **Success Criteria**: `headBlockingScriptCount = 0`.
- **Failure Example**: Sync external link scripts exist in head.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Change scripts to defer/async/module to reduce first-screen blocking.

### SEO-CWV-003

- **Goal**: Reduce risks of layout shift.
- **Trigger**: `imageCount > 0`.
- **Success Criteria**: `imageMissingDimensionsRatio <= 0.2`.
- **Failure Example**: Large number of images missing width/height.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Supplement dimensions or placeholder ratios.

### SEO-REDIRECT-001

- **Goal**: Control depth of redirection chains.
- **Trigger**: Redirection chain exists.
- **Success Criteria**: `redirectCount <= 2`.
- **Failure Example**: Old link redirects multiple times before reaching the target page.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Converge historical redirection chains and reduce intermediate layers.

### SEO-REDIRECT-002

- **Goal**: Avoid protocol downgrade.
- **Trigger**: Redirection chain exists.
- **Success Criteria**: No `https -> http` occurs in the chain.
- **Failure Example**: https page redirects back to an http page.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Correct CDN/gateway redirection strategy and enforce https.

### SEO-NORMALIZE-001

- **Goal**: Unified protocol for index pages.
- **Trigger**: `indexable=true`.
- **Success Criteria**: Final URL protocol is `https`.
- **Failure Example**: Indexable pages still exposed as http.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Unify all site index entries to https.

### SEO-NORMALIZE-002

- **Goal**: Unified main domain format.
- **Trigger**: Mix of www and non-www exists for the same apex host.
- **Success Criteria**: Only one main domain format exists for the same site.
- **Failure Example**: Both www and root domain are indexable.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Unify main domain and accompany with 301 convergence.

### SEO-NORMALIZE-003

- **Goal**: Unified protocol version.
- **Trigger**: Both http and https versions exist for the same path.
- **Success Criteria**: Only one protocol version is retained for the same path.
- **Failure Example**: Both http/https versions of the same page return indexable content.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Unify canonical URL and redirection strategy.

### SEO-HOST-001

- **Goal**: Ensure robots.txt is accessible.
- **Trigger**: Site basic check during a single audit.
- **Success Criteria**: `/robots.txt` is accessible.
- **Failure Example**: robots returns 404 or times out.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Fix robots routing and release configuration.

### SEO-HOST-002

- **Goal**: Ensure sitemap is accessible.
- **Trigger**: Site basic check during a single audit.
- **Success Criteria**: sitemap URL is accessible.
- **Failure Example**: `/sitemap.xml` is inaccessible.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Publish sitemap or correct path.

### SEO-HOST-003

- **Goal**: Prevent site-wide blocking of crawling.
- **Trigger**: Site basic check during a single audit.
- **Success Criteria**: `User-agent:* + Disallow:/` does not appear.
- **Failure Example**: Production robots blocks the entire site.
- **Severity**: `P0`, Blocking.
- **Remediation Path**: Remove site-wide blocking configuration.

### SEO-HOST-004

- **Goal**: Avoid blocking critical static resources.
- **Trigger**: Site basic check during a single audit.
- **Success Criteria**: robots does not block `_next/_nuxt/static/assets/js/css`.
- **Failure Example**: robots blocks static resource directories.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Allow crawling of critical static resources.

### SEO-HOST-005

- **Goal**: Ensure sitemap structure is consumable.
- **Trigger**: sitemap is accessible.
- **Success Criteria**: sitemap is valid XML (urlset/sitemapindex).
- **Failure Example**: sitemap returns non-XML content.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Fix sitemap generator output.

### SEO-HOST-006

- **Goal**: Ensure sitemap covers critical URLs.
- **Trigger**: sitemap is accessible and check samples exist.
- **Success Criteria**: Coverage `>= 0.3`.
- **Failure Example**: Critical pages are not included in the sitemap.
- **Severity**: `P1`, Non-blocking.
- **Remediation Path**: Include critical indexable pages in the sitemap.

### SEO-RENDER-001

- **Goal**: Ensure search engines can see critical SEO tags.
- **Trigger**: Page declares `renderMode`.
- **Success Criteria**: `renderMode != "csr-only"`.
- **Failure Example**: Only CSR injecting title/meta/canonical.
- **Severity**: `P0`, Blocking.
- **Remediation Path**: Change to SSR or prerender for outputting critical tags.

### SEO-GATE-001

- **Goal**: Block P0 risks from going live.
- **Trigger**: Gate aggregation stage.
- **Success Criteria**: Active `P0 = 0`.
- **Failure Example**: Any P0 exists.
- **Severity**: `P0`, Blocking.
- **Remediation Path**: Clear P0s first before considering other optimizations.

### SEO-GATE-002

- **Goal**: Control overall quality lower limit.
- **Trigger**: Gate aggregation stage.
- **Success Criteria**: `passRate >= 99.5%`.
- **Failure Example**: `passRate=99.1%`.
- **Severity**: `P0`, Blocking.
- **Remediation Path**: Focus on clearing recurring violation rules.

## 7. Manual Review Checklist

- Check if all `P0` violations are cleared.
- Check if `passRate` meets the threshold.
- Check if high-frequency `P1` violations are concentrated in a few rules.
- Finally, check if recurring violations are continuously decreasing.
