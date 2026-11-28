import { useSyncExternalStore } from 'react';
import type { AppState } from './stateSchema';
export type { AppState, SrsCard } from './stateSchema';

export { LEVELS, SKILLS, type Level, type Skill } from './constants';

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
    const data = JSON.parse(raw) as Partial<AppState>;
    if (!data || data.version !== 1) return initialState();
    const base = initialState();
    return { ...base, ...data, offers: { ...base.offers, ...data.offers }, streak: { ...base.streak, ...data.streak } };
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
export async function importState(json: string): Promise<string | null> {
  const { stateSchema } = await import('./stateSchema');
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
