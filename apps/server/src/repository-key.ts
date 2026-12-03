// free signals: https://194-242-56-10.sslip.io/m/gh
import type { ForgeRepository } from "./forge.ts";

export function repositoryKey({ host, owner, name }: ForgeRepository) {
  return JSON.stringify([host, owner.toLowerCase(), name.toLowerCase()]);
}
