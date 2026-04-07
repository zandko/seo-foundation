# SEO 规则手册 v1.0 (完整规范) (SEO Rule Handbook v1.0 - Full Specification)

## 文档控制 (Document Control)

| 字段 (Field) | 值 (Value) |
| --- | --- |
| 文档 ID | SEO-RULE-HB-v1.0 |
| 版本 | v1.0 |
| 状态 | 正式版本 (Official Version) |
| 生效日期 | 2026-04-03 |
| 最近更新 | 2026-04-03 |
| 归档类别 | SEO-Archive |
| 权限级别 | L2 (规则手册 - Rule Handbook) |
| 审批状态 | 已批准归档 |

## 修订历史 (Revision History)

| 版本 | 日期 | 变更类型 | 备注 |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | 初始版本 | 正式归档版本 |

相关快速阅读:
- 发布前核查清单: `standards/SEO-Release-Checklist-v1.0.zh-CN.md`
- 失败示例库: `standards/SEO-Failure-Examples-by-PageType-v1.0.zh-CN.md`
- 术语表: `standards/SEO-Glossary-v1.0.zh-CN.md`

## 1. 本手册解决什么问题？ (What Problems Does This Handbook Solve?)

本文档只做一件事: 将 SEO 规则定义为“每个人都能理解并执行的统一标准”。  
每条规则包括:
- 目标 (Goal)
- 触发条件 (Trigger)
- 成功标准 (Success Criteria)
- 失败示例 (Failure Example)
- 严重级别和阻塞状态 (Severity and Blocking Status)
- 修复路径 (Remediation Path)

## 2. 评估标准 (通用原则) (Evaluation Criteria - General Principles)

- 页面输入遵循统一字段: `url pageType indexable title description canonical robots schema`
- 严重级别: `P0` 阻塞 (Blocking)，`P1` 非阻塞但修复是强制性的
- 发布门禁标准 (必须同时满足):
  - `blocking Violations` (阻塞性违规) = 0
  - `passRate` (通过率) >= 99.5%

## 3. 统一字段定义 (Unified Field Definitions)

- `url`: 页面的绝对 URL
- `pageType`: `pdp | plp | brand | campaign | content | generic`
- `indexable` (可索引性): 页面是否可索引 (布尔值)
- `title` (标题): 页面标题
- `description` (描述): 页面描述
- `canonical` (规范链接): 规范 URL
- `robots` (Robots 标签): 索引指令
- `schema` (结构化数据): JSON-LD 对象或数组

## 4. 预期映射: pageType 和 schema (Expected Mapping: pageType and schema)

- `pdp`: `Product`
- `plp`: `CollectionPage + BreadcrumbList`
- `brand`: `WebPage + BreadcrumbList`
- `campaign`: `WebPage`
- `content`: `Article/BlogPosting + BreadcrumbList`

## 5. 规则概览 (快速参考) (Rule Overview - Quick Reference)

