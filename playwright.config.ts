import { defineConfig } from '@playwright/test';

/**
 * E2E: `npm run e2e` — собирает и поднимает `vite preview`, гоняет сценарии в системном Edge
 * (PW_CHANNEL=chrome — в Chrome). Против прода: `E2E_BASE_URL=https://english.midhey.ru npm run e2e`.
 */
const external = process.env.E2E_BASE_URL;

export default defineConfig({
  testDir: 'e2e',
  timeout: 90_000,
  retries: 0,
  reporter: 'list',
  use: {
    baseURL: external ?? 'http://localhost:4174',
    channel: process.env.PW_CHANNEL ?? 'msedge',
    locale: 'ru-RU',
    viewport: { width: 1280, height: 900 },
  },
  projects: [
    { name: 'desktop' },
    { name: 'mobile', use: { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true } },
  ],
  webServer: external
    ? undefined
    : {
        command: 'npm run build && npx vite preview --port 4174 --strictPort',
        url: 'http://localhost:4174',
        reuseExistingServer: true,
        timeout: 180_000,
      },
});
