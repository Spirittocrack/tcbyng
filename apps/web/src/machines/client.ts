// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { localMachine } from "./name";
import type { MachineSummary } from "./interface";

type Machines = readonly Pick<MachineSummary, "id" | "kind" | "state">[];

/** Whether this computer cannot run a server, because it has no Linux. */
export function lacksLinux(machines: Machines): boolean {
  const here = machines.find(({ id }) => id === localMachine)?.state;
  return here?.state === "not-installed" && here.reason === "no-linux";
}

/** Whether the app has no server of its own and `machine` is the only computer it has. */
export function isFirstOfClient(
  machine: string,
  machines: Machines,
  localServer: boolean | undefined,
): boolean {
  const added = machines.filter(({ kind }) => kind === "ssh");
  return (
    (localServer === false || lacksLinux(machines)) &&
    added.length === 1 &&
    added[0]!.id === machine
  );
}
