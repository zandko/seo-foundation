# SEO 文档归档规范 v1.0

## Document Control

| Field | Value |
| --- | --- |
| Document ID | SEO-ARCH-SPEC-v1.0 |
| Version | v1.0 |
| Status | 正式版 |
| Effective Date | 2026-04-03 |
| Last Updated | 2026-04-03 |
| Archive Class | SEO-Archive |
| Authority Level | Archive Policy |
| Approval Status | Approved for Archive |

## Revision History

| Version | Date | Change Type | Notes |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | Initial | 正式归档版本 |

用途：定义 SEO 基建文档的归档结构、优先级与版本冻结规则。

## 1. 归档目标

- 保证同一版本的标准、规则、示例、清单可追溯且一致。
- 保证任何读取者在不依赖上下文的情况下可复现同一规则口径。
- 保证历史版本可并存，且不污染当前默认版本。

## 2. 归档层级（权威顺序）

1. L1：执行标准（标准约束与通过条件）
2. L2：规则手册（逐条规则定义）
3. L3：发布清单（发布前快速核对）
4. L4：失败示例库（错误与正确样例）
5. L5：机器规则映射（YAML/JSON）

规则冲突时，按层级优先级处理：`L1 > L2 > L3 > L4 > L5`。

## 3. v1.0 归档最小集合（必须齐全）

- `standards/SEO-Engineering-Standard-v1.0.md`
- `standards/SEO-Rule-Handbook-v1.0.md`
- `standards/SEO-Release-Checklist-v1.0.md`
- `standards/SEO-Failure-Examples-by-PageType-v1.0.md`
- `standards/SEO-Glossary-v1.0.md`
- `rulemaps/v1.0/SEO-Rule-Map-v1.0.yaml`
- `rulemaps/v1.0/SEO-Rule-Map-v1.0.json`

## 4. 命名与版本规则

- 文件名必须包含版本号后缀（如 `-v1.0`）。
- 标准文档与规则映射版本号必须一致。
- 仅一个默认版本可作为当前执行版本；旧版本只读归档。

## 5. 版本冻结规则

- 一旦对外宣贯为“正式版”，该版本视为冻结。
- 冻结后仅允许两类修改：
- 明确的勘误（错字、错误链接、格式错误）
- 不改变语义的表述优化
- 任何规则语义变化必须创建新版本（如 `v1.4`）。

## 6. 归档一致性检查项

- 规则 ID 在 L1/L2/L5 全量一致。
- 严重级别与 blocking 在 L1/L2/L5 一致。
- 发布门槛（`P0`、`passRate`）在 L1/L3 一致。
- `pageType -> schema` 映射在 L1/L2/L4 一致。

## 7. 归档入口

- 归档目录：`standards/SEO-Archive-Catalog-v1.0.md`
- 标准正文：`standards/SEO-Engineering-Standard-v1.0.md`
