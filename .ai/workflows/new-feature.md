# 新功能开发工作流

## 适用场景

用于新增一个完整功能，或对现有功能做结构化扩展。

## 输入

- 功能描述
- 目标端：`admin` 或 `user`
- 是否涉及数据库结构变更

## 输出

- 数据层改动
- API 层改动
- 前端层改动
- `docs/features/` 下的中文交付文档

## 标准步骤

1. 先阅读 `CLAUDE.md`、`.ai/architecture.md`、`.ai/rules/README.md`
2. 明确功能属于【前台 User 端】还是【后台 Admin 端】
3. 明确是否涉及数据库 Schema 变更
4. 若涉及数据库，先修改 `packages/db` 并执行 `pnpm --filter @repo/db db:generate`
5. 在 `packages/api` 中按业务领域补齐 schema、service、router
6. 对外部调用、复杂查询和关键链路补齐可观测性埋点
7. 在对应前端应用中完成页面或交互接入
8. 更新 `docs/features/` 下的中文交付文档
9. 执行 `pnpm typecheck`
10. 对照 `.ai/checklists/definition-of-done.md` 完成自检

## 场景 A：开发后台管理功能

1. API 层
   - 优先放在 `packages/api/src/domains/<domain>/` 内组织领域逻辑
   - 如果项目已有 `admin` 侧路由聚合入口，应使用 `adminProcedure`
   - API 路径需体现后台域语义
2. 前端层
   - 页面应落到后台应用目录
   - 遵循后台 UI 组件和交互规范

## 场景 B：开发普通用户侧功能

1. API 层
   - 优先放在 `packages/api/src/domains/<domain>/` 内组织领域逻辑
   - 根据鉴权要求选择 `publicProcedure` 或 `protectedProcedure`
   - API 路径需体现用户域语义
2. 前端层
   - 页面应落到用户端应用目录
   - 注重移动端适配和用户体验

## 严格禁止行为

1. 禁止在 `user` 侧接口中混入后台鉴权逻辑
2. 禁止把复杂业务逻辑堆在 router 或页面组件中
3. 禁止只改代码不补交付文档