| 规则 ID | 名称 | 严重级别 | 是否阻塞 |
| --- | --- | --- | --- |
| SEO-CONTRACT-001 | title 非空 | P0 | true |
| SEO-CONTRACT-002 | canonical 非空 | P0 | true |
| SEO-CONTRACT-003 | 索引页 description 非空 | P0 | true |
| SEO-CONTRACT-004 | robots 无冲突 | P0 | true |
| SEO-CONTRACT-005 | 有效的 pageType | P0 | true |
| SEO-CANONICAL-001 | canonical 必须是绝对 URL | P0 | true |
| SEO-CANONICAL-002 | canonical 不含追踪参数 | P1 | false |
| SEO-CANONICAL-003 | canonical 应匹配最终 URL | P1 | false |
| SEO-CANONICAL-004 | 唯一的 canonical 标签 | P1 | false |
| SEO-CANONICAL-005 | 参数页 canonical 收敛 | P1 | false |
| SEO-CANONICAL-006 | 分页页 canonical 保留页码参数 | P1 | false |
| SEO-INDEX-001 | 页面状态码必须为 200 | P0 | true |
| SEO-INDEX-002 | 页面内容类型必须为 HTML | P0 | true |
| SEO-INDEX-003 | 索引页禁止被 noindex 阻塞 | P0 | true |
| SEO-INDEX-004 | 不鼓励使用 meta refresh | P1 | false |
| SEO-INDEX-005 | 过滤/排序参数页索引策略 | P1 | false |
| SEO-SCHEMA-001 | 索引页 schema 存在 | P1 | false |
| SEO-SCHEMA-002 | schema 包含 @context/@type | P0 | true |
| SEO-SCHEMA-004 | schema @context 必须是 schema.org | P0 | true |
| SEO-SCHEMA-005 | schema 类型应匹配 pageType | P1 | false |
| SEO-SCHEMA-006 | JSON-LD 必须可解析 | P1 | false |
| SEO-SCHEMA-007 | JSON-LD 核心字段完整 | P1 | false |
| SEO-SCHEMA-008 | microdata itemscope/type 完整性 | P1 | false |
| SEO-SOCIAL-001 | OG 核心字段完整 | P1 | false |
| SEO-SOCIAL-002 | Twitter Card 完整 | P1 | false |
| SEO-CONTENT-001 | 页面主体内容下限 | P1 | false |
| SEO-CONTENT-002 | 页面必须有 H1 | P1 | false |
| SEO-CONTENT-003 | H1 应唯一 | P1 | false |
| SEO-CONTENT-004 | title 不应重复 | P1 | false |
| SEO-CONTENT-005 | description 不应重复 | P1 | false |
| SEO-CONTENT-006 | 主体内容不应高度重复 | P1 | false |
| SEO-CONTENT-007 | 内链目标健康度 | P1 | false |
| SEO-MEDIA-001 | 图片 alt 覆盖率 | P1 | false |
| SEO-MEDIA-002 | 图片尺寸完整性 | P1 | false |
| SEO-I18N-001 | 有效的 hreflang 语言代码 | P1 | false |
| SEO-I18N-002 | hreflang href 必须是绝对 URL | P1 | false |
| SEO-I18N-003 | hreflang 应包含 self 引用 | P1 | false |
| SEO-I18N-004 | hreflang 与 canonical 一致 | P1 | false |
| SEO-CWV-001 | 响应时间代理 LCP 风险 | P1 | false |
| SEO-CWV-002 | Head 阻塞脚本代理 INP 风险 | P1 | false |
| SEO-CWV-003 | 缺失图片尺寸代理 CLS 风险 | P1 | false |
| SEO-REDIRECT-001 | 重定向跳数限制 | P1 | false |
| SEO-REDIRECT-002 | 禁止协议降级重定向 | P1 | false |
| SEO-NORMALIZE-001 | 索引页统一 HTTPS | P1 | false |
| SEO-NORMALIZE-002 | 统一主域名格式 | P1 | false |
| SEO-NORMALIZE-003 | 统一协议版本 | P1 | false |
| SEO-HOST-001 | robots.txt 可访问 | P1 | false |
| SEO-HOST-002 | sitemap 可访问 | P1 | false |
| SEO-HOST-003 | robots 禁止屏蔽整个站点 | P0 | true |
| SEO-HOST-004 | robots 不应屏蔽静态资源 | P1 | false |
| SEO-HOST-005 | 有效的 sitemap 结构 | P1 | false |
| SEO-HOST-006 | sitemap 覆盖率下限 | P1 | false |
| SEO-RENDER-001 | SEO 标签禁止仅通过 CSR 注入 | P0 | true |
| SEO-GATE-001 | P0 阻塞 | P0 | true |
| SEO-GATE-002 | 通过率阈值 >= 99.5% | P0 | true |

## 6. 详细规则说明 (完整) (Detailed Rule Descriptions - Full)

### SEO-CONTRACT-001

