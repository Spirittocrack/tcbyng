// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { subagentWord } from "@whaleshark/protocol";
import { splitId, type QueueEntry } from "../sessions";

/** What a waiting entry is of a subagent, also where the session's id names its connection too. */
export function waitingWord({ from, text }: Pick<QueueEntry, "from" | "text">) {
  return from
    ? subagentWord({ from: { session: splitId(from.session)?.id ?? from.session }, text })
    : null;
}
