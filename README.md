# SEO Platform

跨仓库统一的 SEO 工程基线，当前仅保留最新版本（v1.0）。

## 目标

- 统一规则：同一套规则覆盖所有页面类型
- 可执行：规则可由脚本自动校验并产出报告
- 可持续：失败结果可自动生成修复建议输入

## 目录结构

- `standards/`：SEO 工程标准（仅 v1.0）
- `rulemaps/v1.0/`：机器可读规则映射（YAML/JSON）
- `frameworks/`：实现参考说明与示例
- `tooling/seo-audit/`：URL-first SEO 审计工具（scan/build/check）

## 架构边界

1. `standards/`（规则定义层）
- 职责：定义 MUST/SHOULD、缺陷等级、门禁阈值
- 禁止：包含具体业务实现代码

2. `rulemaps/`（规则映射层）
- 职责：将规则 ID 结构化为机器可读配置
- 禁止：写入业务逻辑与页面模板

3. `frameworks/`（实现参考层）
- 职责：提供可复用实现示例并映射到统一 SEO 输入契约
- 禁止：重写规则定义

4. `tooling/seo-audit/`（执行层）
- 职责：执行 `scan/build/check` 并输出结构化结果
- 禁止：耦合具体项目业务实现

## 核心数据流

1. `scan`：扫描项目路由，生成 `routes.json`
2. `build`：展开路由参数，生成 `urls.txt`
3. `check`：抓取页面并按规则输出 `check-report.json + check-actions.md`

## 最小输入契约

- `url`
- `pageType`：`pdp | plp | brand | campaign | content | generic`
- `indexable`
- `title`
- `description`
- `canonical`
- `robots`
- `schema`（可选，JSON-LD 数组）

## 使用顺序

1. 阅读 `standards/SEO-Archive-Catalog-v1.0.md`（归档总目录）
2. 阅读 `standards/SEO-Archive-Spec-v1.0.md`（归档规范）
3. 阅读 `standards/SEO-Engineering-Standard-v1.0.md`（执行标准）
4. 阅读 `standards/SEO-Rule-Handbook-v1.0.md`（完整规则说明）
5. 阅读 `standards/SEO-Glossary-v1.0.md`（术语口径统一）
6. 阅读 `standards/SEO-Release-Checklist-v1.0.md`（发布前一页清单）
7. 阅读 `standards/SEO-Failure-Examples-by-PageType-v1.0.md`（按页面类型对照修复）
8. 阅读 `rulemaps/v1.0/README.md` 与 `rulemaps/v1.0/SEO-Rule-Interpretation-v1.0.md`（规则判定口径）
9. 先看 `frameworks/README.md`，再按对应目录阅读 `frameworks/<stack>/README.md`
10. 如需 URL-first（一条命令），执行 `pnpm check -- --routes <routes.json> --origin <domain>`（默认归档到 `.outputs/`）
11. 如需拆成两步，可先执行 `pnpm build -- --routes <routes.json> --origin <domain>`
12. 再执行 `pnpm check -- --urls .outputs/<project>/urls.txt`
13. 详细参数与示例见 `tooling/seo-audit/README.md`

## 快速命令

```bash
pnpm check -- --routes tooling/seo-audit/examples/routes.sample.json \
  --origin https://www.your-domain.com
```

## 当前默认版本

- 标准：`v1.0`
- 规则映射：`rulemaps/v1.0/SEO-Rule-Map-v1.0.yaml`
- 阈值：`P0 = 0` 且 `passRate >= 99.5%`

## 工具入口（初版）

- URL-first 审计器：`tooling/seo-audit`

推荐从 `tooling/seo-audit/examples/` 复制一份配置作为项目起点。
