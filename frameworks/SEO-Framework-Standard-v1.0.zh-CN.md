# SEO 框架标准 v1.0 (SEO Framework Standard v1.0)

## 1. 适用范围 (Scope)

**仅适用于**:
- Nuxt (2/3/4)
- Next.js (12/13/14+)
- Egg

**目标 (Goal)**: 在不统一框架语法的情况下，实现三个框架间统一的 SEO 输出。

## 2. 统一输入契约 (强制性 - Unified Input Contract - Mandatory)

每个页面在进入 SEO 逻辑之前必须具备以下字段:
- `url`
- `pageType`
- `indexable` (可索引性)
- `title` (标题)
- `description` (描述)
- `canonical` (规范链接)
- `robots` (Robots 标签)
- `schema` (结构化数据)

## 3. 统一输出目标 (强制性 - Unified Output Goal - Mandatory)

页面的最终 HTML/head 必须反映:
- `<title>`
- `meta[name="description"]`
- `link[rel="canonical"]`
- `meta[name="robots"]`
- `script[type="application/ld+json"]` (当规则要求时)

## 4. 标准化集成点 (Standardized Integration Points)

### Nuxt
- 在组合式函数 (composable，例如 `usePageSeo`) 中进行标准化实现。
- 页面仅传递业务数据，不包含 SEO 规则逻辑。
- 参考版本差异: `frameworks/nuxt/examples/v2|v3|v4`。

### Next.js
- 在 SEO 构造器 (SEO constructor) + `generateMetadata` 中进行标准化实现。
- 页面仅消费构造结果。
- 参考版本差异: `frameworks/nextjs/examples/v12|v13|v14`。

### Egg
- 在 `helper.renderSeo(input)` 中进行标准化实现。
- 模板仅渲染来自 helper 的结果。
- 推荐示例: `frameworks/egg/examples/v2/shared/seo-helper.example.js`。

## 5. 差异边界 (Boundary of Differences)

**允许的差异 (Allowed Differences)**:
- API 名称和函数签名。
- Head 语法和模板语法。

**禁止的差异 (Prohibited Differences)**:
- 字段定义的变更。
- 规则评估标准的变更。
- 页面绕过统一的辅助函数/组合式函数 (helper/composable)。

## 6. 发布标准 (统一 - Release Criteria - Unified)

- `P0 = 0`
- `passRate` (通过率) `>= 99.5%`

不采用豁免机制；发布必须遵循基于规则的修复。
