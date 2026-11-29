import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { tutor } from '../../content/tutor';
import { ExerciseView } from '../components/exercises/Exercises';
import { EXERCISE_TITLES } from '../lib/labels';
import { ListenButton } from '../components/ListenButton';
import { RichText } from '../components/RichText';
import { TutorOffer } from '../components/TutorOffer';
import { loadUnit } from '../../content';
import type { Lesson } from '../../content/schema';
import { DialogueView } from '../components/DialogueView';
import { Icon } from '../components/Icon';
import { Stamp } from '../components/Stamp';
import { completeLesson, findLesson, registerAttempt, resetTopic, type LessonCompletion, type LessonRef } from '../lib/course';
import { dayKey } from '../lib/dates';
import { fillTemplate } from '../lib/offers';
import { nextLevel } from '../lib/placementResult';
import { getState, setState } from '../lib/store';
import { track } from '../lib/track';
import { usePageTitle } from '../lib/usePageTitle';
import { NotFound } from './StaticPages';

type Step = { name: 'theory' } | { name: 'exercise'; index: number } | { name: 'summary'; completion: LessonCompletion; correct: number };

export function LessonPage() {
  const { id = '' } = useParams();
  const ref = findLesson(id);
  usePageTitle(ref ? `${ref.lesson.title} — ${ref.track ? 'английский для IT' : `урок ${ref.course.level}`}` : 'Урок не найден');
  if (!ref) return <NotFound />;
  return <LessonLoader key={id} lessonRef={ref} />;
}

/** Полный юнит (упражнения, словарь, диалоги) — отдельный чанк, грузим при открытии урока */
function LessonLoader({ lessonRef }: { lessonRef: LessonRef }) {
  const [state, setLoad] = useState<{ lesson: Lesson } | { error: true } | null>(null);
  useEffect(() => {
    let alive = true;
    loadUnit(lessonRef.unit.file)
      .then(unit => {
        const lesson = unit.lessons.find(l => l.id === lessonRef.lesson.id);
        if (alive) setLoad(lesson ? { lesson } : { error: true });
      })
      .catch(() => alive && setLoad({ error: true }));
    return () => {
      alive = false;
    };
  }, [lessonRef]);
  if (!state)
    return (
      <div className="container page" aria-busy="true">
        <p className="muted">Загрузка урока…</p>
      </div>
    );
  if ('error' in state)
    return (
      <div className="container page page--narrow">
        <h1>Урок не загрузился</h1>
        <p className="muted">Похоже, пропало соединение. Проверь интернет и обнови страницу.</p>
        <p>
          <Link className="btn btn--ghost" to={lessonRef.track ? '/it' : '/course'}>
            {lessonRef.track ? 'К разделу IT' : 'К курсу'}
          </Link>
        </p>
      </div>
    );
  return <LessonRunner lessonRef={lessonRef} lesson={state.lesson} />;
}

