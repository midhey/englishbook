import { useEffect } from 'react';

const BASE = 'EnglishBook — бесплатный тренажёр английского';
const SITE = 'https://english.midhey.ru';

/** Заголовок вкладки и canonical для текущего маршрута SPA */
export function usePageTitle(title: string | null) {
  useEffect(() => {
    document.title = title ? `${title} · EnglishBook` : BASE;
    const link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (link) link.href = SITE + window.location.pathname;
  }, [title]);
}
