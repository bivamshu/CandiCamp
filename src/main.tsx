import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import { ThemeProvider } from "./themes/ThemeProvider";
import { siteConfig } from "./data/siteConfig";
import { AuthProvider } from "./auth/AuthProvider";

import "./index.css";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <AuthProvider>
      <ThemeProvider initialTheme={siteConfig.themeName}>
        <App />
      </ThemeProvider>
    </AuthProvider>
  </React.StrictMode>
);