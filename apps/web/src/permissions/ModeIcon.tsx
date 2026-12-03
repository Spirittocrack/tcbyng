// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import {
  PencilLine,
  Shield,
  ShieldOff,
  ShieldQuestionMark,
  Sparkles,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";
import { isPermissionMode, type PermissionMode } from "./modes";

const icons: Record<PermissionMode, LucideIcon> = {
  ask: ShieldQuestionMark,
  "accept-edits": PencilLine,
  auto: Sparkles,
  "full-access": ShieldOff,
};

/** A mode's icon, or a plain shield for a mode this app does not know. */
export function ModeIcon({ mode, ...props }: { mode: string } & LucideProps) {
  const Icon = isPermissionMode(mode) ? icons[mode] : Shield;
  return <Icon {...props} />;
}
