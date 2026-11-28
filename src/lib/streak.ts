import { daysBetween } from './dates';
import type { AppState } from './store';

/** Текущий стрик с учётом сегодняшнего дня: если вчера не занимались — серия прервана. */
export function liveStreak(state: AppState, today: string): number {
  const last = state.streak.lastDay;
  if (!last) return 0;
  return daysBetween(last, today) <= 1 ? state.streak.current : 0;
}

export function todayXp(state: AppState, today: string): number {
  return state.activity[today] ?? 0;
}
