import React from "react";
import ReactDOM from "react-dom/client";
import Card from "./card.jsx";   // Import Card instead of Home
import "./index.css";            // Optional styling
import Userdata from "./Userdata.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Userdata />
  </React.StrictMode>
);
