// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { debuglog, types } from "node:util";

const debug = debuglog("whaleshark");

export function reportFailure(operation: string, error: unknown) {
  debug("%s failed (%s)", operation, types.isNativeError(error) ? "Error" : typeof error);
}