- **目标 (Goal)**: 确保页面具有可读且可索引的标题。
- **触发条件 (Trigger)**: 任何页面。
- **成功标准 (Success Criteria)**: `title` 非空且去除空格后的长度 > 0。
- **失败示例 (Failure Example)**: `title=""`
- **严重级别 (Severity)**: `P0`, 阻塞 (Blocking)。
- **修复路径 (Remediation Path)**: 在模板中统一输出标题，避免针对单个页面进行即兴拼接。

### SEO-CONTRACT-002

- **目标 (Goal)**: 为每个页面声明规范链接 (canonical URL)。
- **触发条件 (Trigger)**: 任何页面。
- **成功标准 (Success Criteria)**: `canonical` 非空。
- **失败示例 (Failure Example)**: `canonical=""`
- **严重级别 (Severity)**: `P0`, 阻塞 (Blocking)。
- **修复路径 (Remediation Path)**: 提供统一的 canonical 生成函数。

### SEO-CONTRACT-003

- **目标 (Goal)**: 可索引页面必须包含描述信息。
- **触发条件 (Trigger)**: `indexable=true`。
- **成功标准 (Success Criteria)**: `description` 非空。
- **失败示例 (Failure Example)**: 可索引页面 `description=""`。
- **严重级别 (Severity)**: `P0`, 阻塞 (Blocking)。
- **修复路径 (Remediation Path)**: 在模板层面提供描述兜底策略。

### SEO-CONTRACT-004

- **目标 (Goal)**: 防止矛盾的 robots 指令。
- **触发条件 (Trigger)**: 任何页面。
- **成功标准 (Success Criteria)**: `robots` 不同时包含 `index` 和 `noindex`。
- **失败示例 (Failure Example)**: `robots="index,noindex,follow"`
- **严重级别 (Severity)**: `P0`, 阻塞 (Blocking)。
- **修复路径 (Remediation Path)**: 统一 robots 生成逻辑。

### SEO-CONTRACT-005

- **目标 (Goal)**: 页面类型可识别且可管理。
- **触发条件 (Trigger)**: 任何页面。
- **成功标准 (Success Criteria)**: `pageType` 在枚举集合内。
- **失败示例 (Failure Example)**: `pageType="unknown"`
- **严重级别 (Severity)**: `P0`, 阻塞 (Blocking)。
- **修复路径 (Remediation Path)**: 在路由和模板层面统一 pageType 枚举。

### SEO-CANONICAL-001

- **目标 (Goal)**: canonical 必须在全球范围内唯一可定位。
- **触发条件 (Trigger)**: 带有 canonical 的页面。
- **成功标准 (Success Criteria)**: canonical 是绝对 URL (`http/https`)。
- **失败示例 (Failure Example)**: `canonical="/product/123"`
- **严重级别 (Severity)**: `P0`, 阻塞 (Blocking)。
- **修复路径 (Remediation Path)**: 统一补全域名和协议。

### SEO-CANONICAL-002

- **目标 (Goal)**: 避免带有追踪参数的 canonical 污染索引。
- **触发条件 (Trigger)**: 带有 canonical 的页面。
- **成功标准 (Success Criteria)**: canonical 不包含 `utm_*`, `spm`, `from`。
- **失败示例 (Failure Example)**: `...?utm_source=ad`
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 在输出前执行 canonical 参数清理。

### SEO-CANONICAL-003

- **目标 (Goal)**: 确保 canonical 指向当前页面的主要索引地址。
- **触发条件 (Trigger)**: canonical 和最终 URL 均可规范化。
- **成功标准 (Success Criteria)**: normalize(canonical) 与 normalize(finalUrl) 一致。
- **失败示例 (Failure Example)**: canonical 指向旧路径或不正确的站点路径。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 统一 canonical 生成逻辑，避免多点模板拼接。

### SEO-CANONICAL-004

