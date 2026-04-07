# SEO 标准更新日志 (SEO Standard Changelog)

## v1.0.0 - 2026-04-03

### 变更摘要 (Change Summary)
- 整合为单一最新版本: `SEO-Engineering-Standard-v1.0.zh-CN.md`。
- 修复规则映射: `rulemaps/v1.0/SEO-Rule-Map-v1.0.yaml` + `rulemaps/seo-rule-map.latest.json`。
- 统一执行入口: `seo-audit/` (`discover/generate/audit`)。
- 统一归档输出: `.outputs/<project>/routes.json | urls.txt | audit-report.json | action-plan.md`。
- 增强规则维度: `index/canonical/schema/social/content/media/i18n`。
- 新增评分字段: `summary.scores`。
- 新增结构化数据和参数化页面策略规则: `SEO-SCHEMA-008`, `SEO-INDEX-005`, `SEO-CANONICAL-006`。
- 新增信息输出: Microdata 统计字段。
- 新增重定向/规范化/站点基础检查规则: `SEO-REDIRECT-*`, `SEO-NORMALIZE-*`, `SEO-HOST-*`。
- 新增 CWV 代理规则: `SEO-CWV-*` (响应时间、阻塞脚本、图片尺寸风险)。

**注意**:
- 旧版本和过程模板已从仓库中移除。
