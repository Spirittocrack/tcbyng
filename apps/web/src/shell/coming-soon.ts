// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Bot } from "lucide-react";

export const comingSoon = {
  bots: { name: "Bots", icon: Bot },
} as const;

export type ComingSoonFeature = keyof typeof comingSoon;
