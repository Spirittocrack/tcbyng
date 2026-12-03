// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { boundedText } from "./messages.ts";

export const forgeRunIdSchema = boundedText(40).refine((id) => !/\p{Cc}/u.test(id));
export const forgeJobIdSchema = forgeRunIdSchema;
