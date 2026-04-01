import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./styles/scroll-animations.css";
import "./lib/pwa";

createRoot(document.getElementById("root")!).render(<App />);
