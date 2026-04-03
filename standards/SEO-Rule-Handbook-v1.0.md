# SEO 规则手册 v1.0（完整说明）

## Document Control

| Field | Value |
| --- | --- |
| Document ID | SEO-RULE-HB-v1.0 |
| Version | v1.0 |
| Status | 正式版 |
| Effective Date | 2026-04-03 |
| Last Updated | 2026-04-03 |
| Archive Class | SEO-Standards |
| Authority Level | L2（规则手册） |
| Approval Status | Approved for Archive |

## Revision History

| Version | Date | Change Type | Notes |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | Initial | 正式归档版本 |

配套速读：
- 发布前必查清单：`standards/SEO-Release-Checklist-v1.0.md`
- 失败示例库：`standards/SEO-Failure-Examples-by-PageType-v1.0.md`
- 术语表：`standards/SEO-Glossary-v1.0.md`

## 1. 这份手册解决什么问题

这份文档只做一件事：把 SEO 规则写成“任何人都能统一理解和执行”的口径。  
每条规则都包含：
- 规则目标
- 触发条件
- 通过条件
- 失败样例
- 严重级别与是否阻断
- 修复方向

## 2. 判定口径（总则）

- 页面输入遵循统一字段：`url pageType indexable title description canonical robots schema`
- 规则严重级别：`P0` 阻断，`P1` 不阻断但必须修复闭环
- 发布通过条件（同时满足）：
- `blocking 违规 = 0`
- `passRate >= 99.5%`

## 3. 统一字段口径

- `url`：页面绝对 URL
- `pageType`：`pdp | plp | brand | campaign | content | generic`
- `indexable`：是否可索引（布尔值）
- `title`：页面标题
- `description`：页面描述
- `canonical`：规范 URL
- `robots`：索引指令
- `schema`：JSON-LD 对象或数组

## 4. pageType 与 schema 期望映射

- `pdp`：`Product`
- `plp`：`CollectionPage + BreadcrumbList`
- `brand`：`WebPage + BreadcrumbList`
- `campaign`：`WebPage`
- `content`：`Article/BlogPosting + BreadcrumbList`

## 5. 规则总览（速查）

