# Herta Admin 项目搭建计划

## Context

项目目前只有文档和 AI 规则文件，`packages/` 和 `apps/` 目录都不存在。需要从零搭建完整的 Turborepo Monorepo 结构，包括 3 个应用和 5 个包，实现完整的前后端全栈开发模板。

环境：Node.js v24.10.0，bun 1.3.7，暂用 SQLite（bun 原生驱动），后续可迁移到 PostgreSQL。

---

## 实施步骤

### 第一步：Root 工程配置

创建根目录配置文件：

- `package.json` — workspace 配置（workspaces: apps/_, packages/_），定义 `dev`, `typecheck`, `format` 等脚本
- `turbo.json` — Turborepo 管道配置（dev, build, typecheck, format）
- `tsconfig.json` — 根级 TypeScript 基础配置（严格模式）
- `.gitignore` — node_modules, dist, .env 等
- `biome.json` — 代码检查和格式化（Biome）

### 第二步：`packages/db` — 数据持久层

- `package.json`（name: @repo/db）
- `tsconfig.json`
- `drizzle.config.ts` — Drizzle 配置（SQLite 方言）
- `src/index.ts` — 导出 db 实例和 schema
- `src/schema/index.ts` — 导出所有 schema
- `src/schema/user.ts` — 用户表（初始示例 schema，SQLite 适配）
- `src/client.ts` — 使用 bun:sqlite 创建数据库客户端
- `src/db.sqlite` — SQLite 数据库文件
- `.env.example` — DATABASE_PATH 示例
- 脚本：`db:generate`, `db:push`

依赖：drizzle-orm, drizzle-kit（bun:sqlite 为内置，无需额外依赖）

### 第三步：`packages/observability` — 可观测性模块

- `package.json`（name: @repo/observability）
- `tsconfig.json`
- `src/index.ts` — 统一导出
- `src/logger.ts` — Pino 结构化日志
- `src/tracing.ts` — OpenTelemetry 链路追踪
- `src/with-span.ts` — `withSpan` 高阶函数，用于包裹异步操作

依赖：pino, @opentelemetry/api, @opentelemetry/sdk-node, @opentelemetry/auto-instrumentations-node

### 第四步：`packages/utils` — 通用工具函数

- `package.json`（name: @repo/utils）
- `tsconfig.json`
- `src/index.ts` — 工具函数导出

依赖：zod

### 第五步：`packages/ui` — Vue 3 基础组件库（空壳）

- `package.json`（name: @repo/ui）
- `tsconfig.json`
- `src/index.ts` — 组件导出占位

依赖：vue

### 第六步：`packages/api` — tRPC 核心业务层

- `package.json`（name: @repo/api）
- `tsconfig.json`
- `src/index.ts` — 导出 appRouter 类型和 createCaller
- `src/trpc.ts` — tRPC 初始化（initTRPC + context）
- `src/context.ts` — tRPC context 创建
- `src/middleware/auth.ts` — 鉴权中间件（publicProcedure, protectedProcedure, adminProcedure）
- `src/domains/user/schema.ts` — 用户领域 Zod schema
- `src/domains/user/service.ts` — 用户业务逻辑
- `src/domains/user/router.ts` — 用户 tRPC 路由
- `src/root.ts` — 根路由聚合

依赖：@trpc/server, zod, superjson, @repo/db, @repo/observability

### 第七步：`apps/api-gateway` — Hono 后端网关

- `package.json`（name: api-gateway）
- `tsconfig.json`
- `src/index.ts` — Hono 应用入口，挂载 tRPC handler
- `src/middleware/cors.ts` — CORS 中间件
- `src/middleware/logging.ts` — 请求日志中间件（集成 observability）

依赖：hono, @hono/node-server, @trpc/server, @repo/api, @repo/observability

### 第八步：`apps/admin-web` — Vue 3 后台管理端

- `package.json`（name: admin-web）
- `vite.config.ts` — Vite 配置
- `tsconfig.json`
- `index.html`
- `src/main.ts` — 应用入口
- `src/App.vue` — 根组件
- `src/router/index.ts` — Vue Router 路由
- `src/api/trpc.ts` — tRPC 客户端初始化
- `src/pages/Home.vue` — 首页示例

依赖：vue, vue-router, @trpc/client, superjson, @repo/ui

### 第九步：`apps/user-web` — Vue 3 普通用户端

结构同 admin-web，面向 C 端用户。

### 第十步：验证

1. 运行 `bun install` 安装所有依赖
2. 运行 `bun typecheck` 确保类型正确
3. 确认目录结构符合 `.ai/architecture.md` 中的规范

---

## 关键文件清单

| 文件路径                                   | 用途              |
| ------------------------------------------ | ----------------- |
| `/package.json`                            | 根 workspace 配置 |
| `/turbo.json`                              | Turborepo 管道    |
| `/packages/db/src/client.ts`               | SQLite 客户端     |
| `/packages/api/src/trpc.ts`                | tRPC 初始化       |
| `/packages/api/src/domains/user/router.ts` | 用户路由          |
| `/packages/observability/src/with-span.ts` | 链路追踪高阶函数  |
| `/apps/api-gateway/src/index.ts`           | Hono 网关入口     |
| `/apps/admin-web/vite.config.ts`           | 管理端 Vite 配置  |
| `/apps/user-web/vite.config.ts`            | 用户端 Vite 配置  |

## 验证方式

1. `bun install` — 依赖安装成功
2. `bun typecheck` — 无类型错误
3. `bun dev` — 可启动开发服务器（api-gateway + admin-web + user-web）
4. 目录结构与 `.ai/architecture.md` 一致
