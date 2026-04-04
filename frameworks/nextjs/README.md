# Next.js Integration Module

**Unified Standard Baseline**: `frameworks/SEO-Framework-Standard-v1.0.md`

## Supported Versions
- Next 12 (Pages Router)
- Next 13 (App Router introduction, `generateMetadata`)
- Next 14+ (Stable App Router, recommended full usage of metadata + server components)

## Standardized Integration Points
- Unified in `buildSeo` for assembling rule fields.
- Version differences exist only in integration APIs, not in field definitions.
- JSON-LD is output uniformly via `script[type="application/ld+json"]`.
- In App Router scenarios, prefer using server-side `generateMetadata`.
- Site domain is provided uniformly by `NEXT_PUBLIC_SITE_URL` / `SITE_URL`.

## Version Examples
- Next 12: `examples/v12/shared/seo.pages-router.example.ts`
- Next 13: `examples/v13/shared/seo.server.example.ts`
- Next 14: `examples/v14/shared/seo.server.example.ts`

**E-commerce Page Templates (Included for each version)**:
- `examples/<version>/pdp/page.example.tsx`
- `examples/<version>/plp/page.example.tsx`
- `examples/<version>/brand/page.example.tsx`
- `examples/<version>/campaign/page.example.tsx`
- `examples/<version>/content/page.example.tsx`

## Minimum Constraints
- `indexable=false` pages must be `noindex,nofollow`.
- `canonical` must be an absolute URL.
- Non-`generic` and indexable pages should contain schema.
