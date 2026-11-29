import { expect, test, type Page } from '@playwright/test';

/** Страницу записи у репетитора не открываем по-настоящему — подменяем ответ, чтобы не слать запросы на чужой сайт. */
async function stubTutorSite(page: Page) {
  await page.context().route('https://vallexeng.ru/**', route => route.fulfill({ status: 200, contentType: 'text/html', body: '<h1>stub</h1>' }));
  await page.context().route('https://t.me/**', route => route.fulfill({ status: 200, contentType: 'text/html', body: '<h1>stub</h1>' }));
}

async function trackedNames(page: Page): Promise<string[]> {
  return page.evaluate(() => ((window as unknown as { __trackJournal?: { name: string }[] }).__trackJournal ?? []).map(e => e.name));
}

/** Проходит любое упражнение урока: отвечает как получится, главное — дойти до конца. */
async function solveExercise(page: Page) {
  const card = page.locator('section.exercise');
  const skipSpeak = card.getByRole('button', { name: /пропустить|Повторил/ });
  if (await skipSpeak.count()) {
    await skipSpeak.first().click();
    return;
  }
  const match = card.locator('.match');
  if (await match.count()) {
    const left = match.locator('.match__col').nth(0).getByRole('button');
    const right = match.locator('.match__col').nth(1).getByRole('button');
    const n = await left.count();
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (await left.nth(i).isDisabled()) break;
        await left.nth(i).click();
        if (await right.nth(j).isEnabled()) await right.nth(j).click();
      }
    }
    return;
  }
  const chips = card.locator('.chips .chip');
  if (await chips.count()) {
    await chips.first().click();
  }
  const fieldsets = card.locator('fieldset.options');
  for (let i = 0; i < (await fieldsets.count()); i++) await fieldsets.nth(i).locator('label').first().click();
  const text = card.locator('.gap-input, .text-input');
  if (await text.count()) await text.first().fill('test');
  await card.getByRole('button', { name: 'Проверить' }).click();
}

test('placement test → lesson → lead to the tutor', async ({ page }) => {
  await stubTutorSite(page);

  // 1. Тест уровня
  await page.goto('/test');
  await page.getByRole('button', { name: /Начать тест/ }).click();
  for (let i = 0; i < 30; i++) {
    if (await page.getByRole('heading', { name: /Твой уровень/ }).count()) break;
    await page.locator('label.option').first().click();
    await page.getByRole('button', { name: /Ответить/ }).click();
  }
  await expect(page.getByRole('heading', { name: /Твой уровень — [ABC][12]/ })).toBeVisible();
  const level = (await page.locator('.level-badge').textContent())!.trim();

  // Экран результата: предложение репетитора с контекстом уровня
  const offer = page.locator('aside.offer');
  await expect(offer).toBeVisible();
  const signup = offer.getByRole('link', { name: /Записаться на пробный урок/ });
  const href = await signup.getAttribute('href');
  expect(href).toContain('https://vallexeng.ru/zapis/');
  expect(href).toContain(`level=${level}`);
  expect(await trackedNames(page)).toContain('cta_view');

  // 2. Урок рекомендованного уровня
  await page.getByRole('link', { name: new RegExp(`Начать курс ${level}`) }).click();
  await expect(page.getByRole('heading', { name: 'Курс по уровням' })).toBeVisible();
  await page.locator(`#${level.toLowerCase()}`).getByRole('link', { name: /Начать|Продолжить/ }).click();
  await page.getByRole('button', { name: /К практике/ }).click();
  for (let i = 0; i < 20; i++) {
    if (await page.getByRole('heading', { name: /Урок пройден/ }).count()) break;
    await solveExercise(page);
    await page.getByRole('button', { name: /Дальше →|Завершить урок/ }).click();
  }
  await expect(page.getByRole('heading', { name: /Урок пройден/ })).toBeVisible();
  await expect(page.getByText(/слов в словарь/)).toBeVisible();

  // 3. Заявка: кнопка в навигации → страница преподавателя → запись на лендинге
  await page.locator('.site-header__cta').click();
  await expect(page.getByRole('heading', { name: 'Занятия с преподавателем' })).toBeVisible();
  const [popup] = await Promise.all([page.waitForEvent('popup'), page.locator('aside.offer').getByRole('link', { name: /Записаться на пробный урок/ }).click()]);
  expect(popup.url()).toContain('vallexeng.ru/zapis/');
  expect(popup.url()).toContain(`level=${level}`);
  await popup.close();
  const events = await trackedNames(page);
  expect(events).toEqual(expect.arrayContaining(['placement_done', 'lesson_done', 'cta_click', 'lead_open']));

  // Прогресс сохранился
  await page.goto('/progress');
  await expect(page.getByText('XP всего')).toBeVisible();
});

test('grammar page works without the app and links to the tutor', async ({ page }) => {
  await page.goto('/grammar/');
  await expect(page.getByRole('heading', { name: /Справочник грамматики/ })).toBeVisible();
  await page.getByRole('link', { name: /Present Simple/ }).first().click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Present Simple');
  const quiz = page.locator('.quiz__item').first();
  await quiz.locator('.option').first().click();
  await expect(quiz.locator('.quiz__explain')).toBeVisible();
  await expect(page.locator('aside.offer a[href*="vallexeng.ru/zapis/"]')).toHaveCount(1);
});

test('no entry pop-ups and content is free', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[role="dialog"]')).toHaveCount(0);
  await expect(page.locator('aside.offer')).toHaveCount(0);
  await page.goto('/lesson/a1-u1-l1');
  await expect(page.getByRole('button', { name: /К практике/ })).toBeVisible();
});

test('film lesson shows film phrases, dialogue and the Wikipedia source', async ({ page }) => {
  await page.goto('/course');
  await expect(page.locator('#a1').getByText(/Кино/).first()).toBeVisible();
  await page.goto('/lesson/a1-u13-l1');
  await expect(page.getByRole('heading', { name: 'Фразы в духе фильма' })).toBeVisible();
  await expect(page.locator('a[href^="https://en.wikipedia.org/wiki/"]')).toHaveCount(1);
  await expect(page.getByText(/попадут в твой словарь/)).toBeVisible();
  await page.getByRole('button', { name: /К практике/ }).click();
  await expect(page.locator('section.exercise')).toBeVisible();
});

test('IT English: track page → lesson with work phrases → exercises', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Английский для IT' }).first().click();
  await expect(page.getByRole('heading', { level: 1, name: 'Английский для IT' })).toBeVisible();
  await expect(page.locator('section.level-block')).toHaveCount(4);
  await page.locator('#team').getByRole('link', { name: /Начать/ }).click();
  await expect(page).toHaveURL(/\/lesson\/it-team-u1-l1$/);
  await expect(page.getByRole('navigation', { name: 'Навигация' }).getByRole('link', { name: 'Английский для IT' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Готовые фразы для работы' })).toBeVisible();
  await page.getByRole('button', { name: /К практике/ }).click();
  await expect(page.locator('section.exercise')).toBeVisible();
});
