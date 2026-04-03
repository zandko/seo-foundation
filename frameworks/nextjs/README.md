# Next.js 接入模块

统一标准基线：`frameworks/SEO-Framework-Standard-v1.0.md`

## 适用版本

- Next 12（Pages Router）
- Next 13（App Router 引入，`generateMetadata`）
- Next 14+（App Router 稳定期，推荐全量走 metadata + server component）

## 标准化落点

- 统一在 `buildSeo` 组装规则字段
- 版本差异只体现在接入 API，不体现在字段口径
- JSON-LD 统一通过 `script[type="application/ld+json"]` 输出
- App Router 场景优先使用服务端 `generateMetadata`
- 站点域名统一由 `NEXT_PUBLIC_SITE_URL`/`SITE_URL` 提供

## 版本示例

- Next 12：`examples/v12/shared/seo.pages-router.example.ts`
- Next 13：`examples/v13/shared/seo.server.example.ts`
- Next 14：`examples/v14/shared/seo.server.example.ts`

电商页面模板（每个版本均包含）：
- `examples/<version>/pdp/page.example.tsx`
- `examples/<version>/plp/page.example.tsx`
- `examples/<version>/brand/page.example.tsx`
- `examples/<version>/campaign/page.example.tsx`
- `examples/<version>/content/page.example.tsx`

## 最小约束

- `indexable=false` 页面必须 `noindex,nofollow`
- `canonical` 必须绝对 URL
- 非 `generic` 且可索引页应包含 schema
