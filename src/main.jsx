import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./global-styles/reset.css";
import "./global-styles/variables.css";
import App from "./components/App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
