import { z } from 'zod';

export const levelSchema = z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
export const skillSchema = z.enum(['grammar', 'vocabulary', 'reading', 'listening']);
export type Level = z.infer<typeof levelSchema>;

/* ---------- Тест уровня ---------- */

export const placementQuestionSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    level: levelSchema,
    skill: skillSchema,
    /** Вопрос. Пропуск обозначается «___». */
    prompt: z.string().min(3),
    /** Текст для чтения (только skill = reading) */
    passage: z.string().optional(),
    /** Что произносит синтезатор (только skill = listening). Текст не показывается до ответа. */
    audio: z.string().optional(),
    options: z.array(z.string().min(1)).min(3).max(4),
    /** Индекс правильного варианта */
    answer: z.number().int().min(0),
    /** Короткое пояснение по-русски, показывается после теста */
    explanation: z.string().optional(),
  })
  .refine(q => q.answer < q.options.length, 'answer out of range')
  .refine(q => new Set(q.options).size === q.options.length, 'duplicate options')
  .refine(q => (q.skill === 'listening') === Boolean(q.audio), 'listening needs audio and only listening has it')
  .refine(q => q.skill !== 'reading' || Boolean(q.passage), 'reading needs passage');

export type PlacementQuestion = z.infer<typeof placementQuestionSchema>;

/* ---------- Курс ---------- */

const base = {
  id: z.string().regex(/^[a-z0-9-]+$/),
  /** Тема для подсказки «разобрать с преподавателем» (например «Present Simple»). По умолчанию — тема урока. */
  topic: z.string().optional(),
};

/** Выбор ответа */
export const choiceExercise = z
  .object({
    ...base,
    type: z.literal('choice'),
    prompt: z.string(),
    options: z.array(z.string()).min(2).max(5),
    answer: z.number().int().min(0),
    explanation: z.string().optional(),
  })
  .refine(e => e.answer < e.options.length, 'answer out of range');

/** Вписать слово: в тексте один пропуск «___»; answers — все допустимые варианты */
export const gapExercise = z.object({
  ...base,
  type: z.literal('gap'),
  prompt: z.string().includes('___'),
  answers: z.array(z.string().min(1)).min(1),
  hint: z.string().optional(),
  explanation: z.string().optional(),
});

/** Собрать предложение из слов: answer — правильное предложение, слова берутся из него (+ distractors) */
export const orderExercise = z.object({
  ...base,
  type: z.literal('order'),
  prompt: z.string(),
  answer: z.string(),
  /** Другие допустимые порядки (например, с наречием в другом месте) */
  alternatives: z.array(z.string()).optional(),
  distractors: z.array(z.string()).optional(),
});

/** Сопоставление пар */
export const matchExercise = z.object({
  ...base,
  type: z.literal('match'),
  prompt: z.string(),
  pairs: z.array(z.tuple([z.string(), z.string()])).min(3).max(6),
});

/** Аудирование: прослушать фразу/диалог (TTS) и ответить на вопрос */
export const listenExercise = z
  .object({
    ...base,
    type: z.literal('listen'),
    audio: z.string(),
    prompt: z.string(),
    options: z.array(z.string()).min(2).max(4),
    answer: z.number().int().min(0),
  })
  .refine(e => e.answer < e.options.length, 'answer out of range');

/** Диктант: прослушать и написать */
export const dictationExercise = z.object({
  ...base,
  type: z.literal('dictation'),
  audio: z.string(),
  /** Допустимые варианты написания помимо audio */
  alternatives: z.array(z.string()).optional(),
});

/** Произношение: прочитать вслух фразу (SpeechRecognition) */
export const speakExercise = z.object({
  ...base,
  type: z.literal('speak'),
  phrase: z.string(),
  translation: z.string().optional(),
});

/** Чтение с вопросами */
export const readingExercise = z.object({
  ...base,
  type: z.literal('reading'),
  title: z.string().optional(),
  passage: z.string().min(80),
  questions: z
    .array(
      z
        .object({ prompt: z.string(), options: z.array(z.string()).min(2).max(4), answer: z.number().int().min(0) })
        .refine(q => q.answer < q.options.length, 'answer out of range'),
    )
    .min(1)
    .max(5),
});

export const exerciseSchema = z.union([
  choiceExercise,
  gapExercise,
  orderExercise,
  matchExercise,
  listenExercise,
  dictationExercise,
  speakExercise,
  readingExercise,
]);
export type Exercise = z.infer<typeof exerciseSchema>;
export type ExerciseType = Exercise['type'];

export const vocabItemSchema = z.object({
  word: z.string(),
  /** Транскрипция IPA в косых чертах: /ˈteɪbl/ */
  ipa: z.string().regex(/^\/[^/]+\/$/, 'ipa must look like /.../').optional(),
  translation: z.string(),
  example: z.string().optional(),
});
export type VocabItem = z.infer<typeof vocabItemSchema>;

