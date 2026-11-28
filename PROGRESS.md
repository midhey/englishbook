# Прогресс

Прод: https://english.midhey.ru (Caddy на VPS владельца, сертификат Let's Encrypt выпущен 2026-11-28).

## Этап 1. Каркас — готово
- Vite + React 19 + TS, react-router, eslint, vitest; `npm run check` = typecheck + lint + unit.
- Layout в стиле vallexeng.ru (токены 1:1), тёмная тема (система/тёмная/светлая), мобильное меню, skip-link.
- Хранилище прогресса в localStorage (zod-схема), экспорт/импорт JSON — на странице «Конфиденциальность».
- `content/tutor.ts` — все тексты про репетитора; `src/config/offers.ts` — частота предложений; `track()`-заглушка.
- Страницы: главная, «Занятия с преподавателем», «О проекте», «Конфиденциальность», 404.
- Деплой: `deploy.sh` (tar | ssh → /srv/sites/english/public), конфиг Caddy `deploy/english.caddy`. Проверено curl: /, /course, /robots.txt, /sitemap.xml → 200.

## Дальше
- Этап 2: адаптивный тест уровня.
