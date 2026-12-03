// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { ConnectionStatus } from "./data";

export function ready(status: ConnectionStatus) {
  return (
    status.source === "sample" ||
    (status.live && !status.tooOld && status.state.state === "connected")
  );
}

/** Whether the connected server has a feature. */
export function hasFeature(status: ConnectionStatus, feature: string): boolean {
  if (status.source === "sample") return true;
  return status.state.state === "connected" && status.state.features.includes(feature);
}
