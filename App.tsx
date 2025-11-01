import React, { useState, useEffect, useCallback } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen';
import GameOverScreen from './components/GameOverScreen';
import { GameStatus, Song, Turn } from './types';
import { SONG_DATABASE, ALL_LETTERS } from './constants';
import { getLastLetter } from './utils';

// Initialize Gemini AI
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const App: React.FC = () => {
  const [gameStatus, setGameStatus] = useState<GameStatus>(GameStatus.Start);
  const [userScore, setUserScore] = useState(0);
  const [aiScore, setAiScore] = useState(0);
  const [songDatabase, setSongDatabase] = useState<Song[]>(SONG_DATABASE);
  const [playedSongs, setPlayedSongs] = useState<Set<string>>(new Set());
  const [currentLetter, setCurrentLetter] = useState('');
  const [turn, setTurn] = useState<Turn>(Turn.User);
  const [lastAiSong, setLastAiSong] = useState<Song | null>(null);
  const [aiThinking, setAiThinking] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [gameOverReason, setGameOverReason] = useState('');

  const startGame = () => {
    const randomLetter = ALL_LETTERS[Math.floor(Math.random() * ALL_LETTERS.length)];
    setUserScore(0);
    setAiScore(0);
    setPlayedSongs(new Set());
    setSongDatabase(SONG_DATABASE);
    setCurrentLetter(randomLetter);
    setTurn(Turn.User);
    setLastAiSong(null);
    setGameOverReason('');
    setGameStatus(GameStatus.Playing);
  };

  const handleQuitGame = () => {
    setGameStatus(GameStatus.Start);
  };

  const handleUserGiveUp = () => {
    handleGameOver("You gave up! AI wins.");
  };

  const handleGameOver = useCallback((reason: string) => {
    setGameOverReason(reason);
    setGameStatus(GameStatus.GameOver);
  }, []);

  const handleUserSubmitSong = async (songTitle: string) => {
    const titleLower = songTitle.toLowerCase();
    
    // 1. Check first letter
    if (!titleLower.startsWith(currentLetter.toLowerCase())) {
      handleGameOver(`Wrong starting letter! Expected '${currentLetter}'.`);
      return;
    }
    
    // 2. Check if song has been played
    if (playedSongs.has(titleLower)) {
      handleGameOver('This song has already been played!');
      return;
    }

    // 3. Check if song is in database
    let songInDb = songDatabase.find(s => s.title.toLowerCase() === titleLower);

    if (!songInDb) {
      setIsVerifying(true);
      try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Find a popular Hindi song titled "${songTitle}" that starts with the letter "${currentLetter}". Provide its official title, main artist(s), and its YouTube video ID. Respond with a JSON object containing 'title', 'artist', and 'youtubeId'. If no definitive song is found, respond with { "error": "Song not found" }.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        title: { type: Type.STRING },
                        artist: { type: Type.STRING },
                        youtubeId: { type: Type.STRING },
                        error: { type: Type.STRING },
                    },
                },
            },
        });
        
        const result = JSON.parse(response.text);

        if (result.error || !result.youtubeId) {
            handleGameOver(`Could not verify the song "${songTitle}". Please try another.`);
            return;
        }

        const newSong: Song = {
            title: result.title,
            artist: result.artist,
            youtubeId: result.youtubeId,
            firstLetter: currentLetter.toUpperCase(),
            lastLetter: getLastLetter(result.title),
        };

        if (!newSong.lastLetter) {
            handleGameOver(`Could not determine the last letter of your song: "${result.title}".`);
            return;
        }

        songInDb = newSong;
        setSongDatabase(prev => [...prev, newSong]);

      } catch (error) {
        console.error("Error verifying song with Gemini:", error);
        handleGameOver("An error occurred while verifying your song.");
        return;
      } finally {
        setIsVerifying(false);
      }
    }


    // Success
    setUserScore(prev => prev + 5);
    setPlayedSongs(prev => new Set(prev).add(songInDb!.title.toLowerCase()));
    const nextLetter = getLastLetter(songInDb!.title);
    if (!nextLetter) {
        handleGameOver('Could not determine the last letter of your song.');
        return;
    }
    setCurrentLetter(nextLetter);
    setTurn(Turn.AI);
  };

  const handleAiTurn = useCallback(() => {
    setAiThinking(true);
    
    setTimeout(() => {
      const availableSongs = songDatabase.filter(song => 
        song.firstLetter.toUpperCase() === currentLetter.toUpperCase() &&
        !playedSongs.has(song.title.toLowerCase())
      );

      if (availableSongs.length === 0) {
        handleGameOver('AI could not find a song! You win!');
        return;
      }
      
      const chosenSong = availableSongs[Math.floor(Math.random() * availableSongs.length)];
      
      setAiScore(prev => prev + 5);
      setPlayedSongs(prev => new Set(prev).add(chosenSong.title.toLowerCase()));
      setLastAiSong(chosenSong);
      
      const nextLetter = chosenSong.lastLetter;
      setCurrentLetter(nextLetter);
      setAiThinking(false);
      setTurn(Turn.User);

    }, 2000); // Simulate AI thinking
  }, [currentLetter, playedSongs, songDatabase, handleGameOver]);

  useEffect(() => {
    if (gameStatus === GameStatus.Playing && turn === Turn.AI) {
      handleAiTurn();
    }
  }, [gameStatus, turn, handleAiTurn]);


  const renderContent = () => {
    switch (gameStatus) {
      case GameStatus.Start:
        return <StartScreen onStart={startGame} />;
      case GameStatus.Playing:
        return (
          <GameScreen
            currentLetter={currentLetter}
            userScore={userScore}
            aiScore={aiScore}
            turn={turn}
            aiThinking={aiThinking}
            lastAiSong={lastAiSong}
            onUserSubmitSong={handleUserSubmitSong}
            onGameOver={handleGameOver}
            onUserGiveUp={handleUserGiveUp}
            isVerifying={isVerifying}
          />
        );
      case GameStatus.GameOver:
        return (
          <GameOverScreen
            userScore={userScore}
            aiScore={aiScore}
            reason={gameOverReason}
            onPlayAgain={startGame}
            onQuit={handleQuitGame}
          />
        );
      default:
        return <StartScreen onStart={startGame} />;
    }
  };

  return <div className="bg-gray-900 min-h-screen">{renderContent()}</div>;
};

export default App;