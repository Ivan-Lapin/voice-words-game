import { motion } from 'framer-motion';
import { useState } from 'react';
import type { Language } from '../types';
import { useSound } from '../hooks/useSound';

interface LanguageSelectorAdvancedProps {
  onSelect: (from: Language, to: Language) => void;
}

const ALL_LANGUAGES: { code: Language; label: string; emoji: string }[] = [
  { code: 'ru', label: 'Русский', emoji: '🇷🇺' },
  { code: 'en', label: 'Английский', emoji: '🇬🇧' },
  { code: 'es', label: 'Испанский', emoji: '🇪🇸' },
];

export const LanguageSelectorAdvanced = ({ onSelect }: LanguageSelectorAdvancedProps) => {
  const [fromLang, setFromLang] = useState<Language | null>(null);
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);
  const { playSound } = useSound();

  const availableToLanguages = ALL_LANGUAGES.filter(
    (lang) => lang.code !== fromLang
  );

  const handleFromSelect = (lang: Language) => {
    playSound('click');
    setFromLang(lang);
    setShowFromDropdown(false);
  };

  const handleToSelect = (lang: Language) => {
    playSound('click');
    if (fromLang) {
      onSelect(fromLang, lang);
    }
  };

  const fromLangLabel = ALL_LANGUAGES.find((l) => l.code === fromLang);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center min-h-screen px-6 gap-8"
    >
      <motion.h1
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        className="text-5xl font-bold text-white text-center mb-4"
      >
        🎤 Voice Words
      </motion.h1>

      <p className="text-xl text-white/80 text-center max-w-sm">
        Select the translation direction
      </p>

      <div className="w-full max-w-sm space-y-6">
        {/* FROM LANGUAGE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative"
        >
          <label className="block text-white text-sm font-semibold mb-3 ml-2">
            Language 1 (where are transleting from)
          </label>

          <button
            onClick={() => setShowFromDropdown(!showFromDropdown)}
            className="w-full px-6 py-4 bg-white/20 backdrop-blur-sm rounded-xl text-white font-semibold text-lg hover:bg-white/30 transition-all border border-white/30 flex items-center justify-between"
          >
            <span>
              {fromLangLabel
                ? `${fromLangLabel.emoji} ${fromLangLabel.label}`
                : 'Выберите язык'}
            </span>
            <motion.span
              animate={{ rotate: showFromDropdown ? 180 : 0 }}
              className="text-xl"
            >
              ▼
            </motion.span>
          </button>

          {/* FROM DROPDOWN */}
          {showFromDropdown && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 mt-2 bg-white/20 backdrop-blur-md rounded-xl border border-white/30 overflow-hidden z-50"
            >
              {ALL_LANGUAGES.map((lang, index) => (
                <motion.button
                  key={lang.code}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleFromSelect(lang.code)}
                  className="w-full px-6 py-3 text-white hover:bg-white/20 transition-all border-b border-white/10 last:border-0 text-left font-semibold"
                >
                  {lang.emoji} {lang.label}
                </motion.button>
              ))}
            </motion.div>
          )}
        </motion.div>

        {/* ARROW */}
        {fromLang && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex justify-center"
          >
            <div className="text-3xl">⬇️</div>
          </motion.div>
        )}

        {/* TO LANGUAGE */}
        {fromLang && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <label className="block text-white text-sm font-semibold mb-3 ml-2">
              Language 2 (where are transferring)
            </label>

            <button
              onClick={() => setShowToDropdown(!showToDropdown)}
              className="w-full px-6 py-4 bg-white/20 backdrop-blur-sm rounded-xl text-white font-semibold text-lg hover:bg-white/30 transition-all border border-white/30 flex items-center justify-between"
            >
              <span>Choose language</span>
              <motion.span
                animate={{ rotate: showToDropdown ? 180 : 0 }}
                className="text-xl"
              >
                ▼
              </motion.span>
            </button>

            {/* TO DROPDOWN */}
            {showToDropdown && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 right-0 mt-2 bg-white/20 backdrop-blur-md rounded-xl border border-white/30 overflow-hidden z-50"
              >
                {availableToLanguages.map((lang, index) => (
                  <motion.button
                    key={lang.code}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => handleToSelect(lang.code)}
                    className="w-full px-6 py-3 text-white hover:bg-white/20 transition-all border-b border-white/10 last:border-0 text-left font-semibold"
                  >
                    {lang.emoji} {lang.label}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </motion.div>
        )}
      </div>

      {/* INFO */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-white/60 text-sm text-center max-w-sm mt-4"
      >
        One language cannot be repeated twice
      </motion.p>
    </motion.div>
  );
};
