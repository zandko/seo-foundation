# SEO Rule Failure Example Library v1.0 (by Page Type)

## Document Control

| Field | Value |
| --- | --- |
| Document ID | SEO-FAIL-EX-v1.0 |
| Version | v1.0 |
| Status | Official Version |
| Effective Date | 2026-04-03 |
| Last Updated | 2026-04-03 |
| Archive Class | SEO-Standards |
| Authority Level | L4 (Failure Example Library) |
| Approval Status | Approved for Archive |

## Revision History

| Version | Date | Change Type | Notes |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | Initial | Official Archive Version |

**Goal**: To provide developers and reviewers with a reference library where "seeing the example reveals the error."  
**Note**: The following examples focus on the most common rule failures; fields are reduced to the minimum required for demonstration.

## Applicability of Examples

- These examples are for rule understanding and review alignment; they are not exhaustive of all business scenarios.
- If an example conflicts with the Execution Standard or Rule Handbook, the Execution Standard and Rule Handbook take precedence.
- Copy and URLs in the examples are demonstration data; real business values should be used in production.
- JSON examples only show fields relevant to the rule; project-specific business extension fields can be added as needed.

## 1. `pdp` (Product Detail Page)

### Failure Example A: canonical is not an absolute URL (`SEO-CANONICAL-001`)

```json
{
  "url": "https://www.example.com/product/1001",
  "pageType": "pdp",
  "indexable": true,
  "title": "Demo Product",
  "description": "Demo description",
  "canonical": "/product/1001",
  "robots": "index,follow",
  "schema": [{ "@context": "https://schema.org", "@type": "Product" }]
}
```

### Failure Example B: schema is missing `@type` (`SEO-SCHEMA-002`)

```json
{
  "url": "https://www.example.com/product/1001",
  "pageType": "pdp",
  "indexable": true,
  "title": "Demo Product",
  "description": "Demo description",
  "canonical": "https://www.example.com/product/1001",
  "robots": "index,follow",
  "schema": [{ "@context": "https://schema.org" }]
}
```

### Correct Example

```json
{
  "url": "https://www.example.com/product/1001",
  "pageType": "pdp",
  "indexable": true,
  "title": "Demo Product",
  "description": "Demo description",
  "canonical": "https://www.example.com/product/1001",
  "robots": "index,follow",
  "schema": [{ "@context": "https://schema.org", "@type": "Product" }]
}
```

## 2. `plp` (Listing Page)

### Failure Example A: description is empty on indexable page (`SEO-CONTRACT-003`)

```json
{
  "url": "https://www.example.com/category/toys",
  "pageType": "plp",
  "indexable": true,
  "title": "Toys",
  "description": "",
  "canonical": "https://www.example.com/category/toys",
  "robots": "index,follow"
}
```

### Failure Example B: Missing `BreadcrumbList` (`SEO-SCHEMA-005`)

```json
{
  "url": "https://www.example.com/category/toys",
  "pageType": "plp",
  "indexable": true,
  "title": "Toys",
  "description": "Toy category",
  "canonical": "https://www.example.com/category/toys",
  "robots": "index,follow",
  "schema": [{ "@context": "https://schema.org", "@type": "CollectionPage" }]
}
```

### Correct Example

```json
{
  "url": "https://www.example.com/category/toys",
  "pageType": "plp",
  "indexable": true,
  "title": "Toys",
  "description": "Toy category",
  "canonical": "https://www.example.com/category/toys",
  "robots": "index,follow",
  "schema": [
    { "@context": "https://schema.org", "@type": "CollectionPage" },
    { "@context": "https://schema.org", "@type": "BreadcrumbList" }
  ]
}
```

## 3. `brand` (Brand Page)

### Failure Example: `@context` is not `https://schema.org` (`SEO-SCHEMA-004`)

```json
{
  "url": "https://www.example.com/brand/acme",
  "pageType": "brand",
  "indexable": true,
  "title": "ACME Brand",
  "description": "ACME official brand page",
  "canonical": "https://www.example.com/brand/acme",
  "robots": "index,follow",
  "schema": [
    { "@context": "http://schema.org", "@type": "WebPage" },
    { "@context": "https://schema.org", "@type": "BreadcrumbList" }
  ]
}
```

