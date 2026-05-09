import { createTRPCClient, httpBatchLink } from "@trpc/client";
import superjson from "superjson";
import type { AppRouter } from "@repo/api";

/**
 * tRPC 客户端实例
 * 自动推导后端路由类型，实现端到端类型安全
 */
export const trpc = createTRPCClient<AppRouter>({
  links: [
    httpBatchLink({
      url: "http://localhost:3001/trpc",
      transformer: superjson,
    }),
  ],
});
