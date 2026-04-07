# SEO 规则解读 v1.0 (评估标准) (SEO Rule Interpretation v1.0 - Evaluation Criteria)

## 1. 目的 (Purpose)

本文档用于将规则 ID (Rule IDs) 转换为直接可执行的评估标准，避免对同一规则产生“多种解读”。

它包含四类信息:
- **触发条件 (Trigger Condition)** (何时检查)
- **成功标准 (Success Criteria)** (何为通过)
- **边界定义 (Boundary Definitions)** (常见误判与例外)

## 2. 统一输入字段 (Unified Input Fields)

**强制字段 (Mandatory Fields)**:
- `url`
- `pageType`
- `indexable` (可索引性)
- `title` (标题)
- `canonical` (规范链接)
- `robots` (Robots 标签)
- `statusCode` (状态码)
- `contentType` (内容类型)

**条件强制字段 (Conditionally Mandatory)**:
- 当 `indexable=true` 时: `description` (描述) 必须非空。
- 当 `indexable=true` 且 `pageType!=generic` 时: 应存在 `schema` (结构化数据)。
- 执行索引信号检查时: 建议提供 `xRobotsTag`, `canonicalCount`, 和 `jsonldParseErrorCount`。
- 存在结构化数据时: 建议提供 `jsonldTypes` 和 `microdataTypes`。
- 执行重定向和性能检查时: 建议提供 `redirectCount`, `redirectChain`, `responseTimeMs`, 和 `headBlockingScriptCount`。

**治理辅助字段 (Governance Auxiliary Fields)** (用于渲染规则):
- `renderMode` (渲染模式): `ssr | prerender | hybrid | csr-only`

## 3. 预期映射: pageType 和 schema (Expected Mapping: pageType and schema)

| pageType | 预期 schema `@type` |
| --- | --- |
| `pdp` | `Product` |
| `plp` | `CollectionPage` + `BreadcrumbList` |
| `brand` | `WebPage` + `BreadcrumbList` |
| `campaign` | `WebPage` |
| `content` | `Article`/`BlogPosting` + `BreadcrumbList` |
| `generic` | 非强制 |

## 4. 逐条规则评估 (Rule-by-Rule Evaluation)

### SEO-CONTRACT-001
- **触发条件**: 任何页面。
- **成功标准**: 去除空格后的 `title` 长度 > 0。
- **边界定义**: 允许使用模板默认标题，但空字符串和纯空格会被判定为失败。
- **常见失败**: 标题仅在 CSR 阶段才进行补充。

### SEO-CONTRACT-002
- **触发条件**: 任何页面。
- **成功标准**: `canonical` 非空。
- **边界定义**: 非空并不代表有效；绝对 URL 受到 `SEO-CANONICAL-001` 的进一步约束。
- **常见失败**: 未配置域名时 `canonical` 为空。

### SEO-CONTRACT-003
- **触发条件**: `indexable=true`。
- **成功标准**: 去除空格后的 `description` 长度 > 0。
- **边界定义**: 对于 `indexable=false` 的页面，`description` 不是强制性的。
- **常见失败**: PLP/活动页仅有模板占位符而无具体文案。

### SEO-CONTRACT-004
- **触发条件**: 任何页面。
- **成功标准**: `robots` 不同时包含 `index` 和 `noindex`。
- **边界定义**: 不区分大小写；在按逗号分割后判定是否存在冲突。
- **常见失败**: 规则堆叠导致出现 `index,noindex,follow`。

### SEO-CONTRACT-005
- **触发条件**: 任何页面。
- **成功标准**: `pageType` 在枚举范围内 (`pdp|plp|brand|campaign|content|generic`)。
- **边界定义**: 新的页面类型必须在上线前添加到枚举中。
- **常见失败**: 直接传递了业务自定义的 `pageType=topic`。

### SEO-CANONICAL-001
- **触发条件**: 存在 canonical。
- **成功标准**: canonical 是 `http/https` 绝对 URL。
- **边界定义**: 即使相对路径可访问也会判定为失败。
- **常见失败**: `/product/123`, `//example.com/a`。

### SEO-CANONICAL-002
- **触发条件**: 存在 canonical。
- **成功标准**: 不包含 `utm_*`, `spm`, `from` 参数。
- **边界定义**: 业务必需参数应反映在页面 URL 设计中，而非 canonical 中。
- **常见失败**: 直接将 `?utm_source=...` 传递给了 canonical。

### SEO-CANONICAL-003
- **触发条件**: canonical 和最终 URL (finalUrl) 均可规范化。
- **成功标准**: normalize(canonical) 与 normalize(finalUrl) 一致。
- **边界定义**: 在忽略查询参数和末尾 `/` 后应指向相同路径。
- **常见失败**: canonical 指向旧的页面路径。