/** Диалог или короткий текст урока: читается на странице теории, каждую реплику можно прослушать */
export const dialogueSchema = z.object({
  title: z.string(),
  /** Пояснение по-русски: где и кто говорит */
  context: z.string().optional(),
  lines: z
    .array(
      z.object({
        /** Имя говорящего; пустая строка — текст без реплик (рассказ, объявление) */
        speaker: z.string(),
        text: z.string().min(2),
        translation: z.string().min(2),
      }),
    )
    .min(2),
});
export type Dialogue = z.infer<typeof dialogueSchema>;

export const lessonSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  /** Грамматическая/лексическая тема урока, используется в подсказках */
  topic: z.string(),
  /** Короткое объяснение (markdown-lite: абзацы через пустую строку, **жирный**, списки «- ») */
  theory: z.string().min(40),
  /** Примеры к объяснению: [английский, русский] */
  examples: z.array(z.tuple([z.string(), z.string()])).min(2),
  vocab: z.array(vocabItemSchema).default([]),
  /** Диалог или текст по теме урока */
  dialogue: dialogueSchema.optional(),
  exercises: z.array(exerciseSchema).min(5),
  /** Мини-итог: 2–4 пункта, что запомнить */
  summary: z.array(z.string()).min(2).max(5),
  /** Слаг статьи справочника грамматики, если есть */
  grammarRef: z.string().optional(),
  /** Фразы-клише в духе материала (уроки «Кино»): [английский, русский], свои формулировки, не цитаты */
  phrases: z.array(z.tuple([z.string(), z.string()])).optional(),
  /** Источники фактов урока (уроки «Кино»: статья Википедии, CC BY-SA) — показываются в уроке */
  sources: z
    .array(z.object({ title: z.string(), url: z.string().regex(/^https:\/\/\S+$/), license: z.string().optional() }))
    .optional(),
});
export type Lesson = z.infer<typeof lessonSchema>;

export const unitSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  description: z.string(),
  /** Особый юнит: 'film' — «Кино», уроки по фильмам (последний юнит уровня) */
  kind: z.literal('film').optional(),
  lessons: z.array(lessonSchema).min(1),
});
export type Unit = z.infer<typeof unitSchema>;

export const levelCourseSchema = z.object({
  level: levelSchema,
  title: z.string(),
  description: z.string(),
  units: z.array(unitSchema).min(1),
});
export type LevelCourse = z.infer<typeof levelCourseSchema>;

/** Описание уровня: content/course/<level>/meta.ts */
export const levelMetaSchema = levelCourseSchema.omit({ units: true });
export type LevelMeta = z.infer<typeof levelMetaSchema>;

/* ---------- Оглавление курса (генерируется scripts/build-outline.mjs) ---------- */

export interface LessonOutline {
  id: string;
  title: string;
  topic: string;
  grammarRef?: string;
  exercises: number;
  words: number;
}
export interface UnitOutline {
  id: string;
  title: string;
  description: string;
  /** Ключ файла юнита: '<level>/<file>' без расширения */
  file: string;
  lessons: LessonOutline[];
}
export interface LevelOutline extends LevelMeta {
  units: UnitOutline[];
}

/* ---------- Английский для IT: треки (content/it/<track>/meta.ts + юниты it-<track>-uNN.ts) ---------- */

export const itTrackMetaSchema = z.object({
  /** Слаг трека, совпадает с папкой: content/it/<id>/ */
  id: z.string().regex(/^[a-z]+$/),
  title: z.string(),
  /** Рекомендуемый уровень, с которого трек комфортно проходить */
  level: levelSchema,
  /** Подпись уровня для карточки трека, например «A2–B1» */
  levelLabel: z.string(),
  description: z.string(),
});
export type ItTrackMeta = z.infer<typeof itTrackMetaSchema>;

export const itTrackSchema = itTrackMetaSchema.extend({ units: z.array(unitSchema).min(1) });
export type ItTrack = z.infer<typeof itTrackSchema>;

/** Оглавление трека; совместимо с LevelOutline (level, title, description, units) */
export interface ItTrackOutline extends ItTrackMeta {
  units: UnitOutline[];
}

/* ---------- Справочник грамматики ---------- */

export const grammarArticleSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  /** meta description, до 160 символов */
  description: z.string().max(170),
  level: levelSchema,
  /** Вступление: когда используется */
  intro: z.string(),
  sections: z
    .array(
      z.object({
        heading: z.string(),
        text: z.string(),
        /** Формула/таблица в виде строк */
        formula: z.array(z.string()).optional(),
        examples: z.array(z.tuple([z.string(), z.string()])).optional(),
      }),
    )
    .min(2),
  mistakes: z.array(z.object({ wrong: z.string(), right: z.string(), note: z.string() })).min(1),
  /** Мини-тренажёр: вопросы с выбором ответа */
  quiz: z
    .array(
      z
        .object({ prompt: z.string(), options: z.array(z.string()).min(2).max(4), answer: z.number().int().min(0), explanation: z.string() })
        .refine(q => q.answer < q.options.length, 'answer out of range'),
    )
    .min(4),
  related: z.array(z.string()).default([]),
});
export type GrammarArticle = z.infer<typeof grammarArticleSchema>;
