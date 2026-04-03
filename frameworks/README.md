# Frameworks 接入总览（SEO）

本目录只做标准化：三种框架用同一套 SEO 字段口径与判定口径。

当前支持框架：
- `nuxt/`：Nuxt 2/3/4
- `nextjs/`：Next.js 12/13/14+
- `egg/`：Egg 模板渲染

统一字段（强制）：
- `url`
- `pageType`
- `indexable`
- `title`
- `description`
- `canonical`
- `robots`
- `schema`

统一约束（强制）：
1. 关键 SEO 标签必须 SSR/prerender 可见
2. `canonical` 必须绝对 URL 且不带追踪参数
3. `indexable=true` 页面必须满足 title/description/canonical/robots 约束
4. 非 `generic` 且 `indexable=true` 页面应输出 schema
5. 新页面必须走统一 SEO helper/composable，不允许页面内散落规则逻辑

允许差异（可接受）：
- 框架 API 名称不同（`useHead` / `generateMetadata` / `helper`）
- head 注入语法不同
- schema 渲染细节不同

但差异只允许停留在“实现形式”，不允许影响统一字段和统一规则结果。

标准详情见：`frameworks/SEO-Framework-Standard-v1.0.md`

## 版本化示例

- Nuxt：`frameworks/nuxt/examples/v2|v3|v4/`
- Next.js：`frameworks/nextjs/examples/v12|v13|v14/`
- Egg：`frameworks/egg/examples/v2/`
- 每个版本均按电商页面类型拆分：`pdp/plp/brand/campaign/content`

说明：
- 示例是“最合理做法”的参考落地，不是可直接复制粘贴的完整项目。
- 规则口径统一，不随框架版本变化。
