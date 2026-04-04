# SEO Rule Interpretation v1.0 (Evaluation Criteria)

## 1. Purpose

This document is used to convert Rule IDs into directly executable evaluation criteria, avoiding "multiple interpretations of the same rule."

It contains four types of information:
- **Trigger Condition** (When to check)
- **Success Criteria** (What counts as a pass)
- **Boundary Definitions** (Common misjudgments and exceptions)

## 2. Unified Input Fields

**Mandatory Fields**:
- `url`
- `pageType`
- `indexable`
- `title`
- `canonical`
- `robots`
- `statusCode`
- `contentType`

**Conditionally Mandatory**:
- When `indexable=true`: `description` must be non-empty.
- When `indexable=true` and `pageType!=generic`: `schema` should be present.
- When performing index signal checks: Providing `xRobotsTag`, `canonicalCount`, and `jsonldParseErrorCount` is recommended.
- When structured data exists: Providing `jsonldTypes` and `microdataTypes` is recommended.
- When performing redirection and performance checks: Providing `redirectCount`, `redirectChain`, `responseTimeMs`, and `headBlockingScriptCount` is recommended.

**Governance Auxiliary Fields** (used for rendering rules):
- `renderMode`: `ssr | prerender | hybrid | csr-only`

## 3. Expected Mapping: pageType and schema

| pageType | Expected schema `@type` |
| --- | --- |
| `pdp` | `Product` |
| `plp` | `CollectionPage` + `BreadcrumbList` |
| `brand` | `WebPage` + `BreadcrumbList` |
| `campaign` | `WebPage` |
| `content` | `Article`/`BlogPosting` + `BreadcrumbList` |
| `generic` | Not mandatory |

## 4. Rule-by-Rule Evaluation

### SEO-CONTRACT-001
- **Trigger Condition**: Any page.
- **Success Criteria**: `title` length > 0 after trimming whitespace.
- **Boundary Definitions**: Template default titles are allowed, but empty strings and pure whitespace fail.
- **Common Failure**: Titles are only supplemented during the CSR phase.

### SEO-CONTRACT-002
- **Trigger Condition**: Any page.
- **Success Criteria**: `canonical` is non-empty.
- **Boundary Definitions**: Non-empty does not mean valid; absolute URLs are further constrained by `SEO-CANONICAL-001`.
- **Common Failure**: `canonical` is empty when the domain is not configured.

### SEO-CONTRACT-003
- **Trigger Condition**: `indexable=true`.
- **Success Criteria**: `description` length > 0 after trimming whitespace.
- **Boundary Definitions**: `description` is not mandatory for `indexable=false` pages.
- **Common Failure**: PLP/Campaign pages have only template placeholders without specific copy.

### SEO-CONTRACT-004
- **Trigger Condition**: Any page.
- **Success Criteria**: `robots` does not contain both `index` and `noindex` simultaneously.
- **Boundary Definitions**: Case-insensitive; conflicts are determined after comma-splitting.
- **Common Failure**: Rule stacking results in `index,noindex,follow`.

### SEO-CONTRACT-005
- **Trigger Condition**: Any page.
- **Success Criteria**: `pageType` is within the enumeration (`pdp|plp|brand|campaign|content|generic`).
- **Boundary Definitions**: New page types must be added to the enumeration before going live.
- **Common Failure**: Business custom `pageType=topic` is passed directly.

### SEO-CANONICAL-001
- **Trigger Condition**: canonical exists.
- **Success Criteria**: canonical is an `http/https` absolute URL.
- **Boundary Definitions**: Relative paths fail even if accessible.
- **Common Failure**: `/product/123`, `//example.com/a`.

### SEO-CANONICAL-002
- **Trigger Condition**: canonical exists.
- **Success Criteria**: Does not contain `utm_*`, `spm`, `from` parameters.
- **Boundary Definitions**: Business-necessary parameters should be reflected in the page URL design, not in the canonical.
- **Common Failure**: `?utm_source=...` is passed directly to the canonical.

