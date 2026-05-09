import { trace } from "@opentelemetry/api";
import { NodeSDK } from "@opentelemetry/sdk-node";
import { getNodeAutoInstrumentations } from "@opentelemetry/auto-instrumentations-node";

let sdk: NodeSDK | undefined;

/**
 * 初始化 OpenTelemetry SDK
 * 在应用启动时调用一次
 */
export function initTracing(serviceName: string): void {
  if (sdk) return;

  sdk = new NodeSDK({
    serviceName,
    instrumentations: [getNodeAutoInstrumentations()],
  });

  sdk.start();
}

/**
 * 获取指定名称的 Tracer
 */
export function getTracer(name: string) {
  return trace.getTracer(name);
}
