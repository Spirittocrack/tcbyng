// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { isAbsolute } from "node:path";

export function electronProfile(binary: string) {
  if (!isAbsolute(binary) || !/^[A-Za-z0-9_./@+ -]+$/.test(binary))
    throw new Error("Expected an absolute binary path without AppArmor special characters");
  return `abi <abi/4.0>,
include <tunables/global>
profile whaleshark-electron "${binary}" flags=(unconfined) {
  userns,
}
`;
}
