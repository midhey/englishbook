import { ICON_PATHS } from '../lib/iconPaths';

export function GoalRing({ value, goal }: { value: number; goal: number }) {
  const pct = Math.min(1, goal ? value / goal : 0);
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <svg className={`ring${pct >= 1 ? ' is-complete' : ''}`} viewBox="0 0 80 80" role="img" aria-label={`Дневная цель: ${value} из ${goal} XP`}>
      <circle cx="40" cy="40" r={r} className="ring__track" />
      <circle cx="40" cy="40" r={r} className="ring__fill" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} transform="rotate(-90 40 40)" />
      {pct >= 1 ? (
        <g
          transform="translate(22 22) scale(1.5)"
          className="ring__check"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          dangerouslySetInnerHTML={{ __html: ICON_PATHS.check }}
        />
      ) : (
        <text x="40" y="45" textAnchor="middle" className="ring__text">
          {Math.round(pct * 100)}%
        </text>
      )}
    </svg>
  );
}
