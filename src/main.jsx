import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// Entry point: render <App /> into the #root div from index.html.
createRoot(document.getElementById("root")).render(<App />);
