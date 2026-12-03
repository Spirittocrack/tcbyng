// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