| Rule ID | 名称 | Severity | Blocking |
| --- | --- | --- | --- |
| SEO-CONTRACT-001 | title 非空 | P0 | true |
| SEO-CONTRACT-002 | canonical 非空 | P0 | true |
| SEO-CONTRACT-003 | 索引页 description 非空 | P0 | true |
| SEO-CONTRACT-004 | robots 无冲突 | P0 | true |
| SEO-CONTRACT-005 | pageType 合法 | P0 | true |
| SEO-CANONICAL-001 | canonical 必须绝对 URL | P0 | true |
| SEO-CANONICAL-002 | canonical 不含追踪参数 | P1 | false |
| SEO-CANONICAL-003 | canonical 应与最终 URL 一致 | P1 | false |
| SEO-CANONICAL-004 | canonical 标签唯一 | P1 | false |
| SEO-CANONICAL-005 | 参数页 canonical 建议收敛 | P1 | false |
| SEO-CANONICAL-006 | 分页页 canonical 保留页码参数 | P1 | false |
| SEO-INDEX-001 | 页面状态码必须 200 | P0 | true |
| SEO-INDEX-002 | 页面内容类型必须 HTML | P0 | true |
| SEO-INDEX-003 | 索引页不得被 noindex 阻断 | P0 | true |
| SEO-INDEX-004 | 不建议使用 meta refresh | P1 | false |
| SEO-INDEX-005 | 筛选/排序参数页索引策略 | P1 | false |
| SEO-SCHEMA-001 | 索引页 schema 存在 | P1 | false |
| SEO-SCHEMA-002 | schema 包含 @context/@type | P0 | true |
| SEO-SCHEMA-004 | schema @context 必须 schema.org | P0 | true |
| SEO-SCHEMA-005 | schema 类型应匹配 pageType | P1 | false |
| SEO-SCHEMA-006 | JSON-LD 必须可解析 | P1 | false |
| SEO-SCHEMA-007 | JSON-LD 核心字段完整 | P1 | false |
| SEO-SCHEMA-008 | microdata itemscope/type 完整性 | P1 | false |
| SEO-SCHEMA-009 | JSON-LD 与 microdata 类型一致性 | P1 | false |
| SEO-SOCIAL-001 | OG 基础字段完整 | P1 | false |
| SEO-SOCIAL-002 | Twitter Card 完整 | P1 | false |
| SEO-CONTENT-001 | 页面主体信息量下限 | P1 | false |
| SEO-CONTENT-002 | 页面必须有 H1 | P1 | false |
| SEO-CONTENT-003 | H1 应唯一 | P1 | false |
| SEO-CONTENT-004 | title 不应重复 | P1 | false |
| SEO-CONTENT-005 | description 不应重复 | P1 | false |
| SEO-CONTENT-006 | 正文内容不应高度重复 | P1 | false |
| SEO-CONTENT-007 | 内部链接目标健康 | P1 | false |
| SEO-MEDIA-001 | 图片 alt 覆盖率 | P1 | false |
| SEO-MEDIA-002 | 图片尺寸信息完整 | P1 | false |
| SEO-I18N-001 | hreflang 语言码合法 | P1 | false |
| SEO-I18N-002 | hreflang href 必须绝对 URL | P1 | false |
| SEO-I18N-003 | hreflang 应包含 self 引用 | P1 | false |
| SEO-I18N-004 | hreflang 与 canonical 一致 | P1 | false |
| SEO-CWV-001 | 响应耗时代理 LCP 风险 | P1 | false |
| SEO-CWV-002 | Head 阻塞脚本代理 INP 风险 | P1 | false |
| SEO-CWV-003 | 图片尺寸缺失代理 CLS 风险 | P1 | false |
| SEO-REDIRECT-001 | 重定向跳数上限 | P1 | false |
| SEO-REDIRECT-002 | 禁止协议降级跳转 | P1 | false |
| SEO-NORMALIZE-001 | 索引页统一 HTTPS | P1 | false |
| SEO-NORMALIZE-002 | 主域名形态统一 | P1 | false |
| SEO-NORMALIZE-003 | 协议版本统一 | P1 | false |
| SEO-HOST-001 | robots.txt 可访问 | P1 | false |
| SEO-HOST-002 | sitemap 可访问 | P1 | false |
| SEO-HOST-003 | robots 不得全站禁抓 | P0 | true |
| SEO-HOST-004 | robots 不应屏蔽静态资源 | P1 | false |
| SEO-HOST-005 | sitemap 结构合法 | P1 | false |
| SEO-HOST-006 | sitemap 覆盖率下限 | P1 | false |
| SEO-RENDER-001 | SEO 标签不能仅 CSR 注入 | P0 | true |
| SEO-GATE-001 | P0 阻断 | P0 | true |
| SEO-GATE-002 | 通过率阈值 >= 99.5% | P0 | true |

## 6. 逐条规则说明（完整）

### SEO-CONTRACT-001

- 目标：确保页面有可读且可索引标题
- 触发：任意页面
- 通过条件：`title` 非空且去空白后长度 > 0
- 失败样例：`title=""`
- 严重级别：`P0`，阻断
- 修复方向：在模板统一输出 title，避免按页面临时拼接

### SEO-CONTRACT-002

- 目标：每页都声明 canonical
- 触发：任意页面
- 通过条件：`canonical` 非空
- 失败样例：`canonical=""`
- 严重级别：`P0`，阻断
- 修复方向：提供统一 canonical 生成函数

### SEO-CONTRACT-003

- 目标：索引页必须有描述信息
- 触发：`indexable=true`
- 通过条件：`description` 非空
- 失败样例：索引页 `description=""`
- 严重级别：`P0`，阻断
- 修复方向：模板层提供 description 兜底策略

### SEO-CONTRACT-004

- 目标：防止 robots 指令自相矛盾
- 触发：任意页面
- 通过条件：`robots` 不同时包含 `index` 与 `noindex`
- 失败样例：`robots="index,noindex,follow"`
- 严重级别：`P0`，阻断
- 修复方向：统一 robots 生成逻辑

### SEO-CONTRACT-005

- 目标：页面类型可识别且可治理
- 触发：任意页面
- 通过条件：`pageType` 在枚举集合内
- 失败样例：`pageType="unknown"`
- 严重级别：`P0`，阻断
- 修复方向：路由层和模板层统一 pageType 枚举

### SEO-CANONICAL-001