### SEO-CANONICAL-004
- **触发条件**: 存在 canonical 标签。
- **成功标准**: canonical 标签数量 <= 1。
- **边界定义**: 重复的 canonical 被视为信号冲突。
- **常见失败**: 布局和页面均注入了 canonical。

### SEO-CANONICAL-005
- **触发条件**: `indexable=true` 且 URL 中存在查询参数。
- **成功标准**: canonical 不包含查询参数。
- **边界定义**: 建议将参数化索引页收敛至无参数的主地址。
- **常见失败**: canonical 直接透传了过滤参数。

### SEO-CANONICAL-006
- **触发条件**: `indexable=true` 且仅有分页参数且 `page>1`。
- **成功标准**: canonical 包含当前页码参数。
- **边界定义**: 仅适用于纯分页参数页 (无过滤/排序参数)。
- **常见失败**: `?page=2/3` 的 canonical 全部指向第一页。

### SEO-INDEX-001
- **触发条件**: 任何页面。
- **成功标准**: 状态码必须为 `200`。
- **边界定义**: 3xx/4xx/5xx 均判定为失败。
- **常见失败**: 未收敛的重定向链或错误页。

### SEO-INDEX-002
- **触发条件**: 任何页面。
- **成功标准**: `content-type` 包含 HTML 类型。
- **边界定义**: 对于索引页，JSON/纯文本不属于可抓取内容。
- **常见失败**: 网关错误页返回非 HTML 内容。

### SEO-INDEX-003
- **触发条件**: `indexable=true`。
- **成功标准**: `meta robots` 和 `X-Robots-Tag` 均不包含 `noindex`。
- **边界定义**: 只要其中一处出现 `noindex` 即判定为失败。
- **常见失败**: 响应头错误地发出了 noindex。

### SEO-INDEX-004
- **触发条件**: 检测到 `meta http-equiv=refresh`。
- **成功标准**: 页面不使用 meta refresh。
- **边界定义**: 应优先使用服务器端重定向。
- **常见失败**: 遗留模板中残留的刷新重定向。

### SEO-INDEX-005
- **触发条件**: `indexable=true` 且存在非分页查询参数。
- **成功标准**: 页面为 noindex，或者 canonical 收敛至无参数主地址。
- **边界定义**: 用于控制过滤/排序组合页的索引膨胀。
- **常见失败**: 过滤页可索引且 canonical 保留了过滤参数。

### SEO-SCHEMA-006
- **触发条件**: 存在 JSON-LD 脚本。
- **成功标准**: `jsonld_parse_error_count = 0`。
- **边界定义**: 任何 JSON-LD 语法错误均视为失败。
- **常见失败**: 由 JSON-LD 字符串拼接导致的非法 JSON。

### SEO-SCHEMA-007
- **触发条件**: `indexable=true` 且存在 schema。
- **成功标准**: 主实体覆盖了该 pageType 的核心字段。
- **边界定义**: 核心字段应输出业务可解释的值，而非空壳。
- **常见失败**: Product 缺失 `offers.priceCurrency`；Article 缺失 `datePublished`。

### SEO-SCHEMA-008
- **触发条件**: 存在 microdata `itemscope`。
- **成功标准**: 每个 itemscope 节点应声明 itemtype。
- **边界定义**: 缺失 itemtype 会降低结构化语义的可解释性。
- **常见失败**: 仅编写 itemscope/itemprop 而无 itemtype。

### SEO-SOCIAL-001
- **触发条件**: `indexable=true`。
- **成功标准**: `og:title` 和 `og:description` 非空。
- **边界定义**: 建议与页面 title/description 保持语义同步。
- **常见失败**: 仅有基础 meta，无 og 字段。

### SEO-SOCIAL-002
- **触发条件**: `indexable=true`。
- **成功标准**: `twitter:card` 非空。
- **边界定义**: 建议随 OG 信息一同输出。
- **常见失败**: Twitter card 字段缺失。

### SEO-CONTENT-001
- **触发条件**: `indexable=true`。
- **成功标准**: `wordCount >= 80`。
- **边界定义**: 信息量阈值可根据业务类型调整。
- **常见失败**: 正文内容薄弱，仅有模板壳。

### SEO-CONTENT-002
- **触发条件**: 任何页面。
- **成功标准**: `h1Count >= 1`。
- **边界定义**: 至少有一个主标题。
- **常见失败**: 缺失 H1。

### SEO-CONTENT-003
- **触发条件**: 任何页面。
- **成功标准**: `h1Count <= 1`。
- **边界定义**: 多个 H1 会分散主题信号。
- **常见失败**: 组件重复输出 H1。

### SEO-CONTENT-004
- **触发条件**: 当前检查集中存在重复 title。
- **成功标准**: title 在检查集中唯一。
- **边界定义**: 重复标题降低页面区分度。
- **常见失败**: 模板标题未注入区分变量。

