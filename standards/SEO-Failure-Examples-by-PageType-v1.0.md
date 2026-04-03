# SEO 规则失败示例库 v1.0（按页面类型）

## Document Control

| Field | Value |
| --- | --- |
| Document ID | SEO-FAIL-EX-v1.0 |
| Version | v1.0 |
| Status | 正式版 |
| Effective Date | 2026-04-03 |
| Last Updated | 2026-04-03 |
| Archive Class | SEO-Standards |
| Authority Level | L4（失败示例库） |
| Approval Status | Approved for Archive |

## Revision History

| Version | Date | Change Type | Notes |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | Initial | 正式归档版本 |

目标：给研发和评审一个“看样例就知道哪里错”的参考库。  
说明：以下示例聚焦最常见规则失败，字段为最小演示集。

## 示例适用边界

- 本文档示例用于规则理解与评审对齐，不等价于全部业务场景。
- 若示例与执行标准/规则手册冲突，以执行标准和规则手册为准。
- 示例中的文案和 URL 为演示数据，生产环境需替换为真实业务值。
- 示例 JSON 仅展示与规则相关字段，业务扩展字段可按项目自行增加。

## 1. `pdp`（商品详情页）

### 错误示例 A：canonical 非绝对 URL（`SEO-CANONICAL-001`）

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

### 错误示例 B：schema 缺 `@type`（`SEO-SCHEMA-002`）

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

### 正确示例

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

## 2. `plp`（列表页）

### 错误示例 A：索引页 description 为空（`SEO-CONTRACT-003`）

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

### 错误示例 B：缺少 `BreadcrumbList`（`SEO-SCHEMA-005`）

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

### 正确示例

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

## 3. `brand`（品牌页）

### 错误示例：`@context` 非 `https://schema.org`（`SEO-SCHEMA-004`）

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

### 正确示例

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

## 4. `campaign`（活动页）

### 错误示例：canonical 带追踪参数（`SEO-CANONICAL-002`）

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

### 正确示例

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

## 5. `content`（内容页）

### 错误示例：缺 `BlogPosting`（`SEO-SCHEMA-005`）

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

### 正确示例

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

## 6. `generic`（功能页）

### 错误示例：robots 冲突（`SEO-CONTRACT-004`）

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

### 正确示例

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

## 7. 渲染与模板接入类（跨页面类型）

### 错误示例 A：仅 CSR 注入 SEO 关键标签（`SEO-RENDER-001`）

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

### 正确示例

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
