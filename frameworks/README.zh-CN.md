# 框架集成概览 (SEO) (Framework Integration Overview - SEO)

**核心关注点**: 本目录侧重于标准化——确保所有受支持的框架使用相同的 SEO 字段集和评估标准。

### 受支持的框架 (Supported Frameworks)
- `nuxt/`: Nuxt 2/3/4
- `nextjs/`: Next.js 12/13/14+
- `egg/`: Egg 模板渲染

### 统一字段 (强制性 - Unified Fields - Mandatory)
- `url`
- `pageType`
- `indexable` (可索引性)
- `title` (标题)
- `description` (描述)
- `canonical` (规范链接)
- `robots` (Robots 标签)
- `schema` (结构化数据)

### 统一约束 (强制性 - Unified Constraints - Mandatory)
1. 关键 SEO 标签必须通过 SSR/prerender 可见。
2. `canonical` 必须是绝对 URL，且不得包含追踪参数。
3. `indexable=true` 的页面必须满足 title/description/canonical/robots 约束。
4. 非 `generic` 且 `indexable=true` 的页面应输出 schema。
5. 新页面必须使用统一的 SEO 辅助函数/组合式函数 (helper/composable)；禁止在页面内分散编写规则逻辑。

### 允许的差异 (可接受 - Allowed Differences - Acceptable)
- 框架 API 名称的差异 (`useHead` / `generateMetadata` / `helper`)。
- head 注入语法的差异。
- schema 渲染细节的差异。

*差异仅允许存在于“实现形式”中，不得影响统一字段或统一规则结果。*

有关详细标准，请参阅: `frameworks/SEO-Framework-Standard-v1.0.zh-CN.md`

## 版本化示例 (Versioned Examples)
- Nuxt: `frameworks/nuxt/examples/v2|v3|v4/`
- Next.js: `frameworks/nextjs/examples/v12|v13|v14/`
- Egg: `frameworks/egg/examples/v2/`
- 每个版本均按电商页面类型划分: `pdp/plp/brand/campaign/content`。

**注意**:
- 示例仅作为“最佳实践”的参考，不作为直接复制使用的完整项目。
- 评估标准是统一的，不会随框架版本而改变。
