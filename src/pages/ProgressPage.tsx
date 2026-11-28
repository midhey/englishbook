import { Link } from 'react-router-dom';
import { courses } from '../../content';
import { addDays, dayKey } from '../lib/dates';
import { LEVEL_NAMES } from '../lib/labels';
import { ACHIEVEMENTS, levelProgress } from '../lib/progress';
import { liveStreak, todayXp } from '../lib/streak';
import { dueQueue } from '../lib/srs';
import { setState, useAppState } from '../lib/store';
import { usePageTitle } from '../lib/usePageTitle';
import { DataControls } from './StaticPages';
import { GoalRing } from '../components/GoalRing';
import { Icon } from '../components/Icon';

const GOALS = [10, 20, 30, 50];

export function ProgressPage() {
  usePageTitle('Мой прогресс');
  const state = useAppState(s => s);
  const today = dayKey();
  const streak = liveStreak(state, today);
  const xpToday = todayXp(state, today);
  const due = dueQueue(Object.values(state.vocab), today).length;
  const weeks = 12;
  const start = addDays(today, -(weeks * 7 - 1));
  const days = Array.from({ length: weeks * 7 }, (_, i) => addDays(start, i));
  const maxXp = Math.max(1, ...days.map(d => state.activity[d] ?? 0));

  return (
    <div className="container page">
      <p className="hand">Step by step</p>
      <h1>Мой прогресс</h1>

      <section className="today card" aria-labelledby="today-title">
        <GoalRing value={xpToday} goal={state.dailyGoal} />
        <div className="today__text">
          <h2 id="today-title" className="card__title">
            Сегодня: {xpToday} из {state.dailyGoal} XP
          </h2>
          <p className="muted">
            {xpToday >= state.dailyGoal ? 'Цель на сегодня выполнена. Всё, что сверху, — в запас.' : 'Урок даёт 10–30 XP, повторение слова — 1 XP.'}
          </p>
          <label className="small">
            Дневная цель:{' '}
            <select
              value={state.dailyGoal}
              onChange={e => {
                const goal = Number(e.target.value);
                setState(s => ({ ...s, dailyGoal: goal }));
              }}
            >
              {GOALS.map(g => (
                <option key={g} value={g}>
                  {g} XP
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <div className="vocab-stats vocab-stats--4">
        <div className="stat">
          <strong>{state.xp}</strong>
          <span>
            <Icon name="spark" /> XP всего
          </span>
        </div>
        <div className="stat">
          <strong>{streak}</strong>
          <span>
            <Icon name="flame" className="icon--flame" /> дней подряд
          </span>
        </div>
        <div className="stat">
          <strong>{state.streak.best}</strong>
          <span>лучшая серия</span>
        </div>
        <div className="stat">
          <strong>{due}</strong>
          <span>
            <Link to="/vocab">слов к повтору</Link>
          </span>
        </div>
      </div>

      <section aria-labelledby="activity-title">
        <h2 id="activity-title">Активность за {weeks} недель</h2>
        <div className="heatmap" role="img" aria-label={`Дней с занятиями за ${weeks} недель: ${days.filter(d => state.activity[d]).length}`}>
          {days.map(d => {
            const xp = state.activity[d] ?? 0;
            const level = xp ? Math.min(4, Math.ceil((xp / maxXp) * 4)) : 0;
            return <span key={d} className={`heatmap__cell heatmap__cell--${level}`} title={`${d}: ${xp} XP`} />;
          })}
        </div>
      </section>

      <section aria-labelledby="levels-title">
        <h2 id="levels-title">Карта уровней</h2>
        <ol className="level-map">
          {courses.map(course => {
            const p = levelProgress(state, course.level);
            const done = Boolean(state.levelsDone[course.level]);
            const isMine = state.placement?.level === course.level;
            return (
              <li key={course.level} className={`level-map__item${done ? ' is-done' : ''}${isMine ? ' is-mine' : ''}`}>
                <span className="level-chip">{course.level}</span>
                <div className="level-map__body">
                  <Link to={`/course#${course.level.toLowerCase()}`}>
                    <b>{LEVEL_NAMES[course.level]}</b>
                  </Link>
                  {isMine && <span className="small muted"> · уровень по тесту</span>}
                  <div className="meter" aria-hidden="true">
                    <span style={{ width: `${p.total ? (p.done / p.total) * 100 : 0}%` }} />
                  </div>
                  <span className="small muted">
                    {p.done} из {p.total} уроков
                  </span>
                </div>
                {done && (
                  <Link className="btn btn--small btn--ghost" to={`/certificate/${course.level.toLowerCase()}`}>
                    <Icon name="medal" /> Сертификат
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="ach-title">
        <h2 id="ach-title">Достижения</h2>
        <ul className="achievements">
          {ACHIEVEMENTS.map(a => {
            const got = state.achievements[a.id];
            return (
              <li key={a.id} className={`achievement${got ? ' is-unlocked' : ''}`}>
                <span className="achievement__icon" aria-hidden="true">
                  <Icon name={got ? a.icon : 'lock'} />
                </span>
                <span>
                  <b>{a.title}</b>
                  <span className="small muted achievement__desc">{a.description}</span>
                </span>
                <span className="visually-hidden">{got ? 'получено' : 'ещё не получено'}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <DataControls />
    </div>
  );
}
