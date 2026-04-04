# Egg Integration Module

**Unified Standard Baseline**: `frameworks/SEO-Framework-Standard-v1.0.md`

## Supported Versions
- Egg 2.x (Template rendering scenario, stable pattern)

## Standardized Integration Points
- Unified in `helper.renderSeo(input)`.
- Templates consume helper return values only; direct concatenation of complex logic is prohibited.
- Exports unified fields for consumption by the audit process.

## Version Examples
- Egg 2 shared helper: `examples/v2/shared/seo-helper.example.js`
- Egg 2 shared template: `examples/v2/shared/template-head.example.njk`

**E-commerce Page Templates**:
- `examples/v2/pdp/page.controller.example.js`
- `examples/v2/plp/page.controller.example.js`
- `examples/v2/brand/page.controller.example.js`
- `examples/v2/campaign/page.controller.example.js`
- `examples/v2/content/page.controller.example.js`

## Minimum Constraints
- Direct concatenation of schema strings in templates is prohibited.
- Index pages must not miss `title/canonical/description`.
- `noindex` pages must not contain `index` instructions.
