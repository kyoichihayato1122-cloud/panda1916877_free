import React from "react";

export type Player = "X" | "O" | null;

interface SquareProps {
  value: Player;
  onClick: () => void;
}

const Square: React.FC<SquareProps> = ({ value, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="w-20 h-20 flex items-center justify-center border text-3xl"
    >
      {value}
    </button>
  );
};

export default Square;