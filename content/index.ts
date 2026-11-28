import type { GrammarArticle, LevelCourse, PlacementQuestion } from './schema';

/**
 * Весь учебный контент собирается отсюда. Файлы подхватываются автоматически:
 * - content/placement/*.ts — `export default` массив вопросов теста;
 * - content/course/<level>.ts — `export default` курс уровня;
 * - content/grammar/<slug>.ts — `export default` статья справочника.
 * Схемы и проверка — content/schema.ts и tests/content.test.ts.
 */

const placementModules = import.meta.glob<{ default: PlacementQuestion[] }>('./placement/*.ts', { eager: true });
const courseModules = import.meta.glob<{ default: LevelCourse }>('./course/*.ts', { eager: true });
const grammarModules = import.meta.glob<{ default: GrammarArticle }>('./grammar/*.ts', { eager: true });

export const placementQuestions: PlacementQuestion[] = Object.values(placementModules).flatMap(m => m.default);

const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const courses: LevelCourse[] = Object.values(courseModules)
  .map(m => m.default)
  .sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level));

export const grammarArticles: GrammarArticle[] = Object.values(grammarModules)
  .map(m => m.default)
  .sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level) || a.title.localeCompare(b.title));
