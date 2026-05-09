import { router } from "./trpc.ts";
import { userRouter } from "./domains/user/router.ts";

/**
 * 根路由器 — 聚合所有领域路由
 * 注意：这里的 key 就是 tRPC 调用时的路径前缀（如 trpc.user.list）
 */
export const appRouter = router({
  user: userRouter,
});

/** 导出路由类型，供前端 tRPC 客户端使用 */
export type AppRouter = typeof appRouter;
