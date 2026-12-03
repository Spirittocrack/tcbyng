// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { join } from "node:path";
import { writeAppIcons } from "./app-icons-make.ts";

writeAppIcons(join(import.meta.dirname, ".."));
