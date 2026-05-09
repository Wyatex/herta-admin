import { Hono } from "hono";
import { cors } from "hono/cors";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { appRouter, createContext } from "@repo/api";
import { logger } from "@repo/observability";

const app = new Hono();

/** 跨域中间件 */
app.use(
  "/*",
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    allowMethods: ["GET", "POST", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization"],
  }),
);

/** 请求日志中间件 */
app.use("*", async (c, next) => {
  const start = Date.now();
  await next();
  const ms = Date.now() - start;
  logger.info(
    { method: c.req.method, path: c.req.path, status: c.res.status, duration: `${ms}ms` },
    "HTTP 请求",
  );
});

/** tRPC 端点 */
app.all("/trpc/*", (c) => {
  return fetchRequestHandler({
    endpoint: "/trpc",
    req: c.req.raw,
    router: appRouter,
    createContext: () => createContext(null),
  });
});

/** 健康检查 */
app.get("/health", (c) => {
  return c.json({ status: "ok", timestamp: new Date().toISOString() });
});

const port = Number(process.env["PORT"]) || 3001;

logger.info(`API 网关启动于 http://localhost:${port}`);

export default {
  port,
  fetch: app.fetch,
};
