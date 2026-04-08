# SEO-Audit-Remediation 架构设计文档

## 1. 愿景

SEO-Audit-Remediation (SAR) 是一个集 **Docs-as-Code**、**工程化审计** 与 **智能体 AI** 核心于一体的企业级 SEO 治理系统。它旨在通过标准化的规则与 AI 驱动的自动化修复逻辑（Remediation），打通从“深度审计 (Audit)”到“自动化修复 (Remediation)”的完整闭环。

核心价值主张：**规则标准化 -> 自动化审计 -> 智能修复 (Remediation)**。

---

## 2. 系统架构

项目采用 **智能体-工具-专家 (Agent-Tool-Expert)** 模式。SEO-Audit-Remediation 工具集成了 DOM 解析与规则扫描等重度计算，而修复指令则由 AI 智能体执行。

```mermaid
graph TD
    subgraph "1. 知识与标准"
        S[SEO 规范标准库] --> R[机器可读规则集]
        F[框架最佳实践] --> S
    end

    subgraph "2. 核心引擎: SAR"
        R --> E[审计与修复编排器]
        E --> D[源码路由发现]
        E --> G[静态 URL 生成]
        E --> A[规则评估校验]
        A --> AI[AI 智能诊断]
        A --> PB[静态修复指南]
    end

    subgraph "3. 智能体技能 (Skills)"
        E -. "tsup 独立打包" .-> SK[独立技能包]
        R -. "规则同步引用" .-> SK
        SKMD[技能指令 SOP] --> SK
    end

    subgraph "4. 用户工作区"
        CLI[AI 智能体] --> SK
        CLI -. "执行自动化修复" .-> Target[目标业务项目]
        SK -. "执行审计扫描" .-> Target
        SK -- "生成修复清单" --> CLI
    end
```

### 领域定义：
*   **知识域 (Knowledge Domain)**：定义唯一真理来源。共识沉淀在 Markdown 文档并转化为机器可读规则。
*   **执行域 (Execution Domain)**：提供路由发现、URL 生成及 DOM 深度审计的底层工具。
*   **智能体域 (Agentic Domain)**：将执行逻辑封装为独立 AI 技能，并配套标准作业程序（SOP）。
*   **工作区域 (Workspace Domain)**：AI 智能体调用技能并根据清单进行自动化修复的环境。

---

## 3. 阶段化工作流

平台实现了**分阶段、可干预**的引导式工作流，确保操作的准确性与安全性。

```mermaid
sequenceDiagram
    autonumber
    actor Dev as 开发者
    participant Agent as AI 智能体
    participant Skill as seo-audit 技能
    participant LLM as AI 大模型
    participant Target as 目标项目

    Dev->>Agent: "审计并修复 SEO"
    
    rect rgb(240, 248, 255)
        Note over Agent,Target: 阶段 1: 路由发现
        Agent->>Skill: 执行 discover.cjs
        Skill->>Target: 源码静态分析
        Skill-->>Agent: 输出 routes.json
        Agent->>Dev: ⚠️ 拦截：确认动态 ID
        Dev-->>Agent: 确认完毕
    end

    rect rgb(240, 255, 240)
        Note over Agent,Target: 阶段 2: URL 生成
        Agent->>Skill: 执行 generate.cjs
        Skill-->>Agent: 输出 urls.txt
    end

    rect rgb(255, 245, 238)
        Note over Agent,Target: 阶段 3: 审计与诊断
        Agent->>Skill: 执行 audit.cjs
        Skill->>Target: 抓取并解析 DOM
        Skill->>Skill: 规则评估校验
        Skill->>LLM: 请求诊断建议
        LLM-->>Skill: 返回修复 Patch
        Skill-->>Agent: 生成修复清单
    end

    rect rgb(255, 240, 245)
        Note over Agent,Target: 阶段 4: 智能修复
        Agent->>Dev: 展示待办清单
        Dev-->>Agent: 授权修复
        Agent->>Agent: 解析 Patch 指令
        Agent->>Target: 执行精准修改
        Agent->>Dev: ✅ 修复成功
    end
```

---

## 4. 数据流优化

*   **规则聚合**：将受影响页面聚合在单一规则下，消除冗余信息。
*   **极致精简清单**：移除所有描述性标签，仅保留诊断摘要与代码片段。
*   **Token 效率优化**：通过 Schema 裁剪排除非必要字段，仅保留核心修复数据。

---

## 5. 技术栈

*   **运行时**: Node.js 20+
*   **编程语言**: TypeScript 5.x
*   **打包工具**: tsup (独立打包模式)
*   **AI 集成**: LangChain + OpenAI/Qwen
*   **DOM 分析**: Cheerio
*   **校验**: Zod
