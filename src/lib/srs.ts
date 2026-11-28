/**
 * Интервальные повторения по алгоритму SM-2 (SuperMemo 2).
 * Оценка q: 0–5. Кнопки: «Не помню» = 1, «С трудом» = 3, «Помню» = 4, «Легко» = 5.
 */
import { addDays, daysBetween } from './dates';
import type { SrsCard } from './store';

export const GRADES = { again: 1, hard: 3, good: 4, easy: 5 } as const;
export type GradeName = keyof typeof GRADES;

export function newCard(fields: Pick<SrsCard, 'id' | 'word' | 'ipa' | 'translation' | 'example' | 'source'>, today: string): SrsCard {
  return { ...fields, ef: 2.5, interval: 0, reps: 0, lapses: 0, due: today, addedAt: today };
}

export function review(card: SrsCard, q: number, today: string): SrsCard {
  const grade = Math.max(0, Math.min(5, Math.round(q)));
  let { ef, interval, reps, lapses } = card;
  if (grade < 3) {
    reps = 0;
    interval = 1;
    lapses += 1;
  } else {
    reps += 1;
    if (reps === 1) interval = 1;
    else if (reps === 2) interval = 6;
    else interval = Math.round(interval * ef);
    // «Легко» с первого раза — слово уже знакомо, не тратим на него завтрашний день
    if (grade === 5) interval = reps === 1 ? 4 : Math.round(interval * 1.15);
  }
  ef = Math.max(1.3, ef + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02)));
  return { ...card, ef: Math.round(ef * 100) / 100, interval, reps, lapses, due: addDays(today, interval) };
}

export function isDue(card: SrsCard, today: string): boolean {
  return daysBetween(card.due, today) >= 0;
}

/** Очередь на сегодня: просроченные первыми, затем новые; не больше limit новых в день. */
export function dueQueue(cards: readonly SrsCard[], today: string, newLimit = 15): SrsCard[] {
  const due = cards.filter(c => c.reps > 0 || c.lapses > 0).filter(c => isDue(c, today));
  due.sort((a, b) => a.due.localeCompare(b.due));
  const fresh = cards.filter(c => c.reps === 0 && c.lapses === 0).sort((a, b) => a.addedAt.localeCompare(b.addedAt));
  return [...due, ...fresh.slice(0, newLimit)];
}

/** Подсказка к кнопке: через сколько дней карточка вернётся */
export function previewInterval(card: SrsCard, grade: GradeName, today: string): number {
  return review(card, GRADES[grade], today).interval;
}

export function cardId(word: string): string {
  return word
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
