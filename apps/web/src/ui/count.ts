// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const format = new Intl.NumberFormat("en-GB");

export const count = (value: number) => format.format(value);
