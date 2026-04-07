# SEO 归档目录 v1.0 (SEO Archive Catalog v1.0)

## 文档控制 (Document Control)

| 字段 (Field) | 值 (Value) |
| --- | --- |
| 文档 ID | SEO-ARCH-CAT-v1.0 |
| 版本 | v1.0 |
| 状态 | 正式版本 (Official Version) |
| 生效日期 | 2026-04-03 |
| 最近更新 | 2026-04-03 |
| 归档类别 | SEO-Archive |
| 权限级别 | 归档索引 (Archive Index) |
| 审批状态 | 已批准归档 |

## 修订历史 (Revision History)

| 版本 | 日期 | 变更类型 | 备注 |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | 初始版本 | 正式归档版本 |

**注意**: 此目录仅用于归档搜索目的，不定义新规则。

## 1. 归档列表 (标准层 - Standard Layer)

| 文档 ID | 级别 | 文件 | 职责 |
| --- | --- | --- | --- |
| SEO-STD-v1.0 | L1 | `standards/SEO-Engineering-Standard-v1.0.zh-CN.md` | 执行标准、成功标准 |
| SEO-RULE-HB-v1.0 | L2 | `standards/SEO-Rule-Handbook-v1.0.zh-CN.md` | 详细规则定义 |
| SEO-REL-CK-v1.0 | L3 | `standards/SEO-Release-Checklist-v1.0.zh-CN.md` | 发布前核查清单 |
| SEO-FAIL-EX-v1.0 | L4 | `standards/SEO-Failure-Examples-by-PageType-v1.0.zh-CN.md` | 失败和正确示例 |
| SEO-GLOSSARY-v1.0 | 支持 | `standards/SEO-Glossary-v1.0.zh-CN.md` | 术语表定义和统一术语 |
| SEO-ARCH-SPEC-v1.0 | 管理 | `standards/SEO-Archive-Spec-v1.0.zh-CN.md` | 归档规范 |

## 2. 归档列表 (规则映射层 - Rule Mapping Layer)

| 文档 ID | 级别 | 文件 | 职责 |
| --- | --- | --- | --- |
| SEO-RULEMAP-YAML-v1.0 | L5 | `rulemaps/v1.0/SEO-Rule-Map-v1.0.yaml` | 机器可读的规则定义 (YAML) |
| SEO-RULEMAP-JSON-v1.0 | L5 | `rulemaps/v1.0/SEO-Rule-Map-v1.0.json` | 机器可读的规则定义 (JSON, 单一事实来源) |

## 3. 当前默认执行版本 (Current Default Execution Version)

- 标准: `v1.0`
- 规则映射: `v1.0`
- 通过阈值: `P0=0` 且 `passRate>=99.5%`

## 4. 阅读顺序 (归档建议 - Reading Order)

1. `SEO-Archive-Spec-v1.0.zh-CN.md`
2. `SEO-Engineering-Standard-v1.0.zh-CN.md`
3. `SEO-Rule-Handbook-v1.0.zh-CN.md`
4. `SEO-Release-Checklist-v1.0.zh-CN.md`
5. `SEO-Failure-Examples-by-PageType-v1.0.zh-CN.md`
6. `SEO-Glossary-v1.0.zh-CN.md`
7. `SEO-Rule-Map-v1.0.yaml` + `SEO-Rule-Map-v1.0.json`
