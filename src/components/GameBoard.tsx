// src/components/GameBoard.tsx
import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import Square from "./Square";
import { Player } from "../utils/checkWinner";
import { io, Socket } from "socket.io-client";

interface RoomState {
  board: (Player | null)[];
  players: {
    X: number | null;
    O: number | null;
  };
  currentPlayer: "X" | "O";
}

const GameBoard: React.FC = () => {
  const { userId, token } = useAuth();

  const [board, setBoard] = useState<Player[][]>(
    Array(3).fill(null).map(() => Array(3).fill(null))
  );
  const [roomState, setRoomState] = useState<RoomState | null>(null);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [roomId] = useState("room1");

  // --- Socket.IO 接続 ---
  useEffect(() => {
    if (!token || !userId) return;

    const s: Socket = io("http://localhost:4000", { auth: { token } });
    setSocket(s);

    s.emit("joinRoom", { roomId });

    s.on("roomState", (state: RoomState) => {
      setRoomState(state);
      const newBoard = [0, 1, 2].map((i) =>
        state.board.slice(i * 3, i * 3 + 3)
      );
      setBoard(newBoard);
    });

    s.on(
      "gameOver",
      ({
        winner,
        board: flatBoard,
      }: {
        winner: Player;
        board: Player[];
      }) => {
        const newBoard = [0, 1, 2].map((i) =>
          flatBoard.slice(i * 3, i * 3 + 3)
        );
        setBoard(newBoard);
        alert(winner ? `${winner} wins!` : "Draw!");
      }
    );

    return () => {
      s.disconnect();
    };
  }, [token, userId, roomId]);

  const handleClick = (row: number, col: number) => {
    if (!socket || !roomState || !userId) return;

    const index = row * 3 + col;
    const mySymbol =
      roomState.players.X === userId
        ? "X"
        : roomState.players.O === userId
        ? "O"
        : null;

    if (!mySymbol || roomState.currentPlayer !== mySymbol) return;

    socket.emit("makeMove", { roomId, index });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-3xl font-bold mb-6">Tic-Tac-Toe</h1>

      <div className="grid grid-cols-3 gap-2 mb-4">
        {board.map((row, i) =>
          row.map((cell, j) => (
            <Square
              key={`${i}-${j}`}
              value={cell}
              onClick={() => handleClick(i, j)}
            />
          ))
        )}
      </div>

      <p className="mb-2">Turn: {roomState?.currentPlayer ?? "-"}</p>

      <p className="mb-4">
        You are:{" "}
        {roomState?.players.X === userId
          ? "X"
          : roomState?.players.O === userId
          ? "O"
          : "Spectator"}
      </p>
    </div>
  );
};

export default GameBoard;