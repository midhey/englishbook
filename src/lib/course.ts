import { courses } from '../../content';
import type { Lesson, LessonOutline, LevelOutline, UnitOutline } from '../../content/schema';
import { offerConfig } from '../config/offers';
import { addXp, markLevelsDone, PASS_SCORE, unlockAchievements, XP, type Achievement } from './progress';
import { cardId, newCard } from './srs';
import type { AppState, Level } from './store';

/** Место урока в оглавлении (без упражнений — полный урок грузится вместе с юнитом через loadUnit) */
export interface LessonRef {
  lesson: LessonOutline;
  unit: UnitOutline;
  course: LevelOutline;
  index: number;
  prev: LessonOutline | null;
  next: LessonOutline | null;
}

const flat = courses.flatMap(course => course.units.flatMap(unit => unit.lessons.map(lesson => ({ lesson, unit, course }))));

export function findLesson(id: string): LessonRef | null {
  const index = flat.findIndex(x => x.lesson.id === id);
  if (index < 0) return null;
  return { ...flat[index]!, index, prev: flat[index - 1]?.lesson ?? null, next: flat[index + 1]?.lesson ?? null };
}

/** Первый непройденный урок уровня (или первый урок уровня, если всё пройдено). */
export function nextLessonFor(state: AppState, level: Level): LessonOutline | null {
  const lessons = courses.find(c => c.level === level)?.units.flatMap(u => u.lessons) ?? [];
  return lessons.find(l => (state.lessons[l.id]?.score ?? -1) < PASS_SCORE) ?? lessons[0] ?? null;
}

/** Учёт ошибок подряд по теме; true — пора мягко предложить разобрать тему с преподавателем. */
export function registerAttempt(state: AppState, topic: string, correct: boolean): { state: AppState; struggling: boolean } {
  const count = correct ? 0 : (state.topicErrors[topic] ?? 0) + 1;
  const next = { ...state, topicErrors: { ...state.topicErrors, [topic]: count } };
  return { state: next, struggling: count >= offerConfig.struggleErrorsInRow };
}

export function resetTopic(state: AppState, topic: string): AppState {
  return { ...state, topicErrors: { ...state.topicErrors, [topic]: 0 } };
}

export interface LessonCompletion {
  state: AppState;
  xp: number;
  newWords: number;
  newlyDoneLevels: Level[];
  unlocked: Achievement[];
}

export function completeLesson(state: AppState, lesson: Lesson, correct: number, total: number, today: string): LessonCompletion {
  const score = total ? correct / total : 1;
  const prev = state.lessons[lesson.id];
  const firstTime = !prev;
  let xp = correct * XP.exerciseCorrect + (firstTime ? XP.lessonDone : Math.round(XP.lessonDone / 2));
  if (score >= 1) xp += XP.lessonPerfect;

  const vocab = { ...state.vocab };
  let newWords = 0;
  for (const item of lesson.vocab) {
    const id = cardId(item.word);
    if (!id || vocab[id]) continue;
    vocab[id] = newCard({ id, word: item.word, ipa: item.ipa, translation: item.translation, example: item.example, source: 'lesson' }, today);
    newWords++;
  }

  let next: AppState = {
    ...state,
    vocab,
    lessons: { ...state.lessons, [lesson.id]: { completedAt: today, score: Math.max(score, prev?.score ?? 0) } },
  };
  next = addXp(next, xp, today);
  const levels = markLevelsDone(next, today);
  const ach = unlockAchievements(levels.state, today);
  return { state: ach.state, xp, newWords, newlyDoneLevels: levels.newlyDone, unlocked: ach.unlocked };
}
