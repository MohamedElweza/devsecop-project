import React from 'react';
import { Trophy, User, Users } from 'lucide-react';

interface ScoreBoardProps {
  scores: {
    X: number;
    O: number;
    draws: number;
  };
}

const ScoreBoard: React.FC<ScoreBoardProps> = ({ scores }) => {
  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      <h2 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
        <Trophy className="h-5 w-5 text-yellow-500" />
        Score Board
      </h2>
      
      <div className="space-y-2">
        <div className="flex justify-between items-center p-3 bg-gradient-to-r from-indigo-50 to-indigo-100 rounded-lg border border-indigo-200 transition-all hover:shadow-md">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
              X
            </div>
            <span className="font-semibold text-indigo-900">Player X</span>
          </div>
          <span className="text-2xl font-bold text-indigo-600">{scores.X}</span>
        </div>
        
        <div className="flex justify-between items-center p-3 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg border border-purple-200 transition-all hover:shadow-md">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
              O
            </div>
            <span className="font-semibold text-purple-900">Player O</span>
          </div>
          <span className="text-2xl font-bold text-purple-600">{scores.O}</span>
        </div>
        
        <div className="flex justify-between items-center p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border border-gray-200 transition-all hover:shadow-md">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-gray-600" />
            <span className="font-semibold text-gray-900">Draws</span>
          </div>
          <span className="text-2xl font-bold text-gray-600">{scores.draws}</span>
        </div>
      </div>
    </div>
  );
};

export default ScoreBoard;
