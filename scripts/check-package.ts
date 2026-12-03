// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { checkPackage } from "./package-check.ts";

await checkPackage(process.argv[2]);
console.log("The desktop package passed every check");
