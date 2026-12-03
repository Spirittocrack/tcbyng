// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export function callable(value: unknown): value is (...args: unknown[]) => unknown {
  return typeof value === "function";
}
