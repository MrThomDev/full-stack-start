import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.tsx";
import { wireSocket } from "./socket/wire.ts";
import "./styles/global.css";

// Outside React, so StrictMode's double effects can't attach listeners twice.
wireSocket();

const root = document.getElementById("root");
if (!root) throw new Error("#root not found");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
