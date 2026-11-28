import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { placementQuestions } from '../../content/placementBank';
import type { PlacementQuestion } from '../../content/schema';
import { ListenButton } from '../components/ListenButton';
import { PlacementResultView } from '../components/PlacementResultView';
import { dayKey } from '../lib/dates';
import { finalResult, nextQuestion, PLACEMENT, type PlacementOutcome, type Response } from '../lib/placement';
import { addXp, unlockAchievements, XP } from '../lib/progress';
import { setState, useAppState, type AppState } from '../lib/store';
import { SKILL_LABELS } from '../lib/labels';
import { track } from '../lib/track';
import { usePageTitle } from '../lib/usePageTitle';
import { RichText } from '../components/RichText';

type Phase = { name: 'intro' } | { name: 'question' } | { name: 'result'; outcome: PlacementOutcome };

export function PlacementTest() {
  usePageTitle('Тест уровня английского');
  const previous = useAppState(s => s.placement);
  const [phase, setPhase] = useState<Phase>({ name: 'intro' });
  const [responses, setResponses] = useState<Response[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [current, setCurrent] = useState<PlacementQuestion | null>(null);

  const start = () => {
    setResponses([]);
    setAnswers({});
    setCurrent(nextQuestion(placementQuestions, []));
    setPhase({ name: 'question' });
  };

  const answer = (choice: number | null) => {
    if (!current) return;
    const correct = choice === current.answer;
    const next = [...responses, { id: current.id, level: current.level, skill: current.skill, correct }];
    setResponses(next);
    setAnswers(a => ({ ...a, [current.id]: choice ?? -1 }));
    const q = nextQuestion(placementQuestions, next);
    if (q) {
      setCurrent(q);
      return;
    }
    const outcome = finalResult(next);
    const today = dayKey();
    setState(s => {
      let st: AppState = { ...s, placement: { level: outcome.level, skills: outcome.skills, takenAt: today } };
      st = addXp(st, XP.placementDone, today);
      return unlockAchievements(st, today).state;
    });
    track({ name: 'placement_done', level: outcome.level });
    setCurrent(null);
    setPhase({ name: 'result', outcome });
  };

  if (phase.name === 'result') {
    const asked = responses.map(r => placementQuestions.find(q => q.id === r.id)!).filter(Boolean);
    return (
      <div className="container page">
        <PlacementResultView outcome={phase.outcome} review={asked.map(q => ({ question: q, chosen: answers[q.id] ?? -1 }))} />
        <p className="row">
          <button type="button" className="btn btn--link" onClick={start}>
            Пройти тест ещё раз
          </button>
        </p>
      </div>
    );
  }

  if (phase.name === 'question' && current) {
    return <QuestionView key={current.id} question={current} index={responses.length} onAnswer={answer} />;
  }

  return (
    <div className="container page page--narrow">
      <p className="hand">Let&apos;s find your level</p>
      <h1>Тест на уровень английского</h1>
      <p className="lead">
        {PLACEMENT.MIN}–{PLACEMENT.MAX} вопросов, около 10 минут. Тест адаптивный: после верного ответа вопросы становятся сложнее,
        после ошибки — проще. В конце — уровень по шкале CEFR (A1–C2) и разбивка по навыкам.
      </p>
      <ul className="checklist">
        <li>грамматика и лексика;</li>
        <li>чтение коротких текстов;</li>
        <li>аудирование — включи звук или надень наушники.</li>
      </ul>
      <p className="muted">Если не знаешь ответ — смело жми «Не знаю»: угадывание только сбивает результат.</p>
      <p className="row">
        <button type="button" className="btn btn--accent btn--large" onClick={start} disabled={!placementQuestions.length}>
          Начать тест →
        </button>
        {previous && (
          <Link className="btn btn--ghost" to="/test/result">
            Мой прошлый результат: {previous.level}
          </Link>
        )}
      </p>
    </div>
  );
}

function QuestionView({ question, index, onAnswer }: { question: PlacementQuestion; index: number; onAnswer: (choice: number | null) => void }) {
  const [choice, setChoice] = useState<number | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const progress = Math.min(100, Math.round((index / PLACEMENT.MIN) * 100));
  const parts = useMemo(() => question.prompt.split('___'), [question.prompt]);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement && e.target.type === 'text') return;
      const n = Number(e.key);
      if (n >= 1 && n <= question.options.length) setChoice(n - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [question.options.length]);

  return (
    <div className="container page page--narrow">
      <div className="test-progress" aria-hidden="true">
        <div className="test-progress__bar" style={{ width: `${progress}%` }} />
      </div>
      <p className="muted small">
        Вопрос {index + 1} · {SKILL_LABELS[question.skill]}
      </p>
      <form
        className="card stack"
        onSubmit={e => {
          e.preventDefault();
          if (choice !== null) onAnswer(choice);
        }}
      >
        <h1 className="question__title" tabIndex={-1} ref={headingRef}>
          {question.skill === 'listening' ? 'Прослушай и ответь' : question.skill === 'reading' ? 'Прочитай и ответь' : 'Выбери ответ'}
        </h1>
        {question.passage && (
          <div className="passage" lang="en">
            <RichText text={question.passage} />
          </div>
        )}
        {question.audio && <ListenButton text={question.audio} label="Прослушать" />}
        <fieldset className="options">
          <legend className="question__prompt" lang="en">
            {parts.length > 1 ? (
              <>
                {parts[0]}
                <span className="gap-mark">_____</span>
                {parts[1]}
              </>
            ) : (
              question.prompt
            )}
          </legend>
          {question.options.map((opt, i) => (
            <label key={opt} className={`option${choice === i ? ' is-selected' : ''}`}>
              <input type="radio" name="answer" value={i} checked={choice === i} onChange={() => setChoice(i)} />
              <span className="option__key" aria-hidden="true">
                {i + 1}
              </span>
              <span lang="en">{opt}</span>
            </label>
          ))}
        </fieldset>
        <div className="row">
          <button type="submit" className="btn btn--accent" disabled={choice === null}>
            Ответить →
          </button>
          <button type="button" className="btn btn--link" onClick={() => onAnswer(null)}>
            Не знаю
          </button>
        </div>
      </form>
    </div>
  );
}
