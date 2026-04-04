# Nuxt Integration Module

**Unified Standard Baseline**: `frameworks/SEO-Framework-Standard-v1.0.md`

## Supported Versions
- Nuxt 2 (pages + `head()`)
- Nuxt 3 (`useSeoMeta` / `useHead`)
- Nuxt 4 (Composition API continuation, recommended unified composable)

## Standardized Integration Points
- Rules are encapsulated within a unified composable like `usePageSeo` or a helper.
- Page layers pass only business fields and do not include SEO rule logic.
- Must eventually output unified fields: `url/pageType/indexable/title/description/canonical/robots/schema`.
- For Nuxt 3/4, prefer `useServerSeoMeta` + `useHead`.

## Version Examples
- Nuxt 2: `examples/v2/shared/seoHead.example.js`
- Nuxt 3: `examples/v3/shared/usePageSeo.example.ts`
- Nuxt 4: `examples/v4/shared/usePageSeo.example.ts`

**E-commerce Page Templates (Included for each version)**:
- `examples/<version>/pdp/page.example.vue`
- `examples/<version>/plp/page.example.vue`
- `examples/<version>/brand/page.example.vue`
- `examples/<version>/campaign/page.example.vue`
- `examples/<version>/content/page.example.vue`

## Minimum Constraints
- Index pages (`indexable=true`) must not miss `title/description/canonical/robots`.
- `canonical` must be an absolute URL and must not contain `utm_*`/`spm`/`from`.
- Non-`generic` and indexable pages should output schema.