- 目标：canonical 必须可全局唯一定位
- 触发：有 canonical 的页面
- 通过条件：canonical 为绝对 URL（`http/https`）
- 失败样例：`canonical="/product/123"`
- 严重级别：`P0`，阻断
- 修复方向：统一补全域名与协议

### SEO-CANONICAL-002

- 目标：避免 canonical 带追踪参数污染索引
- 触发：有 canonical 的页面
- 通过条件：canonical 不含 `utm_*`、`spm`、`from`
- 失败样例：`...?utm_source=ad`
- 严重级别：`P1`，不阻断
- 修复方向：输出前做 canonical 参数清洗

### SEO-CANONICAL-003

- 目标：确保 canonical 指向当前页面主索引地址
- 触发：canonical 与最终 URL 均可归一化
- 通过条件：normalize(canonical) 与 normalize(finalUrl) 一致
- 失败样例：canonical 指向旧路径或错误站点路径
- 严重级别：`P1`，不阻断
- 修复方向：统一 canonical 生成逻辑，避免模板多处拼接

### SEO-CANONICAL-004

- 目标：避免 canonical 信号冲突
- 触发：页面输出 canonical 标签
- 通过条件：canonical 标签数量 <= 1
- 失败样例：layout 与 page 组件重复输出 canonical
- 严重级别：`P1`，不阻断
- 修复方向：统一 head 出口，禁止重复注入

### SEO-CANONICAL-005

- 目标：参数页 canonical 收敛到主地址
- 触发：`indexable=true` 且存在非分页查询参数
- 通过条件：canonical 不包含 query 参数
- 失败样例：`canonical=https://site/list?color=red&page=2`
- 严重级别：`P1`，不阻断
- 修复方向：参数页 canonical 输出统一无参主 URL

### SEO-CANONICAL-006

- 目标：分页页 canonical 保持页码语义
- 触发：`indexable=true` 且仅分页参数且 `page>1`
- 通过条件：canonical 包含当前页码参数
- 失败样例：`/list?page=3` canonical 指向 `/list`
- 严重级别：`P1`，不阻断
- 修复方向：分页页 canonical 保留当前页码参数

### SEO-INDEX-001

- 目标：保证页面可被稳定抓取
- 触发：任意页面
- 通过条件：HTTP 状态码为 200
- 失败样例：301/302 跳转链、404、500
- 严重级别：`P0`，阻断
- 修复方向：修复路由与重定向策略，收敛到 200 终态 URL

### SEO-INDEX-002

- 目标：保证页面以 HTML 形式输出
- 触发：任意页面
- 通过条件：content-type 包含 `text/html` 或 `application/xhtml+xml`
- 失败样例：返回 JSON、纯文本错误页
- 严重级别：`P0`，阻断
- 修复方向：修复网关与渲染层输出内容类型

### SEO-INDEX-003

- 目标：防止索引页被 noindex 误阻断
- 触发：`indexable=true`
- 通过条件：`meta robots` 与 `X-Robots-Tag` 均不包含 `noindex`
- 失败样例：页面头或响应头存在 `noindex`
- 严重级别：`P0`，阻断
- 修复方向：统一 robots 与响应头策略，按环境白名单配置

### SEO-INDEX-004

- 目标：避免客户端刷新跳转影响抓取稳定性
- 触发：页面包含 `meta http-equiv=refresh`
- 通过条件：不使用 meta refresh
- 失败样例：页面加载后通过 meta refresh 跳转
- 严重级别：`P1`，不阻断
- 修复方向：改用服务端 301/302 或应用路由重定向

### SEO-INDEX-005

- 目标：控制筛选/排序参数页索引膨胀
- 触发：`indexable=true` 且存在非分页 query 参数
- 通过条件：页面 noindex，或 canonical 收敛到无参主地址
- 失败样例：筛选页可索引且 canonical 保留筛选参数
- 严重级别：`P1`，不阻断
- 修复方向：筛选页输出 noindex 或 canonical 收敛

### SEO-SCHEMA-001

- 目标：索引页具备结构化数据基础
- 触发：`indexable=true` 且 `pageType != generic`
- 通过条件：`schema` 至少一条
- 失败样例：`schema=[]`
- 严重级别：`P1`，不阻断
- 修复方向：模板默认输出基础 schema

