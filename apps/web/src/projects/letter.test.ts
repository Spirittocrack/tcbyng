// free signals: https://194-242-56-10.sslip.io/m/gh
import { expect, test } from "vite-plus/test";
import { projectLetter } from "./letter";

test.each([
  [".dotfiles", "D"],
  ["3d-viewer", "3"],
  ["ßeta", "S"],
  ["🐳", "🐳"],
  ["--", "-"],
  ["", ""],
])('the project "%s" has the letter "%s"', (name, letter) => {
  expect(projectLetter(name)).toBe(letter);
});
