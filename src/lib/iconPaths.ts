/**
 * Собственный набор иконок EnglishBook: сетка 24×24, обводка без заливки, толщина — CSS-переменная --icon-stroke,
 * цвет — currentColor. Внутренняя разметка SVG хранится строками, чтобы тот же набор использовал
 * scripts/prerender.mjs (статические страницы справочника). Эмодзи в интерфейсе не используем.
 */
export const ICON_PATHS = {
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  close: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  sun: '<circle cx="12" cy="12" r="3.75"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
  moon: '<path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z"/>',
  contrast: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor"/>',
  play: '<path d="M8.5 5.75v12.5L18.5 12z"/>',
  speaker: '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M15.5 9.2a4 4 0 0 1 0 5.6M18 6.8a7.5 7.5 0 0 1 0 10.4"/>',
  slow: '<path d="M4 16h11.5"/><path d="M5.5 16a5 5 0 0 1 10 0"/><path d="M15.5 14h2.5a2 2 0 0 0 0-4h-1.5"/><path d="M8.5 13l2-2 2 2M7.5 16v2.5M13.5 16v2.5"/>',
  mic: '<rect x="9" y="3.5" width="6" height="10.5" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V20.5M9 20.5h6"/>',
  flame: '<path d="M12 3.5c.4 3.2 4.5 5.2 4.5 9.8a4.5 4.5 0 0 1-9 0c0-2 .9-3.4 2-4.4.2 1.5.9 2.4 1.9 2.9 0-3-1-5.4.6-8.3z"/>',
  spark: '<path d="M12 3.5l1.9 5.6 5.6 1.9-5.6 1.9-1.9 5.6-1.9-5.6-5.6-1.9 5.6-1.9z"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  steps: '<path d="M3.5 19.5h5v-4.5h5v-4.5h5V6h2"/>',
  books: '<path d="M4.5 5h4v14.5h-4zM9.5 5h4v14.5h-4zM15 6.3l3.5-.9 3 13.6-3.5.9z"/><path d="M4.5 8h4M9.5 16.5h4"/>',
  seal: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.2l2.4 2.4 4.6-4.8"/>',
  calendar: '<rect x="4" y="5.5" width="16" height="14.5" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M9 14.8l2 2 4-4"/>',
  cards: '<rect x="3.5" y="8" width="13" height="11" rx="1.5"/><path d="M7.5 8V6a1.5 1.5 0 0 1 1.5-1.5h10A1.5 1.5 0 0 1 20.5 6v8a1.5 1.5 0 0 1-1.5 1.5h-2.5M6.5 12h7M6.5 15h4.5"/>',
  repeat: '<path d="M4.5 11V9.5a3 3 0 0 1 3-3h11M16 4l2.5 2.5L16 9M19.5 13v1.5a3 3 0 0 1-3 3h-11M8 20l-2.5-2.5L8 15"/>',
  medal: '<path d="M8.5 3.5l2.5 6M15.5 3.5L13 9.5"/><circle cx="12" cy="15" r="5.5"/><path d="M11 13.6l1.3-.9v5"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  heart: '<path d="M12 19.5s-7-4.3-7-9.3A3.7 3.7 0 0 1 12 8a3.7 3.7 0 0 1 7 2.2c0 5-7 9.3-7 9.3z"/>',
  half: '<circle cx="12" cy="12" r="7"/><path d="M12 5a7 7 0 0 1 0 14z" fill="currentColor"/>',
  circle: '<circle cx="12" cy="12" r="7"/>',
  bulb: '<path d="M9.5 17.5h5M10.5 20.5h3"/><path d="M12 3.5a5.8 5.8 0 0 0-3.4 10.5c.6.5.9 1.1.9 1.9v.1h5v-.1c0-.8.3-1.4.9-1.9A5.8 5.8 0 0 0 12 3.5z"/>',
} as const;

export type IconName = keyof typeof ICON_PATHS;

/** Готовая SVG-строка — для статических страниц (prerender). */
export function iconSvg(name: IconName, className = ''): string {
  return `<svg class="icon${className ? ` ${className}` : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICON_PATHS[name]}</svg>`;
}