### SEO-CONTENT-005
- **触发条件**: 当前检查集中存在重复 description。
- **成功标准**: description 在检查集中唯一。
- **边界定义**: 重复描述降低摘要质量。
- **常见失败**: 多个页面共享相同描述。

### SEO-CONTENT-006
- **触发条件**: 当前检查集存在主体内容指纹重复。
- **成功标准**: 主体内容指纹在检查集中唯一。
- **边界定义**: 高重复内容削弱索引质量。
- **常见失败**: 模板壳页面的主体内容几乎完全一致。

### SEO-CONTENT-007
- **触发条件**: 页面存在内链且目标在检查集中。
- **成功标准**: 目标页面状态码健康 (非 4xx/5xx/抓取失败)。
- **边界定义**: 检查集之外的链接不包含在此规则内。
- **常见失败**: 内链指向 404 或抓取失败的页面。

### SEO-MEDIA-001
- **触发条件**: `imageCount > 0`。
- **成功标准**: `imageMissingAltRatio <= 0.2`。
- **边界定义**: 关键图片的 alt 覆盖率建议为 100%。
- **常见失败**: 批量图片的 alt 标签为空。

### SEO-MEDIA-002
- **触发条件**: `imageCount > 0`。
- **成功标准**: `imageMissingDimensionsRatio <= 0.5`。
- **边界定义**: 缺失尺寸影响渲染稳定性。
- **常见失败**: 图片未输出 width/height。

### SEO-I18N-001
- **触发条件**: 存在 hreflang。
- **成功标准**: hreflang 语言代码有效 (包含 `x-default`)。
- **边界定义**: 语言代码建议遵循 ISO 标准。
- **常见失败**: 非法格式如 `hreflang="cn_en"`。

### SEO-I18N-002
- **触发条件**: 存在 hreflang。
- **成功标准**: hreflang href 是绝对 URL。
- **边界定义**: 相对路径不能用作 hreflang 目标。
- **常见失败**: `href="/en/product/1"`。

### SEO-I18N-003
- **触发条件**: 存在 hreflang。
- **成功标准**: hreflang 集合包含当前页面自身的 URL。
- **边界定义**: 缺失自引用会削弱语言版本的交叉验证。
- **常见失败**: 当前语言页面未出现在 hreflang 列表中。

### SEO-I18N-004
- **触发条件**: 存在 hreflang 且 canonical 可比。
- **成功标准**: hreflang 集合覆盖了 canonical URL。
- **边界定义**: canonical 与 hreflang 不一致会触发信号冲突。
- **常见失败**: canonical 指向的地址未在 hreflang 中声明。

### SEO-SCHEMA-001
- **触发条件**: `indexable=true` 且 `pageType!=generic`。
- **成功标准**: 至少存在一个 `schema`。
- **边界定义**: 对于 `generic` 页面，schema 不是强制性的。
- **常见失败**: schema 仅在前端交互后注入；首屏无结构化数据。

### SEO-SCHEMA-002
- **触发条件**: 存在 schema。
- **成功标准**: 每个 schema 均包含 `@context` 和 `@type`。
- **边界定义**: 数组中任何一项缺失字段均判定为失败。
- **常见失败**: 仅提供 `@type` 而忽略了 `@context`。

### SEO-SCHEMA-004
- **触发条件**: 存在 schema。
- **成功标准**: `@context === "https://schema.org"`。
- **边界定义**: `http://schema.org` 判定为失败。
- **常见失败**: 遗留模板继续使用 `http` 协议的 context。

### SEO-SCHEMA-005
- **触发条件**: `indexable=true` 且存在 schema。
- **成功标准**: schema `@type` 覆盖了该 pageType 的预期映射。
- **边界定义**: 允许存在额外类型，但核心类型必须在场。
- **常见失败**: PLP 缺失 `BreadcrumbList`；内容页缺失 `Article/BlogPosting`。

### SEO-CWV-001
- **触发条件**: 页面响应时间可用。
- **成功标准**: `responseTimeMs <= 1200`。
- **边界定义**: 实验室代理指标；不替代真实的 CrUX。
- **常见失败**: 首字节响应过慢导致关键内容出现延迟。

### SEO-CWV-002
- **触发条件**: head 脚本可解析。
- **成功标准**: `headBlockingScriptCount = 0`。
- **边界定义**: 阻塞脚本越多，交互就绪越慢。
- **常见失败**: head 中存在同步脚本且无 defer/async/module。

### SEO-CWV-003
- **触发条件**: `imageCount > 0`。
- **成功标准**: `imageMissingDimensionsRatio <= 0.2`。
- **边界定义**: 用于代理 CLS 风险；与 media 规则相辅相成。
- **常见失败**: 大量图片缺失 width/height。

