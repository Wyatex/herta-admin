import { TRPCError } from "@trpc/server";
import { db, users } from "@repo/db";
import { withSpan } from "@repo/observability";
import { eq, count } from "drizzle-orm";
import type { z } from "zod";
import type { createUserSchema, loginSchema, listUsersSchema } from "./schema.ts";

type CreateUserInput = z.infer<typeof createUserSchema>;
type LoginInput = z.infer<typeof loginSchema>;
type ListUsersInput = z.infer<typeof listUsersSchema>;

/**
 * 用户服务 — 核心业务逻辑
 */
export class UserService {
  /**
   * 创建新用户
   */
  async create(input: CreateUserInput) {
    return withSpan("user.create", async () => {
      // 检查用户名是否已存在
      const existing = await db
        .select({ id: users.id })
        .from(users)
        .where(eq(users.username, input.username))
        .limit(1);

      if (existing.length > 0) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "用户名已存在",
        });
      }

      // 使用 Bun 内置密码哈希
      const passwordHash = await Bun.password.hash(input.password);

      const result = await db
        .insert(users)
        .values({
          username: input.username,
          passwordHash,
          displayName: input.displayName ?? null,
          role: input.role,
        })
        .returning({
          id: users.id,
          username: users.username,
          displayName: users.displayName,
          role: users.role,
        });

      return result[0];
    });
  }

  /**
   * 用户登录验证
   */
  async login(input: LoginInput) {
    return withSpan("user.login", async () => {
      const user = await db.select().from(users).where(eq(users.username, input.username)).limit(1);

      if (user.length === 0) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "用户名或密码错误",
        });
      }

      const foundUser = user[0];

      if (!foundUser.isActive) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "账号已被禁用",
        });
      }

      const isValid = await Bun.password.verify(input.password, foundUser.passwordHash);

      if (!isValid) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "用户名或密码错误",
        });
      }

      return {
        id: foundUser.id,
        username: foundUser.username,
        displayName: foundUser.displayName,
        role: foundUser.role,
      };
    });
  }

  /**
   * 根据 ID 获取用户
   */
  async getById(id: number) {
    return withSpan("user.getById", async () => {
      const user = await db
        .select({
          id: users.id,
          username: users.username,
          displayName: users.displayName,
          role: users.role,
          isActive: users.isActive,
          createdAt: users.createdAt,
        })
        .from(users)
        .where(eq(users.id, id))
        .limit(1);

      if (user.length === 0) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "用户不存在",
        });
      }

      return user[0];
    });
  }

  /**
   * 分页查询用户列表
   */
  async list(input: ListUsersInput) {
    return withSpan("user.list", async () => {
      const conditions = [];

      if (input.role) {
        conditions.push(eq(users.role, input.role));
      }

      const [{ total }] = await db.select({ total: count() }).from(users);

      const data = await db
        .select({
          id: users.id,
          username: users.username,
          displayName: users.displayName,
          role: users.role,
          isActive: users.isActive,
          createdAt: users.createdAt,
        })
        .from(users)
        .limit(input.pageSize)
        .offset((input.page - 1) * input.pageSize);

      return {
        data,
        total,
        page: input.page,
        pageSize: input.pageSize,
        totalPages: Math.ceil(total / input.pageSize),
      };
    });
  }
}
