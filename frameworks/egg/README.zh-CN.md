# Egg 集成模块 (Egg Integration Module)

**统一标准基线**: `frameworks/SEO-Framework-Standard-v1.0.zh-CN.md`

## 受支持的版本 (Supported Versions)
- Egg 2.x (模板渲染场景，稳定模式)

## 标准化集成点 (Standardized Integration Points)
- 在 `helper.renderSeo(input)` 中进行统一实现。
- 模板仅消费 helper 的返回值；禁止直接拼接复杂逻辑。
- 导出统一字段以供审计流程消费。

## 版本示例 (Version Examples)
- Egg 2 共享 helper: `examples/v2/shared/seo-helper.example.js`
- Egg 2 共享模板: `examples/v2/shared/template-head.example.njk`

**电商页面模板 (E-commerce Page Templates)**:
- `examples/v2/pdp/page.controller.example.js`
- `examples/v2/plp/page.controller.example.js`
- `examples/v2/brand/page.controller.example.js`
- `examples/v2/campaign/page.controller.example.js`
- `examples/v2/content/page.controller.example.js`

## 最小约束 (Minimum Constraints)
- 禁止在模板中直接拼接 schema 字符串。
- 索引页禁止缺失 `title/canonical/description`。
- `noindex` (不可索引) 页面禁止包含 `index` 指令。
