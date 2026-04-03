# Nuxt 接入模块

统一标准基线：`frameworks/SEO-Framework-Standard-v1.0.md`

## 适用版本

- Nuxt 2（pages + `head()`）
- Nuxt 3（`useSeoMeta` / `useHead`）
- Nuxt 4（组合式 API 延续，建议统一 composable）

## 标准化落点

- 统一在 `usePageSeo` 这类 composable 或 helper 内聚规则
- 页面层只传业务字段，不拼 SEO 规则
- 最终必须输出统一字段：`url/pageType/indexable/title/description/canonical/robots/schema`
- Nuxt 3/4 建议优先 `useServerSeoMeta` + `useHead`

## 版本示例

- Nuxt 2：`examples/v2/shared/seoHead.example.js`
- Nuxt 3：`examples/v3/shared/usePageSeo.example.ts`
- Nuxt 4：`examples/v4/shared/usePageSeo.example.ts`

电商页面模板（每个版本均包含）：
- `examples/<version>/pdp/page.example.vue`
- `examples/<version>/plp/page.example.vue`
- `examples/<version>/brand/page.example.vue`
- `examples/<version>/campaign/page.example.vue`
- `examples/<version>/content/page.example.vue`

## 最小约束

- 索引页（`indexable=true`）不得缺 `title/description/canonical/robots`
- `canonical` 必须绝对 URL，且不带 `utm_*`/`spm`/`from`
- 非 `generic` 且可索引页应输出 schema