### SEO-CANONICAL-003
- **Trigger Condition**: Both canonical and finalUrl are normalizable.
- **Success Criteria**: normalize(canonical) is consistent with normalize(finalUrl).
- **Boundary Definitions**: Should point to the same path after ignoring query and trailing `/`.
- **Common Failure**: canonical points to an old page path.

### SEO-CANONICAL-004
- **Trigger Condition**: canonical tag exists.
- **Success Criteria**: Number of canonical tags <= 1.
- **Boundary Definitions**: Duplicate canonicals are treated as signal conflicts.
- **Common Failure**: Layout and page both inject canonical.

### SEO-CANONICAL-005
- **Trigger Condition**: `indexable=true` and query parameters exist in URL.
- **Success Criteria**: canonical does not include query parameters.
- **Boundary Definitions**: Parameterized index pages are recommended to converge to the parameter-free main address.
- **Common Failure**: canonical passes through filter parameters directly.

### SEO-CANONICAL-006
- **Trigger Condition**: `indexable=true` with only pagination parameters and `page>1`.
- **Success Criteria**: canonical includes the current page number parameter.
- **Boundary Definitions**: Applies only to pure pagination parameter pages (no filter/sort parameters).
- **Common Failure**: canonicals for `?page=2/3` all point to the first page.

### SEO-INDEX-001
- **Trigger Condition**: Any page.
- **Success Criteria**: Status code must be `200`.
- **Boundary Definitions**: 3xx/4xx/5xx all fail.
- **Common Failure**: Unconverged redirection chains or error pages.

### SEO-INDEX-002
- **Trigger Condition**: Any page.
- **Success Criteria**: `content-type` contains HTML type.
- **Boundary Definitions**: JSON/plain text are not crawlable content for index pages.
- **Common Failure**: Gateway error pages return non-HTML content.

### SEO-INDEX-003
- **Trigger Condition**: `indexable=true`.
- **Success Criteria**: Neither `meta robots` nor `X-Robots-Tag` contains `noindex`.
- **Boundary Definitions**: Failure if `noindex` appears in either location.
- **Common Failure**: Response header incorrectly issues noindex.

### SEO-INDEX-004
- **Trigger Condition**: `meta http-equiv=refresh` detected.
- **Success Criteria**: Page does not use meta refresh.
- **Boundary Definitions**: Server-side redirection should be preferred.
- **Common Failure**: Residual refresh redirects in legacy templates.

### SEO-INDEX-005
- **Trigger Condition**: `indexable=true` and existence of non-pagination query parameters.
- **Success Criteria**: Page is noindex, or canonical converges to the parameter-free main address.
- **Boundary Definitions**: Used to control index bloating of filter/sort combination pages.
- **Common Failure**: Filter page is indexable and canonical retains filter parameters.

### SEO-SCHEMA-006
- **Trigger Condition**: JSON-LD script exists.
- **Success Criteria**: `jsonld_parse_error_count = 0`.
- **Boundary Definitions**: Any JSON-LD syntax error is treated as a failure.
- **Common Failure**: Illegal JSON caused by JSON-LD string concatenation.

### SEO-SCHEMA-007
- **Trigger Condition**: `indexable=true` and schema exists.
- **Success Criteria**: Primary entity covers core fields of the pageType.
- **Boundary Definitions**: Core fields should be output with business-interpretable values, not empty shells.
- **Common Failure**: Product missing `offers.priceCurrency`; Article missing `datePublished`.

### SEO-SCHEMA-008
- **Trigger Condition**: microdata `itemscope` exists.
- **Success Criteria**: Each itemscope node should declare an itemtype.
- **Boundary Definitions**: Missing itemtype reduces structured semantic interpretability.
- **Common Failure**: Writing only itemscope/itemprop without itemtype.

