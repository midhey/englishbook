import outline from './outline.generated';
import type { LevelOutline, Unit } from './schema';

/**
 * Курс: content/course/<level>/meta.ts (описание уровня) и content/course/<level>/<level>-uNN.ts (юниты, `export default`).
 * Приложение сразу получает только оглавление (outline.generated.ts, генерируется `npm run outline`),
 * а полный юнит с упражнениями грузится отдельным чанком при открытии урока — loadUnit().
 * Полный курс целиком (для тестов) — content/fullCourse.ts. Схемы — content/schema.ts.
 */
export const courses: LevelOutline[] = outline;

const unitModules = import.meta.glob<{ default: Unit }>('./course/*/*-u*.ts');

export async function loadUnit(file: string): Promise<Unit> {
  const loader = unitModules[`./course/${file}.ts`];
  if (!loader) throw new Error(`Unit not found: ${file}`);
  return (await loader()).default;
}
