# SEO-Audit-Remediation Architecture Design

## 1. Vision

SEO-Audit-Remediation (SAR) is an enterprise-grade governance system integrating **Docs-as-Code**, **Engineering Audits**, and **Agentic AI**. It aims to close the loop between detecting SEO violations (Audit) and applying automated code fixes (Remediation) through standardized rules and AI-powered intelligence.

Core Value Proposition: **Standardization -> Audit -> Remediation**.

---

## 2. System Architecture

The project employs an **Agent-Tool-Expert** pattern. Heavy computations are encapsulated within the SEO-Audit-Remediation tool, while remediation instructions are delivered to the AI Agent for execution.

```mermaid
graph TD
    subgraph "1. Knowledge & Standards"
        S[standards/ SEO Guidelines] --> R[rulemaps/ Machine-Readable Rules]
        F[frameworks/ Best Practices] --> S
    end

    subgraph "2. Core Engine: SAR"
        R --> E[Audit & Remediation Orchestrator]
        E --> D[Route Discovery]
        E --> G[URL Generation]
        E --> A[Rule Evaluation]
        A --> AI[AI Remediation]
        A --> PB[Remediation Playbook]
    end

    subgraph "3. Agentic Skills"
        E -. "tsup Bundle" .-> SK[Standalone Skill Package]
        R -. "Direct Reference" .-> SK
        SKMD[Skill Instruction SOP] --> SK
    end

    subgraph "4. User Workspace"
        CLI[AI Agent] --> SK
        CLI -. "Apply Automated Remediation" .-> Target[Target Project]
        SK -. "Audit Scan" .-> Target
        SK -- "Action Plan" --> CLI
    end
```

### Domain Definitions:
*   **Knowledge Domain**: Defines the Source of Truth via Markdown and machine-readable rulemaps.
*   **Execution Domain**: Provides the toolkit for route discovery, URL generation, and deep DOM auditing.
*   **Agentic Domain**: Encapsulates logic into standalone AI Skills with standardized SOPs.
*   **Workspace Domain**: The environment where AI Agents execute fixes based on actionable checklists.

---

## 3. Staged Workflow

To ensure accuracy and safety, the platform implements a **staged and interruptible** guided workflow.

```mermaid
sequenceDiagram
    autonumber
    actor Dev as Developer
    participant Agent as AI Agent
    participant Skill as seo-audit Skill
    participant LLM as AI Model
    participant Target as Target Project

    Dev->>Agent: "Audit and fix SEO"
    
    rect rgb(240, 248, 255)
        Note over Agent,Target: Stage 1: Route Discovery
        Agent->>Skill: Run discover.cjs
        Skill->>Target: Analyze source code
        Skill-->>Agent: Output routes.json
        Agent->>Dev: ⚠️ Intercept: Confirm IDs
        Dev-->>Agent: Confirmed
    end

    rect rgb(240, 255, 240)
        Note over Agent,Target: Stage 2: URL Generation
        Agent->>Skill: Run generate.cjs
        Skill-->>Agent: Output urls.txt
    end

    rect rgb(255, 245, 238)
        Note over Agent,Target: Stage 3: Audit & Diagnostics
        Agent->>Skill: Run audit.cjs
        Skill->>Target: Crawl & Parse DOM
        Skill->>Skill: Match Rules
        Skill->>LLM: Request Diagnostics
        LLM-->>Skill: Return Patch
        Skill-->>Agent: Generate Action Plan
    end

    rect rgb(255, 240, 245)
        Note over Agent,Target: Stage 4: Intelligent Remediation
        Agent->>Dev: Show Checklist
        Dev-->>Agent: Approve Fixes
        Agent->>Agent: Parse Patch
        Agent->>Target: Apply Fixes
        Agent->>Dev: ✅ Success
    end
```

---

## 4. Data Optimization

*   **Rule-Based Grouping**: Aggregates all affected pages under one Rule ID.
*   **Ultra-Lean Checklist**: Removes all redundant formatting and diagnostic labels.
*   **Token Efficiency**: Trims AI outputs to essential rule ID, summary, and patch fields.

---

## 5. Technical Stack

*   **Runtime**: Node.js 20+
*   **Language**: TypeScript 5.x
*   **Bundler**: tsup (Standalone Mode)
*   **AI Integration**: LangChain + OpenAI/Qwen
*   **DOM Analysis**: Cheerio
*   **Validation**: Zod