### Correct Example

```json
{
  "url": "https://www.example.com/brand/acme",
  "pageType": "brand",
  "indexable": true,
  "title": "ACME Brand",
  "description": "ACME official brand page",
  "canonical": "https://www.example.com/brand/acme",
  "robots": "index,follow",
  "schema": [
    { "@context": "https://schema.org", "@type": "WebPage" },
    { "@context": "https://schema.org", "@type": "BreadcrumbList" }
  ]
}
```

## 4. `campaign` (Campaign Page)

### Failure Example: canonical contains tracking parameters (`SEO-CANONICAL-002`)

```json
{
  "url": "https://www.example.com/campaign/summer",
  "pageType": "campaign",
  "indexable": true,
  "title": "Summer Campaign",
  "description": "Campaign detail",
  "canonical": "https://www.example.com/campaign/summer?utm_source=ad",
  "robots": "index,follow",
  "schema": [{ "@context": "https://schema.org", "@type": "WebPage" }]
}
```

### Correct Example

```json
{
  "url": "https://www.example.com/campaign/summer",
  "pageType": "campaign",
  "indexable": true,
  "title": "Summer Campaign",
  "description": "Campaign detail",
  "canonical": "https://www.example.com/campaign/summer",
  "robots": "index,follow",
  "schema": [{ "@context": "https://schema.org", "@type": "WebPage" }]
}
```

## 5. `content` (Content Page)

### Failure Example: Missing `BlogPosting` (`SEO-SCHEMA-005`)

```json
{
  "url": "https://www.example.com/blog/seo-guide",
  "pageType": "content",
  "indexable": true,
  "title": "SEO Guide",
  "description": "A practical SEO guide",
  "canonical": "https://www.example.com/blog/seo-guide",
  "robots": "index,follow",
  "schema": [
    { "@context": "https://schema.org", "@type": "Article" },
    { "@context": "https://schema.org", "@type": "BreadcrumbList" }
  ]
}
```

### Correct Example

```json
{
  "url": "https://www.example.com/blog/seo-guide",
  "pageType": "content",
  "indexable": true,
  "title": "SEO Guide",
  "description": "A practical SEO guide",
  "canonical": "https://www.example.com/blog/seo-guide",
  "robots": "index,follow",
  "schema": [
    { "@context": "https://schema.org", "@type": "Article" },
    { "@context": "https://schema.org", "@type": "BlogPosting" },
    { "@context": "https://schema.org", "@type": "BreadcrumbList" }
  ]
}
```

## 6. `generic` (Generic Page)

### Failure Example: robots conflict (`SEO-CONTRACT-004`)

```json
{
  "url": "https://www.example.com/login",
  "pageType": "generic",
  "indexable": false,
  "title": "Login",
  "description": "Account login page",
  "canonical": "https://www.example.com/login",
  "robots": "index,noindex,follow"
}
```

### Correct Example

```json
{
  "url": "https://www.example.com/login",
  "pageType": "generic",
  "indexable": false,
  "title": "Login",
  "description": "Account login page",
  "canonical": "https://www.example.com/login",
  "robots": "noindex,nofollow"
}
```

## 7. Rendering and Template Integration (Cross-Page Type)

### Failure Example A: CSR-only injection of critical SEO tags (`SEO-RENDER-001`)

```json
{
  "url": "https://www.example.com/product/1001",
  "pageType": "pdp",
  "indexable": true,
  "title": "Demo Product",
  "description": "Demo",
  "canonical": "https://www.example.com/product/1001",
  "robots": "index,follow",
  "renderMode": "csr-only"
}
```

### Correct Example

```json
{
  "url": "https://www.example.com/new-template",
  "pageType": "campaign",
  "indexable": true,
  "title": "New Template",
  "description": "New page",
  "canonical": "https://www.example.com/new-template",
  "robots": "index,follow",
  "renderMode": "ssr",
  "schema": [{ "@context": "https://schema.org", "@type": "WebPage" }]
}
```
