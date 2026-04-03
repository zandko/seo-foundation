# SEO 规则手册 v1.0（完整说明）

## Document Control

| Field | Value |
| --- | --- |
| Document ID | SEO-RULE-HB-v1.0 |
| Version | v1.0 |
| Status | 正式版 |
| Effective Date | 2026-04-03 |
| Last Updated | 2026-04-03 |
| Archive Class | SEO-Standards |
| Authority Level | L2（规则手册） |
| Approval Status | Approved for Archive |

## Revision History

| Version | Date | Change Type | Notes |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | Initial | 正式归档版本 |

配套速读：
- 发布前必查清单：`standards/SEO-Release-Checklist-v1.0.md`
- 失败示例库：`standards/SEO-Failure-Examples-by-PageType-v1.0.md`
- 术语表：`standards/SEO-Glossary-v1.0.md`

## 1. 这份手册解决什么问题

这份文档只做一件事：把 SEO 规则写成“任何人都能统一理解和执行”的口径。  
每条规则都包含：
- 规则目标
- 触发条件
- 通过条件
- 失败样例
- 严重级别与是否阻断
- 修复方向

## 2. 判定口径（总则）

- 页面输入遵循统一字段：`url pageType indexable title description canonical robots schema`
- 规则严重级别：`P0` 阻断，`P1` 不阻断但必须修复闭环
- 发布通过条件（同时满足）：
- `blocking 违规 = 0`
- `passRate >= 99.5%`

## 3. 统一字段口径

- `url`：页面绝对 URL
- `pageType`：`pdp | plp | brand | campaign | content | generic`
- `indexable`：是否可索引（布尔值）
- `title`：页面标题
- `description`：页面描述
- `canonical`：规范 URL
- `robots`：索引指令
- `schema`：JSON-LD 对象或数组

## 4. pageType 与 schema 期望映射

- `pdp`：`Product`
- `plp`：`CollectionPage + BreadcrumbList`
- `brand`：`WebPage + BreadcrumbList`
- `campaign`：`WebPage`
- `content`：`Article/BlogPosting + BreadcrumbList`

## 5. 规则总览（速查）

| Rule ID | 名称 | Severity | Blocking |
| --- | --- | --- | --- |
| SEO-CONTRACT-001 | title 非空 | P0 | true |
| SEO-CONTRACT-002 | canonical 非空 | P0 | true |
| SEO-CONTRACT-003 | 索引页 description 非空 | P0 | true |
| SEO-CONTRACT-004 | robots 无冲突 | P0 | true |
| SEO-CONTRACT-005 | pageType 合法 | P0 | true |
| SEO-CANONICAL-001 | canonical 必须绝对 URL | P0 | true |
| SEO-CANONICAL-002 | canonical 不含追踪参数 | P1 | false |
| SEO-SCHEMA-001 | 索引页 schema 存在 | P1 | false |
| SEO-SCHEMA-002 | schema 包含 @context/@type | P0 | true |
| SEO-SCHEMA-004 | schema @context 必须 schema.org | P0 | true |
| SEO-SCHEMA-005 | schema 类型应匹配 pageType | P1 | false |
| SEO-RENDER-001 | SEO 标签不能仅 CSR 注入 | P0 | true |
| SEO-GATE-001 | P0 阻断 | P0 | true |
| SEO-GATE-002 | 通过率阈值 >= 99.5% | P0 | true |

## 6. 逐条规则说明（完整）

### SEO-CONTRACT-001

- 目标：确保页面有可读且可索引标题
- 触发：任意页面
- 通过条件：`title` 非空且去空白后长度 > 0
- 失败样例：`title=""`
- 严重级别：`P0`，阻断
- 修复方向：在模板统一输出 title，避免按页面临时拼接

### SEO-CONTRACT-002

- 目标：每页都声明 canonical
- 触发：任意页面
- 通过条件：`canonical` 非空
- 失败样例：`canonical=""`
- 严重级别：`P0`，阻断
- 修复方向：提供统一 canonical 生成函数

### SEO-CONTRACT-003

