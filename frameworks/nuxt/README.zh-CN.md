# Nuxt 集成模块 (Nuxt Integration Module)

**统一标准基线**: `frameworks/SEO-Framework-Standard-v1.0.zh-CN.md`

## 受支持的版本 (Supported Versions)
- Nuxt 2 (pages + `head()`)
- Nuxt 3 (`useSeoMeta` / `useHead`)
- Nuxt 4 (组合式 API 延续，推荐使用统一的 composable)

## 标准化集成点 (Standardized Integration Points)
- 规则被封装在如 `usePageSeo` 的统一组合式函数 (composable) 或辅助函数 (helper) 中。
- 页面层仅传递业务字段，不包含 SEO 规则逻辑。
- 最终必须输出统一字段: `url/pageType/indexable/title/description/canonical/robots/schema`。
- 对于 Nuxt 3/4，优先使用 `useServerSeoMeta` + `useHead`。

## 版本示例 (Version Examples)
- Nuxt 2: `examples/v2/shared/seoHead.example.js`
- Nuxt 3: `examples/v3/shared/usePageSeo.example.ts`
- Nuxt 4: `examples/v4/shared/usePageSeo.example.ts`

**电商页面模板 (每个版本均包含) (E-commerce Page Templates)**:
- `examples/<version>/pdp/page.example.vue`
- `examples/<version>/plp/page.example.vue`
- `examples/<version>/brand/page.example.vue`
- `examples/<version>/campaign/page.example.vue`
- `examples/<version>/content/page.example.vue`

## 最小约束 (Minimum Constraints)
- 索引页 (`indexable=true`) 禁止缺失 `title/description/canonical/robots`。
- `canonical` (规范链接) 必须是绝对 URL，且不得包含 `utm_*`/`spm`/`from`。
- 非 `generic` (通用) 且可索引的页面应输出 schema。
