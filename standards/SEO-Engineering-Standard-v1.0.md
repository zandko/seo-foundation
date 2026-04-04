# SEO 工程规范 v1.0（执行版）

## Document Control

| Field | Value |
| --- | --- |
| Document ID | SEO-STD-v1.0 |
| Version | v1.0 |
| Status | 正式版 |
| Effective Date | 2026-04-03 |
| Last Updated | 2026-04-03 |
| Archive Class | SEO-Standards |
| Authority Level | L1（执行标准） |
| Approval Status | Approved for Archive |

## Revision History

| Version | Date | Change Type | Notes |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | Initial | 正式归档版本 |

配套文档：
- 发布前一页清单：`standards/SEO-Release-Checklist-v1.0.md`
- 完整规则手册：`standards/SEO-Rule-Handbook-v1.0.md`
- 失败示例库（按页面类型）：`standards/SEO-Failure-Examples-by-PageType-v1.0.md`
- 术语表：`standards/SEO-Glossary-v1.0.md`

## 1. 目标与结果口径

本版本聚焦三件事：
- 规则统一并可执行
- 页面 SEO 输出可自动校验
- 失败结果可快速转为修复行动

结果口径（建议）：
- 核心模板覆盖率（PDP/PLP/品牌/活动/内容）`>= 80%`
- 收录率相对基线提升 `>= 20%`
- SEO 来源流量相对基线提升 `>= 15%`

## 2. 术语与等级

- `MUST`：必须满足
- `SHOULD`：建议满足
- `MAY`：可选

缺陷等级：
- `P0`：阻断
- `P1`：需在当前迭代闭环
- `P2`：进入后续迭代

## 3. 老代码与新开发

老代码治理 MUST：
1. 以模板为单位改造，不做逐页补丁
2. 优先级：`PDP > PLP > 品牌 > 活动 > 内容`
3. 定期复跑 `check`，持续收敛问题

新开发准入 MUST：
1. 声明 `pageType` 与 `indexable`
2. 接入统一 SEO helper
3. 变更后通过 `check`

## 4. 页面 Contract（硬约束）

索引页 MUST：
- `title` 非空
- `description` 非空
- `canonical` 非空且绝对 URL
- `robots` 无 `index/noindex` 冲突
- 非 `generic` 页面输出 schema

页面 MUST NOT：
- canonical 包含追踪参数（`utm_*`/`spm`/`from`）
- 使用非法 `pageType`
- 仅 CSR 注入 SEO 关键标签

## 5. Schema 规则

- 每条 schema MUST 包含 `@context` 与 `@type`
- `@context` MUST 为 `https://schema.org`
- 页面类型与 schema 类型 SHOULD 匹配：
  - `pdp` -> `Product`
  - `plp` -> `CollectionPage + BreadcrumbList`
  - `brand` -> `WebPage + BreadcrumbList`
  - `campaign` -> `WebPage`
  - `content` -> `Article/BlogPosting + BreadcrumbList`

## 6. 执行要求

统一校验：
- 使用 `pnpm seo:audit`
- 规则版本使用 `rulemaps/seo-rule-map.latest.json`

通过条件（MUST 同时满足）：
- `P0 = 0`
- `passRate >= 99.5%`

## 7. LLM 使用边界

LLM MUST 用于：
- 失败报告转修复建议（remediation）
- 新页面 meta/schema 草稿生成（需人工确认）

LLM MUST NOT 用于：
- 跳过 `audit` 直接判定通过
- 编造业务事实
- 替代人工验收

## 8. 指标（周维度）

- `P0 数量`
- `passRate`
- `平均修复时长`
- `LLM 建议采纳率`
- `重复违规率`

## 9. 规则 ID（v1.0）

- `SEO-CONTRACT-001`：title 非空
- `SEO-CONTRACT-002`：canonical 非空
- `SEO-CONTRACT-003`：索引页 description 非空
- `SEO-CONTRACT-004`：robots 无冲突
- `SEO-CONTRACT-005`：pageType 必须合法
- `SEO-CANONICAL-001`：canonical 必须绝对 URL
- `SEO-CANONICAL-002`：canonical 不得含追踪参数
- `SEO-CANONICAL-003`：canonical 应与最终 URL 一致
- `SEO-CANONICAL-004`：canonical 标签必须唯一
- `SEO-CANONICAL-005`：参数页 canonical 建议收敛
- `SEO-CANONICAL-006`：分页页 canonical 保留页码参数
- `SEO-INDEX-001`：页面状态码必须 200
- `SEO-INDEX-002`：页面内容类型必须 HTML
- `SEO-INDEX-003`：索引页不得被 noindex 阻断
- `SEO-INDEX-004`：不建议使用 meta refresh
- `SEO-INDEX-005`：筛选/排序参数页索引策略
- `SEO-SCHEMA-001`：索引页（非 generic）应有 schema
- `SEO-SCHEMA-002`：schema 必须含 @context/@type
- `SEO-SCHEMA-004`：schema @context 必须为 schema.org
- `SEO-SCHEMA-005`：schema 类型应与 pageType 匹配
- `SEO-SCHEMA-006`：JSON-LD 必须可解析
- `SEO-SCHEMA-007`：JSON-LD 核心字段完整
- `SEO-SCHEMA-008`：microdata itemscope/type 完整性
- `SEO-SCHEMA-009`：JSON-LD 与 microdata 类型一致性
- `SEO-SOCIAL-001`：OG 基础字段完整
- `SEO-SOCIAL-002`：Twitter Card 完整
- `SEO-CONTENT-001`：页面主体信息量下限
- `SEO-CONTENT-002`：页面必须有 H1
- `SEO-CONTENT-003`：H1 应唯一
- `SEO-CONTENT-004`：title 不应重复
- `SEO-CONTENT-005`：description 不应重复
- `SEO-CONTENT-006`：正文内容不应高度重复
- `SEO-CONTENT-007`：内部链接目标健康
- `SEO-MEDIA-001`：图片 alt 覆盖率
- `SEO-MEDIA-002`：图片尺寸信息完整
- `SEO-I18N-001`：hreflang 语言码合法
- `SEO-I18N-002`：hreflang href 必须绝对 URL
- `SEO-I18N-003`：hreflang 应包含 self 引用
- `SEO-I18N-004`：hreflang 与 canonical 一致
- `SEO-CWV-001`：响应耗时代理 LCP 风险
- `SEO-CWV-002`：Head 阻塞脚本代理 INP 风险
- `SEO-CWV-003`：图片尺寸缺失代理 CLS 风险
- `SEO-REDIRECT-001`：重定向跳数上限
- `SEO-REDIRECT-002`：禁止协议降级跳转
- `SEO-NORMALIZE-001`：索引页统一 HTTPS
- `SEO-NORMALIZE-002`：主域名形态统一
- `SEO-NORMALIZE-003`：协议版本统一
- `SEO-HOST-001`：robots.txt 可访问
- `SEO-HOST-002`：sitemap 可访问
- `SEO-HOST-003`：robots 不得全站禁抓
- `SEO-HOST-004`：robots 不应屏蔽静态资源
- `SEO-HOST-005`：sitemap 结构合法
- `SEO-HOST-006`：sitemap 覆盖率下限
- `SEO-RENDER-001`：SEO 标签不能仅 CSR 注入
- `SEO-GATE-001`：P0 阻断
- `SEO-GATE-002`：通过率阈值 >= 99.5%

说明：
- 本文档是执行标准摘要。
- 逐条规则定义、失败样例、修复方向请以 `SEO-Rule-Handbook-v1.0.md` 为准。
