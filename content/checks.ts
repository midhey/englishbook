import type { GrammarArticle, ItTrack, Level, LevelCourse, Unit } from './schema';

/**
 * Проверки качества контента сверх zod-схем. Используются в tests/content.test.ts и в scripts/validate-content.mjs
 * (Node с type stripping — поэтому здесь только типы и чистые функции, без зависимостей).
 */

/** Минимум юнитов на уровень (DECISIONS.md, «Объём курса») */
export const MIN_UNITS: Record<Level, number> = { A1: 12, A2: 12, B1: 12, B2: 12, C1: 6, C2: 6 };
export const MIN_LESSONS_PER_UNIT = 3;
export const EXERCISES_PER_LESSON = { min: 10, max: 16 };
export const MIN_VOCAB = 8;
export const MIN_TYPES = 5;

const uniq = (xs: readonly string[]) => new Set(xs).size === xs.length;
const words = (s: string) => s.trim().split(/\s+/);

/** Однозначность и корректная форма упражнений и словаря — для любого урока */
export function exerciseProblems(unit: Unit): string[] {
  const out: string[] = [];
  for (const lesson of unit.lessons) {
    const at = (id: string) => `${lesson.id}/${id}`;
    if (!uniq(lesson.exercises.map(e => e.id))) out.push(`${lesson.id}: duplicate exercise ids`);
    for (const e of lesson.exercises) {
      if (e.type === 'gap' && e.prompt.split('___').length !== 2) out.push(`${at(e.id)}: gap needs exactly one ___`);
      if (e.type === 'gap' && e.answers.some(a => !a.trim())) out.push(`${at(e.id)}: empty answer`);
      if ((e.type === 'choice' || e.type === 'listen') && !uniq(e.options)) out.push(`${at(e.id)}: duplicate options`);
      if (e.type === 'reading') for (const q of e.questions) if (!uniq(q.options)) out.push(`${at(e.id)}: duplicate options in "${q.prompt}"`);
      if (e.type === 'match') {
        if (!uniq(e.pairs.map(p => p[0]))) out.push(`${at(e.id)}: duplicate left items`);
        if (!uniq(e.pairs.map(p => p[1]))) out.push(`${at(e.id)}: duplicate right items`);
      }
      if (e.type === 'order') {
        if (!/^[A-Z"'']/.test(e.answer) || !/[.?!"']$/.test(e.answer)) out.push(`${at(e.id)}: order answer must start with a capital and end with punctuation`);
        const w = words(e.answer);
        if (w.length < 3) out.push(`${at(e.id)}: order answer too short`);
        for (const d of e.distractors ?? []) if (w.includes(d)) out.push(`${at(e.id)}: distractor "${d}" is part of the answer`);
        // Как в проверке ответов: без учёта регистра и пунктуации (фишки — слова answer, порядок свободный)
        const norm = (s: string) => words(s.toLowerCase().replace(/[.,!?;:"]/g, '')).sort().join(' ');
        for (const alt of e.alternatives ?? []) if (norm(alt) !== norm(e.answer)) out.push(`${at(e.id)}: alternative uses other words`);
      }
      if (e.type === 'dictation' && words(e.audio).length > 14) out.push(`${at(e.id)}: dictation too long`);
    }
    if (!uniq(lesson.vocab.map(v => v.word.toLowerCase()))) out.push(`${lesson.id}: duplicate vocab words`);
  }
  return out;
}

/** Требования полного курса к юниту: id (`a1-u4`, `it-team-u2`), число уроков, состав каждого урока */
export function unitStructureProblems(unit: Unit, expectedUnitId: string): string[] {
  const out: string[] = [];
  if (unit.id !== expectedUnitId) out.push(`${unit.id}: expected id ${expectedUnitId}`);
  if (unit.lessons.length < MIN_LESSONS_PER_UNIT) out.push(`${unit.id}: ${unit.lessons.length} lessons, need ≥ ${MIN_LESSONS_PER_UNIT}`);
  if (!unit.lessons.some(l => l.exercises.some(e => e.type === 'reading'))) out.push(`${unit.id}: no reading exercise in the unit`);
  unit.lessons.forEach((lesson, li) => {
    if (lesson.id !== `${unit.id}-l${li + 1}`) out.push(`${lesson.id}: expected id ${unit.id}-l${li + 1}`);
    const n = lesson.exercises.length;
    if (n < EXERCISES_PER_LESSON.min || n > EXERCISES_PER_LESSON.max) out.push(`${lesson.id}: ${n} exercises, need ${EXERCISES_PER_LESSON.min}–${EXERCISES_PER_LESSON.max}`);
    const types = new Set(lesson.exercises.map(e => e.type));
    if (types.size < MIN_TYPES) out.push(`${lesson.id}: only ${types.size} exercise types, need ≥ ${MIN_TYPES}`);
    if (!types.has('listen') && !types.has('dictation')) out.push(`${lesson.id}: no listening (listen/dictation)`);
    if (!types.has('speak')) out.push(`${lesson.id}: no pronunciation (speak)`);
    if (!lesson.dialogue) out.push(`${lesson.id}: no dialogue/text`);
    if (lesson.vocab.length < MIN_VOCAB) out.push(`${lesson.id}: ${lesson.vocab.length} vocab items, need ≥ ${MIN_VOCAB}`);
    for (const v of lesson.vocab) if (!v.ipa) out.push(`${lesson.id}: "${v.word}" has no ipa`);
    if (unit.kind === 'film') out.push(...filmLessonProblems(lesson));
  });
  return out;
}

/** Уроки «Кино»: 8–14 слов, 3–5 фраз в духе фильма, источник фактов (Википедия) */
export const FILM_LESSONS_PER_UNIT = 8;
function filmLessonProblems(lesson: Unit['lessons'][number]): string[] {
  const out: string[] = [];
  if (lesson.vocab.length > 14) out.push(`${lesson.id}: ${lesson.vocab.length} vocab items, film lesson needs 8–14`);
  const phrases = lesson.phrases?.length ?? 0;
  if (phrases < 3 || phrases > 5) out.push(`${lesson.id}: ${phrases} film phrases, need 3–5`);
  if (!lesson.sources?.some(s => /wikipedia\.org\//.test(s.url))) out.push(`${lesson.id}: film lesson needs a Wikipedia source`);
  return out;
}

/** Юнит «Кино» уровня: ровно один, последний, 8 уроков */
export function filmUnitProblems(course: LevelCourse): string[] {
  const films = course.units.filter(u => u.kind === 'film');
  if (films.length !== 1) return [`${course.level}: ${films.length} film units, need 1`];
  const out: string[] = [];
  if (course.units.at(-1) !== films[0]) out.push(`${course.level}: film unit must be the last one`);
  if (films[0]!.lessons.length !== FILM_LESSONS_PER_UNIT) out.push(`${films[0]!.id}: ${films[0]!.lessons.length} film lessons, need ${FILM_LESSONS_PER_UNIT}`);
  return out;
}

export function courseStructureProblems(course: LevelCourse): string[] {
  const out: string[] = [];
  const min = MIN_UNITS[course.level];
  if (course.units.length < min) out.push(`${course.level}: ${course.units.length} units, need ≥ ${min}`);
  course.units.forEach((u, i) => out.push(...unitStructureProblems(u, `${course.level.toLowerCase()}-u${i + 1}`)));
  return out;
}

/* ---------- Английский для IT ---------- */

export const IT_TRACKS = ['basics', 'team', 'code', 'career'] as const;
export const IT_UNITS_PER_TRACK = 4;
export const IT_PHRASES = { min: 4, max: 8 };

/** Урок IT: всё как в основном курсе + 4–8 готовых фраз для работы, 8–14 слов */
export function itUnitProblems(unit: Unit, track: string, position: number): string[] {
  const out = unitStructureProblems(unit, `it-${track}-u${position}`);
  if (unit.kind) out.push(`${unit.id}: IT units have no kind`);
  for (const lesson of unit.lessons) {
    const n = lesson.phrases?.length ?? 0;
    if (n < IT_PHRASES.min || n > IT_PHRASES.max) out.push(`${lesson.id}: ${n} work phrases, need ${IT_PHRASES.min}–${IT_PHRASES.max}`);
    if (lesson.vocab.length > 14) out.push(`${lesson.id}: ${lesson.vocab.length} vocab items, IT lesson needs 8–14`);
  }
  return out;
}

export function itTrackProblems(track: ItTrack): string[] {
  const out: string[] = [];
  if (track.units.length !== IT_UNITS_PER_TRACK) out.push(`${track.id}: ${track.units.length} units, need ${IT_UNITS_PER_TRACK}`);
  track.units.forEach((u, i) => out.push(...itUnitProblems(u, track.id, i + 1)));
  return out;
}

export function grammarProblems(article: GrammarArticle): string[] {
  const out: string[] = [];
  for (const q of article.quiz) {
    if (!uniq(q.options)) out.push(`${article.slug}: duplicate quiz options in "${q.prompt}"`);
  }
  return out;
}
