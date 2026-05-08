# 🏛️ Herta Admin 架构说明与领域驱动设计 (DDD) 规范

> **⚠️ 致 AI 代理的系统级指令：**
> 在进行任何代码生成、修改或架构决策之前，你必须完整阅读并严格遵守本文件中的所有规范。违反本文件的行为将被视为严重错误。

## 1. 架构宏观拓扑 (Monorepo 边界)

本系统采用基于 Turborepo + pnpm 的 Monorepo 架构。各包（Packages）和应用（Apps）之间存在严格的依赖方向，**严禁反向依赖或跨级绕过**。

* **表现层 (Apps Layer):** 包含 `apps/admin-web` 与 `apps/user-web`。借助 Vite 的极速构建生态，这里仅负责纯粹的 Vue 3 声明式 UI 和状态呈现。**严禁在表现层直接书写 SQL 或访问数据库。** 表现层只能通过 `@trpc/client` 消费 `@repo/api` 提供的接口。
* **网关层 (Gateway):** `apps/api-gateway` 基于 Hono 构建，负责边缘拦截、请求分发、跨域处理 (CORS) 以及中间件聚合，它是 tRPC 路由的宿主 (Host)。
* **核心业务层 (API Layer):** `packages/api` 是系统的灵魂。包含所有的 tRPC Routers、输入输出 Zod 校验、以及核心业务 Service。
* **数据持久层 (Data Layer):** `packages/db` 封装了 Drizzle ORM 和 PostgreSQL 的交互。对外只暴露强类型的 DB 实例和 Schema 定义。
* **基础设施层 (Infra):** `packages/observability` 提供 OpenTelemetry 链路追踪与 Pino 日志；`packages/utils` 提供纯函数工具。

---

## 2. 领域驱动设计 (DDD) 目录组织规范

在 `packages/api` 中，业务逻辑必须按照**业务领域 (Domain)** 进行纵向切分，严禁使用传统的横向 MVC 结构（即不将所有的 router 放一个文件夹，所有的 service 放一个文件夹）。

当你被要求开发一个新模块（例如：商品管理 `product`）时，你的目录结构必须如下：

```text
packages/api/src/domains/product/
├── schema.ts      # 领域数据模型与 Zod 校验规则 (DTO)
├── router.ts      # tRPC 路由定义 (仅处理请求接收、校验与响应返回)
└── service.ts     # 核心业务逻辑实现 (复杂的组装、计算、数据库调用)
```

### 领域交互规则

1. **单一职责：** `router.ts` 中**严禁**包含复杂的业务逻辑，必须将逻辑委托给 `service.ts` 中的函数。
2. **跨领域调用：** 如果 `order` 领域需要获取 `user` 领域的信息，必须调用 `user/service.ts` 暴露的方法，**严禁**在 `order` 领域中直接写 SQL 查询 `user` 表。

---

## 3. 全链路数据流转与开发范式

一个标准的前后端交互生命周期，你必须按以下标准实现：

### Step 1: 数据层 (packages/db)

* **表定义：** 在 `schema.ts` 中使用 Drizzle ORM 定义 PostgreSQL 表结构。必须包含详尽的**中文注释**。
* **迁移：** 变更后，你必须提示或自行执行 `pnpm --filter @repo/db db:generate`。

### Step 2: 业务层 (packages/api)

* **输入校验：** 所有的 tRPC 接口 (query/mutation) 必须拥有 `.input(z.object({...}))` 强校验。
* **业务处理：** 调用 Service 方法。在 Service 中，使用 `db.select()...` 进行数据操作。
* **可观测性埋点：** 任何涉及外部 IO、复杂运算或核心链路的 Service 函数，必须使用 `@repo/observability` 提供的 `withSpan` 或类似高阶函数包裹，并在关键节点写入结构化日志 (`logger.info({ data }, '描述')`)。
* **异常处理：** 业务异常必须抛出标准的 `TRPCError`（如 `throw new TRPCError({ code: 'BAD_REQUEST', message: '库存不足' })`），**严禁**返回 HTTP 500 来代替业务错误。

### Step 3: 表现层 (apps/*-web)

* **接口调用：** 必须使用 `@trpc/client` 自动推导的 hooks（如 `trpc.product.getList.useQuery()`）。
* **类型绝对安全：** 如果 tRPC 接口发生变更，Vue 组件中立刻会出现类型报错。你必须通过 `pnpm typecheck` 发现这些错误并立刻修复，确保全栈类型闭环。

---

## 4. AI 编码绝对红线 (Zero Tolerance)

作为 AI 代理，你在生成代码时如果触犯以下红线，将被视为严重失败：

1. **🚫 禁用 `any`：** 任何情况下不允许写 `any`。遇到未知结构必须使用 `unknown`，并在使用前通过 Zod 或 Type Guard 进行安全收窄。
2. **🚫 拒绝“面条代码”：** 单个 Service 函数超过 100 行时，必须主动进行私有方法提取或逻辑拆分。
3. **🚫 拒绝幽灵依赖：** 在某个 package 中引入外部库时，必须确保该依赖已在对应 package 的 `package.json` 中声明，禁止依赖 Monorepo 根目录的提升依赖。
4. **✅ 强制类型自测：** 每次完成代码修改，即使你觉得完美无缺，也必须在终端执行一次 `pnpm typecheck`。如果出现红色的 Error，你必须继续修复直到控制台静默。

> **当你的工作完成时，复查此文档，确保你的产出完美贴合 Herta Admin 的架构哲学。**
