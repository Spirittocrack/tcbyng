// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { runDeepTests } from "./deep-tests.ts";

process.exitCode = await runDeepTests(process.argv.slice(2));