### SEO-SCHEMA-002

- 目标：结构化数据最小结构完整
- 触发：存在 schema 的页面
- 通过条件：每条 schema 都有 `@context` 与 `@type`
- 失败样例：`{ "@type":"Product" }`
- 严重级别：`P0`，阻断
- 修复方向：schema 构造器强制最小字段

### SEO-SCHEMA-004

- 目标：schema 语义空间统一
- 触发：存在 schema 的页面
- 通过条件：`@context === "https://schema.org"`
- 失败样例：`"http://schema.org"` 或其他 context
- 严重级别：`P0`，阻断
- 修复方向：统一常量，不允许业务侧随意覆盖

### SEO-SCHEMA-005

- 目标：schema 类型与页面意图一致
- 触发：`indexable=true` 且存在 schema
- 通过条件：schema `@type` 包含该 pageType 的期望类型
- 失败样例：`pageType=pdp` 但 schema 没有 `Product`
- 严重级别：`P1`，不阻断
- 修复方向：按 pageType 绑定 schema 模板

### SEO-SCHEMA-006

- 目标：确保 JSON-LD 可被解析与消费
- 触发：存在 JSON-LD script
- 通过条件：`jsonld_parse_error_count = 0`
- 失败样例：JSON-LD 语法错误（逗号、引号、括号）
- 严重级别：`P1`，不阻断
- 修复方向：修复 JSON-LD 语法并加构建前校验

### SEO-SCHEMA-007

- 目标：保障结构化数据核心语义完整
- 触发：`indexable=true` 且存在 schema
- 通过条件：primary entity 覆盖核心字段（如 `name/description/offers`）
- 失败样例：Product 缺 `offers.priceCurrency`
- 严重级别：`P1`，不阻断
- 修复方向：按 pageType 固化 schema 模板字段

### SEO-SCHEMA-008

- 目标：保障 microdata 基础语义完整
- 触发：存在 `itemscope`
- 通过条件：itemscope 节点声明 itemtype
- 失败样例：仅使用 itemscope/itemprop，缺失 itemtype
- 严重级别：`P1`，不阻断
- 修复方向：为每个 itemscope 明确 itemtype

### SEO-SCHEMA-009

- 目标：避免 JSON-LD 与 microdata 语义冲突
- 触发：页面同时存在 JSON-LD 与 microdata
- 通过条件：两者至少存在一个重叠类型信号
- 失败样例：JSON-LD 输出 Product，microdata 输出 Article
- 严重级别：`P1`，不阻断
- 修复方向：统一结构化数据输出来源与类型映射

### SEO-SOCIAL-001

- 目标：提升社交分发摘要一致性
- 触发：`indexable=true`
- 通过条件：`og:title` 与 `og:description` 非空
- 失败样例：仅输出 title，未输出 OG
- 严重级别：`P1`，不阻断
- 修复方向：统一 OG 生成函数

### SEO-SOCIAL-002

- 目标：提升 Twitter 卡片兼容性
- 触发：`indexable=true`
- 通过条件：`twitter:card` 非空
- 失败样例：缺失 `twitter:card`
- 严重级别：`P1`，不阻断
- 修复方向：默认输出 `summary_large_image`（或平台标准值）

### SEO-CONTENT-001

- 目标：避免薄内容页
- 触发：`indexable=true`
- 通过条件：`wordCount >= 80`
- 失败样例：正文几乎为空，仅壳层内容
- 严重级别：`P1`，不阻断
- 修复方向：补足主体信息区块

### SEO-CONTENT-002

- 目标：保证页面主标题存在
- 触发：任意页面
- 通过条件：`h1Count >= 1`
- 失败样例：无 H1
- 严重级别：`P1`，不阻断
- 修复方向：补充与页面主题一致的 H1

### SEO-CONTENT-003

- 目标：避免主标题信号分散
- 触发：任意页面
- 通过条件：`h1Count <= 1`
- 失败样例：多个 H1 并存
- 严重级别：`P1`，不阻断
- 修复方向：收敛为唯一 H1

### SEO-MEDIA-001

- 目标：提高图片可理解性
- 触发：`imageCount > 0`
- 通过条件：`imageMissingAltRatio <= 0.2`
- 失败样例：大量图片缺 alt
- 严重级别：`P1`，不阻断
- 修复方向：批量补齐 alt 文案

