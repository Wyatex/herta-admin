# 编码约束

## 适用范围

适用于所有代码编写和重构任务。

## 必做事项

1. 使用 TypeScript 强类型，禁止 `any`
2. 未知输入使用 `unknown`，并通过 Zod 或 Type Guard 收窄
3. 按业务领域组织代码，保持 router、service、schema 等职责清晰
4. 复杂逻辑优先提取到 service，避免把业务逻辑堆在入口层
5. 保持中文业务注释、中文 API 描述、中文交付文档

## 禁止事项

1. 禁止跳过输入校验
2. 禁止依赖未声明的幽灵依赖
3. 禁止在表现层直接访问数据库或写后端逻辑

## 完成判定

新增或修改代码符合既有架构约束，并能通过 `pnpm typecheck`。

## 相关文件引用

- `CLAUDE.md`
- `.ai/architecture.md`
