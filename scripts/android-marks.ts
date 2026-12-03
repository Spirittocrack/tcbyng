// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { writeMarks } from "./android-icons-convert.ts";

const outPath = process.argv[2];
try {
  if (!outPath || process.argv.length > 3) throw new Error("Expected one argument: <out-file>");
  writeMarks(outPath);
} catch (error) {
  console.error(`The Android marks failed: ${(error as Error).message}`);
  process.exitCode = 1;
}
