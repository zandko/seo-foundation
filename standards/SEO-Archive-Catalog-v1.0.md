# SEO 归档目录 v1.0

## Document Control

| Field | Value |
| --- | --- |
| Document ID | SEO-ARCH-CAT-v1.0 |
| Version | v1.0 |
| Status | 正式版 |
| Effective Date | 2026-04-03 |
| Last Updated | 2026-04-03 |
| Archive Class | SEO-Archive |
| Authority Level | Archive Index |
| Approval Status | Approved for Archive |

## Revision History

| Version | Date | Change Type | Notes |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | Initial | 正式归档版本 |

说明：本目录用于归档检索，不定义新规则。

## 1. 归档清单（标准层）

| 文档ID | 层级 | 文件 | 职责 |
| --- | --- | --- | --- |
| SEO-STD-v1.0 | L1 | `standards/SEO-Engineering-Standard-v1.0.md` | 执行标准、通过条件 |
| SEO-RULE-HB-v1.0 | L2 | `standards/SEO-Rule-Handbook-v1.0.md` | 逐条规则定义 |
| SEO-REL-CK-v1.0 | L3 | `standards/SEO-Release-Checklist-v1.0.md` | 发布前必查清单 |
| SEO-FAIL-EX-v1.0 | L4 | `standards/SEO-Failure-Examples-by-PageType-v1.0.md` | 失败与正确样例 |
| SEO-GLOSSARY-v1.0 | 支撑 | `standards/SEO-Glossary-v1.0.md` | 术语定义与口径统一 |
| SEO-ARCH-SPEC-v1.0 | 管理 | `standards/SEO-Archive-Spec-v1.0.md` | 归档规范 |

## 2. 归档清单（规则映射层）

| 文档ID | 层级 | 文件 | 职责 |
| --- | --- | --- | --- |
| SEO-RULEMAP-YAML-v1.0 | L5 | `rulemaps/v1.0/SEO-Rule-Map-v1.0.yaml` | 机器可读规则定义（YAML） |
| SEO-RULEMAP-JSON-v1.0 | L5 | `rulemaps/v1.0/SEO-Rule-Map-v1.0.json` | 机器可读规则定义（JSON，单一真源） |

## 3. 当前默认执行版本

- 标准：`v1.0`
- 规则映射：`v1.0`
- 通过门槛：`P0=0` 且 `passRate>=99.5%`

## 4. 读取顺序（归档建议）

1. `SEO-Archive-Spec-v1.0.md`
2. `SEO-Engineering-Standard-v1.0.md`
3. `SEO-Rule-Handbook-v1.0.md`
4. `SEO-Release-Checklist-v1.0.md`
5. `SEO-Failure-Examples-by-PageType-v1.0.md`
6. `SEO-Glossary-v1.0.md`
7. `SEO-Rule-Map-v1.0.yaml` + `SEO-Rule-Map-v1.0.json`
