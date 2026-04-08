# SEO Audit Architecture

## 1. Goals & Boundaries

`seo-audit` is responsible for URL-first SEO auditing. Its core responsibilities are limited to three tasks:

- `discover`: Discover routes from project source code and output `routes.json`.
- `generate`: Expand route templates into crawlable URLs and output `urls.txt`.
- `audit`: Crawl and validate URLs, outputting `audit-report.json` and `action-plan.md`.

**Non-goals**:

- Do not couple with specific business project code.
- Do not define SEO standards themselves (standards come from `standards/` and `rulemaps/`).

## 2. Layered Architecture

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

## 3. Directory Responsibilities

- `src/cli/`: Responsible only for argument parsing, help messages, exit codes, and stdout/stderr.
- `src/commands/`: Application service layer (orchestrates workflows, does not hold low-level implementation details).
- `src/route-sources/`: Route discovery, template parsing, parameter sampling, and URL expansion.
- `src/output-artifacts/`: Output root directory localization, project key calculation, and artifact file path conventions.
- `src/audit/`: Crawling, page models, batch execution, and dimension aggregation.
- `src/rule-engine/`: Page-level rules + cross-page rules + scoring.
- `src/action-plan/`: Renders remediation action plans for developers (ready for execution).
- `src/remediation-playbook/`: Mapping library from rules to "where to fix, how to fix, and how to verify."
- `src/reporting/`: Audit report document assembly and summary output.
- `src/ai-remediation/`: LLM-generated structured remediation suggestions (optional capability).
- `src/shared/`: Common types, utilities, constants, and protocols.

## 4. Core Data Flows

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

## 5. Key Output Contracts

- `routes.json`:
  - `_meta.source`: Route source (egg/nuxt/nextjs/auto).
  - `static[]`: Static paths.
  - `routes[]`: Dynamic templates and parameter samples.

- `urls.txt`: List of crawlable absolute URLs.

- `audit-report.json`: Report metadata, summary, page details, violations, scores, host audit, and AI remediation.

- `action-plan.md`: Remediation priority, execution commands, rule-level steps, URL-level todos, and optional AI patches.

## 6. Design Decisions

- Full TypeScript implementation, `strict` mode.
- Separation of entry point and orchestration: No business logic in CLI.
- Modularization by "domain" rather than "technical detail."
- Preference for mature third-party libraries (parsing, concurrency, normalization, AST, Markdown).

## 7. Extension Guide

When adding a new rule dimension:

1. Add rule implementation in `rule-engine/page-rules` or `cross-page-rules`.
2. Add rule-specific execution manual in `remediation-playbook`.
3. `action-plan` will automatically read rule statistics and render.
4. `audit-report.json` will automatically include the dimension and top rules statistics.
