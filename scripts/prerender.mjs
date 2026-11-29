// После vite build: статические страницы справочника грамматики (/grammar/…), sitemap.xml и robots.txt.
// Контент читается прямо из content/*.ts (Node 22 убирает типы сам).
import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const SITE = 'https://english.midhey.ru';
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const LEVEL_NAMES = { A1: 'Beginner', A2: 'Elementary', B1: 'Intermediate', B2: 'Upper-Intermediate', C1: 'Advanced', C2: 'Proficiency' };

export const APP_ROUTES = ['/', '/test', '/course', '/it', '/vocab', '/tutor', '/about', '/privacy'];

const load = async rel => (await import(pathToFileURL(join(ROOT, rel)).href));
const { tutor } = await load('content/tutor.ts');
const { iconSvg } = await load('src/lib/iconPaths.ts');
const grammarDir = join(ROOT, 'content/grammar');
const articles = [];
for (const file of readdirSync(grammarDir).filter(f => f.endsWith('.ts'))) {
  articles.push((await load(`content/grammar/${file}`)).default);
}
articles.sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) || a.title.localeCompare(b.title, 'ru'));
const bySlug = new Map(articles.map(a => [a.slug, a]));

/* ---------- helpers ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const inline = s => esc(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
function rich(text) {
  return text
    .trim()
    .split(/\n\s*\n/)
    .map(block => {
      const lines = block.split('\n').map(l => l.trim());
      const isItem = l => /^[-•]\s/.test(l);
      const firstItem = lines.findIndex(isItem);
      if (firstItem >= 0 && lines.slice(firstItem).every(isItem)) {
        const head = firstItem > 0 ? `<p>${inline(lines.slice(0, firstItem).join(' '))}</p>` : '';
        return `${head}<ul>${lines.slice(firstItem).map(l => `<li>${inline(l.replace(/^[-•]\s/, ''))}</li>`).join('')}</ul>`;
      }
      return `<p>${inline(lines.join(' '))}</p>`;
    })
    .join('\n');
}

const htmlTemplate = readFileSync(join(DIST, 'index.html'), 'utf8');
const cssHref = htmlTemplate.match(/<link rel="stylesheet"[^>]*href="([^"]+)"/)?.[1] ?? '';
const themeScript = htmlTemplate.match(/<script>\s*\(function \(\) \{[\s\S]*?<\/script>/)?.[0] ?? '';

function page({ path, title, description, body, jsonLd }) {
  const url = `${SITE}${path}`;
  return `<!doctype html>
<html lang="ru">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<link rel="canonical" href="${url}" />
<meta name="theme-color" content="#213d32" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="manifest" href="/manifest.webmanifest" />
<meta property="og:type" content="article" />
<meta property="og:site_name" content="EnglishBook" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${SITE}/og.png" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="stylesheet" crossorigin href="${cssHref}" />
${themeScript}
${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>
<div class="shell">
<a class="skip-link" href="#main">К содержимому</a>
<header class="site-header">
  <div class="container site-header__row">
    <a href="/" class="logo"><span class="logo__mark" aria-hidden="true">V</span><span class="logo__text">EnglishBook</span></a>
    <nav class="site-nav" id="site-nav" aria-label="Основное меню">
      <a class="site-nav__link" href="/test">Тест уровня</a>
      <a class="site-nav__link" href="/course">Курс</a>
      <a class="site-nav__link" href="/it">IT English</a>
      <a class="site-nav__link" href="/vocab">Словарь</a>
      <a class="site-nav__link" href="/progress">Прогресс</a>
      <a class="site-nav__link active" href="/grammar/" aria-current="page">Грамматика</a>
    </nav>
    <div class="site-header__actions">
      <a href="/tutor" class="btn btn--small btn--accent site-header__cta"><span class="only-wide">${esc(tutor.nav.button)}</span><span class="only-narrow">${esc(tutor.nav.buttonShort)}</span></a>
      <button type="button" class="icon-btn menu-btn" aria-expanded="false" aria-controls="site-nav" aria-label="Открыть меню" onclick="var n=document.getElementById('site-nav');var o=n.classList.toggle('is-open');this.setAttribute('aria-expanded',o);this.setAttribute('aria-label',o?'Закрыть меню':'Открыть меню');">${iconSvg('menu', 'icon--menu')}${iconSvg('close', 'icon--close')}</button>
    </div>
  </div>
</header>
<main id="main" class="main">
${body}
</main>
<footer class="site-footer">
  <div class="container site-footer__row">
    <p class="site-footer__sign">${esc(tutor.signature)} ${iconSvg('heart', 'icon--heart')}</p>
    <nav aria-label="Служебные ссылки" class="site-footer__links">
      <a href="/about">О проекте</a><a href="/privacy">Конфиденциальность</a><a href="/grammar/">Справочник грамматики</a><a href="${esc(tutor.landingUrl)}" target="_blank" rel="noopener">${esc(tutor.brand)}</a>
    </nav>
  </div>
</footer>
</div>
<script>if('serviceWorker' in navigator){addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){})})}</script>
</body>
</html>
`;
}

function tutorBlock(article) {
  const url = new URL(tutor.signupUrl);
  url.searchParams.set('topic', article.title.split(':')[0]);
  url.searchParams.set('from', 'englishbook-grammar');
  return `<aside class="offer" aria-label="Занятия с преподавателем">
  <p class="offer__eyebrow"><span class="hand">Hi, I'm Lera ${iconSvg('heart', 'icon--heart')}</span></p>
  <h2 class="offer__title">${esc(tutor.offers.grammarFooter.title)}</h2>
  <p class="offer__text">${esc(tutor.offers.grammarFooter.text)}</p>
  <div class="offer__actions">
    <a class="btn btn--accent" href="${esc(url.toString())}" target="_blank" rel="noopener">${esc(tutor.cta.primary)} →</a>
    <a class="btn btn--ghost" href="${esc(tutor.telegramUrl)}" target="_blank" rel="noopener">${esc(tutor.cta.telegram)} ↗</a>
  </div>
  <p class="offer__note">${esc(tutor.trial.title)}: ${esc(tutor.trial.details)}</p>
</aside>`;
}

function quizBlock(article) {
  const items = article.quiz
    .map(
      q => `<li class="quiz__item" data-answer="${q.answer}">
  <p class="ex-prompt" lang="en">${esc(q.prompt).replace('___', '<span class="gap-mark">_____</span>')}</p>
  <div class="options">${q.options.map((o, j) => `<button type="button" class="option" data-i="${j}"><span class="option__key" aria-hidden="true">${j + 1}</span><span lang="en">${esc(o)}</span></button>`).join('')}</div>
  <p class="quiz__explain small" hidden>${esc(q.explanation)}</p>
</li>`,
    )
    .join('\n');
  return `<section class="card quiz" aria-labelledby="quiz-title">
  <h2 id="quiz-title" class="card__title">Мини-тренажёр</h2>
  <p class="muted small">Выбери вариант — ответ проверится сразу.</p>
  <ol class="quiz__list">${items}</ol>
  <p class="quiz__score" role="status" aria-live="polite"></p>
</section>
<script>
(function(){var list=document.querySelectorAll('.quiz__item'),done=0,ok=0;list.forEach(function(item){var a=+item.dataset.answer;item.querySelectorAll('.option').forEach(function(btn){btn.addEventListener('click',function(){if(item.dataset.done)return;item.dataset.done='1';done++;var i=+btn.dataset.i;if(i===a)ok++;item.querySelectorAll('.option').forEach(function(b){b.disabled=true;if(+b.dataset.i===a)b.classList.add('is-correct');else if(b===btn)b.classList.add('is-wrong')});item.querySelector('.quiz__explain').hidden=false;if(done===list.length){document.querySelector('.quiz__score').textContent='Результат: '+ok+' из '+list.length+'. '+(ok===list.length?'Тема усвоена.':'Закрепи тему в уроках курса.')}})})})})();
</script>`;
}

function articlePage(a) {
  const sections = a.sections
    .map(
      s => `<section class="g-section">
  <h2>${esc(s.heading)}</h2>
  ${rich(s.text)}
  ${s.formula?.length ? `<div class="formula" lang="en">${s.formula.map(f => `<code>${esc(f)}</code>`).join('')}</div>` : ''}
  ${s.examples?.length ? `<ul class="examples">${s.examples.map(([en, ru]) => `<li><span><span lang="en" class="examples__en">${esc(en)}</span><span class="muted small examples__ru">${esc(ru)}</span></span></li>`).join('')}</ul>` : ''}
</section>`,
    )
    .join('\n');
  const mistakes = `<section class="g-section"><h2>Типичные ошибки</h2><ul class="mistake-list">${a.mistakes
    .map(m => `<li><s lang="en">${esc(m.wrong)}</s> → <b lang="en">${esc(m.right)}</b><span class="small muted">${esc(m.note)}</span></li>`)
    .join('')}</ul></section>`;
  const related = a.related.filter(r => bySlug.has(r));
  const lessonsLink = `/course#${a.level.toLowerCase()}`;
  const body = `<article class="container page page--narrow grammar-article">
  <nav class="crumbs small" aria-label="Навигация"><a href="/grammar/">Справочник</a> › ${a.level}</nav>
  <p class="hand">Grammar · ${a.level}</p>
  <h1>${esc(a.title)}</h1>
  <div class="prose lead">${rich(a.intro)}</div>
  ${sections}
  ${mistakes}
  ${quizBlock(a)}
  <section class="card next-steps">
    <h2 class="card__title">Закрепить в приложении</h2>
    <p>Уроки курса ${a.level} с упражнениями на слух, письмо и произношение — бесплатно и без регистрации.</p>
    <p class="row"><a class="btn btn--accent" href="${lessonsLink}">Уроки ${a.level} →</a><a class="btn btn--ghost" href="/test">Узнать свой уровень</a></p>
  </section>
  ${related.length ? `<nav class="related" aria-label="Похожие темы"><h2>Похожие темы</h2><ul>${related.map(r => `<li><a href="/grammar/${r}/">${esc(bySlug.get(r).title)}</a></li>`).join('')}</ul></nav>` : ''}
  ${tutorBlock(a)}
</article>`;
  return page({
    path: `/grammar/${a.slug}/`,
    title: `${a.title} · EnglishBook`,
    description: a.description,
    body,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: a.title,
      description: a.description,
      inLanguage: 'ru',
      url: `${SITE}/grammar/${a.slug}/`,
      educationalLevel: `CEFR ${a.level}`,
      publisher: { '@type': 'Organization', name: 'EnglishBook' },
    },
  });
}

function indexPage() {
  const groups = LEVELS.map(level => {
    const list = articles.filter(a => a.level === level);
    if (!list.length) return '';
    return `<section class="level-block" id="${level.toLowerCase()}">
  <header class="level-block__head"><span class="level-chip">${level}</span><div class="level-block__title"><h2>${level} · ${LEVEL_NAMES[level]}</h2></div></header>
  <ul class="g-list">${list.map(a => `<li><a href="/grammar/${a.slug}/"><b>${esc(a.title)}</b><span class="small muted">${esc(a.description)}</span></a></li>`).join('')}</ul>
</section>`;
  }).join('\n');
  const body = `<div class="container page">
  <p class="hand">Rules, examples, practice</p>
  <h1>Справочник грамматики английского</h1>
  <p class="lead muted">${articles.length} тем от A1 до C2. В каждой статье — формула, примеры с переводом, типичные ошибки и мини-тренажёр.</p>
  ${groups}
</div>`;
  return page({
    path: '/grammar/',
    title: 'Грамматика английского языка: справочник с примерами · EnglishBook',
    description: 'Бесплатный справочник английской грамматики A1–C2: времена, артикли, условные предложения, пассив. Правила, примеры и тренажёр.',
    body,
  });
}

function write(rel, content) {
  const file = join(DIST, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
}

write('grammar/index.html', indexPage());
for (const a of articles) write(`grammar/${a.slug}/index.html`, articlePage(a));

const urls = [...APP_ROUTES, '/grammar/', ...articles.map(a => `/grammar/${a.slug}/`)];
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(u => `  <url><loc>${SITE}${u}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

/* ---------- Service worker: офлайн для оболочки и открытых страниц/уроков ---------- */
// Юниты курса и IT (чанки a1-u01-*.js, it-team-u01-*.js …) в предзагрузку не входят — их сотни килобайт; открытый урок кэшируется при первой загрузке.
const assets = readdirSync(join(DIST, 'assets'))
  .filter(f => /\.(js|css)$/.test(f) || /(latin|cyrillic)-(400|500|600|700)-normal-[^.]+\.woff2$/.test(f))
  .filter(f => !/-ext-/.test(f))
  .filter(f => !/^([abc][12]|it-[a-z]+)-u\d+-/.test(f))
  .map(f => `/assets/${f}`);
const precache = ['/', '/index.html', '/manifest.webmanifest', '/favicon.svg', '/icon-192.png', '/grammar/', ...assets];
const version = createHash('sha1').update(precache.join('|')).digest('hex').slice(0, 10);
write(
  'sw.js',
  `// Сгенерировано scripts/prerender.mjs
const CACHE = 'englishbook-${version}';
const PRECACHE = ${JSON.stringify(precache)};
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.startsWith('/assets/')) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    })));
    return;
  }
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(hit => hit || (url.pathname.startsWith('/grammar/') ? caches.match('/grammar/') : caches.match('/index.html')))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
`,
);
console.log(`prerender: sw.js (${precache.length} precached files, ${version})`);
console.log(`prerender: ${articles.length} grammar pages, sitemap (${urls.length} urls), robots.txt`);
