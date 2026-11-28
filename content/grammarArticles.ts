import type { GrammarArticle } from './schema';

/** Статьи справочника: content/grammar/<slug>.ts. В SPA не грузятся — из них при сборке делаются статические страницы. */
const modules = import.meta.glob<{ default: GrammarArticle }>('./grammar/*.ts', { eager: true });
const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const grammarArticles: GrammarArticle[] = Object.values(modules)
  .map(m => m.default)
  .sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level) || a.title.localeCompare(b.title));
