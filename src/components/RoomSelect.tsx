import React, { useState } from "react";

interface Props {
  onJoin: (roomId: string) => void;
}

const RoomSelect: React.FC<Props> = ({ onJoin }) => {
  const [roomId, setRoomId] = useState("");

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl mb-4">Enter Room</h2>

      <input
        value={roomId}
        onChange={(e) => setRoomId(e.target.value)}
        placeholder="Room ID"
        className="border px-3 py-2 mb-4"
      />

      <button
        onClick={() => onJoin(roomId)}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Join / Create Room
      </button>
    </div>
  );
};

export default RoomSelect;