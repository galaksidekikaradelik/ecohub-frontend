
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import AOS from "aos";
import "aos/dist/aos.css";

import "./style/index.css";

AOS.init({
  duration: 900,
  easing: "ease-out-cubic",
  once: true,
  offset: 100,
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
