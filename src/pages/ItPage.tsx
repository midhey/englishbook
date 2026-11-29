import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { itTracks } from '../../content';
import { Icon } from '../components/Icon';
import { trackProgress } from '../lib/course';
import { PASS_SCORE } from '../lib/progress';
import { useAppState } from '../lib/store';
import { usePageTitle } from '../lib/usePageTitle';

const lessonTotal = itTracks.reduce((n, t) => n + t.units.reduce((m, u) => m + u.lessons.length, 0), 0);
const unitTotal = itTracks.reduce((n, t) => n + t.units.length, 0);

/** Раздел «Английский для IT»: треки → юниты → уроки. Уроки открываются тем же плеером, что и курс. */
export function ItPage() {
  usePageTitle('Английский для IT');
  const state = useAppState(s => s);
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ block: 'start' });
  }, [location.hash]);

  return (
    <div className="container page">
      <p className="hand">git commit -m &quot;learn English&quot;</p>
      <h1>Английский для IT</h1>
      <p className="lead muted">
        {itTracks.length} трека, {unitTotal} юнитов, {lessonTotal} уроков для разработчиков, тестировщиков, аналитиков и всех, кто работает в
        IT. Дейли, код-ревью, баг-репорты, документация, созвоны и собеседования: в каждом уроке рабочая ситуация, диалог с озвучкой,
        готовые фразы, слова с транскрипцией и 10–16 упражнений.
      </p>
      <p className="muted small">
        Треки можно проходить в любом порядке. Рядом с каждым — уровень, с которого будет комфортно; если не знаешь свой,{' '}
        <Link to="/test">пройди тест уровня</Link>, а грамматику подтяни в <Link to="/course">основном курсе</Link>.
      </p>
      <nav aria-label="Треки" className="it-tracks">
        <ol>
          {itTracks.map((track, i) => (
            <li key={track.id}>
              <a href={`#${track.id}`}>
                <span className="it-tracks__num">{String(i + 1).padStart(2, '0')}</span> {track.title}
                <span className="muted small"> · {track.levelLabel}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      {itTracks.map((track, i) => {
        const progress = trackProgress(state, track);
        return (
          <section key={track.id} id={track.id} className="level-block" aria-labelledby={`track-${track.id}`}>
            <header className="level-block__head">
              <span className="level-chip" aria-hidden="true">
                {i + 1}
              </span>
              <div className="level-block__title">
                <h2 id={`track-${track.id}`}>
                  {track.title} <span className="muted small">· уровень {track.levelLabel}</span>
                </h2>
                <p className="muted">{track.description}</p>
              </div>
            </header>
            <div className="level-block__progress">
              <div className="meter" role="progressbar" aria-valuemin={0} aria-valuemax={progress.total} aria-valuenow={progress.done} aria-label={`Пройдено уроков: ${track.title}`}>
                <span style={{ width: `${progress.total ? (progress.done / progress.total) * 100 : 0}%` }} />
              </div>
              <span className="small muted">
                {progress.done} / {progress.total}
              </span>
              {progress.next ? (
                <Link className="btn btn--small btn--accent" to={`/lesson/${progress.next.id}`}>
                  {progress.done ? 'Продолжить' : 'Начать'} →
                </Link>
              ) : (
                progress.total > 0 && (
                  <span className="small">
                    <Icon name="check" /> Трек пройден
                  </span>
                )
              )}
            </div>
            <details className="level-units" open={i === 0 || location.hash === `#${track.id}`}>
              <summary>
                Юниты и уроки: {track.units.length} юнита, {track.units.reduce((n, u) => n + u.lessons.length, 0)} уроков
              </summary>
              <ol className="units">
                {track.units.map(unit => (
                  <li key={unit.id} className="unit">
                    <h3 className="unit__title">{unit.title}</h3>
                    <p className="small muted">{unit.description}</p>
                    <ol className="lessons">
                      {unit.lessons.map(lesson => {
                        const result = state.lessons[lesson.id];
                        const passed = (result?.score ?? -1) >= PASS_SCORE;
                        return (
                          <li key={lesson.id}>
                            <Link to={`/lesson/${lesson.id}`} className={`lesson-link${passed ? ' is-done' : ''}`}>
                              <span className="lesson-link__mark" aria-hidden="true">
                                <Icon name={passed ? 'check' : result ? 'half' : 'circle'} />
                              </span>
                              <span>
                                {lesson.title}
                                <span className="small muted"> · {lesson.topic}</span>
                              </span>
                              {result && <span className="small muted lesson-link__score">{Math.round(result.score * 100)}%</span>}
                              <span className="visually-hidden">{passed ? '(пройден)' : result ? '(стоит повторить)' : ''}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ol>
                  </li>
                ))}
              </ol>
            </details>
          </section>
        );
      })}
    </div>
  );
}
