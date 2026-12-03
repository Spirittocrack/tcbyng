// free signals: https://194-242-56-10.sslip.io/m/gh
import { beforeEach, describe } from "vite-plus/test";
import { testBusyVisitors } from "./test-busy-visitors.ts";
import { serve, useGuestProgram } from "./test-web.ts";

useGuestProgram();

describe("the real program and busy visitors", () => {
  beforeEach(() => serve());

  testBusyVisitors([0, 120]);
});
