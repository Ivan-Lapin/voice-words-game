import type { Word } from '../types';

export const words: Word[] = [
  { id: '1', ru: 'привет', en: 'hello', es: 'hola' },
  { id: '2', ru: 'спасибо', en: 'thank you', es: 'gracias' },
  { id: '3', ru: 'пожалуйста', en: 'please', es: 'por favor' },
  { id: '4', ru: 'да', en: 'yes', es: 'sí' },
  { id: '5', ru: 'нет', en: 'no', es: 'no' },
  { id: '6', ru: 'кот', en: 'cat', es: 'gato' },
  { id: '7', ru: 'собака', en: 'dog', es: 'perro' },
  { id: '8', ru: 'дом', en: 'house', es: 'casa' },
  { id: '9', ru: 'книга', en: 'book', es: 'libro' },
  { id: '10', ru: 'вода', en: 'water', es: 'agua' },
  { id: '11', ru: 'еда', en: 'food', es: 'comida' },
  { id: '12', ru: 'друг', en: 'friend', es: 'amigo' },
  { id: '13', ru: 'школа', en: 'school', es: 'escuela' },
  { id: '14', ru: 'день', en: 'day', es: 'día' },
  { id: '15', ru: 'ночь', en: 'night', es: 'noche' },
  { id: '16', ru: 'красный', en: 'red', es: 'rojo' },
  { id: '17', ru: 'синий', en: 'blue', es: 'azul' },
  { id: '18', ru: 'зеленый', en: 'green', es: 'verde' },
  { id: '19', ru: 'счастливый', en: 'happy', es: 'feliz' },
  { id: '20', ru: 'грустный', en: 'sad', es: 'triste' },
];

export const languagePairs = [
  { from: 'en' as const, to: 'ru' as const, label: '🇬🇧 → 🇷🇺' },
  { from: 'ru' as const, to: 'en' as const, label: '🇷🇺 → 🇬🇧' },
  { from: 'es' as const, to: 'ru' as const, label: '🇪🇸 → 🇷🇺' },
  { from: 'ru' as const, to: 'es' as const, label: '🇷🇺 → 🇪🇸' },
  { from: 'en' as const, to: 'es' as const, label: '🇬🇧 → 🇪🇸' },
  { from: 'es' as const, to: 'en' as const, label: '🇪🇸 → 🇬🇧' },
];
