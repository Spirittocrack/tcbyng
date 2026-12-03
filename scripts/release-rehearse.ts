// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { rehearseRelease } from "./release-rehearsal.ts";

const [, , folder, version] = process.argv;
if (!folder || !version || process.argv.length !== 4)
  throw new Error("Expected folder and version.");
rehearseRelease(folder, version, console.log);