- **目标 (Goal)**: 避免 canonical 信号冲突。
- **触发条件 (Trigger)**: 页面输出 canonical 标签。
- **成功标准 (Success Criteria)**: canonical 标签数量 <= 1。
- **失败示例 (Failure Example)**: 布局和页面组件重复输出 canonical。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 统一 head 输出点，禁止重复注入。

### SEO-CANONICAL-005

- **目标 (Goal)**: 参数页应将 canonical 收敛至主地址。
- **触发条件 (Trigger)**: `indexable=true` 且存在非分页查询参数。
- **成功标准 (Success Criteria)**: canonical 不包含查询参数。
- **失败示例 (Failure Example)**: `canonical=https://site/list?color=red&page=2`
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 为参数页 canonical 输出统一的无参数主 URL。

### SEO-CANONICAL-006

- **目标 (Goal)**: 分页页应在 canonical 中保留页码语义。
- **触发条件 (Trigger)**: `indexable=true` 且仅有分页参数且 `page>1`。
- **成功标准 (Success Criteria)**: canonical 包含当前页码参数。
- **失败示例 (Failure Example)**: `/list?page=3` 的 canonical 指向 `/list`。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 为分页页 canonical 保留当前页码参数。

### SEO-INDEX-001

- **目标 (Goal)**: 确保页面可以被稳定抓取。
- **触发条件 (Trigger)**: 任何页面。
- **成功标准 (Success Criteria)**: HTTP 状态码为 200。
- **失败示例 (Failure Example)**: 301/302 重定向链、404、500。
- **严重级别 (Severity)**: `P0`, 阻塞 (Blocking)。
- **修复路径 (Remediation Path)**: 修复路由和重定向策略，收敛至最终的 200 URL。

### SEO-INDEX-002

- **目标 (Goal)**: 确保页面以 HTML 格式输出。
- **触发条件 (Trigger)**: 任何页面。
- **成功标准 (Success Criteria)**: content-type 包含 `text/html` 或 `application/xhtml+xml`。
- **失败示例 (Failure Example)**: 返回 JSON 或纯文本错误页。
- **严重级别 (Severity)**: `P0`, 阻塞 (Blocking)。
- **修复路径 (Remediation Path)**: 在网关和渲染层修复内容类型输出。

### SEO-INDEX-003

- **目标 (Goal)**: 防止索引页被意外的 noindex 阻塞。
- **触发条件 (Trigger)**: `indexable=true`。
- **成功标准 (Success Criteria)**: `meta robots` 和 `X-Robots-Tag` 均不包含 `noindex`。
- **失败示例 (Failure Example)**: 页面 head 或响应头中存在 `noindex`。
- **严重级别 (Severity)**: `P0`, 阻塞 (Blocking)。
- **修复路径 (Remediation Path)**: 统一 robots 和响应头策略，基于环境白名单配置。

### SEO-INDEX-004

- **目标 (Goal)**: 避免客户端刷新跳转影响抓取稳定性。
- **触发条件 (Trigger)**: 页面包含 `meta http-equiv=refresh`。
- **成功标准 (Success Criteria)**: 不使用 meta refresh。
- **失败示例 (Failure Example)**: 页面加载后通过 meta refresh 重定向。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 使用服务器端 301/302 或应用路由重定向替代。

### SEO-INDEX-005

- **目标 (Goal)**: 控制过滤/排序参数页的索引膨胀。
- **触发条件 (Trigger)**: `indexable=true` 且存在非分页查询参数。
- **成功标准 (Success Criteria)**: 页面为 noindex，或者 canonical 收敛至无参数主地址。
- **失败示例 (Failure Example)**: 过滤页可索引且 canonical 保留了过滤参数。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 对过滤页输出 noindex 或收敛 canonical。

### SEO-SCHEMA-001

- **目标 (Goal)**: 索引页具备基础结构化数据。
- **触发条件 (Trigger)**: `indexable=true` 且 `pageType != generic`。
- **成功标准 (Success Criteria)**: 至少存在一个 `schema`。
- **失败示例 (Failure Example)**: `schema=[]`。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 默认模板输出基础 schema。