### SEO-MEDIA-002

- 目标：提升渲染稳定性
- 触发：`imageCount > 0`
- 通过条件：`imageMissingDimensionsRatio <= 0.5`
- 失败样例：大量图片缺 width/height
- 严重级别：`P1`，不阻断
- 修复方向：输出固定尺寸或占位比

### SEO-CONTENT-004

- 目标：避免 title 重复导致页面区分度下降
- 触发：当前检查集存在重复 title
- 通过条件：title 在检查集内唯一
- 失败样例：多个页面共用同一个 title
- 严重级别：`P1`，不阻断
- 修复方向：title 模板引入页面差异化变量

### SEO-CONTENT-005

- 目标：避免 description 重复
- 触发：当前检查集存在重复 description
- 通过条件：description 在检查集内唯一
- 失败样例：列表页与详情页共用 description
- 严重级别：`P1`，不阻断
- 修复方向：按页面语义生成 description

### SEO-CONTENT-006

- 目标：降低正文重复内容比例
- 触发：当前检查集正文指纹重复
- 通过条件：正文内容指纹在检查集内唯一
- 失败样例：大量模板壳页正文几乎一致
- 严重级别：`P1`，不阻断
- 修复方向：补充页面专属主体内容

### SEO-CONTENT-007

- 目标：保障内部链接可用性
- 触发：页面内部链接目标落在检查集内
- 通过条件：目标页面状态码健康
- 失败样例：内部链接指向 404/抓取失败页面
- 严重级别：`P1`，不阻断
- 修复方向：修复死链或更新跳转策略

### SEO-I18N-001

- 目标：保证 hreflang 语法合法
- 触发：存在 hreflang
- 通过条件：语言码符合规范或 `x-default`
- 失败样例：`hreflang="cn_en"`
- 严重级别：`P1`，不阻断
- 修复方向：统一 hreflang 语言码格式

### SEO-I18N-002

- 目标：保证 hreflang 目标可定位
- 触发：存在 hreflang
- 通过条件：href 为绝对 URL
- 失败样例：`href="/en/product/1"`
- 严重级别：`P1`，不阻断
- 修复方向：hreflang 输出绝对 URL

### SEO-I18N-003

- 目标：保证 hreflang 自指回链完整
- 触发：存在 hreflang
- 通过条件：hreflang 集合包含当前页面 URL
- 失败样例：缺少当前语言页面的 self 条目
- 严重级别：`P1`，不阻断
- 修复方向：每页输出包含 self 的 hreflang 集合

### SEO-I18N-004

- 目标：避免 canonical 与 hreflang 冲突
- 触发：存在 hreflang 且 canonical 可比较
- 通过条件：hreflang 集合覆盖 canonical URL
- 失败样例：canonical 指向 URL 未在 hreflang 中声明
- 严重级别：`P1`，不阻断
- 修复方向：统一 canonical 与 hreflang 生成来源

### SEO-CWV-001

- 目标：快速识别首包性能风险
- 触发：可获取页面响应耗时
- 通过条件：`responseTimeMs <= 1200`
- 失败样例：页面响应长期 > 1200ms
- 严重级别：`P1`，不阻断
- 修复方向：优化首包响应、缓存与关键资源加载

### SEO-CWV-002

- 目标：降低阻塞脚本导致的交互风险
- 触发：可解析 head 脚本
- 通过条件：`headBlockingScriptCount = 0`
- 失败样例：head 存在同步外链脚本
- 严重级别：`P1`，不阻断
- 修复方向：脚本改为 defer/async/module，减少首屏阻塞

### SEO-CWV-003

- 目标：降低布局抖动风险
- 触发：`imageCount > 0`
- 通过条件：`imageMissingDimensionsRatio <= 0.2`
- 失败样例：大量图片缺少 width/height
- 严重级别：`P1`，不阻断
- 修复方向：补齐尺寸或占位比例

### SEO-REDIRECT-001

- 目标：控制重定向链深度
- 触发：存在重定向链
- 通过条件：`redirectCount <= 2`
- 失败样例：旧链接多级跳转后才到目标页
- 严重级别：`P1`，不阻断
- 修复方向：收敛历史跳转链，减少中间层

### SEO-REDIRECT-002

