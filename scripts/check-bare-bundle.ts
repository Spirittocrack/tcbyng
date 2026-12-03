// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { checkBareBundle } from "./bare-bundle-check.ts";
import { parseCheckArgs } from "./server-bundle-check.ts";

const args = parseCheckArgs(process.argv.slice(2));
if (typeof args === "string") {
  console.error(`${args}\nUsage: node scripts/check-bare-bundle.ts [--bundle <folder>]`);
  process.exit(2);
}
try {
  await checkBareBundle(args.bundle, console.log);
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
