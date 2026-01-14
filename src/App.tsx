import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { LanguageSelectorAdvanced } from './components/LanguageSelectorAdvanced';
import { GameCard } from './components/GameCard';
import { GameOver } from './components/GameOver';
import { useGameStore } from './stores/gameStore';
import type { Language } from './types';

function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const { isGameOver, startGame, resetGame } = useGameStore();

  const handleStartGame = (fromLang: Language, toLang: Language) => {
    startGame(fromLang, toLang);
    setGameStarted(true);
  };

  const handleRestart = () => {
    resetGame();
    setGameStarted(false);
  };

  return (
    <AnimatePresence mode="wait">
      {!gameStarted ? (
        <LanguageSelectorAdvanced key="selector" onSelect={handleStartGame} />
      ) : isGameOver ? (
        <GameOver key="gameover" onRestart={handleRestart} />
      ) : (
        <GameCard key="game" />
      )}
    </AnimatePresence>
  );
}

export default App;
