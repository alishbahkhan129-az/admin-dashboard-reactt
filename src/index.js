import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
// index.js the entry point of the application, yeh file app ko render krti hay DOM mein, yani yeh file browser ko btati hay ke app.js ko kaha render krna hay, or ismein mene css file bhi import ki hay taaky design apply hosky