import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { PlayerProvider } from "./context/PlayerContext";
import { FeedProvider } from "./context/FeedContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <FeedProvider>
    <PlayerProvider>
      <App />
    </PlayerProvider>
  </FeedProvider>
);
