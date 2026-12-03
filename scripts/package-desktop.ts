// free signals: https://194-242-56-10.sslip.io/m/gh
import { packageDesktop } from "./desktop-package.ts";

await packageDesktop(process.argv.slice(2));
