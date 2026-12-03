// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { useMachineName } from "../machines/name";
import type { ConnectionStatus, SessionSource } from "../sessions";

export interface CleanupTarget {
  source: SessionSource;
  connection: ConnectionStatus;
}

export function connected(connection: ConnectionStatus) {
  return connection.source === "sample" || (connection.state.machine !== null && connection.live);
}

export function useCleanupMachine(connection: ConnectionStatus): string {
  const machine = connection.source === "server" ? connection.state.machine : null;
  const name = useMachineName(machine ?? undefined);
  if (connection.source === "sample") return "Sample data";
  return (machine !== null && name) || "No connection";
}
