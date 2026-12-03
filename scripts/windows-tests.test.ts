// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { existsSync } from "node:fs";
import { expect, test } from "vite-plus/test";
import { windowsTests } from "./windows-tests.ts";

test("the focused run selects the native proof and only existing test files", () => {
  expect(windowsTests).toContain("apps/desktop/src/ssh/windows-native.test.ts");
  for (const path of windowsTests) expect(existsSync(path), path).toBe(true);
});
