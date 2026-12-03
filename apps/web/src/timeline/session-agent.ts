// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createContext, useContext } from "react";

const AgentContext = createContext<{ id: string; name: string } | null>(null);

export const SessionAgentProvider = AgentContext.Provider;

/** The agent of the session whose timeline this is, or null outside one. */
export function useSessionAgent() {
  return useContext(AgentContext);
}
