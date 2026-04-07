# SEO 工程标准 v1.0 (执行版本) (SEO Engineering Standard v1.0 - Execution Version)

## 文档控制 (Document Control)

| 字段 (Field) | 值 (Value) |
| --- | --- |
| 文档 ID | SEO-STD-v1.0 |
| 版本 | v1.0 |
| 状态 | 正式版本 (Official Version) |
| 生效日期 | 2026-04-03 |
| 最近更新 | 2026-04-03 |
| 归档类别 | SEO-Standards |
| 权限级别 | L1 (执行标准 - Execution Standard) |
| 审批状态 | 已批准归档 |

## 修订历史 (Revision History)

| 版本 | 日期 | 变更类型 | 备注 |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | 初始版本 | 正式归档版本 |

相关文档:
- 发布前核查清单: `standards/SEO-Release-Checklist-v1.0.zh-CN.md`
- 完整规则手册: `standards/SEO-Rule-Handbook-v1.0.zh-CN.md`
- 失败示例库 (按页面类型): `standards/SEO-Failure-Examples-by-PageType-v1.0.zh-CN.md`
- 术语表: `standards/SEO-Glossary-v1.0.zh-CN.md`

## 1. 目标与结果指标 (Goals & Outcome Metrics)

此版本专注于三个目标:
- 统一且可执行的规则。
- 页面 SEO 输出的自动化验证。
- 将失败结果快速转换为修复行动。

结果指标 (推荐):
- 核心模板覆盖率 (PDP/PLP/Brand/Campaign/Content) `>= 80%`
- 索引率 (Indexing rate) 较基线提升 `>= 20%`
- SEO 来源流量较基线提升 `>= 15%`

## 2. 术语与级别 (Terminology & Levels)

- `MUST` (必须): 强制性要求。
- `SHOULD` (应该): 推荐要求。
- `MAY` (可以): 可选要求。

问题级别 (Issue Levels):
- `P0`: 阻塞级 (Blocking)。
- `P1`: 必须在当前迭代中解决。
- `P2`: 目标在未来迭代中解决。

## 3. 遗留代码与新开发 (Legacy Code & New Development)

遗留代码修复 (必须 - MUST):
1. 按模板重构，避免针对单个页面的补丁。
2. 优先级: `PDP > PLP > Brand > Campaign > Content`。
3. 定期重新运行 `check` (检查) 以持续收敛问题。

新开发准入 (必须 - MUST):
1. 声明 `pageType` (页面类型) 和 `indexable` (可索引性)。
2. 集成统一的 SEO 辅助函数。
3. 变更后通过 `check` (检查)。

## 4. 页面契约 (硬约束 - Page Contract - Hard Constraints)

索引页面 (必须 - MUST):
- `title` (标题) 非空。
- `description` (描述) 非空。
- `canonical` (规范链接) 非空且为绝对 URL。
- `robots` 没有 `index/noindex` 冲突。
- 非 `generic` (通用) 页面必须输出 `schema` (结构化数据)。

页面 (绝对禁止 - MUST NOT):
- `canonical` 包含追踪参数 (`utm_*`/`spm`/`from`)。
- 使用非法的 `pageType`。
- 对关键 SEO 标签使用仅限 CSR (客户端渲染) 的注入。

## 5. 结构化数据规则 (Schema Rules)

- 每个 `schema` 必须包含 `@context` 和 `@type`。
- `@context` 必须是 `https://schema.org`。
- 页面类型和 `schema` 类型应该匹配:
  - `pdp` -> `Product`
  - `plp` -> `CollectionPage + BreadcrumbList`
  - `brand` -> `WebPage + BreadcrumbList`
  - `campaign` -> `WebPage`
  - `content` -> `Article/BlogPosting + BreadcrumbList`

## 6. 执行要求 (Execution Requirements)

统一验证:
- 使用 `pnpm seo:audit`。
- 使用规则版本 `rulemaps/seo-rule-map.latest.json`。

成功标准 (必须同时满足):
- `P0 = 0`
- `passRate` (通过率) `>= 99.5%`

## 7. LLM 使用边界 (LLM Usage Boundaries)

LLM 必须用于:
- 将失败报告转换为修复建议。
- 为新页面生成 meta/schema 草案 (需要人工确认)。

LLM 绝对禁止用于:
- 跳过 `audit` (审计) 直接判定通过状态。
- 伪造业务事实。
- 替代人工验收。

