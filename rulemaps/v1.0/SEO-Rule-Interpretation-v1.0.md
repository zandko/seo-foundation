# SEO Rule Interpretation v1.0（判定口径）

## 1. 目的

这份文档用于把 Rule ID 变成可直接执行的判定口径，避免“同一规则多种理解”。

包含四类信息：
- 触发条件（什么时候检查）
- 通过条件（怎样算通过）
- 边界说明（常见误判与例外）

## 2. 统一输入字段

必备字段：
- `url`
- `pageType`
- `indexable`
- `title`
- `canonical`
- `robots`

条件必备：
- 当 `indexable=true` 时：`description` 必须非空
- 当 `indexable=true` 且 `pageType!=generic` 时：应有 `schema`

治理辅助字段（用于渲染规则）：
- `renderMode`：`ssr | prerender | hybrid | csr-only`

## 3. pageType 与 schema 期望映射

| pageType | 期望 schema `@type` |
| --- | --- |
| `pdp` | `Product` |
| `plp` | `CollectionPage` + `BreadcrumbList` |
| `brand` | `WebPage` + `BreadcrumbList` |
| `campaign` | `WebPage` |
| `content` | `Article`/`BlogPosting` + `BreadcrumbList` |
| `generic` | 不强制 |

## 4. 规则逐条判定

### SEO-CONTRACT-001
- 触发条件：任意页面
- 通过条件：`title` 去空白后长度 > 0
- 边界说明：模板默认 title 允许，但空字符串和纯空白都不通过
- 常见失败：标题在 CSR 阶段才补齐

### SEO-CONTRACT-002
- 触发条件：任意页面
- 通过条件：`canonical` 非空
- 边界说明：非空不代表合法，绝对 URL 由 `SEO-CANONICAL-001` 继续约束
- 常见失败：未配置域名时 canonical 为空

### SEO-CONTRACT-003
- 触发条件：`indexable=true`
- 通过条件：`description` 去空白后长度 > 0
- 边界说明：`indexable=false` 页面不强制 description
- 常见失败：PLP/活动页仅模板占位，未落具体文案

### SEO-CONTRACT-004
- 触发条件：任意页面
- 通过条件：`robots` 不同时包含 `index` 与 `noindex`
- 边界说明：大小写不敏感；逗号分隔后再判定冲突
- 常见失败：拼接规则叠加导致 `index,noindex,follow`

### SEO-CONTRACT-005
- 触发条件：任意页面
- 通过条件：`pageType` 在枚举内（`pdp|plp|brand|campaign|content|generic`）
- 边界说明：新页面类型必须先入枚举，再上线
- 常见失败：业务自定义 `pageType=topic` 直接入参

### SEO-CANONICAL-001
- 触发条件：存在 canonical
- 通过条件：canonical 为 `http/https` 绝对 URL
- 边界说明：相对路径即使可访问也不通过
- 常见失败：`/product/123`、`//example.com/a`

### SEO-CANONICAL-002
- 触发条件：存在 canonical
- 通过条件：不包含 `utm_*`、`spm`、`from` 参数
- 边界说明：业务必要参数应体现在页面 URL 设计，不应落到 canonical
- 常见失败：`?utm_source=...` 直接透传到 canonical

### SEO-SCHEMA-001
- 触发条件：`indexable=true` 且 `pageType!=generic`
- 通过条件：`schema` 至少一条
- 边界说明：`generic` 页面不强制 schema
- 常见失败：仅在前端交互后注入 schema，首屏无结构化数据

### SEO-SCHEMA-002
- 触发条件：存在 schema
- 通过条件：每条 schema 都包含 `@context` 与 `@type`
- 边界说明：数组中任意一条缺字段都算失败
- 常见失败：只给 `@type`，漏 `@context`

### SEO-SCHEMA-004
- 触发条件：存在 schema
- 通过条件：`@context === "https://schema.org"`
- 边界说明：`http://schema.org` 不通过
- 常见失败：老模板沿用 `http` context

### SEO-SCHEMA-005
- 触发条件：`indexable=true` 且存在 schema
- 通过条件：schema `@type` 覆盖 pageType 期望映射
- 边界说明：允许附加更多类型，但核心类型不能缺
- 常见失败：PLP 缺 `BreadcrumbList`；content 缺 `Article/BlogPosting`

### SEO-RENDER-001
- 触发条件：提供 `renderMode`
- 通过条件：`renderMode != "csr-only"`
- 边界说明：关键 SEO 标签必须 SSR/prerender 可见
- 常见失败：HTML 首包无 title/meta/canonical，客户端再补

### SEO-GATE-001
- 触发条件：门禁汇总阶段
- 通过条件：有效 `P0=0`
- 边界说明：发布前必须清零有效 P0
- 常见失败：以原始明细替代有效汇总，导致判定偏差

### SEO-GATE-002
- 触发条件：门禁汇总阶段
- 通过条件：`passRate >= 99.5%`
- 边界说明：`passRate` 以页面维度计算；单页多违规仍记 1 个失败页
- 常见失败：只修高频规则但未修分散长尾，导致通过率仍不足

## 5. 常见边界误解（统一口径）

- “canonical 非空就行”：错误，还必须是绝对 URL 且无追踪参数
- “schema 有一条就行”：错误，仍需满足 `@context/@type` 与 pageType 类型匹配
- “页面可用 CSR 补 SEO 标签”：错误，关键标签必须 SSR/prerender 可见

## 6. 归档结论

`rulemaps/v1.0` 可作为当前 SEO 结构化体系的规则基线。  
后续新增规则时，需同步更新：
- `SEO-Rule-Map-v1.0.yaml`
- `SEO-Rule-Map-v1.0.json`
- 本文档（判定口径）
- `standards/SEO-Rule-Handbook-v1.0.md`（规则手册）
