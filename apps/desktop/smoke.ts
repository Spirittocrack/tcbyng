// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { pageSmoke } from "./src/run-page-smoke.ts";
import { desktopSmoke } from "./src/desktop-smoke.ts";

process.exitCode = (await desktopSmoke()) || (await pageSmoke());
