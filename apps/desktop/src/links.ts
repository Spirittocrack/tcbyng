// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const external = new Set(["http:", "https:", "mailto:"]);

function isExternalLink(url: string): boolean {
  try {
    return external.has(new URL(url).protocol);
  } catch {
    return false;
  }
}

/** The handler for new windows: opens external links in the system browser, and denies. */
export function windowOpenHandler(openExternal: (url: string) => Promise<void>) {
  return ({ url }: { url: string }) => {
    if (isExternalLink(url)) openExternal(url).catch(() => {});
    return { action: "deny" as const };
  };
}
