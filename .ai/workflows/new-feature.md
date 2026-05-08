# 多端模块开发规范 (SOP)

当被要求开发新功能时，你必须先明确该功能属于【前台 User 端】还是【后台 Admin 端】。

## 场景 A：开发后台管理功能 (Admin Web)
1. **API 层**：
   - 必须在 `packages/api/src/routers/admin/` 下创建路由。
   - 所有的 mutation 和 query **强制使用 `adminProcedure`**。
   - API 路径规范：`adminRouter.product.create`。
2. **前端层**：
   - 必须在 `apps/admin-web/src/views/` 下开发页面。
   - UI 组件主要从 ElementPlus (或配置的后台 UI 库) 引入。

## 场景 B：开发普通用户侧功能 (User Web)
1. **API 层**：
   - 必须在 `packages/api/src/routers/user/` 下创建路由。
   - 根据是否需要登录，使用 `publicProcedure` 或 `protectedProcedure`。
   - API 路径规范：`userRouter.order.list`。
2. **前端层**：
   - 必须在 `apps/user-web/src/views/` 下开发页面。
   - 注重移动端适配或 C 端交互规范。

## 🔴 严格禁止行为
- 绝对不允许在 `userRouter` 中使用 `adminProcedure`。
- 绝对不允许在 `apps/user-web` 中调用 `trpc.admin.xxx` 下的接口。