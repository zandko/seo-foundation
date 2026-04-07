# SEO 发布前核查清单 v1.0 (单页精简版) (SEO Pre-release Checklist v1.0 - One-Pager)

## 文档控制 (Document Control)

| 字段 (Field) | 值 (Value) |
| --- | --- |
| 文档 ID | SEO-REL-CK-v1.0 |
| 版本 | v1.0 |
| 状态 | 正式版本 (Official Version) |
| 生效日期 | 2026-04-03 |
| 最近更新 | 2026-04-03 |
| 归档类别 | SEO-Archive |
| 权限级别 | L3 (发布核查清单 - Release Checklist) |
| 审批状态 | 已批准归档 |

## 修订历史 (Revision History)

| 版本 | 日期 | 变更类型 | 备注 |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | 初始版本 | 正式归档版本 |

**目标 (Goal)**: 在上线前快速判定是否满足“最小 SEO 可发布标准”。

## 1. 硬门禁标准 (必须全部满足 - Hard Gate Criteria)

- `P0 = 0`
- `passRate` (通过率) `>= 99.5%`

## 2. 基础页面字段 (每页必填 - Basic Page Fields)

- `url`: 绝对 URL
- `pageType`: `pdp | plp | brand | campaign | content | generic`
- `indexable` (可索引性): 布尔值 (Boolean)
- `title` (标题): 非空
- `canonical` (规范链接): 非空且为绝对 URL
- `robots` (Robots 标签): 无 `index/noindex` 冲突
- `description` (描述): 当 `indexable=true` 时必须非空

## 3. 结构化数据 (Schema) 要求 (索引页)

- 当 `indexable=true` 且 `pageType!=generic` 时，必须包含 `schema`
- 每个 `schema` 必须包含:
  - `@context`
  - `@type`
- `@context` 必须等于 `https://schema.org`
- `pageType` 应该与 `schema` 类型匹配:
  - `pdp` -> `Product`
  - `plp` -> `CollectionPage + BreadcrumbList`
  - `brand` -> `WebPage + BreadcrumbList`
  - `campaign` -> `WebPage`
  - `content` -> `Article/BlogPosting + BreadcrumbList`

## 4. 渲染要求 (Rendering Requirements)

- 不允许使用 `renderMode=csr-only` (仅客户端渲染) 输出关键 SEO 标签。

## 5. canonical (规范链接) 特殊核查

- 禁止使用相对路径。
- 禁止包含追踪参数: `utm_*`, `spm`, `from`。
- 规范化后必须与最终 URL 匹配。
- 每页的 `canonical` 标签数量应为 0 或 1 (建议为 1)。
- 对于分页页 (带有 `page` 参数)，`canonical` 应保留当前页码参数。

## 6. 可索引性与可访问性检查 (Indexability & Accessibility Checks)

- 页面状态码必须为 `200`。
- `content-type` 必须为 HTML (`text/html` 或 `application/xhtml+xml`)。
- 索引页的 `meta robots` 或 `X-Robots-Tag` 中禁止包含 `noindex`。
- 不鼓励使用 `meta refresh`。
- 过滤/排序参数页建议设为 `noindex`，或将 `canonical` 收敛至无参数的主地址。

## 7. 社交与内容检查 (Social & Content Checks)

- `og:title` 和 `og:description` 应完整。
- `twitter:card` 应完整。
- 索引页的 `wordCount` (字数) 应 `>= 80`。
- 页面应有且仅有一个 H1。
- 缺失图片 alt 的比例应 `<= 20%`。
- 缺失图片尺寸信息的比例应 `<= 50%`。
- 响应时间应 `<= 1200ms` (实验室代理值)。
- Head 阻塞脚本应为 0。
- 重定向跳数应 `<= 2`，且禁止 `https -> http` (协议降级)。
- 索引页应使用统一的 HTTPS 和一致的主域名格式 (www 或 non-www)。
- `robots.txt` 和 `sitemap.xml` 应可访问，且不存在全站屏蔽。

## 8. 快速评估顺序 (推荐 - Rapid Evaluation Order)

1.  检查是否所有 `P0` 违规已清除。
2.  检查 `passRate` (通过率) 是否达标。
3.  检查与 `schema` 相关的 `P1` 违规是否集中。
4.  检查重复违规是否在减少。

## 9. 常见失败 -> 修复方向 (Common Failures -> Remediation Directions)

- `SEO-CONTRACT-001`: title 为空 -> 使用统一模板的 title 兜底。
- `SEO-CONTRACT-002`: canonical 为空 -> 使用统一的 canonical 生成函数。
- `SEO-CONTRACT-003`: 索引页 description 为空 -> 使用描述模板兜底。
- `SEO-CONTRACT-004`: robots 冲突 -> 统一 robots 策略。
- `SEO-CANONICAL-001`: canonical 不是绝对 URL -> 补全域名和协议。
- `SEO-CANONICAL-003`: canonical 与最终 URL 不一致 -> 统一 canonical 生成源。
- `SEO-CANONICAL-004`: 重复的 canonical -> 统一 head 输出入口。
- `SEO-CANONICAL-006`: 分页页 canonical 缺失页码 -> 保留当前页码参数。
- `SEO-INDEX-001`: 状态码非 200 -> 修复路由或重定向链。
- `SEO-INDEX-002`: 内容类型非 HTML -> 修复网关/渲染输出。
- `SEO-INDEX-003`: 索引页被 noindex -> 清理 meta/header 指令。
- `SEO-INDEX-004`: meta refresh -> 改为服务器端重定向。
- `SEO-INDEX-005`: 过滤页索引策略不明确 -> 设置 noindex 或收敛 canonical。
- `SEO-CWV-001/002/003`: 性能代理风险 -> 优化响应、脚本加载和图片尺寸。
- `SEO-REDIRECT-001/002`: 重定向链问题 -> 收敛跳数并移除协议降级。
- `SEO-NORMALIZE-001/002/003`: 规范化冲突 -> 通过 301 重定向统一协议和主域名。
- `SEO-HOST-001~006`: 站点基础信号异常 -> 修复 robots/sitemap 及其覆盖率。
- `SEO-SCHEMA-002`: 缺失 `@context/@type` -> 在 schema 构造器中添加强制验证。
- `SEO-SCHEMA-004`: context 不是 schema.org -> 使用固定常量。
- `SEO-SCHEMA-006`: JSON-LD 解析错误 -> 修复语法和转义。
- `SEO-SCHEMA-007`: 缺失核心 JSON-LD 字段 -> 根据 pageType 补全核心字段。
- `SEO-SCHEMA-008`: microdata 缺失 itemtype -> 补全 itemscope/itemtype。
- `SEO-SOCIAL-001`: 缺失 OG -> 统一 OG 输出逻辑。
- `SEO-SOCIAL-002`: 缺失 Twitter card -> 补全 card 配置。
- `SEO-CONTENT-001`: 内容稀薄 (Thin content) -> 补充主体内容。
- `SEO-CONTENT-002/003`: H1 异常 -> 调整为单一主标题。
- `SEO-MEDIA-001/002`: 缺失图片信息 -> 补全 alt 和尺寸。
- `SEO-RENDER-001`: 仅限 CSR -> 改为 SSR/prerender 输出关键标签。
