// free signals: https://194-242-56-10.sslip.io/m/gh
import { useEffect, useState } from "react";

const strayPressMs = 1000;

/** False for the first second, in which a press was meant for what the window showed before. */
export function usePastStrayPress(): boolean {
  const [isPast, setPast] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setPast(true), strayPressMs);
    return () => clearTimeout(timer);
  }, []);
  return isPast;
}
