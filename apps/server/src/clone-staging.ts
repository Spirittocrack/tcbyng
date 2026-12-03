// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { z } from "zod";

const temporaryPrefix = ".whaleshark-clone-";
const cloneId = z.uuid();

export function temporaryName(id: string): string {
  return temporaryPrefix + id;
}

export function isStagingFolder(name: string): boolean {
  return (
    name.startsWith(temporaryPrefix) &&
    cloneId.safeParse(name.slice(temporaryPrefix.length)).success
  );
}
