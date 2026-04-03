# SEO Rule Interpretation v1.0（判定口径）

## 1. 目的

这份文档用于把 Rule ID 变成可直接执行的判定口径，避免“同一规则多种理解”。

包含四类信息：
- 触发条件（什么时候检查）
- 通过条件（怎样算通过）
- 边界说明（常见误判与例外）

## 2. 统一输入字段

必备字段：
- `url`
- `pageType`
- `indexable`
- `title`
- `canonical`
- `robots`
- `statusCode`
- `contentType`

条件必备：
- 当 `indexable=true` 时：`description` 必须非空
- 当 `indexable=true` 且 `pageType!=generic` 时：应有 `schema`
- 当进行索引信号检查时：建议提供 `xRobotsTag`、`canonicalCount`、`jsonldParseErrorCount`
- 当存在结构化数据时：建议同时提供 `jsonldTypes`、`microdataTypes`
- 当进行跳转与性能检查时：建议提供 `redirectCount`、`redirectChain`、`responseTimeMs`、`headBlockingScriptCount`

治理辅助字段（用于渲染规则）：
- `renderMode`：`ssr | prerender | hybrid | csr-only`

## 3. pageType 与 schema 期望映射

| pageType | 期望 schema `@type` |
| --- | --- |
| `pdp` | `Product` |
| `plp` | `CollectionPage` + `BreadcrumbList` |
| `brand` | `WebPage` + `BreadcrumbList` |
| `campaign` | `WebPage` |
| `content` | `Article`/`BlogPosting` + `BreadcrumbList` |
| `generic` | 不强制 |

## 4. 规则逐条判定

### SEO-CONTRACT-001
- 触发条件：任意页面
- 通过条件：`title` 去空白后长度 > 0
- 边界说明：模板默认 title 允许，但空字符串和纯空白都不通过
- 常见失败：标题在 CSR 阶段才补齐

### SEO-CONTRACT-002
- 触发条件：任意页面
- 通过条件：`canonical` 非空
- 边界说明：非空不代表合法，绝对 URL 由 `SEO-CANONICAL-001` 继续约束
- 常见失败：未配置域名时 canonical 为空

### SEO-CONTRACT-003
- 触发条件：`indexable=true`
- 通过条件：`description` 去空白后长度 > 0
- 边界说明：`indexable=false` 页面不强制 description
- 常见失败：PLP/活动页仅模板占位，未落具体文案

### SEO-CONTRACT-004
- 触发条件：任意页面
- 通过条件：`robots` 不同时包含 `index` 与 `noindex`
- 边界说明：大小写不敏感；逗号分隔后再判定冲突
- 常见失败：拼接规则叠加导致 `index,noindex,follow`

### SEO-CONTRACT-005
- 触发条件：任意页面
- 通过条件：`pageType` 在枚举内（`pdp|plp|brand|campaign|content|generic`）
- 边界说明：新页面类型必须先入枚举，再上线
- 常见失败：业务自定义 `pageType=topic` 直接入参

### SEO-CANONICAL-001
- 触发条件：存在 canonical
- 通过条件：canonical 为 `http/https` 绝对 URL
- 边界说明：相对路径即使可访问也不通过
- 常见失败：`/product/123`、`//example.com/a`

### SEO-CANONICAL-002
- 触发条件：存在 canonical
- 通过条件：不包含 `utm_*`、`spm`、`from` 参数
- 边界说明：业务必要参数应体现在页面 URL 设计，不应落到 canonical
- 常见失败：`?utm_source=...` 直接透传到 canonical

### SEO-CANONICAL-003
- 触发条件：canonical 与 finalUrl 均可归一化
- 通过条件：normalize(canonical) 与 normalize(finalUrl) 一致
- 边界说明：忽略 query 与末尾 `/` 后仍应指向相同路径
- 常见失败：canonical 指向旧页面路径

### SEO-CANONICAL-004
- 触发条件：存在 canonical 标签
- 通过条件：canonical 标签数量 <= 1
- 边界说明：重复 canonical 视为信号冲突
- 常见失败：layout 和 page 同时注入 canonical

