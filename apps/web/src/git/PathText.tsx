// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Revealed } from "../ui/Revealed";
import { showControls } from "./paths";

/** A path or a name, drawn so that no character in it can hide or reorder what it says. */
export function PathText({ text }: { text: string }) {
  return <Revealed text={showControls(text)} />;
}
