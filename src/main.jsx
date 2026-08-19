import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App.jsx";

// El orden importa: primero el reset y las utilidades de Tailwind,
// después el sistema visual de Kronos, que puede sobreescribirlas.
import "./styles/tailwind.css";
import "./styles/kronos.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
