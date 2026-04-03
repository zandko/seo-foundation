# Rulemaps v1.0（SEO）

本目录是 SEO 规则的机器映射与判定口径归档，目标是让规则“可读、可对照、可复用”。

## 文件说明

- `SEO-Rule-Map-v1.0.yaml`：规则主映射（含阈值、Rule ID、严重级别、阻断属性、判定口径字段）
- `SEO-Rule-Map-v1.0.json`：机器消费 JSON（单一真源）
- `SEO-Page-Input-Schema-v1.0.json`：统一输入契约（JSON Schema）
- `SEO-Standard-Manifest-v1.0.json`：标准版本、阈值、字段声明
- `SEO-Rule-Interpretation-v1.0.md`：完整判定口径（触发条件、通过条件、边界说明）

## 使用方式（文档侧）

1. 先读 `SEO-Rule-Map-v1.0.yaml` 看规则总表与阈值
2. 再读 `SEO-Rule-Interpretation-v1.0.md` 看逐条判定口径
3. 接入项目时，按 `frameworks/` 里的对应示例目录落地

## 单一真源（SSOT）

- 机器消费真源：`rulemaps/v1.0/SEO-Rule-Map-v1.0.json`
- 最新入口：`rulemaps/seo-rule-map.latest.json`

## 本版约束

- 仅聚焦 SEO 页面输出质量，不扩展角色、流程、排期管理
- 统一字段口径：`url pageType indexable title description canonical robots schema`
- 发布门槛：`P0 = 0` 且 `passRate >= 99.5%`