## 8. 指标 (每周 - Metrics - Weekly)

- `P0 数量`
- `passRate` (通过率)
- `平均修复时间`
- `LLM 建议采纳率`
- `重复违规率`

## 9. 规则 ID (v1.0) (Rule IDs - v1.0)

- `SEO-CONTRACT-001`: title 非空
- `SEO-CONTRACT-002`: canonical 非空
- `SEO-CONTRACT-003`: 索引页 description 非空
- `SEO-CONTRACT-004`: robots 无冲突
- `SEO-CONTRACT-005`: pageType 必须有效
- `SEO-CANONICAL-001`: canonical 必须是绝对 URL
- `SEO-CANONICAL-002`: canonical 禁止包含追踪参数
- `SEO-CANONICAL-003`: canonical 应与最终 URL 匹配
- `SEO-CANONICAL-004`: canonical 标签必须唯一
- `SEO-CANONICAL-005`: 推荐参数页 canonical 收敛
- `SEO-CANONICAL-006`: 分页页 canonical 保留页码参数
- `SEO-INDEX-001`: 页面状态码必须为 200
- `SEO-INDEX-002`: 页面内容类型必须为 HTML
- `SEO-INDEX-003`: 索引页禁止被 noindex 阻塞
- `SEO-INDEX-004`: 不鼓励使用 meta refresh
- `SEO-INDEX-005`: 过滤/排序参数页索引策略
- `SEO-SCHEMA-001`: 索引页 (非通用) 应包含 schema
- `SEO-SCHEMA-002`: schema 必须包含 @context/@type
- `SEO-SCHEMA-004`: schema @context 必须是 schema.org
- `SEO-SCHEMA-005`: schema 类型应与 pageType 匹配
- `SEO-SCHEMA-006`: JSON-LD 必须可解析
- `SEO-SCHEMA-007`: JSON-LD 核心字段完整
- `SEO-SCHEMA-008`: microdata itemscope/type 完整性
- `SEO-SOCIAL-001`: OG 核心字段完整
- `SEO-SOCIAL-002`: Twitter Card 完整
- `SEO-CONTENT-001`: 页面主体内容下限
- `SEO-CONTENT-002`: 页面必须有 H1
- `SEO-CONTENT-003`: H1 应唯一
- `SEO-CONTENT-004`: title 不应重复
- `SEO-CONTENT-005`: description 不应重复
- `SEO-CONTENT-006`: 主体内容不应高度重复
- `SEO-CONTENT-007`: 内链目标健康度
- `SEO-MEDIA-001`: 图片 alt 覆盖率
- `SEO-MEDIA-002`: 图片尺寸信息完整
- `SEO-I18N-001`: 有效的 hreflang 语言代码
- `SEO-I18N-002`: hreflang href 必须是绝对 URL
- `SEO-I18N-003`: hreflang 应包含 self (自身) 引用
- `SEO-I18N-004`: hreflang 与 canonical 保持一致
- `SEO-CWV-001`: 响应时间代理 LCP 风险
- `SEO-CWV-002`: Head 阻塞脚本代理 INP 风险
- `SEO-CWV-003`: 缺失图片尺寸代理 CLS 风险
- `SEO-REDIRECT-001`: 重定向跳转限制
- `SEO-REDIRECT-002`: 禁止协议降级重定向
- `SEO-NORMALIZE-001`: 索引页统一 HTTPS
- `SEO-NORMALIZE-002`: 统一主域名格式
- `SEO-NORMALIZE-003`: 统一协议版本
- `SEO-HOST-001`: robots.txt 可访问
- `SEO-HOST-002`: sitemap 可访问
- `SEO-HOST-003`: robots 禁止屏蔽整个站点
- `SEO-HOST-004`: robots 不应屏蔽静态资源
- `SEO-HOST-005`: 有效的 sitemap 结构
- `SEO-HOST-006`: sitemap 覆盖率下限
- `SEO-RENDER-001`: SEO 标签禁止仅通过 CSR 注入
- `SEO-GATE-001`: P0 阻塞
- `SEO-GATE-002`: 通过率阈值 >= 99.5%

注意:
- 本文档是执行标准的摘要。
- 有关详细的规则定义、失败示例和修复路径，请参阅 `SEO-Rule-Handbook-v1.0.zh-CN.md`。
