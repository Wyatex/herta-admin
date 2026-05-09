# Skill: feature-scaffold

## 何时调用

当任务是新增一个完整业务模块，且需要从数据库、接口到前端页面形成完整闭环时调用。

## 输入

- 功能名称
- 业务域
- 面向端：`admin` 或 `user`
- 是否涉及数据库结构变更

## 输出

- 数据层变更说明
- API 层变更说明
- 前端层变更说明
- 文档交付路径

## 配合的 workflow

- `.ai/workflows/new-feature.md`

## 成功标准

1. 目录落位正确
2. 类型校验完整
3. 文档同步更新
4. 能通过 `pnpm typecheck`
