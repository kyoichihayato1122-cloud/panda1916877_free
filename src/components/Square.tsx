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
      className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center border border-gray-400 text-3xl md:text-4xl font-bold 
                 bg-white hover:bg-gray-100 transition-colors dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
    >
      {value}
    </button>
  );
};

export default Square;