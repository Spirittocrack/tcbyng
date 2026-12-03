// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { runDictationCheck } from "./dictation-check.ts";

process.exitCode = await runDictationCheck(process.argv.slice(2));
