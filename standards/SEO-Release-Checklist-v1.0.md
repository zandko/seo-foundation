# SEO 发布前必查清单 v1.0（一页纸）

## Document Control

| Field | Value |
| --- | --- |
| Document ID | SEO-REL-CK-v1.0 |
| Version | v1.0 |
| Status | 正式版 |
| Effective Date | 2026-04-03 |
| Last Updated | 2026-04-03 |
| Archive Class | SEO-Standards |
| Authority Level | L3（发布清单） |
| Approval Status | Approved for Archive |

## Revision History

| Version | Date | Change Type | Notes |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | Initial | 正式归档版本 |

目标：上线前快速判断“是否满足 SEO 最低可发布标准”

## 1. 发布硬门槛（必须全部满足）

- `P0 = 0`
- `passRate >= 99.5%`

## 2. 页面基础字段（每页必查）

- `url`：绝对 URL
- `pageType`：`pdp | plp | brand | campaign | content | generic`
- `indexable`：布尔值
- `title`：非空
- `canonical`：非空且绝对 URL
- `robots`：无 `index/noindex` 冲突
- `description`：当 `indexable=true` 时必须非空

## 3. schema 必查（索引页）

- `indexable=true` 且 `pageType!=generic` 时，必须有 schema
- 每条 schema 必须包含：
- `@context`
- `@type`
- `@context` 必须等于 `https://schema.org`
- pageType 与 schema 类型应匹配：
- `pdp` -> `Product`
- `plp` -> `CollectionPage + BreadcrumbList`
- `brand` -> `WebPage + BreadcrumbList`
- `campaign` -> `WebPage`
- `content` -> `Article/BlogPosting + BreadcrumbList`

## 4. 渲染必查

- 不允许 `renderMode=csr-only` 输出关键 SEO 标签

## 5. canonical 专项检查

- 不能是相对路径
- 不能包含追踪参数：`utm_*`、`spm`、`from`

## 6. 快速判定顺序（建议）

1. 先看 P0 是否清零  
2. 再看 passRate 是否达标  
3. 再看 schema 相关 P1 是否集中  
4. 最后看重复违规是否下降

## 7. 常见失败 -> 直接修复方向

- `SEO-CONTRACT-001`：title 空 -> 统一模板 title 兜底
- `SEO-CONTRACT-002`：canonical 空 -> 统一 canonical 生成函数
- `SEO-CONTRACT-003`：索引页 description 空 -> description 模板兜底
- `SEO-CONTRACT-004`：robots 冲突 -> 统一 robots 策略
- `SEO-CANONICAL-001`：canonical 非绝对 URL -> 补全域名与协议
- `SEO-SCHEMA-002`：缺 `@context/@type` -> schema 构造器加必填校验
- `SEO-SCHEMA-004`：context 非 schema.org -> 固定常量
- `SEO-RENDER-001`：仅 CSR -> 改 SSR/prerender 输出关键标签
