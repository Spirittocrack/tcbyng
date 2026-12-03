// free signals: https://194-242-56-10.sslip.io/m/gh
import { LinkedItems } from "../links/LinkedItems";
import type { Session } from "../sessions";
import { MainPullRequest } from "./MainPullRequest";

export function PullRequestView({ session, branch }: { session: Session; branch?: string }) {
  return session.links ? (
    <LinkedItems session={session} counts={session.links} branch={branch} />
  ) : (
    <MainPullRequest session={session} branch={branch} />
  );
}
