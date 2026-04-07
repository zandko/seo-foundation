# Next.js 集成模块 (Next.js Integration Module)

**统一标准基线**: `frameworks/SEO-Framework-Standard-v1.0.zh-CN.md`

## 受支持的版本 (Supported Versions)
- Next 12 (Pages Router)
- Next 13 (App Router 引入，`generateMetadata`)
- Next 14+ (稳定的 App Router，推荐全面使用元数据 (metadata) + 服务端组件 (server components))

## 标准化集成点 (Standardized Integration Points)
- 在 `buildSeo` 中统一组装规则字段。
- 仅在集成 API 上存在版本差异，字段定义无差异。
- JSON-LD 通过 `script[type="application/ld+json"]` 统一输出。
- 在 App Router 场景下，优先使用服务端 `generateMetadata`。
- 站点域名由 `NEXT_PUBLIC_SITE_URL` / `SITE_URL` 统一提供。

## 版本示例 (Version Examples)
- Next 12: `examples/v12/shared/seo.pages-router.example.ts`
- Next 13: `examples/v13/shared/seo.server.example.ts`
- Next 14: `examples/v14/shared/seo.server.example.ts`

**电商页面模板 (每个版本均包含) (E-commerce Page Templates)**:
- `examples/<version>/pdp/page.example.tsx`
- `examples/<version>/plp/page.example.tsx`
- `examples/<version>/brand/page.example.tsx`
- `examples/<version>/campaign/page.example.tsx`
- `examples/<version>/content/page.example.tsx`

## 最小约束 (Minimum Constraints)
- `indexable=false` (不可索引) 的页面必须为 `noindex,nofollow`。
- `canonical` (规范链接) 必须是绝对 URL。
- 非 `generic` (通用) 且可索引的页面应包含 schema。
