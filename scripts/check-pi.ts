// free signals: https://194-242-56-10.sslip.io/m/gh
import { runPiCheck } from "./pi-check.ts";

process.exitCode = await runPiCheck(process.argv[2]);
