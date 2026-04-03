import React, { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { AuthForm } from "./components/AuthForm";
import GameBoard from "./components/GameBoard";
import Lobby from "./components/Lobby";

const AppContent: React.FC = () => {
  const { token } = useAuth();
  const [loggedIn, setLoggedIn] = useState(!!token);
  const [roomId, setRoomId] = useState<string | null>(null);

  if (!loggedIn) {
    return <AuthForm onAuthSuccess={() => setLoggedIn(true)} />;
  }

  if (!roomId) {
    return <Lobby onJoin={setRoomId} />;
  }

  return <GameBoard roomId={roomId} />;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;