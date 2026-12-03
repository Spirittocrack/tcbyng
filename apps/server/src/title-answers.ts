// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export const titleAnswers = [
  "normal",
  "plain",
  "retry",
  "long",
  "empty",
  "failure",
  "hang",
  "held",
  "swap",
  "number",
  "negation",
  "added",
  "reply",
  "boundary",
  "overflow",
] as const;

export type TitleAnswer = (typeof titleAnswers)[number];
