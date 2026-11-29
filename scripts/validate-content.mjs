// Проверка отдельных файлов контента без запуска всего набора тестов:
//   node scripts/validate-content.mjs content/course/a1/a1-u04.ts content/grammar/have-got.ts
// Юнит курса или IT-трека: zod-схема + однозначность упражнений + требования к составу (номер берётся из имени файла).
// Статья: zod-схема + уникальность вариантов в тренажёре.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { unitSchema, grammarArticleSchema } = await import(pathToFileURL(join(ROOT, 'content/schema.ts')).href);
const { exerciseProblems, unitStructureProblems, itUnitProblems, grammarProblems } = await import(pathToFileURL(join(ROOT, 'content/checks.ts')).href);

/** Слаги справочника: существующие статьи + запланированные в content/SYLLABUS.md */
const SYLLABUS = join(ROOT, 'content/SYLLABUS.md');
const planned = new Set(readdirSync(join(ROOT, 'content/grammar')).map(f => f.replace(/\.ts$/, '')));
if (existsSync(SYLLABUS)) {
  for (const m of readFileSync(SYLLABUS, 'utf8').matchAll(/`([a-z0-9-]+)`/g)) planned.add(m[1]);
}

const zodIssues = r => (r.success ? [] : r.error.issues.map(i => `${i.path.join('.')}: ${i.message}`));
let failed = 0;
for (const arg of process.argv.slice(2)) {
  const file = resolve(arg);
  let problems;
  try {
    const data = (await import(pathToFileURL(file).href + `?t=${Date.now()}`)).default;
    const unitMatch = basename(file).match(/^([abc][12])-u(\d+)\.ts$/);
    const itMatch = basename(file).match(/^it-([a-z]+)-u(\d+)\.ts$/);
    if (unitMatch || itMatch) {
      const parsed = unitSchema.safeParse(data);
      problems = zodIssues(parsed);
      if (parsed.success) {
        problems.push(...exerciseProblems(parsed.data));
        if (unitMatch) problems.push(...unitStructureProblems(parsed.data, `${unitMatch[1]}-u${Number(unitMatch[2])}`));
        else problems.push(...itUnitProblems(parsed.data, itMatch[1], Number(itMatch[2])));
        for (const l of parsed.data.lessons) if (l.grammarRef && !planned.has(l.grammarRef)) problems.push(`${l.id}: unknown grammarRef "${l.grammarRef}"`);
      }
    } else if (file.includes(`${'grammar'}`)) {
      const parsed = grammarArticleSchema.safeParse(data);
      problems = zodIssues(parsed);
      if (parsed.success) {
        problems.push(...grammarProblems(parsed.data));
        if (parsed.data.slug !== basename(file, '.ts')) problems.push(`slug "${parsed.data.slug}" must match the file name`);
        for (const r of parsed.data.related) if (!planned.has(r)) problems.push(`related "${r}" is not an existing or planned article`);
      }
    } else {
      problems = ['not a unit (content/course/<lvl>/<lvl>-uNN.ts, content/it/<track>/it-<track>-uNN.ts) or grammar article file'];
    }
  } catch (e) {
    problems = [`cannot load: ${e.message}`];
  }
  if (problems.length) {
    failed++;
    console.log(`✗ ${arg}\n  - ${problems.join('\n  - ')}`);
  } else console.log(`✓ ${arg}`);
}
process.exit(failed ? 1 : 0);
