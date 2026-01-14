import { motion } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';

interface GameOverProps {
  onRestart: () => void;
}

export const GameOver = ({ onRestart }: GameOverProps) => {
  const { correctAnswers, totalWords } = useGameStore();
  const percentage = Math.round((correctAnswers / totalWords) * 100);

  const getEmoji = () => {
    if (percentage === 100) return '🏆';
    if (percentage >= 80) return '🎉';
    if (percentage >= 60) return '👏';
    return '💪';
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center min-h-screen px-6"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="text-8xl mb-8"
      >
        {getEmoji()}
      </motion.div>

      <h1 className="text-4xl font-bold text-white mb-4 text-center">
        Game over!
      </h1>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white/10 backdrop-blur-md rounded-3xl p-8 mb-8 border border-white/20 w-full max-w-sm"
      >
        <div className="text-center mb-6">
          <p className="text-white/60 text-sm mb-2">Right answers</p>
          <p className="text-5xl font-bold text-white">
            {correctAnswers} / {totalWords}
          </p>
        </div>

        <div className="w-full h-4 bg-white/20 rounded-full overflow-hidden mb-6">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-green-400 to-blue-500"
          />
        </div>

        <p className="text-center text-white text-3xl font-bold">{percentage}%</p>
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onRestart}
        className="px-8 py-4 bg-gradient-to-r from-purple-400 to-pink-500 rounded-2xl font-bold text-lg text-white hover:shadow-lg transition-all"
      >
        Try more →
      </motion.button>
    </motion.div>
  );
};
