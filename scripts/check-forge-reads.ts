// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { GitHub } from "../apps/server/src/forge-github.ts";
import { systemSessionClock } from "../apps/server/src/timeline.ts";
import { checkForgeReads } from "./forge-read-check.ts";

const forge = new GitHub({
  clock: systemSessionClock,
  environment: async () =>
    Object.fromEntries(
      Object.entries(process.env).filter(
        (entry): entry is [string, string] => entry[1] !== undefined,
      ),
    ),
  log: () => {},
});
if (!(await checkForgeReads(forge, process.argv.slice(2), console.log))) process.exitCode = 1;
