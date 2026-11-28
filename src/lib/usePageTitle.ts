import { useEffect } from 'react';

const BASE = 'EnglishBook — бесплатный тренажёр английского';

export function usePageTitle(title: string | null) {
  useEffect(() => {
    document.title = title ? `${title} · EnglishBook` : BASE;
  }, [title]);
}
