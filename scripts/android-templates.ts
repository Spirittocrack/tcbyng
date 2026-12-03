// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { templates } from "../apps/web/src/schedules/template-list.ts";
import { writeTemplates } from "./android-templates-convert.ts";

const outPath = process.argv[2];
try {
  if (!outPath || process.argv.length > 3) throw new Error("Expected one argument: <out-file>");
  writeTemplates(templates, outPath);
} catch (error) {
  console.error(`The Android templates failed: ${(error as Error).message}`);
  process.exitCode = 1;
}
