import React, { useState } from "react";
import AuthScreen from "./auth/Auth";
import Dashboard from "./Home";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return isLoggedIn ? (
    <Dashboard />
  ) : (
    <AuthScreen onLogin={() => setIsLoggedIn(true)} />
  );
}
