import type { LevelCourse, LevelMeta, Unit } from './schema';

/** Полный курс со всеми упражнениями — только для тестов и инструментов (в приложение не импортировать: это весь контент сразу). */
const metas = import.meta.glob<{ default: LevelMeta }>('./course/*/meta.ts', { eager: true });
const units = import.meta.glob<{ default: Unit }>('./course/*/*-u*.ts', { eager: true });

const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const fullCourses: LevelCourse[] = Object.entries(metas)
  .map(([path, m]) => {
    const dir = path.replace(/meta\.ts$/, '');
    const unitList = Object.keys(units)
      .filter(p => p.startsWith(dir))
      .sort()
      .map(p => units[p]!.default);
    return { ...m.default, units: unitList };
  })
  .sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level));

/** Ключ файла юнита ('a1/a1-u01') по id юнита */
export const unitFiles: Record<string, string> = Object.fromEntries(
  Object.entries(units).map(([p, m]) => [m.default.id, p.replace(/^\.\/course\//, '').replace(/\.ts$/, '')]),
);
