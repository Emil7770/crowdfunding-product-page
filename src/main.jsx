import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./style.css"; // <- copy your existing style.css into src/

createRoot(document.getElementById("root")).render(<App />);
