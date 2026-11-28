// Генерация иконок PWA и картинки для превью ссылок (og.png) из HTML через Playwright.
// Использует установленный в системе Edge/Chrome: `node scripts/make-images.mjs` (результат — в public/, коммитится).
import { chromium } from '@playwright/test';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'public');

const icon = (size, padding) => `<html><body style="margin:0">
<div style="width:${size}px;height:${size}px;background:#213d32;display:grid;place-items:center;border-radius:${padding ? 0 : size * 0.22}px">
<span style="font:500 ${size * (padding ? 0.42 : 0.6)}px Georgia,serif;color:#fbf7f0;line-height:1;transform:translateY(-${size * 0.02}px)">V</span>
</div></body></html>`;

const og = `<html><body style="margin:0">
<div style="width:1200px;height:630px;background:#f3ece0;box-sizing:border-box;padding:80px;position:relative;font-family:'Segoe UI',Arial,sans-serif;color:#1e2b25">
  <div style="position:absolute;inset:28px;border:5px solid #213d32;border-radius:8px"></div>
  <div style="display:flex;align-items:center;gap:20px;font-weight:700;font-size:34px">
    <span style="width:72px;height:72px;border-radius:14px;background:#213d32;color:#fbf7f0;display:grid;place-items:center;font:500 48px Georgia,serif">V</span>
    EnglishBook
  </div>
  <div style="font:500 72px Georgia,serif;line-height:1.1;margin-top:60px;max-width:960px">Бесплатный тренажёр английского A1–C2</div>
  <div style="font-size:32px;color:#5b645e;margin-top:28px">Тест уровня · уроки · словарь с повторениями · без регистрации</div>
  <div style="position:absolute;right:80px;bottom:70px;font:italic 32px Georgia,serif;color:#213d32">Small steps, big opportunities ♡</div>
</div></body></html>`;

const jobs = [
  { file: 'icon-192.png', html: icon(192, false), w: 192, h: 192, transparent: true },
  { file: 'icon-512.png', html: icon(512, false), w: 512, h: 512, transparent: true },
  { file: 'icon-maskable-512.png', html: icon(512, true), w: 512, h: 512 },
  { file: 'apple-touch-icon.png', html: icon(180, true), w: 180, h: 180 },
  { file: 'og.png', html: og, w: 1200, h: 630 },
];

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? 'msedge' });
const page = await browser.newPage();
for (const job of jobs) {
  await page.setViewportSize({ width: job.w, height: job.h });
  await page.setContent(job.html);
  await page.screenshot({ path: join(OUT, job.file), omitBackground: Boolean(job.transparent), clip: { x: 0, y: 0, width: job.w, height: job.h } });
  console.log('wrote', job.file);
}
await browser.close();
