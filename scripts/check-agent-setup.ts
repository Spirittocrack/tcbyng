// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { runSetupCheck } from "./agent-setup-check.ts";

process.exitCode = await runSetupCheck(process.argv.slice(2));
