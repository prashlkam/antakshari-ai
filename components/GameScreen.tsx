import React, { useState, useEffect, useRef } from 'react';
import { Song, Turn } from '../types';
import { TURN_TIME_SECONDS } from '../constants';
import YouTubeEmbed from './YouTubeEmbed';
import MusicNoteIcon from './icons/MusicNoteIcon';

interface GameScreenProps {
  currentLetter: string;
  userScore: number;
  aiScore: number;
  turn: Turn;
  aiThinking: boolean;
  isVerifying: boolean;
  lastAiSong: Song | null;
  onUserSubmitSong: (songTitle: string) => void;
  onGameOver: (reason: string) => void;
  onUserGiveUp: () => void;
}

const GameScreen: React.FC<GameScreenProps> = ({
  currentLetter,
  userScore,
  aiScore,
  turn,
  aiThinking,
  isVerifying,
  lastAiSong,
  onUserSubmitSong,
  onGameOver,
  onUserGiveUp,
}) => {
  const [userInput, setUserInput] = useState('');
  const [timer, setTimer] = useState(TURN_TIME_SECONDS);
  const timerIntervalRef = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (turn === Turn.User) {
      setTimer(TURN_TIME_SECONDS);
      if (inputRef.current) {
        inputRef.current.focus();
      }
      
      timerIntervalRef.current = window.setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(timerIntervalRef.current!);
            onGameOver("Time's up!");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    }
    
    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turn, onGameOver]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userInput.trim() && turn === Turn.User) {
      onUserSubmitSong(userInput.trim());
      setUserInput('');
    }
  };

  const timerColorClass = timer <= 10 ? 'text-red-500' : timer <= 30 ? 'text-yellow-400' : 'text-green-400';
  const timerProgress = (timer / TURN_TIME_SECONDS) * 100;

  return (
    <div className="min-h-screen w-full bg-gray-900 text-white flex flex-col p-4 md:p-8">
      <header className="w-full max-w-6xl mx-auto flex justify-between items-center mb-4 md:mb-8">
        <div className="flex items-center space-x-2">
          <MusicNoteIcon className="h-8 w-8 text-pink-500" />
          <h1 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-violet-400">
            Antakshari AI
          </h1>
        </div>
        <div className="flex space-x-6 text-lg">
          <div className="flex flex-col items-center">
            <span className="font-semibold text-green-400">YOU</span>
            <span className="text-2xl font-bold">{userScore}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-semibold text-red-400">AI</span>
            <span className="text-2xl font-bold">{aiScore}</span>
          </div>
        </div>
      </header>
      
      <main className="flex-grow w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* User Panel */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg flex flex-col justify-between border border-indigo-500/50">
          <div>
            <h2 className="text-2xl font-bold text-center mb-4 text-indigo-300">Your Turn</h2>
            <div className="text-center mb-6">
              <p className="text-lg text-gray-400">Sing a song starting with</p>
              <p className="text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-green-300 to-teal-400 my-4 animate-pulse">
                {currentLetter}
              </p>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="mt-auto">
            <input
              ref={inputRef}
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Type your song title..."
              disabled={turn !== Turn.User || isVerifying}
              className="w-full p-4 bg-gray-700 border-2 border-gray-600 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
            />
             {isVerifying && (
                <div className="text-center mt-4 text-indigo-300 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-300 mr-3"></div>
                    Verifying your song...
                </div>
             )}
            <button
              type="submit"
              disabled={turn !== Turn.User || isVerifying}
              className="w-full mt-4 py-3 bg-indigo-600 text-white font-bold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 disabled:bg-gray-500 disabled:cursor-not-allowed transition"
            >
              Submit Song
            </button>
            <button
              type="button"
              onClick={onUserGiveUp}
              disabled={turn !== Turn.User || isVerifying}
              className="w-full mt-2 py-3 bg-transparent border-2 border-red-500 text-red-500 font-bold rounded-lg shadow-md hover:bg-red-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-red-400 disabled:border-gray-500 disabled:text-gray-500 disabled:cursor-not-allowed transition"
            >
              Give Up
            </button>
          </form>

          <div className="mt-8 text-center">
            <div className="w-full bg-gray-700 rounded-full h-2.5 mb-2">
              <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full transition-all duration-1000" style={{ width: `${timerProgress}%` }}></div>
            </div>
            <span className={`text-5xl font-mono font-bold ${timerColorClass} transition-colors`}>
              {Math.floor(timer / 60).toString().padStart(2, '0')}:{ (timer % 60).toString().padStart(2, '0')}
            </span>
          </div>
        </div>
        
        {/* AI Panel */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg flex flex-col justify-center items-center border border-pink-500/50">
          <h2 className="text-2xl font-bold text-center mb-4 text-pink-300">AI's Play</h2>
          {aiThinking && (
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-pink-400 mx-auto"></div>
              <p className="mt-4 text-xl text-gray-300">AI is thinking...</p>
            </div>
          )}
          {!aiThinking && lastAiSong && (
            <div className="w-full">
              <p className="text-center text-gray-300 mb-2">AI chose:</p>
              <h3 className="text-xl font-semibold text-center text-white mb-4">{lastAiSong.title}</h3>
              <YouTubeEmbed embedId={lastAiSong.youtubeId} title={lastAiSong.title} duration={180} />
            </div>
          )}
           {!aiThinking && !lastAiSong && (
            <div className="text-center">
              <MusicNoteIcon className="h-24 w-24 text-gray-600 mx-auto" />
              <p className="mt-4 text-xl text-gray-400">Waiting for the game to start...</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default GameScreen;