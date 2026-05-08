<div align="center">

# ✦ Herta Admin ✦

**下一代 · 极致 AI 友好的前后端全栈开发模板**

[![Vue 3](https://img.shields.io/badge/Vue.js-3.x-4FC08D?style=flat-square&logo=vuedotjs)](https://vuejs.org/)
[![Hono](https://img.shields.io/badge/Hono-Fire-E36002?style=flat-square&logo=hono)](https://hono.dev/)
[![tRPC](https://img.shields.io/badge/tRPC-End--to--End-2596BE?style=flat-square&logo=trpc)](https://trpc.io/)
[![Drizzle ORM](https://img.shields.io/badge/Drizzle-ORM-C5F74F?style=flat-square&logo=drizzle)](https://orm.drizzle.team/)
[![Turborepo](https://img.shields.io/badge/Turborepo-Monorepo-EF4444?style=flat-square&logo=turborepo)](https://turbo.build/)
[![AI Ready](https://img.shields.io/badge/Claude%20Code-Ready-D97757?style=flat-square&logo=anthropic)](https://www.anthropic.com/)

[快速开始](#-快速开始) • [架构解析](#-核心架构解析) • [AI 开发指南](#-ai-自动开发工作流) • [文档说明](#)

<br/>

> **Herta Admin** 不是一个简单的样板代码，而是一个**“为 AI Agent 深度定制”**的数字工程底座。
> 它完美适配 **Claude Code** 与 **Cursor**，彻底消除 AI 开发中的幻觉、上下文丢失和面条代码。
> 打开终端，输入一句话，看着 AI 自主完成建表、写接口、通联调、写文档的全过程。

</div>

---

## ✨ 核心特性

### 🤖 极端 AI 友好 (Autonomous AI-Ready)
内置 `.ai` 知识库与 `CLAUDE.md` 强制规则。从目录结构到代码规范，一切皆为降低 AI 上下文理解成本而设计。强制 AI 执行 **“需求分析 -> 编码 -> `pnpm typecheck` 自测 -> 强制生成文档”** 的标准化闭环工作流。

### 🛡️ 坚如磐石的全链路类型安全 (E2E Type Safety)
彻底抛弃传统的 API 文档与 Swagger。基于 **tRPC + Drizzle ORM**，从数据库 Schema 定义，到后端接口，再到 Vue3 组合式 API 的数据请求，实现 **100% 强类型推导**。只要 AI 写错一个字段，TypeScript 立即报错阻断。

### 🔭 企业级前瞻性与可观测性 (Enterprise Observability)
内建极具远见的 `@repo/observability` 模块。默认集成 **OpenTelemetry 链路追踪** 与 **Pino 结构化日志**。为后续无痛拆分微服务、接入阿里云 SLS/全链路监控打下完美的基建。

### 📦 DDD 领域驱动编排 (Monorepo Architecture)
基于 **Turborepo + pnpm** 构建的 Monorepo。前后端分离但不分家。按业务领域（如订单、用户）组织代码，而不是技术栈。一次修改，全栈贯通。

---

## 🛠️ 技术栈矩阵

| 领域           | 核心技术                                  | 优势说明                                                                                |
| :------------- | :---------------------------------------- | :-------------------------------------------------------------------------------------- |
| **前端表现层** | **Vue 3 (Composition API) + TailwindCSS** | 极致的逻辑复用，纯粹的声明式 UI。配合 `@trpc/client` 接管所有状态流转。                 |
| **后端网关层** | **Hono**                                  | Edge-ready 的极速轻量框架。优雅地聚合 tRPC 路由，提供中间件与可观测性拦截。             |
| **核心业务层** | **tRPC**                                  | 架构的灵魂。抹平前后端通信壁垒，让调用后端接口像调用本地函数一样拥有完美代码提示。      |
| **数据持久层** | **Drizzle ORM + PostgreSQL**              | 轻量、无 C++ 引擎负担、完全 TypeScript 原生的 SQL-like 构造器，极利于 AI 生成复杂查询。 |
| **工程化基石** | **Turborepo + pnpm**                      | 极速的 Monorepo 构建工具，完美的依赖隔离与任务缓存。                                    |

---

## 🪄 AI 自动开发工作流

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
1. 📖 读取 `CLAUDE.md` 与 SOP 规范
2. 🗄️ 修改 `packages/db`，生成数据库表，并自动运行 `db:generate`
3. ⚙️ 编写 `packages/api`，注册带 `zod` 校验的 tRPC 路由，并植入 OTel 链路追踪埋点
4. 🖥️ 编写 `apps/web` 下的 Vue 页面逻辑
5. 🔍 终端执行 `pnpm typecheck` 跑查全量代码，发现错误自动修复
6. 📝 自动生成规范的 `docs/features/product-management.md` 交付文档

---

## 🚀 快速开始

### 环境要求
- Node.js >= 20
- pnpm >= 8.x
- PostgreSQL (本地或远程)

### 初始化项目

```bash
# 1. 克隆项目
git clone https://github.com/your-org/herta-admin.git
cd herta-admin

# 2. 安装全局依赖 (Turborepo)
pnpm install

# 3. 配置环境变量
cp packages/db/.env.example packages/db/.env
# 修改 .env 中的 DATABASE_URL

# 4. 同步数据库 Schema
pnpm --filter @repo/db db:push

# 5. 一键启动 (同时启动 Vue 前端和 Hono 后端)
pnpm dev
```

---

## 📂 工程目录指南

对 AI 和人类同样友好的清晰边界划分：

```text
herta-admin/
├── CLAUDE.md                 # 🤖 [核心] Claude Code 终端级全局系统指令与底线规则
├── .ai/                      # 🧠 [大脑] AI 的业务知识库、SOP 工作流规范
│   ├── skills/               # 存放 AI 需要学习的特定代码片段/最佳实践
│   ├── workflows/            # 存放标准的开发 SOP（如：新建 API 的步骤）
│   ├── context/              # 业务领域名词解释、架构决策记录 (ADR)
│   └── architecture.md       # 架构说明与领域驱动设计(DDD)规范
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
└── docs/                     # 📄 AI 强制生成的业务契约与架构沉淀文档
    └── features/             # 🔴 AI 开发完功能后强制写入的文档目录
```

---

## 📜 许可协议

本项目采用 [MIT License](LICENSE) 开源协议。

<div align="center">
  <br/>
  <i>Built with ❤️ by AI & Human Co-Intelligence.</i>
</div>