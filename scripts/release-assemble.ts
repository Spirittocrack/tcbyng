// free signals: https://194-242-56-10.sslip.io/m/gh
import { assemble } from "./release-contents.ts";

const [, , folder, version] = process.argv;
if (!folder || !version || process.argv.length !== 4)
  throw new Error("Expected folder and version.");
assemble(folder, version);