### SEO-SCHEMA-009
- **Trigger Condition**: Both JSON-LD and microdata exist on the page.
- **Success Criteria**: At least one overlapping type signal exists between the two.
- **Boundary Definitions**: Avoid outputting conflicting structured types on the same page.
- **Common Failure**: JSON-LD is Product, while microdata is Article.

### SEO-SOCIAL-001
- **Trigger Condition**: `indexable=true`.
- **Success Criteria**: `og:title` and `og:description` are non-empty.
- **Boundary Definitions**: Recommended to sync semantics with page title/description.
- **Common Failure**: Only basic meta, no og fields.

### SEO-SOCIAL-002
- **Trigger Condition**: `indexable=true`.
- **Success Criteria**: `twitter:card` is non-empty.
- **Boundary Definitions**: Recommended to be output along with OG information.
- **Common Failure**: Twitter card fields missing.

### SEO-CONTENT-001
- **Trigger Condition**: `indexable=true`.
- **Success Criteria**: `wordCount >= 80`.
- **Boundary Definitions**: Information volume threshold can be adjusted by business type.
- **Common Failure**: Weak body content, only template shell.

### SEO-CONTENT-002
- **Trigger Condition**: Any page.
- **Success Criteria**: `h1Count >= 1`.
- **Boundary Definitions**: At least one main heading.
- **Common Failure**: Missing H1.

### SEO-CONTENT-003
- **Trigger Condition**: Any page.
- **Success Criteria**: `h1Count <= 1`.
- **Boundary Definitions**: Multiple H1s disperse topic signals.
- **Common Failure**: Components repeat H1 output.

### SEO-CONTENT-004
- **Trigger Condition**: Duplicate titles exist in the current check set.
- **Success Criteria**: title is unique within the check set.
- **Boundary Definitions**: Duplicate titles decrease page distinctiveness.
- **Common Failure**: Template titles do not inject differentiation variables.

### SEO-CONTENT-005
- **Trigger Condition**: Duplicate descriptions exist in the current check set.
- **Success Criteria**: description is unique within the check set.
- **Boundary Definitions**: Duplicate descriptions decrease snippet quality.
- **Common Failure**: Multiple pages share the same description.

### SEO-CONTENT-006
- **Trigger Condition**: Main content fingerprint duplication in the current check set.
- **Success Criteria**: Main content fingerprint is unique within the check set.
- **Boundary Definitions**: High duplicate content weakens index quality.
- **Common Failure**: Template shell pages have almost identical main content.

### SEO-CONTENT-007
- **Trigger Condition**: Internal links exist on the page and targets are within the check set.
- **Success Criteria**: Target page status codes are healthy (non-4xx/5xx/crawl failed).
- **Boundary Definitions**: Links outside the check set are not included in this rule.
- **Common Failure**: Internal links point to 404 or crawl failed pages.

### SEO-MEDIA-001
- **Trigger Condition**: `imageCount > 0`.
- **Success Criteria**: `imageMissingAltRatio <= 0.2`.
- **Boundary Definitions**: Recommended alt coverage for critical images is 100%.
- **Common Failure**: Batch image alt tags are empty.

### SEO-MEDIA-002
- **Trigger Condition**: `imageCount > 0`.
- **Success Criteria**: `imageMissingDimensionsRatio <= 0.5`.
- **Boundary Definitions**: Missing dimensions affect rendering stability.
- **Common Failure**: Images do not output width/height.

### SEO-I18N-001
- **Trigger Condition**: hreflang exists.
- **Success Criteria**: hreflang language code is valid (includes `x-default`).
- **Boundary Definitions**: Language codes are recommended to comply with ISO standards.
- **Common Failure**: Illegal formats like `hreflang="cn_en"`.

### SEO-I18N-002
- **Trigger Condition**: hreflang exists.
- **Success Criteria**: hreflang href is an absolute URL.
- **Boundary Definitions**: Relative paths are not used as hreflang targets.
- **Common Failure**: `href="/en/product/1"`.

