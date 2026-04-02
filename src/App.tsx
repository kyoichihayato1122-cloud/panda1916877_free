// src/App.tsx
import React, { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import {AuthForm} from "./components/AuthForm";
import GameBoard from "./components/GameBoard";

const AppContent: React.FC = () => {
  const { token } = useAuth();
  const [loggedIn, setLoggedIn] = useState(!!token);

  const handleAuthSuccess = () => {
    setLoggedIn(true);
  };

  return loggedIn ? (
    <GameBoard />
  ) : (
    <AuthForm onAuthSuccess={handleAuthSuccess} />
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;