- 目标：避免协议降级
- 触发：存在重定向链
- 通过条件：链路不出现 `https -> http`
- 失败样例：https 页面跳回 http 页面
- 严重级别：`P1`，不阻断
- 修复方向：修正 CDN/网关重定向策略，强制 https

### SEO-NORMALIZE-001

- 目标：统一索引页协议
- 触发：`indexable=true`
- 通过条件：最终 URL 协议为 `https`
- 失败样例：可索引页仍以 http 暴露
- 严重级别：`P1`，不阻断
- 修复方向：全站索引入口统一到 https

### SEO-NORMALIZE-002

- 目标：统一主域名形态
- 触发：同 apex host 出现 www 与非 www 混用
- 通过条件：同站仅一种主域形态
- 失败样例：www 与根域同时可索引
- 严重级别：`P1`，不阻断
- 修复方向：统一主域并配套 301 收敛

### SEO-NORMALIZE-003

- 目标：统一协议版本
- 触发：同路径存在 http 与 https 双版本
- 通过条件：同路径仅保留一个协议版本
- 失败样例：同一页面 http/https 均返回可索引内容
- 严重级别：`P1`，不阻断
- 修复方向：统一规范 URL 与重定向策略

### SEO-HOST-001

- 目标：确保 robots 可访问
- 触发：单次审计站点基础检查
- 通过条件：`/robots.txt` 可访问
- 失败样例：robots 返回 404 或超时
- 严重级别：`P1`，不阻断
- 修复方向：修复 robots 路由与发布配置

### SEO-HOST-002

- 目标：确保 sitemap 可访问
- 触发：单次审计站点基础检查
- 通过条件：sitemap URL 可访问
- 失败样例：`/sitemap.xml` 不可访问
- 严重级别：`P1`，不阻断
- 修复方向：发布 sitemap 或修正路径

### SEO-HOST-003

- 目标：防止全站禁抓
- 触发：单次审计站点基础检查
- 通过条件：不出现 `User-agent:* + Disallow:/`
- 失败样例：生产 robots 全站禁抓
- 严重级别：`P0`，阻断
- 修复方向：移除全站禁抓配置

### SEO-HOST-004

- 目标：避免关键静态资源被禁抓
- 触发：单次审计站点基础检查
- 通过条件：robots 不屏蔽 `_next/_nuxt/static/assets/js/css`
- 失败样例：robots 屏蔽静态资源目录
- 严重级别：`P1`，不阻断
- 修复方向：放开关键静态资源抓取

### SEO-HOST-005

- 目标：确保 sitemap 结构可消费
- 触发：sitemap 可访问
- 通过条件：sitemap 为合法 XML（urlset/sitemapindex）
- 失败样例：sitemap 返回非 XML 内容
- 严重级别：`P1`，不阻断
- 修复方向：修复 sitemap 生成器输出

### SEO-HOST-006

- 目标：保证 sitemap 覆盖关键 URL
- 触发：sitemap 可访问且存在检查样本
- 通过条件：覆盖率 `>= 0.3`
- 失败样例：关键页面未进入 sitemap
- 严重级别：`P1`，不阻断
- 修复方向：将关键索引页纳入 sitemap

### SEO-RENDER-001

- 目标：保证搜索引擎可见关键 SEO 标签
- 触发：页面声明 `renderMode`
- 通过条件：`renderMode != "csr-only"`
- 失败样例：仅 CSR 注入 title/meta/canonical
- 严重级别：`P0`，阻断
- 修复方向：改为 SSR 或 prerender 输出关键标签

### SEO-GATE-001

- 目标：阻断 P0 风险上线
- 触发：门禁汇总阶段
- 通过条件：有效 `P0 = 0`
- 失败样例：存在任意 P0
- 严重级别：`P0`，阻断
- 修复方向：先清零 P0，再考虑其他优化项

### SEO-GATE-002

- 目标：控制整体质量下限
- 触发：门禁汇总阶段
- 通过条件：`passRate >= 99.5%`
- 失败样例：`passRate=99.1%`
- 严重级别：`P0`，阻断
- 修复方向：集中清理重复违规规则

## 7. 人工评审建议清单

- 先看 `P0` 是否清零
- 再看 `passRate` 是否达标
- 再看高频 `P1` 是否集中在少数规则
- 最后看重复违规是否持续下降
