// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { useEffect, useState } from "react";

const minute = 60_000;

export function useMinuteClock() {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), minute);
    return () => clearInterval(timer);
  }, []);
  return now;
}
