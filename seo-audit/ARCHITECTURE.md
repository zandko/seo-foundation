# SEO Audit Architecture

## 1. 目标与边界

`seo-audit` 负责 URL-first SEO 审计，核心职责只有三件事：

- `discover`：从项目源码发现路由，输出 `routes.json`
- `generate`：把路由模板展开为可访问 URL，输出 `urls.txt`
- `audit`：抓取并校验 URL，输出 `audit-report.json` 与 `action-plan.md`

不做的事情：

- 不耦合具体业务项目代码
- 不定义 SEO 标准本身（标准来自 `standards/` 与 `rulemaps/`）

## 2. 分层架构

```mermaid
graph TD
  CLI[CLI Entry\nsrc/cli/*] --> CMD[Command Orchestrator\nsrc/commands/*]

  CMD --> RS[Route Sources\nsrc/route-sources/*]
  CMD --> OA[Output Artifacts\nsrc/output-artifacts/*]
  CMD --> AUD[Audit Runtime\nsrc/audit/*]
  CMD --> RE[Rule Engine\nsrc/rule-engine/*]
  CMD --> HE[HTML Extractor\nsrc/html-extractor/*]
  CMD --> HA[Host Audit\nsrc/host-audit/*]
  CMD --> RP[Reporting\nsrc/reporting/*]
  CMD --> AP[Action Plan\nsrc/action-plan/*]
  CMD --> AI[AI Remediation\nsrc/ai-remediation/*]

  AP --> PLAYBOOK[Remediation Playbook\nsrc/remediation-playbook/*]
  AUD --> SH[Shared\nsrc/shared/*]
  RE --> SH
  RS --> SH
  OA --> SH
  HA --> SH
```

## 3. 目录职责

- `src/cli/`
- 只负责参数解析、help、exit code、stdout/stderr

- `src/commands/`
- 应用服务层（编排流程，不承载底层实现细节）

- `src/route-sources/`
- 路由发现、模板解析、参数样本、URL 展开

- `src/output-artifacts/`
- 输出根目录定位、项目 key 计算、产物文件路径规范

- `src/audit/`
- 抓取、页面模型、批量执行、维度汇总

- `src/rule-engine/`
- 页面级规则 + 跨页面规则 + 评分

- `src/action-plan/`
- 面向开发的修复执行单渲染（可直接复制执行）

- `src/remediation-playbook/`
- 规则到“改哪、怎么改、怎么验收”的映射库

- `src/reporting/`
- 审计报告文档拼装与摘要输出

- `src/ai-remediation/`
- LLM 生成结构化修复建议（可选能力）

- `src/shared/`
- 通用类型、工具、常量、协议

## 4. 核心数据流

### 4.1 discover

```mermaid
sequenceDiagram
  participant U as User
  participant CLI as cli/discover.ts
  participant CMD as commands/discover.ts
  participant RS as route-sources/*
  participant OA as output-artifacts/*

  U->>CLI: discover --project-root --origin
  CLI->>CMD: executeDiscoverCommand(args)
  CMD->>RS: discoverRouteConfig(projectRoot, origin)
  RS-->>CMD: RouteConfig
  CMD->>OA: resolveProjectArtifactPath(..., routes.json)
  CMD-->>U: .outputs/<project>/routes.json
```

### 4.2 generate

```mermaid
sequenceDiagram
  participant U as User
  participant CLI as cli/generate.ts
  participant CMD as commands/generate.ts
  participant RS as route-sources/url-builder.ts
  participant OA as output-artifacts/*

  U->>CLI: generate --routes --origin
  CLI->>CMD: executeGenerateCommand(args)
  CMD->>RS: loadBuiltUrlsFromFile(routes)
  RS-->>CMD: urls[]
  CMD->>OA: resolveProjectArtifactPath(..., urls.txt)
  CMD-->>U: .outputs/<project>/urls.txt
```

### 4.3 audit

```mermaid
sequenceDiagram
  participant U as User
  participant CLI as cli/audit.ts
  participant CMD as commands/audit.ts
  participant AUD as audit/*
  participant RE as rule-engine/*
  participant HA as host-audit/*
  participant RP as reporting/*
  participant AP as action-plan/*

  U->>CLI: audit --urls/--routes --rules
  CLI->>CMD: executeAuditCommand(args)
  CMD->>AUD: runSeoCheck(...)
  AUD->>RE: evaluate rules
  RE-->>AUD: violations + scores
  CMD->>HA: collectHostAudit(urls)
  CMD->>RP: buildAuditReportDocument(...)
  CMD->>AP: renderActionPlanMarkdown(...)
  CMD-->>U: audit-report.json + action-plan.md
```

## 5. 关键输出契约

- `routes.json`
- `_meta.source`：路由来源（egg/nuxt/nextjs/auto）
- `static[]`：静态路径
- `routes[]`：动态模板与参数样本

- `urls.txt`
- 可抓取的绝对 URL 列表

- `audit-report.json`
- 报告元信息、摘要、页面明细、违规项、评分、host audit、AI remediation

- `action-plan.md`
- 修复优先级、执行命令、规则级步骤、URL 级待办、可选 AI patch

## 6. 设计决策

- TypeScript 全量化，`strict` 模式
- 入口与编排分离：CLI 不写业务逻辑
- 模块按“领域”而非“技术细节”分层
- 优先使用成熟第三方库（解析、并发、归一化、AST、Markdown）

## 7. 扩展指南

新增一个规则维度时：

1. 在 `rule-engine/page-rules` 或 `cross-page-rules` 新增规则实现
2. 在 `remediation-playbook` 增加对应 rule 的执行手册
3. `action-plan` 自动读取规则统计并渲染
4. `audit-report.json` 自动纳入维度与 top rules 统计
