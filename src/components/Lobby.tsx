import React, { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import { useAuth } from "../context/AuthContext";

interface Room {
  roomId: string;
  players: {
    X: number | null;
    O: number | null;
  };
}

const Lobby: React.FC<{ onJoin: (roomId: string) => void }> = ({ onJoin }) => {
  const { token } = useAuth();
  const [socket, setSocket] = useState<Socket | null>(null);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [newRoom, setNewRoom] = useState("");

  useEffect(() => {
    if (!token) return;

    const s = io("http://localhost:4000", {
      auth: { token },
    });

    setSocket(s);

    s.emit("getRooms");

    s.on("roomList", (data: Room[]) => {
      setRooms(data);
    });

    return () => {
      s.disconnect();
    };
  }, [token]);

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Lobby</h1>

      {/* 作成 */}
      <div className="flex gap-2 mb-6">
        <input
          value={newRoom}
          onChange={(e) => setNewRoom(e.target.value)}
          placeholder="Room ID"
          className="border px-3 py-2 w-full"
        />
        <button
          onClick={() => newRoom && onJoin(newRoom)}
          className="bg-blue-500 text-white px-4"
        >
          Create
        </button>
      </div>

      {/* 一覧 */}
      <div className="space-y-3">
        {rooms.map((room) => (
          <div key={room.roomId} className="border p-3 rounded">
            <p className="font-semibold">Room: {room.roomId}</p>
            <p>
              Players: {room.players.X ? "X" : "-"} /{" "}
              {room.players.O ? "O" : "-"}
            </p>

            <button
              onClick={() => onJoin(room.roomId)}
              className="mt-2 bg-green-500 text-white px-3 py-1"
            >
              Join
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Lobby;