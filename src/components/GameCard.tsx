import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { useSound } from '../hooks/useSound';
import { useEffect, useState } from 'react';

export const GameCard = () => {
  const {
    currentIndex,
    totalWords,
    correctAnswers,
    fromLang,
    toLang,
    addCorrectAnswer,
    nextWord,
  } = useGameStore();

  const { playSound } = useSound();
  const {
    isListening,
    transcript,
    startListening,
    stopListening,
    resetTranscript,
    isSupported,
    } = useSpeechRecognition(toLang);


  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [showNextButton, setShowNextButton] = useState(false);

  const currentWord = useGameStore((state) => state.getCurrentWord());
  const targetWord = currentWord?.[toLang] || '';
  const sourceWord = currentWord?.[fromLang] || '';

  const checkAnswer = () => {
    const normalizedTranscript = transcript.trim().toLowerCase();
    const normalizedTarget = targetWord.trim().toLowerCase();

    if (normalizedTranscript === normalizedTarget) {
      playSound('success');
      setFeedback('correct');
      addCorrectAnswer();
    } else {
      playSound('error');
      setFeedback('incorrect');
    }

    stopListening();
    setShowNextButton(true);
  };

  useEffect(() => {
    if (transcript && !isListening) {
      checkAnswer();
    }
  }, [transcript, isListening]);

  const handleNextWord = () => {
    resetTranscript();
    setFeedback(null);
    setShowNextButton(false);
    nextWord();
  };

  if (!isSupported) {
    return (
      <div className="flex items-center justify-center min-h-screen px-6">
        <div className="text-center text-white">
          <p className="text-xl mb-4">Speech Recognition не поддерживается в вашем браузере</p>
          <p className="text-sm">Пожалуйста, используйте Chrome, Edge или Safari</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center min-h-screen px-6"
    >
      {/* Progress Bar */}
      <div className="w-full max-w-sm mb-8">
        <div className="flex justify-between text-white mb-2">
          <span className="text-sm font-semibold">Word {currentIndex + 1} из {totalWords}</span>
          <span className="text-sm font-semibold">✅ {correctAnswers}</span>
        </div>
        <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex + 1) / totalWords) * 100}%` }}
            className="h-full bg-gradient-to-r from-green-400 to-blue-500"
          />
        </div>
      </div>

      {/* Word Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="w-full max-w-sm bg-white/10 backdrop-blur-md rounded-3xl p-12 text-center mb-8 border border-white/20"
        >
          <p className="text-white/60 text-sm mb-4 uppercase tracking-wider">Pronounce the translation</p>
          <motion.h2
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold text-white mb-2"
          >
            {sourceWord}
          </motion.h2>
          <p className="text-white/40 text-sm">{fromLang.toUpperCase()} → {toLang.toUpperCase()}</p>
        </motion.div>
      </AnimatePresence>

      {/* Feedback */}
      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="mb-8"
          >
            {feedback === 'correct' ? (
              <div className="text-center">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.6 }}
                  className="text-6xl mb-4"
                >
                  ✅
                </motion.div>
                <p className="text-green-300 font-bold text-lg">True!</p>
              </div>
            ) : (
              <div className="text-center">
                <motion.div
                  animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                  className="text-6xl mb-4"
                >
                  ❌
                </motion.div>
                <p className="text-red-300 font-bold text-lg mb-2">False!</p>
                <p className="text-white/60 text-sm">Right answer: <span className="font-semibold text-white">{targetWord}</span></p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Transcript Display */}
      {transcript && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-full max-w-sm mb-8 p-4 bg-white/10 rounded-xl border border-white/20"
        >
          <p className="text-white/60 text-xs mb-2">Recognized:</p>
          <p className="text-white font-semibold">{transcript}</p>
        </motion.div>
      )}

      {/* Buttons */}
      <div className="w-full max-w-sm flex flex-col gap-4">
        {!showNextButton ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={startListening}
            disabled={isListening}
            className={`w-full py-4 rounded-2xl font-bold text-lg transition-all ${
              isListening
                ? 'bg-red-500 text-white animate-pulse'
                : 'bg-gradient-to-r from-green-400 to-blue-500 text-white hover:shadow-lg'
            }`}
          >
            {isListening ? '🎤 Listening...' : '🎤 Speak!'}
          </motion.button>
        ) : (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNextWord}
            className="w-full py-4 bg-gradient-to-r from-purple-400 to-pink-500 rounded-2xl font-bold text-lg text-white hover:shadow-lg transition-all"
          >
            Further →
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};
