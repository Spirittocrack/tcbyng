// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { cut } from "../ui/cut";

export const newSessionTitle = "New session";

/** How much of a title the DOM holds. Titles longer than a row can show are cut by its width. */
export const titleBound = 200;

export function displayTitle(title: string): string {
  return cut(title || newSessionTitle, titleBound);
}
