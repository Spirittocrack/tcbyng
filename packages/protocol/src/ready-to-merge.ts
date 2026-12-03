// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { ForgePullRequestSummary } from "./forge.ts";

export interface MergeFacts {
  state: ForgePullRequestSummary["state"];
  mergeable: ForgePullRequestSummary["mergeable"];
  checks: ForgePullRequestSummary["checks"]["summary"];
  review: string | null;
}

/**
 * Whether an open pull request only waits for someone to merge it: the forge allows it, no check
 * failed or still runs, and nobody asked for changes. The forge may allow a merge that this does not.
 */
export function isReadyToMerge({ state, mergeable, checks, review }: MergeFacts) {
  return (
    state === "open" &&
    (mergeable === "clean" || mergeable === "unstable") &&
    checks !== "failed" &&
    checks !== "pending" &&
    review !== "changes-requested"
  );
}
