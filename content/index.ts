import outline from './outline.generated';
import itOutline from './itOutline.generated';
import type { ItTrackOutline, LevelOutline, Unit } from './schema';

/**
 * Курс: content/course/<level>/meta.ts (описание уровня) и content/course/<level>/<level>-uNN.ts (юниты, `export default`).
 * Английский для IT: content/it/<track>/meta.ts и content/it/<track>/it-<track>-uNN.ts — те же юниты и уроки.
 * Приложение сразу получает только оглавления (outline.generated.ts, itOutline.generated.ts — генерирует `npm run outline`),
 * а полный юнит с упражнениями грузится отдельным чанком при открытии урока — loadUnit().
 * Полный контент целиком (для тестов) — content/fullCourse.ts. Схемы — content/schema.ts.
 */
export const courses: LevelOutline[] = outline;
export const itTracks: ItTrackOutline[] = itOutline;

const unitModules = {
  ...import.meta.glob<{ default: Unit }>('./course/*/*-u*.ts'),
  ...import.meta.glob<{ default: Unit }>('./it/*/it-*-u*.ts'),
};

/** file — ключ из оглавления: 'a1/a1-u01' (курс) или 'it/team/it-team-u01' (IT) */
export async function loadUnit(file: string): Promise<Unit> {
  const loader = unitModules[file.startsWith('it/') ? `./${file}.ts` : `./course/${file}.ts`];
  if (!loader) throw new Error(`Unit not found: ${file}`);
  return (await loader()).default;
}
