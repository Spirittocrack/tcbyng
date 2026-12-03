// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { openedSession } from "../sessions/current";
import type { Session } from "../sessions";

type Command = (session: Session, run: boolean) => boolean;
let command: Command | undefined;
let dialogOpen = false;
export const moveDialogOpen = () => dialogOpen;
export function registerMove(open: boolean, next: Command) {
  dialogOpen = open;
  command = next;
  return () => {
    if (command === next) {
      command = undefined;
      dialogOpen = false;
    }
  };
}
export function moveAvailable() {
  const opened = openedSession();
  return !!opened && !!command?.(opened.session, false);
}
export function moveOpened() {
  const opened = openedSession();
  if (opened) command?.(opened.session, true);
}
