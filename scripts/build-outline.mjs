// Генерирует content/outline.generated.ts — лёгкое оглавление курса (уровни → юниты → уроки без упражнений)
// и content/itOutline.generated.ts — то же для треков «Английский для IT».
// Приложение грузит оглавление сразу, а полный юнит — отдельным чанком только при открытии урока.
// Запуск: node scripts/build-outline.mjs (выполняется автоматически в npm run build; тест сверяет оглавление с контентом).
import { readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const COURSE = join(ROOT, 'content/course');
const IT = join(ROOT, 'content/it');
const LEVELS = ['a1', 'a2', 'b1', 'b2', 'c1', 'c2'];
const { IT_TRACKS } = await import(pathToFileURL(join(ROOT, 'content/checks.ts')).href);
const load = async file => (await import(pathToFileURL(file).href)).default;

/** Юниты папки (файлы `<prefix>-uNN.ts` по порядку) в виде оглавления; file — ключ для loadUnit */
async function unitsOf(dir, prefix, fileKey) {
  const files = readdirSync(dir)
    .filter(f => new RegExp(`^${prefix}-u\\d+\\.ts$`).test(f))
    .sort();
  const units = [];
  for (const f of files) {
    const unit = await load(join(dir, f));
    units.push({
      id: unit.id,
      title: unit.title,
      description: unit.description,
      file: fileKey(f.replace(/\.ts$/, '')),
      lessons: unit.lessons.map(l => ({
        id: l.id,
        title: l.title,
        topic: l.topic,
        ...(l.grammarRef ? { grammarRef: l.grammarRef } : {}),
        exercises: l.exercises.length,
        words: (l.vocab ?? []).length,
      })),
    });
  }
  return units;
}

export async function buildOutline() {
  const outline = [];
  for (const lvl of LEVELS) {
    const dir = join(COURSE, lvl);
    const meta = await load(join(dir, 'meta.ts'));
    const units = await unitsOf(dir, lvl, name => `${lvl}/${name}`);
    outline.push({ level: meta.level, title: meta.title, description: meta.description, units });
  }
  return outline;
}

/** Треки «Английский для IT»: content/it/<track>/meta.ts + it-<track>-uNN.ts; file юнита — 'it/<track>/<name>' */
export async function buildItOutline() {
  const outline = [];
  for (const track of IT_TRACKS) {
    const dir = join(IT, track);
    const meta = await load(join(dir, 'meta.ts'));
    const units = await unitsOf(dir, `it-${track}`, name => `it/${track}/${name}`);
    outline.push({ ...meta, units });
  }
  return outline;
}

export function renderOutline(outline, type = 'LevelOutline') {
  return `// Сгенерировано scripts/build-outline.mjs — не править руками.\nimport type { ${type} } from './schema';\n\nconst outline: ${type}[] = ${JSON.stringify(outline, null, 1)};\nexport default outline;\n`;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const outline = await buildOutline();
  writeFileSync(join(ROOT, 'content/outline.generated.ts'), renderOutline(outline));
  const lessons = outline.reduce((n, c) => n + c.units.reduce((m, u) => m + u.lessons.length, 0), 0);
  const units = outline.reduce((n, c) => n + c.units.length, 0);
  console.log(`outline: ${outline.length} levels, ${units} units, ${lessons} lessons`);
  const it = await buildItOutline();
  writeFileSync(join(ROOT, 'content/itOutline.generated.ts'), renderOutline(it, 'ItTrackOutline'));
  const itLessons = it.reduce((n, t) => n + t.units.reduce((m, u) => m + u.lessons.length, 0), 0);
  console.log(`it outline: ${it.length} tracks, ${it.reduce((n, t) => n + t.units.length, 0)} units, ${itLessons} lessons`);
}