### SEO-SCHEMA-002

- **目标 (Goal)**: 结构化数据的基础结构完整。
- **触发条件 (Trigger)**: 带有 schema 的页面。
- **成功标准 (Success Criteria)**: 每个 schema 均包含 `@context` 和 `@type`。
- **失败示例 (Failure Example)**: `{ "@type":"Product" }`。
- **严重级别 (Severity)**: `P0`, 阻塞 (Blocking)。
- **修复路径 (Remediation Path)**: Schema 构造器强制要求最小字段。

### SEO-SCHEMA-004

- **目标 (Goal)**: 统一 schema 的语义空间。
- **触发条件 (Trigger)**: 带有 schema 的页面。
- **成功标准 (Success Criteria)**: `@context === "https://schema.org"`。
- **失败示例 (Failure Example)**: `"http://schema.org"` 或其他 context。
- **严重级别 (Severity)**: `P0`, 阻塞 (Blocking)。
- **修复路径 (Remediation Path)**: 使用统一常量，禁止业务端随意覆盖。

### SEO-SCHEMA-005

- **目标 (Goal)**: Schema 类型与页面意图一致。
- **触发条件 (Trigger)**: `indexable=true` 且存在 schema。
- **成功标准 (Success Criteria)**: Schema `@type` 包含该 pageType 对应的预期类型。
- **失败示例 (Failure Example)**: `pageType=pdp` 但 schema 中没有 `Product`。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 基于 pageType 绑定 schema 模板。

### SEO-SCHEMA-006

- **目标 (Goal)**: 确保 JSON-LD 可被解析和消费。
- **触发条件 (Trigger)**: 存在 JSON-LD 脚本。
- **成功标准 (Success Criteria)**: `jsonld_parse_error_count = 0`。
- **失败示例 (Failure Example)**: JSON-LD 语法错误 (逗号、引号、括号)。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 修复 JSON-LD 语法并增加构建前验证。

### SEO-SCHEMA-007

- **目标 (Goal)**: 确保结构化数据核心语义完整。
- **触发条件 (Trigger)**: `indexable=true` 且存在 schema。
- **成功标准 (Success Criteria)**: 主实体覆盖了核心字段 (例如 `name/description/offers`)。
- **失败示例 (Failure Example)**: Product 缺少 `offers.priceCurrency`。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 基于 pageType 固化 schema 模板字段。

### SEO-SCHEMA-008

- **目标 (Goal)**: 确保 microdata 基础语义完整。
- **触发条件 (Trigger)**: 存在 `itemscope`。
- **成功标准 (Success Criteria)**: itemscope 节点声明了 itemtype。
- **失败示例 (Failure Example)**: 仅使用 itemscope/itemprop，缺失 itemtype。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 为每个 itemscope 明确定义 itemtype。

### SEO-SOCIAL-001

- **目标 (Goal)**: 提高社交分发摘要的一致性。
- **触发条件 (Trigger)**: `indexable=true`。
- **成功标准 (Success Criteria)**: `og:title` 和 `og:description` 非空。
- **失败示例 (Failure Example)**: 仅输出 title，无 OG 输出。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 统一 OG 生成函数。

### SEO-SOCIAL-002

- **目标 (Goal)**: 提高 Twitter card 兼容性。
- **触发条件 (Trigger)**: `indexable=true`。
- **成功标准 (Success Criteria)**: `twitter:card` 非空。
- **失败示例 (Failure Example)**: 缺失 `twitter:card`。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 默认输出 `summary_large_image` (或平台标准值)。

### SEO-CONTENT-001

- **目标 (Goal)**: 避免内容稀薄页面。
- **触发条件 (Trigger)**: `indexable=true`。
- **成功标准 (Success Criteria)**: `wordCount >= 80`。
- **失败示例 (Failure Example)**: 正文几乎为空，仅有壳内容。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 补充主要信息板块。

