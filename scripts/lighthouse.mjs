// Замер Lighthouse (мобильный профиль) по ключевым страницам: `node scripts/lighthouse.mjs [baseUrl]`.
// Нужен установленный Chrome или Edge (CHROME_PATH, по умолчанию — Edge на Windows).
import * as chromeLauncher from 'chrome-launcher';
import lighthouse from 'lighthouse';

const base = process.argv[2] ?? 'https://english.midhey.ru';
const pages = ['/', '/test', '/course', '/grammar/', '/grammar/present-perfect/'];
const chromePath = process.env.CHROME_PATH ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';

const chrome = await chromeLauncher.launch({ chromePath, chromeFlags: ['--headless=new'] });
let failed = false;
for (const path of pages) {
  const result = await lighthouse(base + path, { port: chrome.port, output: 'json', logLevel: 'error' });
  const cats = result.lhr.categories;
  const scores = Object.values(cats).map(c => `${c.id}:${Math.round(c.score * 100)}`);
  if (Object.values(cats).some(c => c.score < 0.9)) {
    failed = true;
    const audits = Object.values(result.lhr.audits)
      .filter(a => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== 'informative' && a.scoreDisplayMode !== 'notApplicable')
      .map(a => `    - ${a.id}: ${a.title} (${a.displayValue ?? a.score})`)
      .slice(0, 12);
    console.log(`${path}  ${scores.join(' ')}\n${audits.join('\n')}`);
  } else {
    console.log(`${path}  ${scores.join(' ')}`);
  }
}
chrome.kill();
process.exitCode = failed ? 1 : 0;
