// free signals: https://194-242-56-10.sslip.io/m/gh
import { runHost } from "./host.ts";

const [version, ...args] = process.argv.slice(2);
await runHost(args, { hostProtocol: Number(version) });