### SEO-CANONICAL-005
- 触发条件：`indexable=true` 且 URL 存在查询参数
- 通过条件：canonical 不包含 query 参数
- 边界说明：参数索引页建议收敛到无参数主地址
- 常见失败：canonical 直接透传筛选参数

### SEO-CANONICAL-006
- 触发条件：`indexable=true` 且仅分页参数且 `page>1`
- 通过条件：canonical 包含当前页码参数
- 边界说明：仅适用于纯分页参数页（不含筛选/排序参数）
- 常见失败：`?page=2/3` 的 canonical 全部指向第一页

### SEO-INDEX-001
- 触发条件：任意页面
- 通过条件：状态码必须为 `200`
- 边界说明：3xx/4xx/5xx 都不通过
- 常见失败：未收敛的跳转链或错误页

### SEO-INDEX-002
- 触发条件：任意页面
- 通过条件：`content-type` 包含 HTML 类型
- 边界说明：JSON/纯文本不属于索引页可抓取内容
- 常见失败：网关错误页返回非 HTML

### SEO-INDEX-003
- 触发条件：`indexable=true`
- 通过条件：`meta robots` 与 `X-Robots-Tag` 均不含 `noindex`
- 边界说明：任一位置出现 `noindex` 即失败
- 常见失败：响应头误下发 noindex

### SEO-INDEX-004
- 触发条件：检测到 `meta http-equiv=refresh`
- 通过条件：页面不使用 meta refresh
- 边界说明：应优先使用服务端重定向
- 常见失败：历史模板残留 refresh 跳转

### SEO-INDEX-005
- 触发条件：`indexable=true` 且存在非分页 query 参数
- 通过条件：页面 noindex，或 canonical 收敛到无参主地址
- 边界说明：用于控制筛选/排序组合页索引膨胀
- 常见失败：筛选页可索引且 canonical 仍保留筛选参数

### SEO-SCHEMA-006
- 触发条件：存在 JSON-LD script
- 通过条件：`jsonld_parse_error_count = 0`
- 边界说明：任何 JSON-LD 语法错误都应视为失败
- 常见失败：JSON-LD 串拼接导致非法 JSON

### SEO-SCHEMA-007
- 触发条件：`indexable=true` 且存在 schema
- 通过条件：primary entity 覆盖 pageType 核心字段
- 边界说明：核心字段应以业务可解释值输出，不可空壳
- 常见失败：Product 缺 offers.priceCurrency；Article 缺 datePublished

### SEO-SCHEMA-008
- 触发条件：存在 microdata `itemscope`
- 通过条件：每个 itemscope 节点应声明 itemtype
- 边界说明：itemtype 缺失会降低结构化语义可解释性
- 常见失败：仅写 itemscope/itemprop，未写 itemtype

### SEO-SCHEMA-009
- 触发条件：页面同时存在 JSON-LD 与 microdata
- 通过条件：两者至少存在一个重叠类型信号
- 边界说明：避免同页输出互相冲突的结构化类型
- 常见失败：JSON-LD 为 Product，microdata 为 Article

### SEO-SOCIAL-001
- 触发条件：`indexable=true`
- 通过条件：`og:title` 与 `og:description` 非空
- 边界说明：建议与页面 title/description 同步语义
- 常见失败：仅基础 meta，无 og 字段

### SEO-SOCIAL-002
- 触发条件：`indexable=true`
- 通过条件：`twitter:card` 非空
- 边界说明：建议与 OG 信息一并输出
- 常见失败：twitter 卡片字段缺失

### SEO-CONTENT-001
- 触发条件：`indexable=true`
- 通过条件：`wordCount >= 80`
- 边界说明：信息量阈值可按业务类型调整
- 常见失败：正文薄弱，仅模板壳

### SEO-CONTENT-002
- 触发条件：任意页面
- 通过条件：`h1Count >= 1`
- 边界说明：至少一个主标题
- 常见失败：缺少 H1

### SEO-CONTENT-003
- 触发条件：任意页面
- 通过条件：`h1Count <= 1`
- 边界说明：多个 H1 会分散主题信号
- 常见失败：组件重复输出 H1

### SEO-CONTENT-004
- 触发条件：当前检查集存在重复 title
- 通过条件：title 在检查集内唯一
- 边界说明：重复 title 会降低页面区分度
- 常见失败：模板标题未注入差异化变量

