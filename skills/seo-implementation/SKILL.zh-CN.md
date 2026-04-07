---
name: seo-implementation
description: 在 Next.js、Nuxt 或 Egg.js 项目中实现 SEO 功能、生成 JSON-LD schema 或修复特定审计规则违规时使用。
---

# SEO 实现 (SEO Implementation)

跨多个框架标准化并验证 SEO 逻辑。

## 何时使用 (When to Use)

- 当向 Next.js、Nuxt 或 Egg.js 项目添加 SEO 组件时。
- 当为 PDP、PLP 或其他页面类型生成结构化数据标记 (JSON-LD) 时。
- 当修复由 `seo-audit` 识别的特定 SEO 规则违规时。
- 当你需要为符合 SEO 标准的组件提供代码片段时。

## 核心参考文件 (Core Reference Files)

查阅这些文件以获得权威指导:
- `frameworks/README.zh-CN.md`: 框架字段映射。
- `frameworks/SEO-Framework-Standard-v1.0.zh-CN.md`: 工程标准。
- `standards/SEO-Rule-Handbook-v1.0.zh-CN.md`: 原理和建议修复方案。

## 实现工作流 (Implementation Workflow)

1.  **框架检测**: 识别当前框架及其版本。
2.  **逻辑应用**: 使用适合该框架的模式:
    - **Next.js**: 使用 `generateMetadata` (v13/14+) 或 Page Router (v12)。
    - **Nuxt**: 使用 `usePageSeo` 或 `useHead`。
    - **Egg**: 使用标准化的 SEO helper。
3.  **验证**: 实现后，建议对修改后的页面运行 `seo-audit check` 以确认合规性。

## 结构化数据类型 (JSON-LD) (Schema Types - JSON-LD)

根据 `pageType` 实现 schema:
- **PDP**: `Product`
- **PLP**: `CollectionPage`, `BreadcrumbList`
- **品牌 (Brand)**: `WebPage`, `BreadcrumbList`, `Organization`
- **内容 (Content)**: `Article`, `BlogPosting`
