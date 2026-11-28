// Скриншоты основных экранов для сравнения дизайна: node scripts/screenshots.mjs <префикс> [baseURL]
// Нужен запущенный `vite preview` (по умолчанию http://localhost:4174). Снимки — в screenshots/design/ (в git не идут).
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from '@playwright/test';

const prefix = process.argv[2] ?? 'shot';
const base = process.argv[3] ?? 'http://localhost:4174';
const out = join(process.cwd(), 'screenshots', 'design');
mkdirSync(out, { recursive: true });

const day = d => {
  const t = new Date();
  t.setDate(t.getDate() - d);
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
};
const today = day(0);
const card = (word, translation, ipa, interval, due) => ({
  id: word, word, translation, ipa, source: 'lesson', ef: 2.5, interval, reps: interval ? 2 : 0, lapses: 0, due, addedAt: day(10),
});
const activity = Object.fromEntries(Array.from({ length: 30 }, (_, i) => [day(i * 2), 10 + ((i * 7) % 25)]));
const state = {
  version: 1,
  placement: { level: 'A2', skills: { grammar: 'A2', vocabulary: 'B1', reading: 'A2', listening: 'A1' }, takenAt: day(9) },
  lessons: { 'a1-u1-l1': { completedAt: day(8), score: 1 }, 'a1-u1-l2': { completedAt: day(7), score: 0.8 }, 'a1-u1-l3': { completedAt: day(6), score: 0.5 } },
  vocab: {
    apple: card('apple', 'яблоко', '/ˈæpəl/', 6, today),
    morning: card('morning', 'утро', '/ˈmɔːrnɪŋ/', 0, today),
    neighbour: card('neighbor', 'сосед', '/ˈneɪbər/', 21, day(-12)),
    ticket: card('ticket', 'билет', '/ˈtɪkɪt/', 3, day(-2)),
  },
  xp: 340,
  dailyGoal: 30,
  activity: { ...activity, [today]: 20 },
  streak: { current: 4, best: 7, lastDay: today },
  achievements: { placement: day(9), 'first-lesson': day(8), perfect: day(8), 'streak-3': day(3) },
  levelsDone: {},
  offers: { lastShown: {}, dismissedUntil: {}, hidden: [] },
  topicErrors: {},
  theme: 'light',
  name: '',
};

const screens = [
  ['home', '/'],
  ['test', '/test'],
  ['course', '/course'],
  ['lesson', '/lesson/a1-u2-l1'],
  ['vocab', '/vocab'],
  ['progress', '/progress'],
  ['grammar', '/grammar/present-simple/'],
];

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? 'msedge' });
for (const [theme, viewport, tag] of [
  ['light', { width: 1280, height: 900 }, 'desktop'],
  ['dark', { width: 1280, height: 900 }, 'desktop-dark'],
  ['light', { width: 390, height: 844 }, 'mobile'],
]) {
  const ctx = await browser.newContext({ viewport, locale: 'ru-RU', colorScheme: theme });
  await ctx.addInitScript(s => localStorage.setItem('englishbook:v1', s), JSON.stringify({ ...state, theme }));
  const page = await ctx.newPage();
  for (const [name, path] of screens) {
    await page.goto(base + path, { waitUntil: 'networkidle' });
    await page.waitForTimeout(300);
    await page.screenshot({ path: join(out, `${prefix}-${name}-${tag}.png`), fullPage: tag === 'desktop' });
  }
  // экран упражнения
  await page.goto(base + '/lesson/a1-u2-l1', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /К практике/ }).click();
  await page.locator('label.option').first().click().catch(() => {});
  await page.getByRole('button', { name: 'Проверить' }).click().catch(() => {});
  await page.waitForTimeout(300);
  await page.screenshot({ path: join(out, `${prefix}-exercise-${tag}.png`) });
  await ctx.close();
}
await browser.close();
console.log(`screenshots: ${out}`);
