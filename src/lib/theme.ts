import { useEffect } from 'react';
import { setState, useAppState, type AppState } from './store';

export function applyTheme(theme: AppState['theme']): void {
  const dark = theme === 'dark' || (theme === 'system' && window.matchMedia?.('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
}

export function useTheme() {
  const theme = useAppState(s => s.theme);
  useEffect(() => {
    applyTheme(theme);
    if (theme !== 'system') return;
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    const onChange = () => applyTheme('system');
    mq?.addEventListener?.('change', onChange);
    return () => mq?.removeEventListener?.('change', onChange);
  }, [theme]);
  const cycle = () =>
    setState(s => ({ ...s, theme: s.theme === 'system' ? 'dark' : s.theme === 'dark' ? 'light' : 'system' }));
  return { theme, cycle };
}
