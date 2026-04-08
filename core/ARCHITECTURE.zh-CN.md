# SEO 审计架构 (SEO Audit Architecture)

## 1. 目标与边界 (Goals & Boundaries)

`seo-audit` 负责 URL 优先的 SEO 审计。其核心职责限于三项任务:

- `discover`: 从项目源码中发现路由并输出 `routes.json`。
- `generate`: 将路由模板展开为可抓取的 URL 并输出 `urls.txt`。
- `audit`: 抓取并验证 URL，输出 `audit-report.json` 和 `action-plan.md`。

**非目标 (Non-goals)**:

- 不与特定的业务项目代码耦合。
- 不自行定义 SEO 标准 (标准来自 `standards/` 和 `rulemaps/`)。

## 2. 分层架构 (Layered Architecture)

```mermaid
graph TD
  CLI[CLI 入口\nsrc/cli/*] --> CMD[命令编排器\nsrc/commands/*]

  CMD --> RS[路由源\nsrc/route-sources/*]
  CMD --> OA[输出产物\nsrc/output-artifacts/*]
  CMD --> AUD[审计运行时\nsrc/audit/*]
  CMD --> RR[规则运行时\nsrc/rule-runtime/*]
  CMD --> HE[HTML 提取器\nsrc/html-extractor/*]
  CMD --> HA[站点审计\nsrc/host-audit/*]
  CMD --> RP[报告生成\nsrc/reporting/*]
  CMD --> AP[行动计划\nsrc/action-plan/*]
  CMD --> AI[AI 修复\nsrc/ai-remediation/*]

  AP --> PLAYBOOK[修复剧本\nsrc/remediation-playbook/*]
  AUD --> SH[共享层\nsrc/shared/*]
  RR --> SH
  RS --> SH
  OA --> SH
  HA --> SH
```

## 3. 目录职责 (Directory Responsibilities)

- `src/cli/`: 仅负责参数解析、帮助信息、退出码以及标准输出/标准错误 (stdout/stderr)。
- `src/commands/`: 应用服务层 (编排工作流，不持有低层实现细节)。
- `src/route-sources/`: 路由发现、模板解析、参数采样和 URL 展开。
- `src/output-artifacts/`: 输出根目录本地化、项目键 (Project Key) 计算以及产物文件路径约定。
- `src/audit/`: 抓取、页面建模、批量执行和维度聚合。
- `src/rule-runtime/`: 运行时评估器注册表、rulemap 运行时参数执行 (page/cross-page/host/gate)、评估编排与评分。
- `src/action-plan/`: 为开发人员渲染修复行动计划 (Markdown)，可直接执行。
- `src/remediation-playbook/`: 规则到“何处修复、如何修复、如何验证”的映射库。
- `src/reporting/`: 审计报告文档组装和摘要输出。
- `src/ai-remediation/`: LLM 生成的结构化修复建议 (可选功能)。
- `src/shared/`: 通用类型、工具函数、常量和协议。

## 4. 核心数据流 (Core Data Flows)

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
  participant RR as rule-runtime/*
  participant HA as host-audit/*
  participant RP as reporting/*
  participant AP as action-plan/*

  U->>CLI: audit --urls/--routes --rules
  CLI->>CMD: executeAuditCommand(args)
  CMD->>AUD: runSeoCheck(...)
  AUD->>RR: 评估规则 (evaluate rules)
  RR-->>AUD: violations + scores
  CMD->>HA: collectHostAudit(urls)
  CMD->>RP: buildAuditReportDocument(...)
  CMD->>AP: renderActionPlanMarkdown(...)
  CMD-->>U: audit-report.json + action-plan.md
```

## 5. 关键输出契约 (Key Output Contracts)

- `routes.json`:
  - `_meta.source`: 路由源 (egg/nuxt/nextjs/auto)。
  - `static[]`: 静态路径。
  - `routes[]`: 动态模板和参数示例。

- `urls.txt`: 可抓取的绝对 URL 列表。

- `audit-report.json`: 报告元数据、摘要、页面详情、违规项、评分、站点审计和 AI 修复建议。

- `action-plan.md`: 修复优先级、执行命令、规则级步骤、URL 级待办事项以及可选的 AI 补丁。

## 6. 设计决策 (Design Decisions)

- 全 TypeScript 实现，启用 `strict` 模式。
- 入口点与编排分离: CLI 中不包含业务逻辑。
- 按“领域 (Domain)”而非“技术细节”进行模块化。
- 优先使用成熟的第三方库 (解析、并发、规范化、AST、Markdown)。

## 7. 扩展指南 (Extension Guide)

当添加新的规则维度时:

1. 在 `rulemaps/v1.0/SEO-Rule-Map-v1.0.json` 中新增/修改规则条目 (`category`、`runtime.scope`、`runtime.evaluator`、必需 `runtime.params`)。
2. 若是新 evaluator，在 `src/rule-runtime/{page|cross-page|host|gate}.ts` 中实现并注册。
3. 在 `src/remediation-playbook/` 中补充该规则的修复说明。
4. 执行 `pnpm -C core typecheck && pnpm -C core test`，验证解析一致性、运行时完整性和报告输出。
