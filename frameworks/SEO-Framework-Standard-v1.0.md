# SEO Framework Standard v1.0

## 1. 范围

仅适用于：
- Nuxt（2/3/4）
- Next.js（12/13/14+）
- Egg

目标：三框架统一 SEO 产物，不统一框架语法。

## 2. 统一输入契约（必须）

每个页面在进入 SEO 逻辑前，必须具备以下字段：
- `url`
- `pageType`
- `indexable`
- `title`
- `description`
- `canonical`
- `robots`
- `schema`

## 3. 统一输出目标（必须）

页面最终 HTML/head 必须体现：
- `<title>`
- `meta[name="description"]`
- `link[rel="canonical"]`
- `meta[name="robots"]`
- `script[type="application/ld+json"]`（按规则需要时）

## 4. 标准化落点

### Nuxt
- 统一落在 composable（如 `usePageSeo`）
- 页面只传入业务数据，不拼 SEO 规则
- 版本差异参考 `frameworks/nuxt/examples/v2|v3|v4`

### Next.js
- 统一落在 SEO 构造函数 + `generateMetadata`
- 页面只消费构造结果
- 版本差异参考 `frameworks/nextjs/examples/v12|v13|v14`

### Egg
- 统一落在 `helper.renderSeo(input)`
- 模板只渲染 helper 结果
- 推荐示例：`frameworks/egg/examples/v2/shared/seo-helper.example.js`

## 5. 差异边界

允许差异：
- API 名称和函数签名
- head 写法与模板语法

禁止差异：
- 字段口径变化
- 规则判定口径变化
- 页面自行绕过统一 helper/composable

## 6. 发布口径（统一）

- `P0 = 0`
- `passRate >= 99.5%`

不采用豁免机制，统一按规则修复后发布。
