# SEO 文档归档规范 v1.0 (SEO Document Archive Specification v1.0)

## 文档控制 (Document Control)

| 字段 (Field) | 值 (Value) |
| --- | --- |
| 文档 ID | SEO-ARCH-SPEC-v1.0 |
| 版本 | v1.0 |
| 状态 | 正式版本 (Official Version) |
| 生效日期 | 2026-04-03 |
| 最近更新 | 2026-04-03 |
| 归档类别 | SEO-Archive |
| 权限级别 | 归档策略 (Archive Policy) |
| 审批状态 | 已批准归档 |

## 修订历史 (Revision History)

| 版本 | 日期 | 变更类型 | 备注 |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | 初始版本 | 正式归档版本 |

**目的 (Purpose)**: 定义 SEO 基础设施文档的归档结构、优先级和版本冻结规则。

## 1. 归档目标 (Archive Objectives)

- 确保同一版本的标准、规则、示例和核查清单可追溯且一致。
- 确保任何读者都能在不依赖额外上下文的情况下复现相同的规则标准。
- 确保历史版本可以并存而不会污染当前的默认版本。

## 2. 归档层级 (权威顺序 - Archive Hierarchy)

1. **L1: 执行标准 (Execution Standard)** (标准约束和成功标准)
2. **L2: 规则手册 (Rule Handbook)** (详细规则定义)
3. **L3: 发布核查清单 (Release Checklist)** (发布前快速检查)
4. **L4: 失败示例库 (Failure Example Library)** (失败和正确示例)
5. **L5: 机器规则映射 (Machine Rule Mapping)** (YAML/JSON)

如果规则发生冲突，请按层级优先级处理: `L1 > L2 > L3 > L4 > L5`。

## 3. v1.0 最小归档集 (必须完整 - v1.0 Minimum Archive Set)

- `standards/SEO-Engineering-Standard-v1.0.zh-CN.md`
- `standards/SEO-Rule-Handbook-v1.0.zh-CN.md`
- `standards/SEO-Release-Checklist-v1.0.zh-CN.md`
- `standards/SEO-Failure-Examples-by-PageType-v1.0.zh-CN.md`
- `standards/SEO-Glossary-v1.0.zh-CN.md`
- `rulemaps/v1.0/SEO-Rule-Map-v1.0.yaml`
- `rulemaps/v1.0/SEO-Rule-Map-v1.0.json`

## 4. 命名和版本规则 (Naming & Versioning Rules)

- 文件名必须包含版本号后缀 (例如 `-v1.0`)。
- 标准文档和规则映射的版本号必须完全一致。
- 只能有一个默认版本作为当前的执行版本；旧版本为只读归档。

## 5. 版本冻结规则 (Version Freezing Rules)

- 一旦对外宣布为“正式版本 (Official Version)”，该版本即被视为冻结。
- 冻结后，仅允许进行两种类型的修改:
  - 明确的勘误 (拼写错误、断链、格式错误)。
  - 不改变语义的表达优化。
- 规则语义的任何变更都必须产生新版本 (例如 `v1.1`)。

## 6. 归档一致性核查清单 (Archive Consistency Checklist)

- 规则 ID 在 L1/L2/L5 中完全一致。
- 严重级别和阻塞状态在 L1/L2/L5 中保持一致。
- 发布阈值 (`P0`, `passRate`) 在 L1/L3 中保持一致。
- `pageType -> schema` 映射在 L1/L2/L4 中保持一致。

## 7. 归档入口 (Archive Entry Points)

- 归档目录: `standards/SEO-Archive-Catalog-v1.0.zh-CN.md`
- 标准主体: `standards/SEO-Engineering-Standard-v1.0.zh-CN.md`
