---
name: seo-audit
description: 当对项目的源代码或特定 URL 进行全面的 SEO 审计以识别 P0 和 P1 合规性违规时使用。
---

# SEO 审计 (SEO Audit)

自动化 SEO 审计命令行工具 (SEO Audit CLI)，以识别项目或 URL 集合中的违规和可访问性问题。本技能使用一个独立的 CLI 工具包。

## 何时使用 (When to Use)

- 当对代码库启动新的 SEO 审计时。
- 当验证最近的更改是否引入了 SEO 回归时。
- 当你需要 P0 (阻塞) 和 P1 (推荐) SEO 问题列表时。
- 当你有一个或多个 URL 需要检查 SEO 合规性时。

## 工作流 (Workflow)

遵循分阶段流程以确保动态路由得到妥善处理:

### 1. 发现 (源代码分析) (Discover - Source Code Analysis)
- **操作**: 从源代码中发现潜在路由。
- **命令**: `node scripts/discover.cjs --project-root [projectPath] --origin [origin]`
- **下一步**: 在继续之前，与开发人员一起核查 `.outputs/routes.json`。

### 2. 生成 (URL 生成) (Generate - URL Generation)
- **操作**: 将精简后的路由转换为扁平的 URL 列表。
- **命令**: `node scripts/generate.cjs --routes .outputs/routes.json --origin [origin]`

### 3. 审计 (审计与报告) (Audit - Auditing & Reporting)
- **操作**: 审计生成的 URL 并展示结果。
- **命令**: `node scripts/audit.cjs --rules references/seo-rule-map.v1.0.json --urls [.outputs/urls.txt|URL] --origin [origin]`
- **输出**: 展示来自 `.outputs/action-plan.md` 的所有违规项。

## 资源 (Resources)

- **规则映射 (Rule Map)**: `references/seo-rule-map.v1.0.json` (审计逻辑的权威来源)
- **行动计划 (Action Plan)**: `.outputs/action-plan.md` (生成的修复指南)
