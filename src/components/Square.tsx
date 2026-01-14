import React from 'react';

interface SquareProps {
  value: string | null;
  onClick: () => void;
  isWinningSquare: boolean;
}

const Square: React.FC<SquareProps> = ({ value, onClick, isWinningSquare }) => {
  const baseClasses = "w-full h-20 text-4xl font-bold flex items-center justify-center rounded-lg transition-all duration-300 transform";
  
  // Different styling based on value and winning status
  const getSquareClasses = () => {
    if (isWinningSquare) {
      return `${baseClasses} bg-gradient-to-br from-green-200 to-green-300 text-green-800 border-2 border-green-500 animate-pulse scale-105 shadow-lg`;
    }
    
    if (!value) {
      return `${baseClasses} bg-gradient-to-br from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 hover:scale-105 hover:shadow-md cursor-pointer border border-gray-200`;
    }
    
    if (value === 'X') {
      return `${baseClasses} bg-gradient-to-br from-indigo-100 to-indigo-200 text-indigo-700 border border-indigo-300 shadow-sm`;
    }
    
    return `${baseClasses} bg-gradient-to-br from-purple-100 to-purple-200 text-purple-700 border border-purple-300 shadow-sm`;
  };

  return (
    <button 
      className={getSquareClasses()}
      onClick={onClick}
      aria-label={value ? `Square with ${value}` : "Empty square"}
      disabled={!!value}
    >
      {value && <span className="animate-fadeIn">{value}</span>}
    </button>
  );
};

export default Square;