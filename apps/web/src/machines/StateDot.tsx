// free signals: https://194-242-56-10.sslip.io/m/gh
import { toneDot, type ConnectionTone } from "../connection";
import { cx } from "../ui/classes";

export function StateDot({ tone, className }: { tone: ConnectionTone; className?: string }) {
  return (
    <span aria-hidden className={cx("size-2 shrink-0 rounded-full", toneDot[tone], className)} />
  );
}
