import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { CartProvider } from "./CartContext.jsx";
import "./index.css";

import "./01-css-global/styles/variables.css";
import "./01-css-global/styles/theme.css";
import "./01-css-global/styles/globals.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CartProvider>
      <App />
    </CartProvider>
  </React.StrictMode>
);
