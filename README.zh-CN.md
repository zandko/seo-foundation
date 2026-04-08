# SEO-Audit-Remediation (SAR)
 (SEO Platform)

一个跨仓库的统一 SEO 工程基线，目前维护最新版本 (v1.0)。

## 目标 (Objectives)

- **统一规则**: 覆盖所有页面类型的单一套规则集。
- **可执行**: 规则可以通过脚本自动验证并生成报告。
- **可持续**: 失败结果可以自动生成用于修复建议的输入。

## 目录结构 (Directory Structure)

- `standards/`: SEO 工程标准 (仅限 v1.0)。
- `rulemaps/v1.0/`: 机器可读的规则映射 (YAML/JSON)。
- `frameworks/`: 实现参考文档和示例。
- `core/`: URL 优先的 SEO 审计源码 (`discover`/`generate`/`audit`)。
- `skills/seo-audit/scripts/`: 打包后的 CLI 运行产物。

## 架构边界 (Architectural Boundaries)

1.  **`standards/` (规则定义层)**
    - **职责**: 定义 `MUST`/`SHOULD` (必须/应该) 要求、问题级别和发布门禁阈值。
    - **禁止**: 不包含特定的业务实现代码。

2.  **`rulemaps/` (规则映射层)**
    - **职责**: 将规则 ID 结构化为机器可读的配置。
    - **禁止**: 不包含业务逻辑或页面模板。

3.  **`frameworks/` (实现参考层)**
    - **职责**: 提供可复用的实现示例，并将其映射到统一的 SEO 输入契约。
    - **禁止**: 不重写规则定义。

4.  **`core/` + `skills/seo-audit/scripts/` (执行层)**
    - **职责**: 执行 `discover`/`generate`/`audit` 并输出结构化结果。
    - **禁止**: 不与特定的项目业务逻辑耦合。

## 核心数据流 (Core Data Flows)

1.  `discover`: 扫描项目路由并生成 `routes.json`。
2.  `generate`: 展开路由参数并生成 `urls.txt`。
3.  `audit`: 抓取页面并根据规则输出 `audit-report.json` 和 `action-plan.md`。

## 最小输入契约 (Minimum Input Contract)

- `url`
- `pageType`: `pdp | plp | brand | campaign | content | generic`
- `indexable` (可索引)
- `title` (标题)
- `description` (描述)
- `canonical` (规范链接)
- `robots` (Robots 标签)
- `schema` (可选, JSON-LD 数组)

## 使用顺序 (Usage Order)

1.  阅读 `standards/SEO-Archive-Catalog-v1.0.zh-CN.md` (归档索引)。
2.  阅读 `standards/SEO-Archive-Spec-v1.0.zh-CN.md` (归档规范)。
3.  阅读 `standards/SEO-Engineering-Standard-v1.0.zh-CN.md` (执行标准)。
4.  阅读 `standards/SEO-Rule-Handbook-v1.0.zh-CN.md` (完整规则说明)。
5.  阅读 `standards/SEO-Glossary-v1.0.zh-CN.md` (统一术语表)。
6.  阅读 `standards/SEO-Release-Checklist-v1.0.zh-CN.md` (发布前核查清单)。
7.  阅读 `standards/SEO-Failure-Examples-by-PageType-v1.0.zh-CN.md` (修复示例)。
8.  阅读 `rulemaps/v1.0/README.zh-CN.md` 和 `rulemaps/v1.0/SEO-Rule-Interpretation-v1.0.zh-CN.md` (评估标准)。
9.  阅读 `frameworks/README.zh-CN.md`，然后参考 `frameworks/<stack>/README.zh-CN.md`。
10. 对于 URL 优先 (单条命令) 的情况，运行: `pnpm seo:audit --routes <routes.json> --origin <domain>` (默认为 `.outputs/`)。
11. 分两步运行:
    - 第一步: `pnpm seo:generate --routes <routes.json> --origin <domain>`。
    - 第二步: `pnpm seo:audit --urls .outputs/<project>/urls.txt`。
12. 参见 `core/README.zh-CN.md` 查看详细参数和示例。

## 快速命令 (Quick Command)

```bash
pnpm seo:audit --routes core/examples/routes.sample.json \
  --origin https://www.your-domain.com
```

## 工程质量门禁 (Engineering Quality Gate)

```bash
pnpm seo:verify
```

该命令会执行核心引擎的严格类型检查与测试集。
同一套校验会在 CI 中对每次 push/PR 自动执行。

## 当前默认版本 (Current Default Version)

- **标准**: `v1.0`
- **规则映射**: `rulemaps/v1.0/SEO-Rule-Map-v1.0.yaml`
- **阈值**: `P0 = 0` 且 `passRate >= 99.5%`

## 工具入口 (Tool Entry - 初始版本)

- **URL 优先审计器 (URL-first Auditor)**: `pnpm seo:audit`

## 开源治理文件 (Open Source Files)

- `LICENSE`
- `CONTRIBUTING.md`
- `CODE_OF_CONDUCT.md`
- `SECURITY.md`

推荐起点: 从 `core/examples/` 复制一个配置。
