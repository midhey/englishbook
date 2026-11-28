import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { courses } from '../../content';
import type { LevelOutline } from '../../content/schema';
import { levelProgress, PASS_SCORE } from '../lib/progress';
import { useAppState } from '../lib/store';
import { LEVEL_NAMES } from '../lib/labels';
import { nextLessonFor } from '../lib/course';
import { usePageTitle } from '../lib/usePageTitle';
import { Icon } from '../components/Icon';

const lessonCount = (course: LevelOutline) => course.units.reduce((n, u) => n + u.lessons.length, 0);

export function CoursePage() {
  usePageTitle('Курс английского A1–C2');
  const state = useAppState(s => s);
  const location = useLocation();
  const recommended = state.placement?.level;

  useEffect(() => {
    if (!location.hash) return;
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ block: 'start' });
  }, [location.hash]);

  return (
    <div className="container page">
      <p className="hand">Unit by unit</p>
      <h1>Курс по уровням</h1>
      <p className="lead muted">
        {courses.length} уровней, {courses.reduce((n, c) => n + c.units.length, 0)} юнитов, {courses.reduce((n, c) => n + lessonCount(c), 0)} уроков. Каждый урок — объяснение,
        диалог, слова с транскрипцией и 10–16 упражнений на грамматику, слух, письмо и произношение. Слова из уроков сами попадают в словарь.
        {!recommended && (
          <>
            {' '}
            Не знаешь, с чего начать? <Link to="/test">Пройди тест уровня</Link>.
          </>
        )}
      </p>
      {courses.map(course => {
        const progress = levelProgress(state, course.level);
        const next = nextLessonFor(state, course.level);
        const done = Boolean(state.levelsDone[course.level]);
        return (
          <section key={course.level} id={course.level.toLowerCase()} className={`level-block${recommended === course.level ? ' is-recommended' : ''}`} aria-labelledby={`lvl-${course.level}`}>
            <header className="level-block__head">
              <span className="level-chip">{course.level}</span>
              <div className="level-block__title">
                <h2 id={`lvl-${course.level}`}>
                  {course.title} <span className="muted small">· {LEVEL_NAMES[course.level]}</span>
                </h2>
                <p className="muted">{course.description}</p>
              </div>
            </header>
            {recommended === course.level && <p className="badge-note">Твой уровень по тесту</p>}
            <div className="level-block__progress">
              <div className="meter" role="progressbar" aria-valuemin={0} aria-valuemax={progress.total} aria-valuenow={progress.done} aria-label={`Пройдено уроков ${course.level}`}>
                <span style={{ width: `${progress.total ? (progress.done / progress.total) * 100 : 0}%` }} />
              </div>
              <span className="small muted">
                {progress.done} / {progress.total}
              </span>
              {next && !done && (
                <Link className="btn btn--small btn--accent" to={`/lesson/${next.id}`}>
                  {progress.done ? 'Продолжить' : 'Начать'} →
                </Link>
              )}
              {done && (
                <Link className="btn btn--small btn--ghost" to={`/certificate/${course.level.toLowerCase()}`}>
                  <Icon name="medal" /> Сертификат
                </Link>
              )}
            </div>
            <details className="level-units" open={recommended === course.level || location.hash === `#${course.level.toLowerCase()}` || (!recommended && course.level === 'A1')}>
              <summary>
                Юниты и уроки: {course.units.length} юнитов, {lessonCount(course)} уроков
              </summary>
            <ol className="units">
              {course.units.map(unit => (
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
