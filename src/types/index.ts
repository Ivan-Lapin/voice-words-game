export type Language = 'ru' | 'en' | 'es';

export interface Word {
  id: string;
  [key: string]: string;
  ru: string;
  en: string;
  es: string;
}

export interface GameSession {
  totalWords: number;
  correctAnswers: number;
  currentIndex: number;
  fromLang: Language;
  toLang: Language;
  isGameOver: boolean;
}

export interface LanguagePair {
  from: Language;
  to: Language;
  label: string;
}
