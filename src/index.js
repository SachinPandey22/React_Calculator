import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css"; // or any global CSS you might have
import App from "./components/App"; // update path as needed

const container = document.getElementById("root");
const root = createRoot(container);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
