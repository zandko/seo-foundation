# SEO Framework Standard v1.0

## 1. Scope

**Applies only to**:
- Nuxt (2/3/4)
- Next.js (12/13/14+)
- Egg

**Goal**: Unified SEO output across three frameworks without unifying framework syntax.

## 2. Unified Input Contract (Mandatory)

Every page must have the following fields before entering SEO logic:
- `url`
- `pageType`
- `indexable`
- `title`
- `description`
- `canonical`
- `robots`
- `schema`

## 3. Unified Output Goal (Mandatory)

The final HTML/head of the page must reflect:
- `<title>`
- `meta[name="description"]`
- `link[rel="canonical"]`
- `meta[name="robots"]`
- `script[type="application/ld+json"]` (when required by rules)

## 4. Standardized Integration Points

### Nuxt
- Standardized implementation in a composable (e.g., `usePageSeo`).
- Pages pass only business data and do not include SEO rule logic.
- Reference version differences: `frameworks/nuxt/examples/v2|v3|v4`.

### Next.js
- Standardized implementation in an SEO constructor + `generateMetadata`.
- Pages consume only the construction results.
- Reference version differences: `frameworks/nextjs/examples/v12|v13|v14`.

### Egg
- Standardized implementation in `helper.renderSeo(input)`.
- Templates only render the results from the helper.
- Recommended example: `frameworks/egg/examples/v2/shared/seo-helper.example.js`.

## 5. Boundary of Differences

**Allowed Differences**:
- API names and function signatures.
- Head syntax and template syntax.

**Prohibited Differences**:
- Changes in field definitions.
- Changes in rule evaluation criteria.
- Pages bypassing the unified helper/composable.

## 6. Release Criteria (Unified)

- `P0 = 0`
- `passRate >= 99.5%`

No waiver mechanism is adopted; releases must follow rule-based remediation.
