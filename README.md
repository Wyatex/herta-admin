<div align="center">

# Herta Admin

**下一代极端 AI 友好的前后端全栈开发模板**

[![Vue 3](https://img.shields.io/badge/Vue.js-3.x-4FC08D?style=flat-square&logo=vuedotjs)](https://vuejs.org/)
[![Hono](https://img.shields.io/badge/Hono-Fire-E36002?style=flat-square&logo=hono)](https://hono.dev/)
[![tRPC](https://img.shields.io/badge/tRPC-End--to--End-2596BE?style=flat-square&logo=trpc)](https://trpc.io/)
[![Drizzle ORM](https://img.shields.io/badge/Drizzle-ORM-C5F74F?style=flat-square&logo=drizzle)](https://orm.drizzle.team/)
[![Turborepo](https://img.shields.io/badge/Turborepo-Monorepo-EF4444?style=flat-square&logo=turborepo)](https://turbo.build/)
[![AI Ready](https://img.shields.io/badge/Claude%20Code-Ready-D97757?style=flat-square&logo=anthropic)](https://www.anthropic.com/)

[快速开始](#-快速开始) • [AI 入口](#ai-入口) • [AI 开发指南](#ai-自动开发工作流) • [工程目录](#工程目录指南)

<br/>

> **Herta Admin** 不是一个简单的样板代码，而是一个为 AI Agent 深度定制的数字工程底座。
> 它的目标不是让 AI 勉强能写代码，而是让 AI 在打开仓库后，能够直接读取规则、理解边界、按 SOP 执行并完成交付。
> 为了做到这一点，仓库内不应存在关键开发约定的黑盒信息。

</div>

---

## 核心特性

### 极端 AI 友好 (Autonomous AI-Ready)

内置 `CLAUDE.md`、`.ai/` 说明体系。通过入口索引、原子规则、任务工作流、skills 合同和完成定义，尽可能把开发上下文显式化，降低 AI 幻觉和遗漏风险。

### 全链路类型安全 (E2E Type Safety)

彻底抛弃传统的 API 文档与 Swagger。基于 **tRPC + Drizzle ORM**，从数据库 Schema 定义，到后端接口，再到 Vue3 组合式 API 的数据请求，实现 **100% 强类型推导**。只要 AI 写错一个字段，TypeScript 立即报错阻断。

### 企业级可观测性 (Enterprise Observability)

内建极具远见的 `@repo/observability` 模块。默认集成 **OpenTelemetry 链路追踪** 与 **Pino 结构化日志**。为后续无痛拆分微服务、接入阿里云 SLS/全链路监控打下完美的基建。

### DDD 领域驱动编排 (Monorepo Architecture)

基于 **Turborepo + bun** 构建的 Monorepo。前后端分离但不分家。按业务领域（如订单、用户）组织代码，而不是技术栈。一次修改，全栈贯通。

---

## 🛠️ 技术栈矩阵

| 领域           | 核心技术                                  | 优势说明                                                                                |
| :------------- | :---------------------------------------- | :-------------------------------------------------------------------------------------- |
| **前端表现层** | **Vue 3 (Composition API) + TailwindCSS** | 极致的逻辑复用，纯粹的声明式 UI。配合 `@trpc/client` 接管所有状态流转。                 |
| **后端网关层** | **Hono**                                  | Edge-ready 的极速轻量框架。优雅地聚合 tRPC 路由，提供中间件与可观测性拦截。             |
| **核心业务层** | **tRPC**                                  | 架构的灵魂。抹平前后端通信壁垒，让调用后端接口像调用本地函数一样拥有完美代码提示。      |
| **数据持久层** | **Drizzle ORM + PostgreSQL**              | 轻量、无 C++ 引擎负担、完全 TypeScript 原生的 SQL-like 构造器，极利于 AI 生成复杂查询。 |
| **工程化基石** | **Turborepo + bun**                       | 极速的 Monorepo 构建工具，完美的依赖隔离与任务缓存。                                    |

---

## AI 入口

如果你希望任意 AI 打开仓库后立刻进入可开发状态，请从以下文件开始：

1. `CLAUDE.md`
2. `.ai/README.md`
3. `.ai/architecture.md`
4. `.ai/rules/README.md`
5. `.ai/workflows/`
6. `.ai/skills/README.md`
7. `.ai/checklists/definition-of-done.md`

## AI 自动开发工作流

如果你正在使用 **Claude Code**，请体验真正的“自动驾驶”编程：

```bash
# 1. 在终端启动 Claude Code
claude

# 2. 输入以下指令（Herta Admin 已经为你准备好了完美的系统规则）
> "你好，请查阅 .ai/workflows/new-feature.md 标准流程。
> 帮我开发一个完整的 [商品管理] 模块，包含数据库增删改查和 Vue 前端页面。
> 完成后请务必运行 typecheck 确保没有类型错误，并在 docs 目录生成业务文档。"
```

**接下来，你将看到 AI：**

1. 读取 `CLAUDE.md`、`.ai/README.md` 与相关 workflow
2. 根据任务类型选择规则与工作流，而不是盲写代码
3. 在需要时修改 `packages/db`、`packages/api` 和前端应用
4. 按规则补齐可观测性与文档
5. 执行 `bun typecheck` 进行自检
6. 根据完成定义判断任务是否真正交付完成

---

## 快速开始

### 环境要求

- Node.js >= 20
- bun >= 1.x
- PostgreSQL (本地或远程)

### 初始化项目

```bash
# 1. 克隆项目
git clone https://github.com/your-org/herta-admin.git
cd herta-admin

# 2. 安装全局依赖 (Turborepo)
bun install

# 3. 配置环境变量
cp packages/db/.env.example packages/db/.env
# 修改 .env 中的 DATABASE_URL

# 4. 同步数据库 Schema
bun --filter @repo/db db:push

# 5. 一键启动 (同时启动 Vue 前端和 Hono 后端)
bun dev
```

---

## 工程目录指南

对 AI 和人类同样友好的清晰边界划分：

```text
herta-admin/
├── CLAUDE.md                 # AI 启动时最先读取的顶层项目规则
├── .ai/                      # 面向 AI 的规则、工作流、skills、检查清单与上下文
│   ├── README.md             # AI 文档入口
│   ├── rules/                # 原子化规则目录
│   ├── workflows/            # 任务级 SOP
│   ├── skills/               # 可复用能力合同
│   ├── checklists/           # 交付前自检清单
│   ├── MEMORY.md             # 用户指令和项目知识记忆
│   └── architecture.md       # 架构说明与领域驱动设计规范
├── apps/
│   ├── api-gateway/          # 🌐 Hono 主力后端服务 (入口与中间件聚合)
│   ├── user-web/             # 💻 Vue 3 普通用户端 (面向C端客户)
│   └── admin-web/            # 💻 Vue 3 + TS 后台管理端 (面向内部员工/B端)
├── packages/                 # 🧱 高度解耦的业务/基础包 (可复用、可单独拆分为微服务)
│   ├── api/                  # tRPC 核心业务逻辑路由器 (Controllers & Services)
│   ├── db/                   # Drizzle ORM Schema定义与数据迁移
│   ├── observability/        # 🔭 全链路追踪 (OTel) 与企业级日志标准化模块
│   ├── utils/                 # 通用工具函数
│   └── ui/                   # Vue 3 基础组件库 (可选：拆分admin-ui和user-ui)
└── docs/                     # 面向交付的人类可读文档
    ├── design/               # 设计草稿和主题说明
    └── features/             # 功能交付文档目录
```

---

## 模板成熟度标准

如果一个模板想做到“AI 打开即可开发”，至少应具备以下内容：

1. 明确入口文件
2. 原子化规则目录
3. 任务级 workflow
4. skills 合同说明
5. Definition of Done
6. 项目记忆文件
7. 审计与缺口文档

---

## 📜 许可协议

本项目采用 [MIT License](LICENSE) 开源协议。

<div align="center">
  <br/>
  <i>Built by AI and human co-intelligence.</i>
</div>
