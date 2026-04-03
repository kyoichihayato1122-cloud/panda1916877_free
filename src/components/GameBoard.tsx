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
  playerNames: {
    X: string | null;
    O: string | null;
  };
  currentPlayer: "X" | "O";
}

const GameBoard: React.FC<{ roomId: string }> = ({ roomId }) => {
  const { userId, token, username } = useAuth();

  const [board, setBoard] = useState<Player[][]>(
    Array(3).fill(null).map(() => Array(3).fill(null))
  );
  const [roomState, setRoomState] = useState<RoomState | null>(null);
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    if (!token || !userId || !username) return;

    const s: Socket = io("http://localhost:4000", {
      auth: { token },
    });

    setSocket(s);

    s.emit("joinRoom", {
      roomId,
      userId,
      username,
    });

    s.on("roomState", (state: RoomState) => {
      setRoomState(state);
      const newBoard = [0, 1, 2].map((i) =>
        state.board.slice(i * 3, i * 3 + 3)
      );
      setBoard(newBoard);
    });

    s.on("gameOver", ({ winner, board }) => {
      const newBoard = [0, 1, 2].map((i) =>
        board.slice(i * 3, i * 3 + 3)
      );
      setBoard(newBoard);
      alert(winner ? `${winner} wins!` : "Draw!");
    });

    return () => {
      s.disconnect();
    };
  }, [token, userId, username, roomId]);

  const mySymbol =
    roomState?.players.X === userId
      ? "X"
      : roomState?.players.O === userId
      ? "O"
      : null;

  const isReady =
    roomState?.players.X !== null &&
    roomState?.players.O !== null;

  const handleClick = (row: number, col: number) => {
    if (!socket || !roomState || !userId) return;
    if (!isReady) return;

    const index = row * 3 + col;

    if (!mySymbol || roomState.currentPlayer !== mySymbol) return;

    socket.emit("makeMove", { roomId, index });
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-4">
      <h1 className="text-3xl font-bold mb-4">Tic-Tac-Toe</h1>

      <p className="mb-2">Logged in as: {username}</p>

      <p className="mb-2">
        You are: {mySymbol ? `Player ${mySymbol}` : "Spectator"}
      </p>

      <p>Player X: {roomState?.playerNames?.X ?? "Waiting..."}</p>
      <p>Player O: {roomState?.playerNames?.O ?? "Waiting..."}</p>

      {!isReady && (
        <p className="text-red-500 mt-2">
          Waiting for another player...
        </p>
      )}

      <p className="mt-2 mb-4">
        Turn: {roomState?.currentPlayer ?? "-"}
      </p>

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

      <button
        onClick={() => socket?.emit("rematch", { roomId })}
        className="bg-green-500 text-white px-4 py-2"
      >
        Rematch
      </button>
    </div>
  );
};

export default GameBoard;