### SEO-I18N-003
- **Trigger Condition**: hreflang exists.
- **Success Criteria**: hreflang set includes the current page self URL.
- **Boundary Definitions**: Missing self weakens language version cross-verification.
- **Common Failure**: The current language page does not appear in the hreflang list.

### SEO-I18N-004
- **Trigger Condition**: hreflang exists and canonical is comparable.
- **Success Criteria**: hreflang set covers the canonical URL.
- **Boundary Definitions**: Inconsistency between canonical and hreflang triggers signal conflicts.
- **Common Failure**: address pointed to by canonical is not declared in hreflang.

### SEO-SCHEMA-001
- **Trigger Condition**: `indexable=true` and `pageType!=generic`.
- **Success Criteria**: At least one `schema` exists.
- **Boundary Definitions**: schema is not mandatory for `generic` pages.
- **Common Failure**: schema is only injected after frontend interaction; no structured data on first screen.

### SEO-SCHEMA-002
- **Trigger Condition**: schema exists.
- **Success Criteria**: Every schema contains `@context` and `@type`.
- **Boundary Definitions**: Failure if any entry in the array is missing fields.
- **Common Failure**: Providing only `@type` and omitting `@context`.

### SEO-SCHEMA-004
- **Trigger Condition**: schema exists.
- **Success Criteria**: `@context === "https://schema.org"`.
- **Boundary Definitions**: `http://schema.org` fails.
- **Common Failure**: Legacy templates continue to use `http` context.

### SEO-SCHEMA-005
- **Trigger Condition**: `indexable=true` and schema exists.
- **Success Criteria**: schema `@type` covers the expected mapping of the pageType.
- **Boundary Definitions**: Additional types are allowed, but core types must be present.
- **Common Failure**: PLP missing `BreadcrumbList`; content missing `Article/BlogPosting`.

### SEO-CWV-001
- **Trigger Condition**: Page response time is available.
- **Success Criteria**: `responseTimeMs <= 1200`.
- **Boundary Definitions**: Lab proxy metric; does not replace real CrUX.
- **Common Failure**: Slow first byte response causes delays in critical content appearing.

### SEO-CWV-002
- **Trigger Condition**: Head scripts are parsable.
- **Success Criteria**: `headBlockingScriptCount = 0`.
- **Boundary Definitions**: More blocking scripts result in slower interaction readiness.
- **Common Failure**: Sync scripts in head without defer/async/module.

### SEO-CWV-003
- **Trigger Condition**: `imageCount > 0`.
- **Success Criteria**: `imageMissingDimensionsRatio <= 0.2`.
- **Boundary Definitions**: Used to proxy CLS risk; complements media rules.
- **Common Failure**: Large number of images missing width/height.

### SEO-REDIRECT-001
- **Trigger Condition**: Redirection chain exists.
- **Success Criteria**: `redirectCount <= 2`.
- **Boundary Definitions**: More hops increase crawling and experience costs.
- **Common Failure**: Multi-level sequential redirects of historical URLs.

### SEO-REDIRECT-002
- **Trigger Condition**: Redirection chain exists.
- **Success Criteria**: Redirection chain does not contain `https -> http`.
- **Boundary Definitions**: Protocol downgrade affects security and normalization signals.
- **Common Failure**: Gateway misconfiguration leading to fallback to http.

### SEO-NORMALIZE-001
- **Trigger Condition**: `indexable=true`.
- **Success Criteria**: Final URL protocol is `https`.
- **Boundary Definitions**: Indexable pages recommended to converge uniformly to https.
- **Common Failure**: Indexable pages still return http.

### SEO-NORMALIZE-002
- **Trigger Condition**: Mix of www and non-www exists for the same apex host.
- **Success Criteria**: Only one main domain format is retained for the same site.
- **Boundary Definitions**: Avoid dispersing main domain authority.
- **Common Failure**: Mix of www and root domain are indexable.

