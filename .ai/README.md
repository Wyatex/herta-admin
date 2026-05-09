# AI 文档入口

本目录是面向 AI Agent 的项目内置说明系统。

如果你是一个新进入仓库的 AI，请按以下顺序建立上下文：

1. 先阅读仓库根目录的 `CLAUDE.md`
2. 再阅读 `.ai/architecture.md`
3. 再阅读 `.ai/rules/README.md`
4. 根据任务类型选择 `.ai/workflows/` 下对应的工作流
5. 如需复用标准能力，阅读 `.ai/skills/README.md`
6. 开发完成前，阅读 `.ai/checklists/definition-of-done.md` 完成自检

## 目录职责

- `architecture.md`
  - 描述项目宏观架构、边界、依赖方向和 DDD 组织方式
- `rules/`
  - 存放原子化规则，适合被 AI 精确引用
- `workflows/`
  - 存放任务级 SOP，告诉 AI 一类任务该如何执行
- `skills/`
  - 存放可复用能力说明，定义某类动作的触发条件、输入输出和示例
- `checklists/`
  - 存放交付前自检清单
- `context/`
  - 存放领域术语、业务背景、ADR、边界定义等高价值上下文

## 设计原则

为了做到“AI 无黑盒”，本目录中的每个文件都应满足：

1. 标明适用场景
2. 标明输入与输出
3. 标明与其他文档的关系
4. 避免写只有人类能理解的隐性约定
5. 避免把关键规则只写在聊天或提交记录里