### SEO-CONTENT-002

- **目标 (Goal)**: 确保页面主标题存在。
- **触发条件 (Trigger)**: 任何页面。
- **成功标准 (Success Criteria)**: `h1Count >= 1`。
- **失败示例 (Failure Example)**: 无 H1。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 补充与页面主题一致的 H1。

### SEO-CONTENT-003

- **目标 (Goal)**: 避免主标题信号分散。
- **触发条件 (Trigger)**: 任何页面。
- **成功标准 (Success Criteria)**: `h1Count <= 1`。
- **失败示例 (Failure Example)**: 多个 H1 并存。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 收敛至唯一的 H1。

### SEO-MEDIA-001

- **目标 (Goal)**: 提高图片可理解性。
- **触发条件 (Trigger)**: `imageCount > 0`。
- **成功标准 (Success Criteria)**: `imageMissingAltRatio <= 0.2`。
- **失败示例 (Failure Example)**: 大量图片缺失 alt 标签。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 批量补全 alt 文本。

### SEO-MEDIA-002

- **目标 (Goal)**: 提高渲染稳定性。
- **触发条件 (Trigger)**: `imageCount > 0`。
- **成功标准 (Success Criteria)**: `imageMissingDimensionsRatio <= 0.5`。
- **失败示例 (Failure Example)**: 大量图片缺失 width/height。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 输出固定尺寸或占位比例。

### SEO-CONTENT-004

- **目标 (Goal)**: 避免 title 重复导致页面区分度下降。
- **触发条件 (Trigger)**: 当前检查集中存在重复 title。
- **成功标准 (Success Criteria)**: title 在检查集中唯一。
- **失败示例 (Failure Example)**: 多个页面共享相同标题。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 在 title 模板中引入页面区分变量。

### SEO-CONTENT-005

- **目标 (Goal)**: 避免 description 重复。
- **触发条件 (Trigger)**: 当前检查集中存在重复 description。
- **成功标准 (Success Criteria)**: description 在检查集中唯一。
- **失败示例 (Failure Example)**: 列表页和详情页共享相同描述。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 基于页面语义生成描述。

### SEO-CONTENT-006

- **目标 (Goal)**: 降低主体内容重复比例。
- **触发条件 (Trigger)**: 当前检查集存在主体内容指纹重复。
- **成功标准 (Success Criteria)**: 主体内容指纹在检查集中唯一。
- **失败示例 (Failure Example)**: 大量模板壳页面，正文内容几乎完全一致。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 补充页面特有的主体内容。

### SEO-CONTENT-007

- **目标 (Goal)**: 确保内链可用性。
- **触发条件 (Trigger)**: 页面的内链目标落入检查集。
- **成功标准 (Success Criteria)**: 目标页面状态码健康。
- **失败示例 (Failure Example)**: 内链指向 404/抓取失败页面。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 修复死链或更新重定向策略。

### SEO-I18N-001

- **目标 (Goal)**: 确保 hreflang 语法有效。
- **触发条件 (Trigger)**: 存在 hreflang。
- **成功标准 (Success Criteria)**: 语言代码符合标准或为 `x-default`。
- **失败示例 (Failure Example)**: `hreflang="cn_en"`。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 统一 hreflang 语言代码格式。

### SEO-I18N-002

- **目标 (Goal)**: 确保 hreflang 目标可定位。
- **触发条件 (Trigger)**: 存在 hreflang。
- **成功标准 (Success Criteria)**: href 是绝对 URL。
- **失败示例 (Failure Example)**: `href="/en/product/1"`。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 为 hreflang 输出绝对 URL。

### SEO-I18N-003

- **目标 (Goal)**: 确保 hreflang 包含完整的自引用。
- **触发条件 (Trigger)**: 存在 hreflang。
- **成功标准 (Success Criteria)**: hreflang 集合中包含当前页面 URL。
- **失败示例 (Failure Example)**: 缺失当前语言页面的 self 条目。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 每页输出包含 self 的 hreflang 集合。

