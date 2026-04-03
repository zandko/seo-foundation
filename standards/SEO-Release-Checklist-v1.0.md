# SEO 发布前必查清单 v1.0（一页纸）

## Document Control

| Field | Value |
| --- | --- |
| Document ID | SEO-REL-CK-v1.0 |
| Version | v1.0 |
| Status | 正式版 |
| Effective Date | 2026-04-03 |
| Last Updated | 2026-04-03 |
| Archive Class | SEO-Standards |
| Authority Level | L3（发布清单） |
| Approval Status | Approved for Archive |

## Revision History

| Version | Date | Change Type | Notes |
| --- | --- | --- | --- |
| v1.0 | 2026-04-03 | Initial | 正式归档版本 |

目标：上线前快速判断“是否满足 SEO 最低可发布标准”

## 1. 发布硬门槛（必须全部满足）

- `P0 = 0`
- `passRate >= 99.5%`

## 2. 页面基础字段（每页必查）

- `url`：绝对 URL
- `pageType`：`pdp | plp | brand | campaign | content | generic`
- `indexable`：布尔值
- `title`：非空
- `canonical`：非空且绝对 URL
- `robots`：无 `index/noindex` 冲突
- `description`：当 `indexable=true` 时必须非空

## 3. schema 必查（索引页）

- `indexable=true` 且 `pageType!=generic` 时，必须有 schema
- 每条 schema 必须包含：
- `@context`
- `@type`
- `@context` 必须等于 `https://schema.org`
- pageType 与 schema 类型应匹配：
- `pdp` -> `Product`
- `plp` -> `CollectionPage + BreadcrumbList`
- `brand` -> `WebPage + BreadcrumbList`
- `campaign` -> `WebPage`
- `content` -> `Article/BlogPosting + BreadcrumbList`

## 4. 渲染必查

- 不允许 `renderMode=csr-only` 输出关键 SEO 标签

## 5. canonical 专项检查

- 不能是相对路径
- 不能包含追踪参数：`utm_*`、`spm`、`from`
- 归一化后应与最终 URL 一致
- 每页 canonical 标签数量应为 0 或 1（推荐 1）
- 分页页（仅 `page` 参数）canonical 建议保留当前页码参数

## 6. 索引可达性检查

- 页面状态码必须 `200`
- `content-type` 必须为 HTML（`text/html` 或 `application/xhtml+xml`）
- 索引页不得在 `meta robots` 或 `X-Robots-Tag` 中包含 `noindex`
- 不建议使用 `meta refresh`
- 筛选/排序参数页建议 `noindex`，或 canonical 收敛到无参主地址

## 7. 社交与内容检查

- `og:title` 与 `og:description` 建议完整
- `twitter:card` 建议完整
- 索引页 `wordCount` 建议 `>= 80`
- 页面应有且仅有一个 H1
- 图片 alt 缺失比例建议 `<= 20%`
- 图片尺寸缺失比例建议 `<= 50%`
- 同页若同时输出 JSON-LD 与 microdata，类型语义应保持一致
- 响应耗时建议 `<= 1200ms`（实验室代理）
- head 阻塞脚本建议为 0
- 重定向跳数建议 `<= 2`，且不得 `https -> http`
- 索引页建议统一 https，主域形态统一（www 或非 www）
- `robots.txt` 与 `sitemap.xml` 建议可访问，且不出现全站禁抓

## 8. 快速判定顺序（建议）

1. 先看 P0 是否清零  
2. 再看 passRate 是否达标  
3. 再看 schema 相关 P1 是否集中  
4. 最后看重复违规是否下降

## 9. 常见失败 -> 直接修复方向

- `SEO-CONTRACT-001`：title 空 -> 统一模板 title 兜底
- `SEO-CONTRACT-002`：canonical 空 -> 统一 canonical 生成函数
- `SEO-CONTRACT-003`：索引页 description 空 -> description 模板兜底
- `SEO-CONTRACT-004`：robots 冲突 -> 统一 robots 策略
- `SEO-CANONICAL-001`：canonical 非绝对 URL -> 补全域名与协议
- `SEO-CANONICAL-003`：canonical 与最终 URL 不一致 -> 统一 canonical 生成来源
- `SEO-CANONICAL-004`：canonical 重复 -> 统一 head 输出入口
- `SEO-CANONICAL-006`：分页页 canonical 丢页码 -> 保留当前分页参数
- `SEO-INDEX-001`：状态码非 200 -> 修复路由或重定向链
- `SEO-INDEX-002`：内容类型非 HTML -> 修复网关/渲染输出
- `SEO-INDEX-003`：索引页被 noindex -> 清理 meta/header 指令
- `SEO-INDEX-004`：meta refresh -> 改为服务端重定向
- `SEO-INDEX-005`：筛选页索引策略不清 -> 设 noindex 或 canonical 收敛
- `SEO-CWV-001/002/003`：性能代理风险 -> 优化响应、脚本加载与图片尺寸
- `SEO-REDIRECT-001/002`：跳转链问题 -> 收敛跳数并移除协议降级
- `SEO-NORMALIZE-001/002/003`：规范化冲突 -> 统一协议与主域并做 301 收敛
- `SEO-HOST-001~006`：站点基础信号异常 -> 修复 robots/sitemap 与覆盖率
- `SEO-SCHEMA-002`：缺 `@context/@type` -> schema 构造器加必填校验
- `SEO-SCHEMA-004`：context 非 schema.org -> 固定常量
- `SEO-SCHEMA-006`：JSON-LD 解析错误 -> 修复语法与转义
- `SEO-SCHEMA-007`：JSON-LD 核心字段缺失 -> 按 pageType 补齐核心字段
- `SEO-SCHEMA-008`：microdata 缺 itemtype -> 补全 itemscope/itemtype
- `SEO-SCHEMA-009`：JSON-LD 与 microdata 类型冲突 -> 统一结构化类型映射
- `SEO-SOCIAL-001`：OG 缺失 -> 统一 OG 输出逻辑
- `SEO-SOCIAL-002`：Twitter card 缺失 -> 补齐 card 配置
- `SEO-CONTENT-001`：内容过薄 -> 补充主体内容
- `SEO-CONTENT-002/003`：H1 异常 -> 调整为单一主标题
- `SEO-MEDIA-001/002`：图片信息缺失 -> 补 alt 与尺寸
- `SEO-RENDER-001`：仅 CSR -> 改 SSR/prerender 输出关键标签