function LessonRunner({ lessonRef, lesson }: { lessonRef: LessonRef; lesson: Lesson }) {
  const { unit, course, track: itTrack, next } = lessonRef;
  const [step, setStep] = useState<Step>({ name: 'theory' });
  const [checked, setChecked] = useState(false);
  const [lastCorrect, setLastCorrect] = useState(false);
  const [struggleTopic, setStruggleTopic] = useState<string | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const total = lesson.exercises.length;

  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  const onChecked = (correct: boolean) => {
      if (step.name !== 'exercise') return;
      const exercise = lesson.exercises[step.index]!;
      const index = step.index;
      setResults(r => {
        const next = [...r];
        next[index] = correct;
        return next;
      });
      setChecked(true);
      setLastCorrect(correct);
      const topic = exercise.topic ?? lesson.topic;
      const { state, struggling } = registerAttempt(getState(), topic, correct);
      setState(() => (struggling ? resetTopic(state, topic) : state));
      if (struggling) setStruggleTopic(topic);
  };

  const goNext = () => {
    if (step.name === 'theory') {
      setStep({ name: 'exercise', index: 0 });
      return;
    }
    if (step.name !== 'exercise') return;
    setChecked(false);
    setStruggleTopic(null);
    if (step.index + 1 < total) {
      setStep({ name: 'exercise', index: step.index + 1 });
      return;
    }
    const correct = results.filter(Boolean).length;
    const completion = completeLesson(getState(), lesson, correct, total, dayKey());
    setState(() => completion.state);
    track({ name: 'lesson_done', lesson: lesson.id });
    setStep({ name: 'summary', completion, correct });
  };

  const crumbs = (
    <nav className="crumbs small" aria-label="Навигация">
      {itTrack ? (
        <>
          <Link to="/it">Английский для IT</Link> › <Link to={`/it#${itTrack.id}`}>{itTrack.title}</Link> › <span>{unit.title}</span>
        </>
      ) : (
        <>
          <Link to="/course">Курс</Link> › <Link to={`/course#${course.level.toLowerCase()}`}>{course.level}</Link> › <span>{unit.title}</span>
        </>
      )}
    </nav>
  );

  if (step.name === 'theory') {
    return (
      <div className="container page page--narrow">
        {crumbs}
        <p className="hand">{lesson.topic}</p>
        <h1 tabIndex={-1} ref={headingRef} className="focus-heading">
          {lesson.title}
        </h1>
        <div className="prose theory">
          <RichText text={lesson.theory} />
        </div>
        <h2>Примеры</h2>
        <ul className="examples">
          {lesson.examples.map(([en, ru]) => (
            <li key={en}>
              <ListenButton text={en} compact slow={false} />
              <span>
                <span lang="en" className="examples__en">
                  {en}
                </span>
                <span className="muted small examples__ru">{ru}</span>
              </span>
            </li>
          ))}
        </ul>
        {lesson.phrases && lesson.phrases.length > 0 && (
          <>
            <h2>{itTrack ? 'Готовые фразы для работы' : 'Фразы в духе фильма'}</h2>
            <ul className="examples">
              {lesson.phrases.map(([en, ru]) => (
                <li key={en}>
                  <ListenButton text={en} compact slow={false} />
                  <span>
                    <span lang="en" className="examples__en">
                      {en}
                    </span>
                    <span className="muted small examples__ru">{ru}</span>
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
        {lesson.dialogue && <DialogueView dialogue={lesson.dialogue} />}
        {lesson.vocab.length > 0 && (
          <details className="card vocab-preview" open>
            <summary>Слова урока ({lesson.vocab.length}) — попадут в твой словарь</summary>
            <ul className="vocab-list">
              {lesson.vocab.map(v => (
                <li key={v.word}>
                  <ListenButton text={v.word} compact slow={false} />
                  <span>
                    <b lang="en">{v.word}</b>
                    {v.ipa && <span className="ipa muted small"> {v.ipa}</span>} — {v.translation}
                    {v.example && (
                      <span className="small muted vocab-list__example" lang="en">
                        {v.example}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </details>
        )}
        {lesson.grammarRef && (
          <p className="small">
            Подробнее о теме — в справочнике: <a href={`/grammar/${lesson.grammarRef}/`}>статья с примерами и тренажёром</a>.
          </p>
        )}
        {lesson.sources && lesson.sources.length > 0 && (
          <p className="small muted">
            Источник фактов о фильме:{' '}
            {lesson.sources.map((s, i) => (
              <span key={s.url}>
                {i > 0 && '; '}
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.title}
                </a>
                {s.license && ` (${s.license})`}
              </span>
            ))}
            . Диалоги, тексты и фразы урока написаны для курса, это не цитаты из фильма.
          </p>
        )}
        <p className="row">
          <button type="button" className="btn btn--accent btn--large" onClick={goNext}>
            К практике ({total}) →
          </button>
        </p>
      </div>
    );
  }

  if (step.name === 'exercise') {
    const exercise = lesson.exercises[step.index]!;
    return (
      <div className="container page page--narrow">
        {crumbs}
        <ol className="cells" aria-hidden="true">
          {lesson.exercises.map((ex, i) => {
            const r = results[i];
            const state = r === true ? ' is-ok' : r === false ? ' is-miss' : i === step.index ? ' is-current' : '';
            return (
              <li key={ex.id} className={`cells__cell${state}`}>
                {r === true && <Icon name="check" />}
                {r === false && <Icon name="close" />}
              </li>
            );
          })}
        </ol>
        <p className="muted small">
          Упражнение {step.index + 1} из {total}
        </p>
        <section className="card sheet stack exercise" aria-labelledby="ex-title">
          <h1 id="ex-title" className="question__title focus-heading" tabIndex={-1} ref={headingRef}>
            {EXERCISE_TITLES[exercise.type]}
          </h1>
          <ExerciseView key={exercise.id} exercise={exercise} onChecked={onChecked} checked={checked} />
          {checked && (
            <div className="row">
              <button type="button" className="btn btn--accent" onClick={goNext} autoFocus>
                {step.index + 1 < total ? 'Дальше →' : 'Завершить урок →'}
              </button>
            </div>
          )}
        </section>
        {checked && !lastCorrect && struggleTopic && (
          <TutorOffer
            kind="struggle"
            limited
            dismissible
            variant="inline"
            title={fillTemplate(tutor.offers.struggle.title, { topic: struggleTopic })}
            text={tutor.offers.struggle.text}
            context={{ place: 'struggle', topic: struggleTopic, level: course.level }}
          />
        )}
        {checked && exercise.type === 'speak' && (
          <TutorOffer
            kind="speaking"
            limited
            dismissible
            variant="inline"
            title={tutor.offers.speaking.title}
            text={tutor.offers.speaking.text}
            context={{ place: 'speaking', level: course.level }}
          />
        )}
      </div>
    );
  }

  const { completion, correct } = step;
  const percent = Math.round((correct / total) * 100);
  const levelDone = completion.newlyDoneLevels[0];
  return (
    <div className="container page page--narrow">
      {crumbs}
      <div className="summary-head">
        <div>
          <p className="hand">{percent === 100 ? 'No mistakes' : percent >= 70 ? 'Well done' : 'One more time?'}</p>
          <h1 tabIndex={-1} ref={headingRef} className="focus-heading">
            Урок пройден: {percent}%
          </h1>
        </div>
        <Stamp text={`${percent}%`} tone={percent >= 60 ? 'score' : 'miss'} />
      </div>
      <ul className="stats-row">
        <li>
          <Icon name="spark" /> <strong>+{completion.xp}</strong> XP
        </li>
        <li>
          <Icon name="check" />{' '}
          <strong>
            {correct}/{total}
          </strong>{' '}
          верно
        </li>
        <li>
          <Icon name="cards" /> <strong>+{completion.newWords}</strong> слов в словарь
        </li>
      </ul>
      {percent < 60 && (
        <p className="muted">Урок засчитывается в прогресс {itTrack ? 'трека' : 'уровня'} от 60%. Перечитай объяснение и пройди упражнения ещё раз.</p>
      )}
      <section className="card">
        <h2 className="card__title">Что запомнить</h2>
        <ul className="checklist">
          {lesson.summary.map(s => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>
      {completion.unlocked.length > 0 && (
        <p className="achievement-toast" role="status">
          Новое достижение:{' '}
          {completion.unlocked.map((a, i) => (
            <span key={a.id} className="achievement-toast__item">
              {i > 0 && ', '}
              <Icon name={a.icon} /> {a.title}
            </span>
          ))}
        </p>
      )}
      {levelDone && (
        <>
          <TutorOffer
            kind="levelDone"
            title={fillTemplate(tutor.offers.levelDone.title, { level: levelDone })}
            text={fillTemplate(tutor.offers.levelDone.text, { level: levelDone, next: nextLevel(levelDone) ?? 'C2+' })}
            context={{ place: 'level-done', level: levelDone }}
          />
          <p>
            <Link className="btn btn--ghost" to={`/certificate/${levelDone.toLowerCase()}`}>
              <Icon name="medal" /> Получить сертификат {levelDone}
            </Link>
          </p>
        </>
      )}
      <div className="row">
        {next ? (
          <Link className="btn btn--accent btn--large" to={`/lesson/${next.id}`}>
            Следующий урок →
          </Link>
        ) : (
          <Link className="btn btn--accent" to={itTrack ? '/it' : '/course'}>
            {itTrack ? 'К разделу IT' : 'К курсу'}
          </Link>
        )}
        <Link className="btn btn--ghost" to="/vocab">
          Повторить слова
        </Link>
        <button
          type="button"
          className="btn btn--link"
          onClick={() => {
            setResults([]);
            setStep({ name: 'theory' });
          }}
        >
          Пройти ещё раз
        </button>
      </div>
    </div>
  );
}
