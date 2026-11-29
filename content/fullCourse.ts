import { IT_TRACKS } from './checks';
import type { ItTrack, ItTrackMeta, LevelCourse, LevelMeta, Unit } from './schema';

/** Полный курс со всеми упражнениями — только для тестов и инструментов (в приложение не импортировать: это весь контент сразу). */
const metas = import.meta.glob<{ default: LevelMeta }>('./course/*/meta.ts', { eager: true });
const units = import.meta.glob<{ default: Unit }>('./course/*/*-u*.ts', { eager: true });
const itMetas = import.meta.glob<{ default: ItTrackMeta }>('./it/*/meta.ts', { eager: true });
const itUnits = import.meta.glob<{ default: Unit }>('./it/*/it-*-u*.ts', { eager: true });

const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const TRACK_ORDER: readonly string[] = IT_TRACKS;

const unitsIn = (all: Record<string, { default: Unit }>, dir: string) =>
  Object.keys(all)
    .filter(p => p.startsWith(dir))
    .sort()
    .map(p => all[p]!.default);

export const fullCourses: LevelCourse[] = Object.entries(metas)
  .map(([path, m]) => ({ ...m.default, units: unitsIn(units, path.replace(/meta\.ts$/, '')) }))
  .sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level));

/** Треки «Английский для IT» целиком */
export const fullItTracks: ItTrack[] = Object.entries(itMetas)
  .map(([path, m]) => ({ ...m.default, units: unitsIn(itUnits, path.replace(/meta\.ts$/, '')) }))
  .sort((a, b) => TRACK_ORDER.indexOf(a.id) - TRACK_ORDER.indexOf(b.id));

/** Ключ файла юнита ('a1/a1-u01', 'it/team/it-team-u01') по id юнита */
export const unitFiles: Record<string, string> = Object.fromEntries([
  ...Object.entries(units).map(([p, m]) => [m.default.id, p.replace(/^\.\/course\//, '').replace(/\.ts$/, '')]),
  ...Object.entries(itUnits).map(([p, m]) => [m.default.id, p.replace(/^\.\//, '').replace(/\.ts$/, '')]),
]);