### SEO-REDIRECT-001
- **触发条件**: 存在重定向链。
- **成功标准**: `redirectCount <= 2`。
- **边界定义**: 跳数越多，抓取和体验成本越高。
- **常见失败**: 历史 URL 的多级顺序重定向。

### SEO-REDIRECT-002
- **触发条件**: 存在重定向链。
- **成功标准**: 重定向链中不包含 `https -> http`。
- **边界定义**: 协议降级影响安全和规范化信号。
- **常见失败**: 网关配置错误导致回退至 http。

### SEO-NORMALIZE-001
- **触发条件**: `indexable=true`。
- **成功标准**: 最终 URL 协议为 `https`。
- **边界定义**: 建议可索引页统一收敛至 https。
- **常见失败**: 可索引页仍返回 http。

### SEO-NORMALIZE-002
- **触发条件**: 同一 apex host 存在 www 和 non-www 混用。
- **成功标准**: 同一站点仅保留一种主域名格式。
- **边界定义**: 避免分散主域名权重。
- **常见失败**: www 和根域名同时可索引。

### SEO-NORMALIZE-003
- **触发条件**: 同一路径存在 http 和 https 版本。
- **成功标准**: 仅保留一种协议版本。
- **边界定义**: 避免重复抓取和重复索引。
- **常见失败**: http/https 同时可访问。

### SEO-HOST-001
- **触发条件**: 单次审计时的站点基础检查。
- **成功标准**: robots.txt 可访问。
- **边界定义**: 无法访问 robots.txt 会影响抓取规则解析。
- **常见失败**: robots.txt 404 或超时。

### SEO-HOST-002
- **触发条件**: 单次审计时的站点基础检查。
- **成功标准**: sitemap 可访问。
- **边界定义**: 无法访问 sitemap 会影响 URL 发现效率。
- **常见失败**: sitemap.xml 404 或超时。

### SEO-HOST-003
- **触发条件**: 单次审计时的站点基础检查。
- **成功标准**: 不存在 `User-agent:* + Disallow:/`。
- **边界定义**: 全站屏蔽会直接阻断索引。
- **常见失败**: 生产环境 robots 误配置了全站屏蔽。

### SEO-HOST-004
- **触发条件**: 单次审计时的站点基础检查。
- **成功标准**: robots 不屏蔽关键静态目录。
- **边界定义**: 屏蔽静态资源可能影响对渲染的理解。
- **常见失败**: Disallow 屏蔽了 `_next/_nuxt/static/assets`。

### SEO-HOST-005
- **触发条件**: sitemap 可访问。
- **成功标准**: sitemap 为有效 XML (urlset/sitemapindex)。
- **边界定义**: 非法结构影响 sitemap 消费。
- **常见失败**: sitemap 返回非 XML 内容。

### SEO-HOST-006
- **触发条件**: sitemap 可访问且存在检查样本。
- **成功标准**: `sitemapCoverageRatio >= 0.3`。
- **边界定义**: 低覆盖率表明关键页面未包含在内。
- **常见失败**: 只有首页进入了 sitemap。

### SEO-RENDER-001
- **触发条件**: 提供了 `renderMode`。
- **成功标准**: `renderMode != "csr-only"`。
- **边界定义**: 关键 SEO 标签必须通过 SSR/prerender 可见。
- **常见失败**: HTML 首字节无 title/meta/canonical；稍后由客户端补充。

### SEO-GATE-001
- **触发条件**: 门禁聚合阶段。
- **成功标准**: 活跃 `P0=0`。
- **边界定义**: 必须在发布前清除活跃的 P0。
- **常见失败**: 使用原始详情而非有效摘要，导致判定偏差。

### SEO-GATE-002
- **触发条件**: 门禁聚合阶段。
- **成功标准**: `passRate >= 99.5%`。
- **边界定义**: `passRate` 按页计算；一页有多个违规项仍计为 1 个失败页。
- **常见失败**: 仅修复了高频规则，但未能修复分散的长尾问题，导致通过率不足。

## 5. 常见边界误解 (统一标准) (Common Boundary Misunderstandings - Unified Standards)

- “非空的 canonical 就够了”: **错误**。它还必须是绝对 URL，且不含追踪参数。
- “有一个 schema 就够了”: **错误**。它仍需满足 `@context/@type` 并且与 pageType 匹配。
- “SEO 标签可以用 CSR 补充”: **错误**。关键标签必须通过 SSR/prerender 可见。

## 6. 归档结论 (Archive Conclusion)

`rulemaps/v1.0` 用作当前 SEO 结构化系统的规则基线。
未来添加新规则时，必须同步更新以下内容:
- `SEO-Rule-Map-v1.0.yaml`
- `SEO-Rule-Map-v1.0.json`
- 本文档 (评估标准)
- `standards/SEO-Rule-Handbook-v1.0.zh-CN.md` (规则手册)
