---
name: seo-implementation
description: Use when implementing SEO features, generating JSON-LD schemas, or fixing specific audit rule violations in Next.js, Nuxt, or Egg.js projects.
---

# SEO Implementation

Standardize and verify SEO logic across multiple frameworks.

## When to Use

- When adding SEO components to Next.js, Nuxt, or Egg.js projects.
- When generating schema markup (JSON-LD) for PDP, PLP, or other page types.
- When fixing specific SEO rule violations identified by `seo-audit`.
- When you need to provide code snippets for SEO-compliant components.

## Core Reference Files

Consult these files for authoritative guidance:
- `frameworks/README.md`: Framework field mapping.
- `frameworks/SEO-Framework-Standard-v1.0.md`: Engineering standards.
- `standards/SEO-Rule-Handbook-v1.0.md`: Rationale and suggested fixes.

## Implementation Workflow

1.  **Framework Detection**: Identify the current framework and version.
2.  **Logic Application**: Use appropriate patterns for the framework:
    - **Next.js**: Use `generateMetadata` (v13/14+) or Page Router (v12).
    - **Nuxt**: Use `usePageSeo` or `useHead`.
    - **Egg**: Use standardized SEO helpers.
3.  **Verification**: After implementing, suggest running `seo-audit check` on the modified page to confirm compliance.

## Schema Types (JSON-LD)

Implement schemas based on `pageType`:
- **PDP**: `Product`
- **PLP**: `CollectionPage`, `BreadcrumbList`
- **Brand**: `WebPage`, `BreadcrumbList`, `Organization`
- **Content**: `Article`, `BlogPosting`
