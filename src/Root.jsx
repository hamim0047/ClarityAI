import React, { useState } from "react";
import App from "./App";
import LandingPage from "./LandingPage";

export default function Root() {
  const [showApp, setShowApp] = useState(false);

  const navigate = (value) => {
    setShowApp(value);
    window.scrollTo(0, 0);
  };

  return showApp ? (
    <App onHome={() => navigate(false)} />
  ) : (
    <LandingPage onLaunch={() => navigate(true)} />
  );
}
