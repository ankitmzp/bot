import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "katex/dist/katex.min.css";
import "./styles/theme.css";
import "./index.css";
import "./styles/home.css";
import "./styles/chat.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

//createRoot() is the React 18 API for creating the root of the component tree. It enables the newer rendering engine and improved performance.