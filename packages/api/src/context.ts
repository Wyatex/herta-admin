import type { inferAsyncReturnType } from "@trpc/server";

/**
 * tRPC 上下文中的用户信息
 */
export interface User {
  id: number;
  username: string;
  role: "admin" | "user";
}

/**
 * tRPC Context
 * 每个请求都会创建一个新的上下文实例
 */
export interface Context {
  user: User | null;
}

/**
 * 创建 tRPC Context
 * 在 API Gateway 中调用，从请求中提取认证信息
 */
export function createContext(user: User | null = null): Context {
  return { user };
}

export type AppContext = inferAsyncReturnType<typeof createContext>;
