import { create } from 'zustand';
import type { GameSession, Language } from '../types';
import { words } from '../data/words';

interface GameStore extends GameSession {
  startGame: (fromLang: Language, toLang: Language) => void;
  addCorrectAnswer: () => void;
  nextWord: () => void;
  resetGame: () => void;
  getCurrentWord: () => any;
}

export const useGameStore = create<GameStore>((set, get) => ({
  totalWords: 20,
  correctAnswers: 0,
  currentIndex: 0,
  fromLang: 'en',
  toLang: 'ru',
  isGameOver: false,

  startGame: (fromLang, toLang) => {
    set({
      fromLang,
      toLang,
      currentIndex: 0,
      correctAnswers: 0,
      isGameOver: false,
    });
  },

  getCurrentWord: () => {
    const { currentIndex } = get();
    return words[currentIndex];
  },

  addCorrectAnswer: () => {
    set((state) => ({
      correctAnswers: state.correctAnswers + 1,
    }));
  },

  nextWord: () => {
    set((state) => {
      const nextIndex = state.currentIndex + 1;
      if (nextIndex >= state.totalWords) {
        return {
          currentIndex: nextIndex,
          isGameOver: true,
        };
      }
      return {
        currentIndex: nextIndex,
      };
    });
  },

  resetGame: () => {
    set({
      currentIndex: 0,
      correctAnswers: 0,
      isGameOver: false,
    });
  },
}));
