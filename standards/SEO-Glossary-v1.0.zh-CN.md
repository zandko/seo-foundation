# SEO 术语表 v1.0 (SEO Glossary v1.0)

## 文档控制 (Document Control)

| 字段 (Field) | 值 (Value) |
| --- | --- |
| 文档 ID | SEO-GLOSSARY-v1.0 |
| 版本 | v1.0 |
| 状态 | 稳定 (Stable) |
| 生效日期 | 2026-04-03 |
| 最近更新 | 2026-04-03 |
| 归档类别 | SEO-Archive |
| 权限级别 | 参考 (Reference) |
| 审批状态 | 已批准归档 |

## 修订历史 (Revision History)

| 版本 | 日期 | 变更类型 | 备注 |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | 初始版本 | 正式归档版本 |

## 关键术语 (Key Terms)

### blocking Violation (阻塞性违规)

导致发布失败的违规项。通常对应于 `P0` 级别且规则设定为 `blocking=true` 的项。

### passRate (通过率)

通过率。定义为: `通过数量 / 已检查数量` (`passed / checked`)。

### P0 / P1 / P2 (优先级级别)

- `P0`: 阻塞级 (Blocking)
- `P1`: 非阻塞，但修复是强制性的
- `P2`: 未来迭代的优化项

### pageType (页面类型)

页面类型枚举: `pdp | plp | brand | campaign | content | generic`。

### indexable (可索引性)

页面是否允许被搜索引擎索引。`true` 表示可索引页面，`false` 表示不可索引页面。

### canonical (规范链接)

规范 URL。用于确定页面的主要索引地址；必须是绝对 URL。

### robots (Robots 标签)

索引指令字符串。不能同时存在冲突的 `index` 和 `noindex` 状态。

### schema (结构化数据)

JSON-LD 结构化数据，可以是对象或数组。每个 `schema` 的最小字段是 `@context` 和 `@type`。

### renderMode (渲染模式)

页面渲染模式。`csr-only` 代表仅客户端渲染，不符合关键 SEO 标签的可见性要求。

### baseline (基线)

趋势对比基线。通常是同一项目上一次报告的结果。

### recurringViolationRate (重复违规率)

重复违规率。当前活跃的违规项中，同样出现在基线中的比例。
