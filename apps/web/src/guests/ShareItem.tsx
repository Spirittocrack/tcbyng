// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { UserRoundPlus } from "lucide-react";
import type { Session } from "../sessions";
import { MenuItem } from "../ui/Menu";
import { share } from "./asked";
import { useGuests } from "./context";
import { canShare } from "./words";

/** Offers a link to a session, where its computer and the hub can make one. */
export function ShareItem({
  session: { id, archivedAt },
  invoker,
}: {
  session: Session;
  invoker: () => HTMLElement | null;
}) {
  const now = useGuests();
  if (!now || archivedAt !== null || !canShare(now, now.links.computerOf(id))) return null;
  return (
    <MenuItem icon={<UserRoundPlus />} onClick={() => share({ session: id, invoker })}>
      Let someone watch…
    </MenuItem>
  );
}
