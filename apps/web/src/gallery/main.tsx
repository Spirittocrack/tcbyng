// free signals: https://194-242-56-10.sslip.io/m/gh
import "../jitless";
import { createRoot } from "react-dom/client";
import { initAppearance } from "../theme";
import { GalleryApp } from "./GalleryApp";
import "../style.css";

initAppearance();
const root = document.getElementById("root");
if (root) createRoot(root).render(<GalleryApp />);
