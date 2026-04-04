# Framework Integration Overview (SEO)

**Focus**: This directory focuses on standardization—ensuring all supported frameworks use the same set of SEO fields and evaluation criteria.

### Supported Frameworks
- `nuxt/`: Nuxt 2/3/4
- `nextjs/`: Next.js 12/13/14+
- `egg/`: Egg template rendering

### Unified Fields (Mandatory)
- `url`
- `pageType`
- `indexable`
- `title`
- `description`
- `canonical`
- `robots`
- `schema`

### Unified Constraints (Mandatory)
1. Critical SEO tags must be visible via SSR/prerender.
2. `canonical` must be an absolute URL and must not contain tracking parameters.
3. `indexable=true` pages must satisfy title/description/canonical/robots constraints.
4. Non-`generic` and `indexable=true` pages should output schema.
5. New pages must use a unified SEO helper/composable; scattering rule logic within pages is prohibited.

### Allowed Differences (Acceptable)
- Differences in framework API names (`useHead` / `generateMetadata` / `helper`).
- Differences in head injection syntax.
- Differences in schema rendering details.

*Differences are only permitted in "implementation form" and must not affect unified fields or unified rule outcomes.*

For detailed standards, see: `frameworks/SEO-Framework-Standard-v1.0.md`

## Versioned Examples
- Nuxt: `frameworks/nuxt/examples/v2|v3|v4/`
- Next.js: `frameworks/nextjs/examples/v12|v13|v14/`
- Egg: `frameworks/egg/examples/v2/`
- Each version is split by e-commerce page types: `pdp/plp/brand/campaign/content`.

**Note**:
- Examples serve as a reference for "best practices" and are not intended as full projects for copy-pasting.
- Evaluation criteria are unified and do not change with framework versions.