### SEO-CONTENT-005
- 触发条件：当前检查集存在重复 description
- 通过条件：description 在检查集内唯一
- 边界说明：重复 description 会降低摘要质量
- 常见失败：多个页面共用同一 description

### SEO-CONTENT-006
- 触发条件：当前检查集正文指纹重复
- 通过条件：正文指纹在检查集内唯一
- 边界说明：高重复内容会削弱索引质量
- 常见失败：模板壳页正文几乎一致

### SEO-CONTENT-007
- 触发条件：页面存在内部链接且目标在检查集内
- 通过条件：目标页面状态码健康（非 4xx/5xx/抓取失败）
- 边界说明：检查集外链接不纳入该条规则
- 常见失败：内部链接指向 404 或抓取失败页面

### SEO-MEDIA-001
- 触发条件：`imageCount > 0`
- 通过条件：`imageMissingAltRatio <= 0.2`
- 边界说明：建议关键图片 alt 覆盖率 100%
- 常见失败：批量图片 alt 为空

### SEO-MEDIA-002
- 触发条件：`imageCount > 0`
- 通过条件：`imageMissingDimensionsRatio <= 0.5`
- 边界说明：缺少尺寸会影响稳定渲染
- 常见失败：图片未输出 width/height

### SEO-I18N-001
- 触发条件：存在 hreflang
- 通过条件：hreflang 语言码合法（含 `x-default`）
- 边界说明：语言码建议符合 ISO 规范
- 常见失败：`hreflang="cn_en"` 等非法格式

### SEO-I18N-002
- 触发条件：存在 hreflang
- 通过条件：hreflang href 为绝对 URL
- 边界说明：相对路径不作为 hreflang 目标
- 常见失败：`href="/en/product/1"`

### SEO-I18N-003
- 触发条件：存在 hreflang
- 通过条件：hreflang 集合包含当前页面 self URL
- 边界说明：缺少 self 会削弱语言版本互证
- 常见失败：当前语言页面未出现在 hreflang 列表

### SEO-I18N-004
- 触发条件：存在 hreflang 且 canonical 可比较
- 通过条件：hreflang 集合覆盖 canonical URL
- 边界说明：canonical 与 hreflang 不一致会引发信号冲突
- 常见失败：canonical 指向地址未在 hreflang 中声明

### SEO-SCHEMA-001
- 触发条件：`indexable=true` 且 `pageType!=generic`
- 通过条件：`schema` 至少一条
- 边界说明：`generic` 页面不强制 schema
- 常见失败：仅在前端交互后注入 schema，首屏无结构化数据

### SEO-SCHEMA-002
- 触发条件：存在 schema
- 通过条件：每条 schema 都包含 `@context` 与 `@type`
- 边界说明：数组中任意一条缺字段都算失败
- 常见失败：只给 `@type`，漏 `@context`

### SEO-SCHEMA-004
- 触发条件：存在 schema
- 通过条件：`@context === "https://schema.org"`
- 边界说明：`http://schema.org` 不通过
- 常见失败：老模板沿用 `http` context

### SEO-SCHEMA-005
- 触发条件：`indexable=true` 且存在 schema
- 通过条件：schema `@type` 覆盖 pageType 期望映射
- 边界说明：允许附加更多类型，但核心类型不能缺
- 常见失败：PLP 缺 `BreadcrumbList`；content 缺 `Article/BlogPosting`

### SEO-CWV-001
- 触发条件：可获取页面响应耗时
- 通过条件：`responseTimeMs <= 1200`
- 边界说明：实验室代理指标，不替代真实 CrUX
- 常见失败：首包响应偏慢导致关键内容出现延迟

### SEO-CWV-002
- 触发条件：可解析 head 脚本
- 通过条件：`headBlockingScriptCount = 0`
- 边界说明：阻塞脚本越多，交互准备越慢
- 常见失败：head 同步脚本未加 defer/async/module

### SEO-CWV-003
- 触发条件：`imageCount > 0`
- 通过条件：`imageMissingDimensionsRatio <= 0.2`
- 边界说明：用于代理 CLS 风险，和媒体规则互补
- 常见失败：大量图片缺 width/height

