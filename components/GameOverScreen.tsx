import React from 'react';

interface GameOverScreenProps {
  userScore: number;
  aiScore: number;
  reason: string;
  onPlayAgain: () => void;
  onQuit: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ userScore, aiScore, reason, onPlayAgain, onQuit }) => {
  const userWon = userScore > aiScore;
  const winnerMessage = userWon ? "You Won!" : (aiScore > userScore ? "AI Won!" : "It's a Tie!");

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 text-white rounded-2xl shadow-2xl p-8 md:p-12 w-full max-w-md text-center transform scale-95 hover:scale-100 transition-transform duration-300">
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500 mb-4">
          Game Over
        </h2>
        <p className="text-gray-300 mb-6 text-lg">{reason}</p>
        
        <div className="text-2xl font-semibold mb-2">
          {winnerMessage}
        </div>

        <div className="flex justify-around items-center my-8 text-xl">
          <div className="flex flex-col items-center">
            <span className="text-gray-400 text-sm">Your Score</span>
            <span className="text-4xl font-bold text-green-400">{userScore}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-gray-400 text-sm">AI Score</span>
            <span className="text-4xl font-bold text-red-400">{aiScore}</span>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 mt-8">
           <button
             onClick={onPlayAgain}
             className="w-full px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 transform hover:scale-105 transition-transform duration-200"
           >
             Play Again
           </button>
           <button
             onClick={onQuit}
             className="w-full px-6 py-3 bg-gray-600 text-white font-bold rounded-lg shadow-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-400 transform hover:scale-105 transition-transform duration-200"
           >
             Quit
           </button>
        </div>
      </div>
    </div>
  );
};

export default GameOverScreen;