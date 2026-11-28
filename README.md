# EnglishBook

Бесплатный тренажёр английского A1–C2 и мягкая воронка к репетитору [ValLexEnglish](https://vallexeng.ru).
Прод: **https://english.midhey.ru**

- адаптивный тест уровня (15–25 вопросов, грамматика / лексика / чтение / аудирование) → уровень CEFR по навыкам;
- курс A1–C2: юниты → уроки (объяснение → практика → мини-итог), 8 типов упражнений, озвучка и распознавание речи;
- личный словарь с интервальными повторениями SM-2;
- XP, стрик, дневная цель, достижения, сертификат уровня;
- справочник грамматики — статические SEO-страницы с мини-тренажёром;
- PWA с офлайн-режимом; без бэкенда и аккаунтов, прогресс в localStorage (экспорт/импорт JSON).

## Запуск

Нужен Node 22 (на этой машине — через nvm-windows, см. ниже).

```bash
npm install
npm run dev        # http://localhost:5173
npm run check      # типы + eslint + unit-тесты (vitest) — перед каждым коммитом
npm run build      # dist/ + страницы справочника, sitemap, robots, service worker
npm run e2e        # Playwright: сборка, vite preview и сценарии в системном Edge (PW_CHANNEL=chrome — в Chrome)
```

Справочник грамматики собирается только в `npm run build` (в `npm run dev` по ссылке /grammar/ будет 404).

Против прода: `E2E_BASE_URL=https://english.midhey.ru npx playwright test`, Lighthouse: `node scripts/lighthouse.mjs`.

## Как добавить урок

Весь контент — TS-файлы в `content/`, проверяются схемами zod из `content/schema.ts` в `tests/content.test.ts`.
Правила и тон — `content/AUTHORING.md`.

1. Откройте файл уровня `content/course/<level>.ts` и добавьте объект урока в `lessons` нужного юнита
   (id вида `b1-u2-l3`, уникальный, с префиксом уровня).
2. Заполните `title`, `topic`, `theory` (абзацы через пустую строку, `**жирный**`, списки `- `), `examples`, `vocab`
   (слова попадут в словарь ученика), `exercises` (минимум 5, типы — в схеме), `summary`, при желании `grammarRef`.
3. `npm run check` — тест покажет, что не так. Новый уровень/юнит добавляется так же; файлы подхватываются автоматически.

Статья справочника — новый файл `content/grammar/<slug>.ts` (`export default` объект `GrammarArticle`), страница и
запись в sitemap появятся при сборке. Вопрос теста уровня — в `content/placement/bank.ts`.

## Как поменять тексты про репетитора

Всё — в **`content/tutor.ts`**: имя, образование, цены, ссылки на запись и Telegram, подписи кнопок и тексты
предложений в каждой точке (результат теста, трудная тема, произношение, пройденный уровень, статьи грамматики, навигация).
Плейсхолдеры `{level}`, `{next}`, `{focus}`, `{topic}` подставляются сами.

Как часто показываются предложения — **`src/config/offers.ts`** (ошибок подряд до подсказки, паузы в днях).
События конверсии (`cta_view`, `cta_click`, `lead_open`…) идут в `src/lib/track.ts` — сейчас это заглушка без внешних сервисов.

## Деплой

```bash
bash deploy.sh            # check → build → выкладка на VPS (agent@185.219.43.237:/srv/sites/english/public)
bash deploy.sh --no-build # выложить готовый dist/
bash deploy.sh --caddy    # плюс залить deploy/english.caddy и перезагрузить Caddy
```

Сборка идёт локально (на сервере нет npm), Caddy раздаёт статику и сам обновляет сертификат.

## Структура

```
content/            учебный контент и тексты репетитора (tutor.ts), схемы zod
src/lib/            логика: placement (IRT-тест), answers (проверка ответов), srs (SM-2), progress, offers, speech, store
src/components/     layout, упражнения, блок предложения репетитора
src/pages/          экраны приложения
scripts/            prerender (справочник, sitemap, sw.js), make-images (иконки, og.png), lighthouse
tests/ e2e/         unit (vitest) и e2e (Playwright)
```

Решения и их причины — `DECISIONS.md`, что нужно от владельца — `TODO_OWNER.md`, ход работ — `PROGRESS.md`.

### Node на этой машине

```powershell
& "$env:NVM_HOME\v22.22.2\node.exe" "$env:NVM_HOME\v22.22.2\node_modules\npm\bin\npm-cli.js" run check
```