### SEO-I18N-004

- **目标 (Goal)**: 避免 canonical 与 hreflang 矛盾。
- **触发条件 (Trigger)**: 存在 hreflang 且 canonical 可比。
- **成功标准 (Success Criteria)**: hreflang 集合覆盖了 canonical URL。
- **失败示例 (Failure Example)**: canonical 指向的 URL 未在 hreflang 中声明。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 统一 canonical 和 hreflang 生成源。

### SEO-CWV-001

- **目标 (Goal)**: 快速识别首字节性能风险。
- **触发条件 (Trigger)**: 页面响应时间可用。
- **成功标准 (Success Criteria)**: `responseTimeMs <= 1200`。
- **失败示例 (Failure Example)**: 页面响应持续 > 1200ms。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 优化首字节响应、缓存及关键资源加载。

### SEO-CWV-002

- **目标 (Goal)**: 减少阻塞脚本造成的交互风险。
- **触发条件 (Trigger)**: head 脚本可解析。
- **成功标准 (Success Criteria)**: `headBlockingScriptCount = 0`。
- **失败示例 (Failure Example)**: head 中存在同步外链脚本。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 脚本改为 defer/async/module 以减少首屏阻塞。

### SEO-CWV-003

- **目标 (Goal)**: 减少布局偏移风险。
- **触发条件 (Trigger)**: `imageCount > 0`。
- **成功标准 (Success Criteria)**: `imageMissingDimensionsRatio <= 0.2`。
- **失败示例 (Failure Example)**: 大量图片缺失 width/height。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 补充尺寸或占位比例。

### SEO-REDIRECT-001

- **目标 (Goal)**: 控制重定向链深度。
- **触发条件 (Trigger)**: 存在重定向链。
- **成功标准 (Success Criteria)**: `redirectCount <= 2`。
- **失败示例 (Failure Example)**: 旧链接在到达目标页前重定向多次。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 收敛历史重定向链，减少中间层级。

### SEO-REDIRECT-002

- **目标 (Goal)**: 避免协议降级。
- **触发条件 (Trigger)**: 存在重定向链。
- **成功标准 (Success Criteria)**: 链中不出现 `https -> http`。
- **失败示例 (Failure Example)**: https 页面重定向回 http 页面。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 纠正 CDN/网关重定向策略，强制 https。

### SEO-NORMALIZE-001

- **目标 (Goal)**: 索引页协议统一。
- **触发条件 (Trigger)**: `indexable=true`。
- **成功标准 (Success Criteria)**: 最终 URL 协议为 `https`。
- **失败示例 (Failure Example)**: 索引页仍以 http 暴露。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 统一全站索引入口为 https。

### SEO-NORMALIZE-002

- **目标 (Goal)**: 统一主域名格式。
- **触发条件 (Trigger)**: 同一 apex host 存在 www 和 non-www 混用。
- **成功标准 (Success Criteria)**: 同一站点仅存在一种主域名格式。
- **失败示例 (Failure Example)**: www 和根域名均可被索引。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 统一主域名并配合 301 收敛。

### SEO-NORMALIZE-003

- **目标 (Goal)**: 统一协议版本。
- **触发条件 (Trigger)**: 同一路径存在 http 和 https 版本。
- **成功标准 (Success Criteria)**: 同一路径仅保留一种协议版本。
- **失败示例 (Failure Example)**: 同一页面的 http/https 版本均返回可索引内容。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 统一 canonical URL 和重定向策略。

### SEO-HOST-001

- **目标 (Goal)**: 确保 robots.txt 可访问。
- **触发条件 (Trigger)**: 单次审计时的站点基础检查。
- **成功标准 (Success Criteria)**: `/robots.txt` 可访问。
- **失败示例 (Failure Example)**: robots 返回 404 或超时。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 修复 robots 路由和发布配置。

### SEO-HOST-002

