# Rulemaps v1.0 (SEO)

本目录用作 SEO 规则机器映射和评估标准的归档。目标是使规则“可读、可验证且可复用”。

## 文件说明 (File Descriptions)

- `SEO-Rule-Map-v1.0.yaml`: 主规则映射 (包含阈值、规则 ID、严重级别、阻塞状态和评估标准字段)。
- `SEO-Rule-Map-v1.0.json`: 机器可消费的 JSON (单一事实来源 - Single Source of Truth)。
- `SEO-Page-Input-Schema-v1.0.json`: 统一输入契约 (JSON Schema)。
- `SEO-Standard-Manifest-v1.0.json`: 标准版本、阈值和字段声明。
- `SEO-Rule-Interpretation-v1.0.zh-CN.md`: 完整评估标准 (触发条件、成功标准和边界定义)。

## 使用说明 (Usage - Documentation)

1. 阅读 `SEO-Rule-Map-v1.0.yaml` 查看通用规则表和阈值。
2. 阅读 `SEO-Rule-Interpretation-v1.0.zh-CN.md` 查看每条规则的详细评估标准。
3. 在集成到项目时，请遵循 `frameworks/` 中相应的示例目录。

## 单一事实来源 (Single Source of Truth - SSOT)

- 机器可消费源: `rulemaps/v1.0/SEO-Rule-Map-v1.0.json`。
- 最新入口点: `rulemaps/seo-rule-map.latest.json`。

## 版本约束 (Version Constraints)

- 仅侧重于 SEO 页面输出质量；不包含角色、流程或进度管理。
- 统一字段定义: `url pageType indexable title description canonical robots schema`。
- 发布阈值: `P0 = 0` 且 `passRate >= 99.5%`。
