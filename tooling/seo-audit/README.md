# SEO Audit CLI

URL-first SEO 审计工具。

## 命令

- `scan`：扫描项目路由并生成 `routes.json`
- `build`：根据 `routes.json` 生成 `urls.txt`
- `check`：抓取 URL 并生成审计结果

## 目录

- `bin/scan.mjs`：扫描入口
- `bin/build.mjs`：URL 列表构建入口
- `bin/check.mjs`：审计入口
- `src/scan-routes.mjs`：扫描编排层
- `src/build-urls.mjs`：URL 构建与展开
- `src/check-runner.mjs`：审计编排层
- `src/check-*.mjs`：抓取、抽取、汇总、修复建议

## 快速使用

```bash
pnpm scan -- --project-root /abs/path/to/your-project --origin https://www.example.com
pnpm build -- --routes .outputs/<project>/routes.json
pnpm check -- --urls .outputs/<project>/urls.txt
```

一步到位（不单独执行 `build`）：

```bash
pnpm check -- --routes tooling/seo-audit/examples/routes.sample.json --origin https://www.example.com
```

## 输入参数

- `scan`
- `--project-root`：项目根目录（必填）
- `--origin`：默认域名（可选）
- `--output-root`：输出根目录，默认 `.outputs`
- `--out`：覆盖默认输出文件路径
- `build`
- `--routes`：路由配置文件（必填）
- `--origin`：覆盖路由配置中的域名（可选）
- `--max-urls`：限制最多生成 URL 数量（可选）
- `--output-root`：输出根目录，默认 `.outputs`
- `--out`：覆盖默认输出文件路径
- `check`
- `--urls`：URL 文本文件
- `--routes`：路由配置文件
- `--origin`：当输入是相对路径时补全域名（可选）
- `--rules`：规则映射文件路径（可选，默认 `rulemaps/seo-rule-map.latest.json`）
- `--project`：项目名（可选）
- `--timeout-ms`：抓取超时（可选）
- `--concurrency`：并发数（可选）
- `--max-pages`：最多检查页面数（可选）
- `--min-pass-rate`：覆盖默认通过率阈值（可选）
- `--user-agent`：覆盖默认 User-Agent（可选）
- `--skip-host-audit`：跳过 robots/sitemap 站点基础检查（可选）
- `--fail-on-gate`：命中门槛失败时返回非 0 退出码
- `--output-root`：输出根目录，默认 `.outputs`
- `--out`：覆盖默认输出文件路径

## 默认输出

- `.outputs/<project>/routes.json`
- `.outputs/<project>/urls.txt`
- `.outputs/<project>/check-report.json`
- `.outputs/<project>/check-actions.md`

`check-report.json` 额外包含：
- `summary.scores.seoScoreAvg`
- `summary.scores.aiReadinessScoreAvg`
- `summary.hostAudit` 与 `hostAudit.checks[]`（robots/sitemap 单次检查）
- `report.scores.pages[]`（URL 级评分）
- `pages[].microdata*`（microdata 结构化信号）
- `pages[].responseTimeMs / redirect* / headBlockingScriptCount`（性能与重定向诊断字段）
