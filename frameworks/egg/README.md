# Egg 接入模块

统一标准基线：`frameworks/SEO-Framework-Standard-v1.0.md`

## 适用版本

- Egg 2.x（模板渲染场景，模式相对稳定）

## 标准化落点

- 统一在 `helper.renderSeo(input)`
- 模板只消费 helper 返回值，不直接拼接复杂逻辑
- 导出统一字段供审计流程消费

## 版本示例

- Egg 2 shared helper：`examples/v2/shared/seo-helper.example.js`
- Egg 2 shared template：`examples/v2/shared/template-head.example.njk`

电商页面模板：
- `examples/v2/pdp/page.controller.example.js`
- `examples/v2/plp/page.controller.example.js`
- `examples/v2/brand/page.controller.example.js`
- `examples/v2/campaign/page.controller.example.js`
- `examples/v2/content/page.controller.example.js`

## 最小约束

- 模板中禁止直接拼接 schema 字符串
- 索引页不能缺 `title/canonical/description`
- noindex 页面不得出现 index 指令
