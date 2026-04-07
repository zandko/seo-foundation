# SEO 规则失败案例库 v1.0 (按页面类型) (SEO Rule Failure Example Library v1.0 - by Page Type)

## 文档控制 (Document Control)

| 字段 (Field) | 值 (Value) |
| --- | --- |
| 文档 ID | SEO-FAIL-EX-v1.0 |
| 版本 | v1.0 |
| 状态 | 正式版本 (Official Version) |
| 生效日期 | 2026-04-03 |
| 最近更新 | 2026-04-03 |
| 归档类别 | SEO-Standards |
| 权限级别 | L4 (失败示例库 - Failure Example Library) |
| 审批状态 | 已批准归档 |

## 修订历史 (Revision History)

| 版本 | 日期 | 变更类型 | 备注 |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | 初始版本 | 正式归档版本 |

**目标 (Goal)**: 为开发人员和审查人员提供一个参考库，“通过查看示例即可发现错误”。  
**注意 (Note)**: 以下示例重点展示最常见的规则失败；字段已简化为演示所需的最小值。

## 示例适用性 (Applicability of Examples)

- 这些示例仅用于理解规则和对齐审查标准；并非涵盖所有业务场景。
- 如果示例与执行标准 (Execution Standard) 或规则手册 (Rule Handbook) 发生冲突，以执行标准和规则手册为准。
- 示例中的文本和 URL 是演示数据；生产中应使用真实的业务值。
- JSON 示例仅显示与规则相关的字段；可以根据需要添加特定项目的业务扩展字段。

## 1. `pdp` (产品详情页 - Product Detail Page)

### 失败案例 A: canonical 不是绝对 URL (`SEO-CANONICAL-001`)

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

### 失败案例 B: schema 缺少 `@type` (`SEO-SCHEMA-002`)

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

### 正确案例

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

## 2. `plp` (列表页 - Listing Page)

### 失败案例 A: 索引页 description 为空 (`SEO-CONTRACT-003`)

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

### 失败案例 B: 缺失 `BreadcrumbList` (`SEO-SCHEMA-005`)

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

### 正确案例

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

## 3. `brand` (品牌页 - Brand Page)

### 失败案例: `@context` 不是 `https://schema.org` (`SEO-SCHEMA-004`)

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

### 正确案例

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

## 4. `campaign` (活动页 - Campaign Page)

### 失败案例: canonical 包含追踪参数 (`SEO-CANONICAL-002`)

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

### 正确案例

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

## 5. `content` (内容页 - Content Page)

### 失败案例: 缺失 `BlogPosting` (`SEO-SCHEMA-005`)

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

### 正确案例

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

## 6. `generic` (通用页 - Generic Page)

### 失败案例: robots 冲突 (`SEO-CONTRACT-004`)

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

### 正确案例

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

## 7. 渲染和模板集成 (跨页面类型) (Rendering and Template Integration - Cross-Page Type)

### 失败案例 A: 关键 SEO 标签仅通过 CSR 注入 (`SEO-RENDER-001`)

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

### 正确案例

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