- **目标 (Goal)**: 确保 sitemap 可访问。
- **触发条件 (Trigger)**: 单次审计时的站点基础检查。
- **成功标准 (Success Criteria)**: sitemap URL 可访问。
- **失败示例 (Failure Example)**: `/sitemap.xml` 不可访问。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 发布 sitemap 或纠正路径。

### SEO-HOST-003

- **目标 (Goal)**: 防止全站屏蔽抓取。
- **触发条件 (Trigger)**: 单次审计时的站点基础检查。
- **成功标准 (Success Criteria)**: 不出现 `User-agent:* + Disallow:/`。
- **失败示例 (Failure Example)**: 生产环境 robots 屏蔽了全站。
- **严重级别 (Severity)**: `P0`, 阻塞 (Blocking)。
- **修复路径 (Remediation Path)**: 移除全站屏蔽配置。

### SEO-HOST-004

- **目标 (Goal)**: 避免屏蔽关键静态资源。
- **触发条件 (Trigger)**: 单次审计时的站点基础检查。
- **成功标准 (Success Criteria)**: robots 不屏蔽 `_next/_nuxt/static/assets/js/css`。
- **失败示例 (Failure Example)**: robots 屏蔽了静态资源目录。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 允许抓取关键静态资源。

### SEO-HOST-005

- **目标 (Goal)**: 确保 sitemap 结构可消费。
- **触发条件 (Trigger)**: sitemap 可访问。
- **成功标准 (Success Criteria)**: sitemap 为有效 XML (urlset/sitemapindex)。
- **失败示例 (Failure Example)**: sitemap 返回非 XML 内容。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 修复 sitemap 生成器输出。

### SEO-HOST-006

- **目标 (Goal)**: 确保 sitemap 覆盖关键 URL。
- **触发条件 (Trigger)**: sitemap 可访问且存在检查样本。
- **成功标准 (Success Criteria)**: 覆盖率 `>= 0.3`。
- **失败示例 (Failure Example)**: 关键页面未包含在 sitemap 中。
- **严重级别 (Severity)**: `P1`, 非阻塞。
- **修复路径 (Remediation Path)**: 将关键的可索引页面包含在 sitemap 中。

### SEO-RENDER-001

- **目标 (Goal)**: 确保搜索引擎能看到关键 SEO 标签。
- **触发条件 (Trigger)**: 页面声明了 `renderMode`。
- **成功标准 (Success Criteria)**: `renderMode != "csr-only"`。
- **失败示例 (Failure Example)**: 仅通过 CSR 注入 title/meta/canonical。
- **严重级别 (Severity)**: `P0`, 阻塞 (Blocking)。
- **修复路径 (Remediation Path)**: 改为 SSR 或 prerender 输出关键标签。

### SEO-GATE-001

- **目标 (Goal)**: 阻塞 P0 风险上线。
- **触发条件 (Trigger)**: 门禁聚合阶段。
- **成功标准 (Success Criteria)**: 活跃 `P0 = 0`。
- **失败示例 (Failure Example)**: 存在任何 P0。
- **严重级别 (Severity)**: `P0`, 阻塞 (Blocking)。
- **修复路径 (Remediation Path)**: 先清除 P0，再考虑其他优化。

### SEO-GATE-002

- **目标 (Goal)**: 控制整体质量下限。
- **触发条件 (Trigger)**: 门禁聚合阶段。
- **成功标准 (Success Criteria)**: `passRate >= 99.5%`。
- **失败示例 (Failure Example)**: `passRate=99.1%`。
- **严重级别 (Severity)**: `P0`, 阻塞 (Blocking)。
- **修复路径 (Remediation Path)**: 重点清除高频违规规则。

## 7. 人工审查核查清单 (Manual Review Checklist)

- 检查是否所有 `P0` 违规已清除。
- 检查 `passRate` (通过率) 是否达标。
- 检查高频 `P1` 违规是否集中在少数几条规则。
- 最后，检查重复违规是否在持续减少。
