// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { AgentLimits } from "@whaleshark/protocol";

export function planForClient(entry: AgentLimits, includeScopedCredits = false): AgentLimits {
  if (includeScopedCredits) return entry;
  if (!entry.limits?.credits?.some((c) => c.kind === "fable")) return entry;
  const limits = { ...entry.limits };
  delete limits.credits;
  return { ...entry, limits };
}
