import type { Exercise } from '../../content/schema';
import type { Level, Skill } from './store';

export const SKILL_LABELS: Record<Skill, string> = {
  grammar: 'грамматика',
  vocabulary: 'лексика',
  reading: 'чтение',
  listening: 'аудирование',
};

export const LEVEL_NAMES: Record<Level, string> = {
  A1: 'Beginner',
  A2: 'Elementary',
  B1: 'Intermediate',
  B2: 'Upper-Intermediate',
  C1: 'Advanced',
  C2: 'Proficiency',
};

export const LEVEL_DESCRIPTIONS: Record<Level, string> = {
  A1: 'Понимаешь и используешь простые фразы о себе и повседневных вещах.',
  A2: 'Справляешься с бытовыми ситуациями: покупки, дорога, рассказ о себе и прошлом.',
  B1: 'Можешь поддержать разговор на знакомые темы, понимаешь главное в ясной речи.',
  B2: 'Свободно говоришь на большинство тем, понимаешь сложные тексты и фильмы без адаптации.',
  C1: 'Гибко пользуешься языком в работе и учёбе, улавливаешь подтекст и оттенки.',
  C2: 'Понимаешь практически всё и выражаешься точно, как образованный носитель.',
};

export const EXERCISE_TITLES: Record<Exercise['type'], string> = {
  choice: 'Выбери ответ',
  gap: 'Впиши слово',
  order: 'Собери предложение',
  match: 'Соедини пары',
  listen: 'Аудирование',
  dictation: 'Диктант',
  speak: 'Произношение',
  reading: 'Чтение',
};
