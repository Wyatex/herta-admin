import { z } from "zod";

/**
 * 用户注册输入校验
 */
export const createUserSchema = z.object({
  username: z
    .string()
    .min(3, "用户名至少 3 个字符")
    .max(32, "用户名最多 32 个字符")
    .regex(/^[a-zA-Z0-9_]+$/, "用户名只能包含字母、数字和下划线"),
  password: z.string().min(6, "密码至少 6 个字符").max(128, "密码最多 128 个字符"),
  displayName: z.string().max(64, "显示名称最多 64 个字符").optional(),
  role: z.enum(["admin", "user"]).default("user"),
});

/**
 * 用户登录输入校验
 */
export const loginSchema = z.object({
  username: z.string().min(1, "请输入用户名"),
  password: z.string().min(1, "请输入密码"),
});

/**
 * 查询用户列表参数
 */
export const listUsersSchema = z.object({
  page: z.number().int().positive().default(1),
  pageSize: z.number().int().min(1).max(100).default(20),
  role: z.enum(["admin", "user"]).optional(),
});

/**
 * 获取用户详情参数
 */
export const getUserByIdSchema = z.object({
  id: z.number().int().positive(),
});
