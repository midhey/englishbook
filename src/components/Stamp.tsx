/**
 * Чернильный штамп, как у учителя в тетради: ставится за проверенное упражнение и на итог урока.
 * Цвет — через CSS-переменные (--color-success / --color-pencil), поэтому работает в обеих темах.
 */
export function Stamp({ text, tone, label }: { text: string; tone: 'ok' | 'miss' | 'score'; label?: string }) {
  const long = text.length > 4;
  return (
    <svg
      className={`stamp stamp--${tone}`}
      viewBox="0 0 100 100"
      focusable="false"
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="3.5" />
      <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="1.25" strokeDasharray="2.5 3" />
      <text x="50" y={long ? 56 : 60} textAnchor="middle" fill="currentColor" className="stamp__text"
        fontSize={long ? 21 : 28}
        {...(long ? { textLength: 68, lengthAdjust: 'spacingAndGlyphs' } : {})}
      >
        {text}
      </text>
    </svg>
  );
}
