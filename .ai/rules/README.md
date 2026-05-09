# Rules 索引

本目录用于存放面向 AI 的原子规则。规则应尽量短、边界清晰、可被直接执行。

## 规则分层

### 1. 全局规则

- `global-principles.md`
- `repo-map.md`

### 2. 开发规则

- `coding-constraints.md`
- `observability-contract.md`
- `documentation-contract.md`

### 3. 任务与交付规则

- `task-routing.md`
- `delivery-contract.md`

## 编写规则的标准

每条规则都应包含以下部分：

1. 适用范围
2. 必做事项
3. 禁止事项
4. 完成判定
5. 相关文件引用

## 规则使用方式

AI 在接到任务后，应先识别任务类型，再只加载必要规则，避免把所有规则混成一段长提示。