- 目标：索引页必须有描述信息
- 触发：`indexable=true`
- 通过条件：`description` 非空
- 失败样例：索引页 `description=""`
- 严重级别：`P0`，阻断
- 修复方向：模板层提供 description 兜底策略

### SEO-CONTRACT-004

- 目标：防止 robots 指令自相矛盾
- 触发：任意页面
- 通过条件：`robots` 不同时包含 `index` 与 `noindex`
- 失败样例：`robots="index,noindex,follow"`
- 严重级别：`P0`，阻断
- 修复方向：统一 robots 生成逻辑

### SEO-CONTRACT-005

- 目标：页面类型可识别且可治理
- 触发：任意页面
- 通过条件：`pageType` 在枚举集合内
- 失败样例：`pageType="unknown"`
- 严重级别：`P0`，阻断
- 修复方向：路由层和模板层统一 pageType 枚举

### SEO-CANONICAL-001

- 目标：canonical 必须可全局唯一定位
- 触发：有 canonical 的页面
- 通过条件：canonical 为绝对 URL（`http/https`）
- 失败样例：`canonical="/product/123"`
- 严重级别：`P0`，阻断
- 修复方向：统一补全域名与协议

### SEO-CANONICAL-002

- 目标：避免 canonical 带追踪参数污染索引
- 触发：有 canonical 的页面
- 通过条件：canonical 不含 `utm_*`、`spm`、`from`
- 失败样例：`...?utm_source=ad`
- 严重级别：`P1`，不阻断
- 修复方向：输出前做 canonical 参数清洗

### SEO-SCHEMA-001

- 目标：索引页具备结构化数据基础
- 触发：`indexable=true` 且 `pageType != generic`
- 通过条件：`schema` 至少一条
- 失败样例：`schema=[]`
- 严重级别：`P1`，不阻断
- 修复方向：模板默认输出基础 schema

### SEO-SCHEMA-002

- 目标：结构化数据最小结构完整
- 触发：存在 schema 的页面
- 通过条件：每条 schema 都有 `@context` 与 `@type`
- 失败样例：`{ "@type":"Product" }`
- 严重级别：`P0`，阻断
- 修复方向：schema 构造器强制最小字段

### SEO-SCHEMA-004

- 目标：schema 语义空间统一
- 触发：存在 schema 的页面
- 通过条件：`@context === "https://schema.org"`
- 失败样例：`"http://schema.org"` 或其他 context
- 严重级别：`P0`，阻断
- 修复方向：统一常量，不允许业务侧随意覆盖

### SEO-SCHEMA-005

- 目标：schema 类型与页面意图一致
- 触发：`indexable=true` 且存在 schema
- 通过条件：schema `@type` 包含该 pageType 的期望类型
- 失败样例：`pageType=pdp` 但 schema 没有 `Product`
- 严重级别：`P1`，不阻断
- 修复方向：按 pageType 绑定 schema 模板

### SEO-RENDER-001

- 目标：保证搜索引擎可见关键 SEO 标签
- 触发：页面声明 `renderMode`
- 通过条件：`renderMode != "csr-only"`
- 失败样例：仅 CSR 注入 title/meta/canonical
- 严重级别：`P0`，阻断
- 修复方向：改为 SSR 或 prerender 输出关键标签

### SEO-GATE-001

- 目标：阻断 P0 风险上线
- 触发：门禁汇总阶段
- 通过条件：有效 `P0 = 0`
- 失败样例：存在任意 P0
- 严重级别：`P0`，阻断
- 修复方向：先清零 P0，再考虑其他优化项

### SEO-GATE-002

- 目标：控制整体质量下限
- 触发：门禁汇总阶段
- 通过条件：`passRate >= 99.5%`
- 失败样例：`passRate=99.1%`
- 严重级别：`P0`，阻断
- 修复方向：集中清理重复违规规则

## 7. 人工评审建议清单

- 先看 `P0` 是否清零
- 再看 `passRate` 是否达标
- 再看高频 `P1` 是否集中在少数规则
- 最后看重复违规是否持续下降
