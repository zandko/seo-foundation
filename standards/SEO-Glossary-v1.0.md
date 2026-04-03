# SEO 术语表 v1.0

## Document Control

| Field | Value |
| --- | --- |
| Document ID | SEO-GLOSSARY-v1.0 |
| Version | v1.0 |
| Status | 正式版 |
| Effective Date | 2026-04-03 |
| Last Updated | 2026-04-03 |
| Archive Class | SEO-Standards |
| Authority Level | Reference |
| Approval Status | Approved for Archive |

## Revision History

| Version | Date | Change Type | Notes |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | Initial | 正式归档版本 |

## 核心术语

### blocking 违规

会导致发布失败的违规项。通常对应 `P0` 且规则 `blocking=true`。

### passRate

通过率。定义为：`passed / checked`。

### P0 / P1 / P2

- `P0`：阻断
- `P1`：不阻断，但必须修复闭环
- `P2`：后续迭代优化项

### pageType

页面类型枚举：`pdp | plp | brand | campaign | content | generic`。

### indexable

是否允许索引。`true` 表示索引页，`false` 表示非索引页。

### canonical

规范 URL。用于确定页面主索引地址，必须为绝对 URL。

### robots

索引指令字符串。禁止出现 `index` 与 `noindex` 同时存在的冲突状态。

### schema

JSON-LD 结构化数据，可为对象或数组。每条 schema 最小字段为 `@context` 与 `@type`。

### renderMode

页面渲染模式。`csr-only` 代表仅客户端注入，不满足关键 SEO 标签可见性要求。

### baseline

趋势比较基线。通常为同项目上一轮报告结果。

### recurringViolationRate

重复违规率。当前有效违规中，与基线重复出现的违规占比。
