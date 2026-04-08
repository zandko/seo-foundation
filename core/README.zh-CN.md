# SEO 审计命令行工具 (SEO Audit CLI)

URL 优先的 SEO 审计工具 (使用 TypeScript 开发，打包后作为 Node.js JS 产物执行)。

## 命令 (Commands)

- `discover`: 扫描项目路由并生成 `routes.json`。
- `generate`: 根据 `routes.json` 生成 `urls.txt`。
- `audit`: 抓取 URL 并生成审计结果。

## 运行机制 (Runtime Mechanism)

- **源码**: `src/**/*.ts`
- **类型约束**: TypeScript `strict: true`
- **打包工具**: `tsup`
- **运行方式**: `node ../skills/seo-audit/scripts/*.cjs`

## 目录结构 (Directories)

- `src/cli/*`: CLI 入口 (参数解析 + 结果输出)。
- `src/commands/*`: 命令编排层 (discover/generate/audit)。
- `src/route-sources/*`: 路由发现和 URL 生成。
- `src/output-artifacts/*`: 输出目录和文件路径规划。
- `src/audit/*`: 页面抓取、页面建模和审计执行。
- `src/rule-runtime/*`: 运行时评估器注册表、rulemap 驱动执行、评估编排与评分。
- `src/action-plan/*`: 修复行动计划 (Markdown) 渲染。
- `src/remediation-playbook/*`: 规则修复剧本 (步骤、命令、验收)。
- `src/reporting/*`: `audit-report.json` 组装。
- `src/host-audit/*`: robots/sitemap 站点基础检查。
- `src/html-extractor/*`: HTML SEO 信号提取。
- `src/shared/*`: 通用类型、工具函数和常量。
- `src/ai-remediation/*`: AI 修复建议生成。

详细架构请参阅: `ARCHITECTURE.zh-CN.md`。

## 快速开始 (Quick Start)

```bash
pnpm -C core build
node ../skills/seo-audit/scripts/discover.cjs --project-root /abs/path/to/your-project --origin https://www.example.com
node ../skills/seo-audit/scripts/generate.cjs --routes .outputs/<project>/routes.json
node ../skills/seo-audit/scripts/audit.cjs --urls .outputs/<project>/urls.txt
```

一步式审计 (不单独执行 `generate`):

```bash
node ../skills/seo-audit/scripts/audit.cjs --routes examples/routes.sample.json --origin https://www.example.com
```

质量校验:

```bash
pnpm -C core verify
```

## 输入参数 (Input Arguments)

- `discover`
  - `--project-root`: 项目根目录 (必填)。
  - `--route-source`: 路由解析器 (`egg | nuxt | nextjs`)，自动识别不确定时建议显式传入。
  - `--origin`: 默认 Origin (可选)。
  - `--output-root`: 输出根目录，默认为 `.outputs`。
  - `--out`: 覆盖默认输出文件路径。

- `generate`
  - `--routes`: 路由配置文件 (必填)。
  - `--origin`: 覆盖路由配置中的 Origin (可选)。
  - `--max-urls`: 限制生成的最大 URL 数量 (可选)。
  - `--output-root`: 输出根目录，默认为 `.outputs`。
  - `--out`: 覆盖默认输出文件路径。

- `audit`
  - `--urls`: URL 文本文件。
  - `--routes`: 路由配置文件。
  - `--origin`: 相对输入路径的完整域名 (可选)。
  - `--rules`: 规则映射文件路径 (可选，默认为 `rulemaps/seo-rule-map.latest.json`)。
  - `--project`: 项目名称 (可选)。
  - `--timeout-ms`: 抓取超时时间 (可选)。
  - `--concurrency`: 并发数 (可选)。
  - `--max-pages`: 最大检查页数 (可选)。
  - `--min-pass-rate`: 运行时覆盖门禁通过率阈值 (可选，范围 `0~1`)。
  - `--user-agent`: 覆盖默认 User-Agent (可选)。
  - `--skip-host-audit`: 跳过 robots/sitemap 站点基础检查 (可选)。
  - `--fail-on-gate`: 门禁失败时返回非零退出码。
  - `--ai-remediation`: 启用 AI 生成可执行补丁 (可选)。
  - `--ai-model`: AI 模型名称，默认为 `qwen:qwen-plus`。
  - `--output-root`: 输出根目录，默认为 `.outputs`。
  - `--out`: 覆盖默认输出文件路径。

## 默认输出 (Default Outputs)

- `.outputs/<project>/routes.json`
- `.outputs/<project>/urls.txt`
- `.outputs/<project>/audit-report.json`
- `.outputs/<project>/action-plan.md`
- `../skills/seo-audit/scripts/discover.cjs`
- `../skills/seo-audit/scripts/generate.cjs`
- `../skills/seo-audit/scripts/audit.cjs`

## 关键第三方依赖 (Key Third-party Dependencies)

- `mri`: CLI 参数解析。
- `zod`: 参数和数据结构验证。
- `cheerio`: HTML 解析。
- `normalize-url`: URL 规范化。
- `fast-glob`: 路由文件扫描。
- `fast-xml-parser`: sitemap XML 解析。
- `robots-parser`: robots 规则解析。
- `p-map`: 并发执行。
- `slugify`: 项目键名 (Project Key) 标准化。
- `url-template` / `path-to-regexp` / `fast-cartesian`: 路由模板和参数展开。
- `lodash-es`: 集合处理。
- `@babel/parser` + `@babel/traverse`: Egg 路由 AST 解析。
- `mdast-util-to-markdown` + `mdast-util-gfm`: Markdown 渲染。
- `@langchain/core` / `@langchain/openai`: AI 修复建议生成。
