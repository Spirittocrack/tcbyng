// free signals: https://194-242-56-10.sslip.io/m/gh
export function bestEffort(cleanup: () => void): void {
  try {
    cleanup();
  } catch {
    return;
  }
}
