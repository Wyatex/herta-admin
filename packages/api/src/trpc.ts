import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import type { Context } from "./context.ts";

/**
 * tRPC 初始化
 * 使用 superjson 作为序列化器，确保 Date、Map 等类型安全传输
 */
const t = initTRPC.context<Context>().create({
  transformer: superjson,
});

/** tRPC Router 构造器 */
export const router = t.router;

/** 公开过程 — 无需认证 */
export const publicProcedure = t.procedure;

/** 已认证过程 — 需要有效用户身份 */
export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.user) {
    throw new TRPCError({ code: "UNAUTHORIZED", message: "请先登录" });
  }
  return next({ ctx: { ...ctx, user: ctx.user } });
});

/** 管理员过程 — 需要管理员角色 */
export const adminProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.user) {
    throw new TRPCError({ code: "UNAUTHORIZED", message: "请先登录" });
  }
  if (ctx.user.role !== "admin") {
    throw new TRPCError({ code: "FORBIDDEN", message: "需要管理员权限" });
  }
  return next({ ctx: { ...ctx, user: ctx.user } });
});

export const middleware = t.middleware;
