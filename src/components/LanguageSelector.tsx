import { motion } from 'framer-motion';
import { languagePairs } from '../data/words';
import type { Language } from '../types';
import { useSound } from '../hooks/useSound';

interface LanguageSelectorProps {
  onSelect: (from: Language, to: Language) => void;
}

export const LanguageSelector = ({ onSelect }: LanguageSelectorProps) => {
  const { playSound } = useSound();

  const handleSelect = (from: Language, to: Language) => {
    playSound('click');
    onSelect(from, to);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center min-h-screen px-6 gap-8"
    >
      <h1 className="text-5xl font-bold text-white text-center mb-4">
        🎤 Voice Words
      </h1>
      <p className="text-xl text-white/80 text-center max-w-sm">
        Select language direction and start learning!
      </p>

      <div className="grid grid-cols-1 gap-4 w-full max-w-sm">
        {languagePairs.map((pair, index) => (
          <motion.button
            key={`${pair.from}-${pair.to}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => handleSelect(pair.from, pair.to)}
            className="px-6 py-4 bg-white/20 backdrop-blur-sm rounded-xl text-white font-semibold text-lg hover:bg-white/30 transition-all border border-white/30"
          >
            {pair.label}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};
