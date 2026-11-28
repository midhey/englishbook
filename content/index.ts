import type { LevelCourse } from './schema';

/**
 * Курс собирается отсюда: файлы content/course/<level>.ts (`export default` курс уровня) подхватываются автоматически.
 * Банк теста — content/placementBank.ts, справочник — content/grammarArticles.ts (отдельно, чтобы не грузить их везде).
 * Схемы и проверка — content/schema.ts и tests/content.test.ts.
 */
const courseModules = import.meta.glob<{ default: LevelCourse }>('./course/*.ts', { eager: true });

const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const courses: LevelCourse[] = Object.values(courseModules)
  .map(m => m.default)
  .sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level));
