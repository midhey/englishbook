/**
 * События конверсии. На лендинге аналитики нет, поэтому здесь только заглушка:
 * события пишутся в консоль в dev и в небольшой журнал в памяти (для тестов).
 * Подключите счётчик — вызовите его в `track` (см. TODO_OWNER.md).
 */
export type TrackEvent =
  | { name: 'cta_view'; place: string }
  | { name: 'cta_click'; place: string; target: 'signup' | 'telegram' | 'copy' }
  | { name: 'cta_dismiss'; place: string }
  | { name: 'lead_open'; place: string }
  | { name: 'placement_done'; level: string }
  | { name: 'lesson_done'; lesson: string };

const journal: TrackEvent[] = [];

export function track(event: TrackEvent): void {
  journal.push(event);
  if (journal.length > 200) journal.shift();
  if (import.meta.env.DEV) console.debug('[track]', event);
  if (typeof window !== 'undefined') {
    (window as unknown as { __trackJournal?: TrackEvent[] }).__trackJournal = journal;
  }
}

export function trackedEvents(): readonly TrackEvent[] {
  return journal;
}
