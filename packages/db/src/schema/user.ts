import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

/**
 * 用户表
 * 统一存储后台管理员和普通用户，通过 role 字段区分权限
 */
export const users = sqliteTable("users", {
  /** 用户唯一标识 */
  id: integer("id").primaryKey({ autoIncrement: true }),
  /** 登录用户名 */
  username: text("username").notNull().unique(),
  /** 加密后的密码哈希 */
  passwordHash: text("password_hash").notNull(),
  /** 显示名称 */
  displayName: text("display_name"),
  /** 用户角色：admin-管理员，user-普通用户 */
  role: text("role", { enum: ["admin", "user"] })
    .notNull()
    .default("user"),
  /** 账号是否启用 */
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
  /** 创建时间（Unix 时间戳，毫秒） */
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  /** 更新时间（Unix 时间戳，毫秒） */
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});