### SEO-REDIRECT-001
- 触发条件：存在重定向链
- 通过条件：`redirectCount <= 2`
- 边界说明：跳数越多，抓取与体验成本越高
- 常见失败：历史 URL 多级串联跳转

### SEO-REDIRECT-002
- 触发条件：存在重定向链
- 通过条件：重定向链不出现 `https -> http`
- 边界说明：协议降级会影响安全与规范化信号
- 常见失败：网关配置错误导致回落 http

### SEO-NORMALIZE-001
- 触发条件：`indexable=true`
- 通过条件：最终 URL 协议为 `https`
- 边界说明：索引页建议统一收敛到 https
- 常见失败：可索引页面仍返回 http

### SEO-NORMALIZE-002
- 触发条件：同 apex host 出现 www 与非 www 混用
- 通过条件：同站点仅保留一种主域形态
- 边界说明：避免主域权重分散
- 常见失败：www 和根域混合可索引

### SEO-NORMALIZE-003
- 触发条件：同路径存在 http 与 https 双版本
- 通过条件：仅保留一个协议版本
- 边界说明：避免重复抓取与重复索引
- 常见失败：http/https 同时可访问

### SEO-HOST-001
- 触发条件：单次审计站点基础检查
- 通过条件：robots.txt 可访问
- 边界说明：robots 不可达会影响抓取规则解析
- 常见失败：robots.txt 404/超时

### SEO-HOST-002
- 触发条件：单次审计站点基础检查
- 通过条件：sitemap 可访问
- 边界说明：sitemap 不可达会影响 URL 发现效率
- 常见失败：sitemap.xml 404/超时

### SEO-HOST-003
- 触发条件：单次审计站点基础检查
- 通过条件：不存在 `User-agent:* + Disallow:/`
- 边界说明：全站禁抓会直接阻断收录
- 常见失败：生产 robots 误配全站禁抓

### SEO-HOST-004
- 触发条件：单次审计站点基础检查
- 通过条件：robots 不屏蔽关键静态目录
- 边界说明：静态资源禁抓可能影响渲染理解
- 常见失败：Disallow 阻断 `_next/_nuxt/static/assets`

### SEO-HOST-005
- 触发条件：sitemap 可访问
- 通过条件：sitemap 为合法 XML（urlset/sitemapindex）
- 边界说明：非法结构会影响 sitemap 消费
- 常见失败：sitemap 返回非 XML

### SEO-HOST-006
- 触发条件：sitemap 可访问且存在检查样本
- 通过条件：`sitemapCoverageRatio >= 0.3`
- 边界说明：覆盖率偏低说明关键页未纳入
- 常见失败：仅首页进入 sitemap

### SEO-RENDER-001
- 触发条件：提供 `renderMode`
- 通过条件：`renderMode != "csr-only"`
- 边界说明：关键 SEO 标签必须 SSR/prerender 可见
- 常见失败：HTML 首包无 title/meta/canonical，客户端再补

### SEO-GATE-001
- 触发条件：门禁汇总阶段
- 通过条件：有效 `P0=0`
- 边界说明：发布前必须清零有效 P0
- 常见失败：以原始明细替代有效汇总，导致判定偏差

### SEO-GATE-002
- 触发条件：门禁汇总阶段
- 通过条件：`passRate >= 99.5%`
- 边界说明：`passRate` 以页面维度计算；单页多违规仍记 1 个失败页
- 常见失败：只修高频规则但未修分散长尾，导致通过率仍不足

## 5. 常见边界误解（统一口径）

- “canonical 非空就行”：错误，还必须是绝对 URL 且无追踪参数
- “schema 有一条就行”：错误，仍需满足 `@context/@type` 与 pageType 类型匹配
- “页面可用 CSR 补 SEO 标签”：错误，关键标签必须 SSR/prerender 可见

## 6. 归档结论

`rulemaps/v1.0` 可作为当前 SEO 结构化体系的规则基线。  
后续新增规则时，需同步更新：
- `SEO-Rule-Map-v1.0.yaml`
- `SEO-Rule-Map-v1.0.json`
- 本文档（判定口径）
- `standards/SEO-Rule-Handbook-v1.0.md`（规则手册）
