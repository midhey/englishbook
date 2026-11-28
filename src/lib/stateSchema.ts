import { z } from 'zod';
import { LEVELS } from './constants';

/** Схема сохранённого прогресса. Грузится лениво — нужна только для проверки импортируемого файла. */
const levelSchema = z.enum(LEVELS);

const cardSchema = z.object({
  id: z.string(),
  word: z.string(),
  ipa: z.string().optional(),
  translation: z.string(),
  example: z.string().optional(),
  source: z.enum(['lesson', 'user']),
  ef: z.number(),
  interval: z.number(),
  reps: z.number(),
  lapses: z.number(),
  due: z.string(),
  addedAt: z.string(),
});
export type SrsCard = z.infer<typeof cardSchema>;

export const stateSchema = z.object({
  version: z.literal(1),
  placement: z
    .object({
      level: levelSchema,
      skills: z.record(z.string(), levelSchema),
      takenAt: z.string(),
    })
    .nullable(),
  lessons: z.record(z.string(), z.object({ completedAt: z.string(), score: z.number() })),
  vocab: z.record(z.string(), cardSchema),
  xp: z.number(),
  dailyGoal: z.number(),
  activity: z.record(z.string(), z.number()),
  streak: z.object({ current: z.number(), best: z.number(), lastDay: z.string().nullable() }),
  achievements: z.record(z.string(), z.string()),
  levelsDone: z.record(z.string(), z.string()),
  offers: z.object({
    lastShown: z.record(z.string(), z.string()),
    dismissedUntil: z.record(z.string(), z.string()),
    hidden: z.array(z.string()),
  }),
  topicErrors: z.record(z.string(), z.number()),
  theme: z.enum(['light', 'dark', 'system']),
  name: z.string(),
});
export type AppState = z.infer<typeof stateSchema>;
