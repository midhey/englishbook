/** Опыт, стрик, дневная цель, достижения. Чистые функции над AppState. */
import { courses } from '../../content';
import { daysBetween } from './dates';
import { LEVELS, type AppState, type Level } from './store';

export const XP = {
  exerciseCorrect: 2,
  lessonDone: 10,
  lessonPerfect: 5,
  placementDone: 20,
  reviewCard: 1,
} as const;

/** Начислить опыт: обновляет активность дня и стрик (стрик считается по дням с любой активностью). */
export function addXp(state: AppState, amount: number, today: string): AppState {
  if (amount <= 0) return state;
  const { streak } = state;
  let current = streak.current;
  if (streak.lastDay !== today) {
    const gap = streak.lastDay ? daysBetween(streak.lastDay, today) : Infinity;
    current = gap === 1 ? current + 1 : 1;
  }
  return {
    ...state,
    xp: state.xp + amount,
    activity: { ...state.activity, [today]: (state.activity[today] ?? 0) + amount },
    streak: { current, best: Math.max(streak.best, current), lastDay: today },
  };
}

/** Текущий стрик с учётом сегодняшнего дня: если вчера не занимались — серия прервана. */
export function liveStreak(state: AppState, today: string): number {
  const last = state.streak.lastDay;
  if (!last) return 0;
  return daysBetween(last, today) <= 1 ? state.streak.current : 0;
}

export function todayXp(state: AppState, today: string): number {
  return state.activity[today] ?? 0;
}

/* ---------- Курс ---------- */

/** Урок засчитывается в прогресс уровня, если пройден хотя бы на столько */
export const PASS_SCORE = 0.6;

export function lessonsOf(level: Level) {
  return courses.find(c => c.level === level)?.units.flatMap(u => u.lessons) ?? [];
}

export function levelProgress(state: AppState, level: Level): { done: number; total: number } {
  const lessons = lessonsOf(level);
  return { done: lessons.filter(l => (state.lessons[l.id]?.score ?? -1) >= PASS_SCORE).length, total: lessons.length };
}

export function isLevelComplete(state: AppState, level: Level): boolean {
  const { done, total } = levelProgress(state, level);
  return total > 0 && done === total;
}

/** Отметить пройденные уровни; возвращает новые пройденные уровни. */
export function markLevelsDone(state: AppState, today: string): { state: AppState; newlyDone: Level[] } {
  const newlyDone = LEVELS.filter(l => !state.levelsDone[l] && isLevelComplete(state, l));
  if (!newlyDone.length) return { state, newlyDone };
  const levelsDone = { ...state.levelsDone };
  for (const l of newlyDone) levelsDone[l] = today;
  return { state: { ...state, levelsDone }, newlyDone };
}

/* ---------- Достижения ---------- */

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  test: (s: AppState) => boolean;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'placement', title: 'Точка отсчёта', description: 'Пройти тест уровня', icon: '🎯', test: s => s.placement !== null },
  { id: 'first-lesson', title: 'Первый шаг', description: 'Пройти первый урок', icon: '👣', test: s => Object.keys(s.lessons).length >= 1 },
  { id: 'ten-lessons', title: 'Десятка', description: 'Пройти 10 уроков', icon: '📚', test: s => Object.keys(s.lessons).length >= 10 },
  { id: 'perfect', title: 'Без ошибок', description: 'Пройти урок на 100%', icon: '💯', test: s => Object.values(s.lessons).some(l => l.score >= 1) },
  { id: 'streak-3', title: 'Три дня подряд', description: 'Заниматься 3 дня подряд', icon: '🔥', test: s => s.streak.best >= 3 },
  { id: 'streak-7', title: 'Неделя', description: 'Заниматься 7 дней подряд', icon: '🗓️', test: s => s.streak.best >= 7 },
  { id: 'words-50', title: 'Полсотни слов', description: '50 слов в словаре', icon: '🧠', test: s => Object.keys(s.vocab).length >= 50 },
  { id: 'reviews', title: 'Повторение — мать учения', description: '20 слов дошли до интервала неделя+', icon: '🔁', test: s => Object.values(s.vocab).filter(c => c.interval >= 7).length >= 20 },
  { id: 'level', title: 'Уровень взят', description: 'Пройти все уроки уровня', icon: '🏅', test: s => Object.keys(s.levelsDone).length >= 1 },
];

export function unlockAchievements(state: AppState, today: string): { state: AppState; unlocked: Achievement[] } {
  const unlocked = ACHIEVEMENTS.filter(a => !state.achievements[a.id] && a.test(state));
  if (!unlocked.length) return { state, unlocked };
  const achievements = { ...state.achievements };
  for (const a of unlocked) achievements[a.id] = today;
  return { state: { ...state, achievements }, unlocked };
}
