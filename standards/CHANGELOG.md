# SEO 标准变更日志

## v1.0.0 - 2026-04-03

变更摘要：
- 固定为单一最新版本：`SEO-Engineering-Standard-v1.0.md`
- 固定规则映射：`rulemaps/v1.0/SEO-Rule-Map-v1.0.yaml` + `rulemaps/seo-rule-map.latest.json`
- 统一执行入口：`tooling/seo-audit/`（`scan/build/check`）
- 输出统一归档：`.outputs/<project>/routes.json|urls.txt|check-report.json|check-actions.md`
- 增强规则维度：index/canonical/schema/social/content/media/i18n
- 新增评分字段：`summary.scores`
- 新增结构化与参数页策略规则：`SEO-SCHEMA-008/009`、`SEO-INDEX-005`、`SEO-CANONICAL-006`
- 新增信息项输出：microdata 统计字段
- 新增重定向/规范化/站点基础检查规则：`SEO-REDIRECT-*`、`SEO-NORMALIZE-*`、`SEO-HOST-*`
- 新增 CWV 代理规则：`SEO-CWV-*`（响应耗时、阻塞脚本、图片尺寸风险）

说明：
- 历史旧版本与流程模板已从仓库移除
