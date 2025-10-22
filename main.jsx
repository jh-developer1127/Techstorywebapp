import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter } from "react-router-dom";

import App from "./App.jsx";
import CommunityWindow from "./component/CommunityWindow.jsx";
import MyGroupWindow from "./component/MyGroupWindow.jsx";
import FriendsWindow from "./component/FriendsWindow.jsx"

// import LeaderbordWindow from "./component/LeaderbordWindow.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
