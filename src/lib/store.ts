import { useSyncExternalStore } from 'react';
import { z } from 'zod';

export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
export type Level = (typeof LEVELS)[number];
export const SKILLS = ['grammar', 'vocabulary', 'reading', 'listening'] as const;
export type Skill = (typeof SKILLS)[number];

const levelSchema = z.enum(LEVELS);

const cardSchema = z.object({
  id: z.string(),
  word: z.string(),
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

export function initialState(): AppState {
  return {
    version: 1,
    placement: null,
    lessons: {},
    vocab: {},
    xp: 0,
    dailyGoal: 30,
    activity: {},
    streak: { current: 0, best: 0, lastDay: null },
    achievements: {},
    levelsDone: {},
    offers: { lastShown: {}, dismissedUntil: {}, hidden: [] },
    topicErrors: {},
    theme: 'system',
    name: '',
  };
}

const STORAGE_KEY = 'englishbook:v1';

function load(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState();
    const parsed = stateSchema.safeParse({ ...initialState(), ...JSON.parse(raw) });
    return parsed.success ? parsed.data : initialState();
  } catch {
    return initialState();
  }
}

let state: AppState = typeof localStorage === 'undefined' ? initialState() : load();
const listeners = new Set<() => void>();

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // приватный режим или переполнение — прогресс живёт до перезагрузки
  }
}

export function getState(): AppState {
  return state;
}

export function setState(update: (prev: AppState) => AppState): void {
  state = update(state);
  persist();
  listeners.forEach(l => l());
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useAppState<T>(select: (s: AppState) => T): T {
  return useSyncExternalStore(subscribe, () => select(state), () => select(state));
}

export function resetState(next: AppState = initialState()): void {
  setState(() => next);
}

/** Экспорт прогресса в JSON-файл. */
export function exportState(): string {
  return JSON.stringify({ app: 'englishbook', exportedAt: new Date().toISOString(), state }, null, 2);
}

/** Импорт: принимает файл экспорта; возвращает текст ошибки или null. */
export function importState(json: string): string | null {
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    return 'Это не JSON-файл.';
  }
  const candidate = (data as { state?: unknown })?.state ?? data;
  const parsed = stateSchema.safeParse({ ...initialState(), ...(candidate as object) });
  if (!parsed.success) return 'Файл не похож на экспорт прогресса EnglishBook.';
  resetState(parsed.data);
  return null;
}