### SEO-NORMALIZE-003
- **Trigger Condition**: Both http and https versions exist for the same path.
- **Success Criteria**: Only one protocol version is retained.
- **Boundary Definitions**: Avoid duplicate crawling and duplicate indexing.
- **Common Failure**: Both http/https are simultaneously accessible.

### SEO-HOST-001
- **Trigger Condition**: Site basic check during a single audit.
- **Success Criteria**: robots.txt is accessible.
- **Boundary Definitions**: Unreachable robots.txt affects crawl rule parsing.
- **Common Failure**: robots.txt 404 or timeout.

### SEO-HOST-002
- **Trigger Condition**: Site basic check during a single audit.
- **Success Criteria**: sitemap is accessible.
- **Boundary Definitions**: Unreachable sitemap affects URL discovery efficiency.
- **Common Failure**: sitemap.xml 404 or timeout.

### SEO-HOST-003
- **Trigger Condition**: Site basic check during a single audit.
- **Success Criteria**: `User-agent:* + Disallow:/` does not exist.
- **Boundary Definitions**: Site-wide blocking directly halts indexing.
- **Common Failure**: Production robots mistakenly configured with site-wide blocking.

### SEO-HOST-004
- **Trigger Condition**: Site basic check during a single audit.
- **Success Criteria**: robots does not block critical static directories.
- **Boundary Definitions**: Blocking static resources might affect rendering understanding.
- **Common Failure**: Disallow blocking `_next/_nuxt/static/assets`.

### SEO-HOST-005
- **Trigger Condition**: sitemap is accessible.
- **Success Criteria**: sitemap is valid XML (urlset/sitemapindex).
- **Boundary Definitions**: Illegal structure affects sitemap consumption.
- **Common Failure**: sitemap returns non-XML.

### SEO-HOST-006
- **Trigger Condition**: sitemap is accessible and check samples exist.
- **Success Criteria**: `sitemapCoverageRatio >= 0.3`.
- **Boundary Definitions**: Low coverage indicates critical pages are not included.
- **Common Failure**: Only the homepage enters the sitemap.

### SEO-RENDER-001
- **Trigger Condition**: `renderMode` is provided.
- **Success Criteria**: `renderMode != "csr-only"`.
- **Boundary Definitions**: Critical SEO tags must be visible via SSR/prerender.
- **Common Failure**: HTML first byte has no title/meta/canonical; supplemented later by the client.

### SEO-GATE-001
- **Trigger Condition**: Gate aggregation stage.
- **Success Criteria**: Active `P0=0`.
- **Boundary Definitions**: Active P0s must be cleared before release.
- **Common Failure**: Using raw details instead of effective summaries, leading to judgment bias.

### SEO-GATE-002
- **Trigger Condition**: Gate aggregation stage.
- **Success Criteria**: `passRate >= 99.5%`.
- **Boundary Definitions**: `passRate` is calculated per page; a single page with multiple violations still counts as 1 failed page.
- **Common Failure**: Fixing only high-frequency rules but failing to fix dispersed long-tail issues, resulting in insufficient pass rate.

## 5. Common Boundary Misunderstandings (Unified Standards)

- "Non-empty canonical is enough": **Incorrect**. It must also be an absolute URL and contain no tracking parameters.
- "One schema is enough": **Incorrect**. It must still satisfy `@context/@type` and match the pageType.
- "SEO tags can be supplemented with CSR": **Incorrect**. Critical tags must be visible via SSR/prerender.

## 6. Archive Conclusion

`rulemaps/v1.0` serves as the rule baseline for the current SEO structured system.
When adding new rules in the future, the following must be updated synchronously:
- `SEO-Rule-Map-v1.0.yaml`
- `SEO-Rule-Map-v1.0.json`
- This document (Evaluation Criteria)
- `standards/SEO-Rule-Handbook-v1.0.md` (Rule Handbook)
