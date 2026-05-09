import pino from "pino";

/**
 * Pino 结构化日志实例
 * 生产环境输出 JSON，开发环境使用 pretty 输出
 */
export const logger = pino({
  level: process.env["LOG_LEVEL"] ?? "info",
  transport:
    process.env["NODE_ENV"] !== "production"
      ? { target: "pino-pretty", options: { colorize: true } }
      : undefined,
});
