
import React from 'react';
import MusicNoteIcon from './icons/MusicNoteIcon';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900 to-purple-900 text-white p-4">
      <div className="text-center">
        <div className="flex justify-center items-center mb-6">
          <MusicNoteIcon className="h-24 w-24 text-pink-400 animate-pulse" />
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-violet-400">
          Antakshari AI
        </h1>
        <p className="mt-4 text-lg md:text-xl text-indigo-200 max-w-2xl mx-auto">
          Challenge our AI in a classic game of Antakshari. Think you have what it takes to win?
        </p>
      </div>
      <div className="mt-12">
        <button
          onClick={onStart}
          className="px-8 py-4 bg-pink-500 text-white font-bold text-xl rounded-full shadow-lg hover:bg-pink-600 focus:outline-none focus:ring-4 focus:ring-pink-300 transform hover:scale-105 transition-all duration-300 ease-in-out"
        >
          Start Game
        </button>
      </div>
    </div>
  );
};

export default StartScreen;