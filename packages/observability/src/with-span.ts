import { SpanStatusCode, trace } from "@opentelemetry/api";
import { logger } from "./logger.ts";

/**
 * 链路追踪高阶函数
 * 包裹异步操作，自动创建 Span 并记录异常
 *
 * @param name - Span 名称，通常为 "领域.操作" 格式
 * @param fn - 需要追踪的异步函数
 * @param attributes - 可选的 Span 属性
 */
export async function withSpan<T>(
  name: string,
  fn: () => Promise<T>,
  attributes?: Record<string, string | number | boolean>,
): Promise<T> {
  const tracer = trace.getTracer("herta-admin");
  return tracer.startActiveSpan(name, async (span) => {
    try {
      if (attributes) {
        span.setAttributes(attributes);
      }
      logger.info({ span: name, attributes }, `开始执行: ${name}`);
      const result = await fn();
      span.setStatus({ code: SpanStatusCode.OK });
      logger.info({ span: name }, `执行完成: ${name}`);
      return result;
    } catch (error) {
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error instanceof Error ? error.message : "未知错误",
      });
      span.recordException(error as Error);
      logger.error({ span: name, error }, `执行失败: ${name}`);
      throw error;
    } finally {
      span.end();
    }
  });
}
