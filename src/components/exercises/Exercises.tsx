import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import type { Exercise } from '../../../content/schema';
import { isAnswerCorrect, orderAnswers, wordOverlap } from '../../lib/answers';
import { isRecognitionSupported, listenOnce, RecognitionError } from '../../lib/speech';
import { ListenButton } from '../ListenButton';
import { RichText } from '../RichText';
import { seededShuffle } from '../../lib/shuffle';
import { Icon } from '../Icon';
import { Stamp } from '../Stamp';

export interface ExerciseProps<T extends Exercise['type']> {
  exercise: Extract<Exercise, { type: T }>;
  /** Сообщить результат проверки; вызывается один раз */
  onChecked: (correct: boolean) => void;
  checked: boolean;
}

function Feedback({ correct, children }: { correct: boolean; children?: React.ReactNode }) {
  return (
    <div className={`feedback ${correct ? 'feedback--ok' : 'feedback--bad'}`} role="status">
      <Stamp text={correct ? 'ВЕРНО' : 'ЗАПОМНИ'} tone={correct ? 'ok' : 'miss'} />
      <p className="feedback__text">
        <strong>{correct ? 'Верно.' : 'Не совсем.'}</strong> {children}
      </p>
    </div>
  );
}

function Prompt({ text }: { text: string }) {
  const parts = text.split('___');
  return (
    <p className="ex-prompt" lang="en">
      {parts.length > 1 ? (
        <>
          {parts[0]}
          <span className="gap-mark">_____</span>
          {parts[1]}
        </>
      ) : (
        text
      )}
    </p>
  );
}

/* ---------- Выбор ответа (и вопросы к чтению/аудированию) ---------- */

function Choices({
  name,
  options,
  answer,
  checked,
  onPick,
}: {
  name: string;
  options: readonly string[];
  answer: number;
  checked: boolean;
  onPick: (i: number) => void;
}) {
  const [choice, setChoice] = useState<number | null>(null);
  return (
    <fieldset className="options" disabled={checked}>
      {options.map((opt, i) => {
        const state = checked ? (i === answer ? ' is-correct' : i === choice ? ' is-wrong' : '') : choice === i ? ' is-selected' : '';
        return (
          <label key={i} className={`option${state}`}>
            <input
              type="radio"
              name={name}
              checked={choice === i}
              onChange={() => {
                setChoice(i);
                onPick(i);
              }}
            />
            <span className="option__key" aria-hidden="true">
              {i + 1}
            </span>
            <span lang="en">{opt}</span>
          </label>
        );
      })}
    </fieldset>
  );
}

export function ChoiceExercise({ exercise, onChecked, checked }: ExerciseProps<'choice'>) {
  const [choice, setChoice] = useState<number | null>(null);
  const correct = choice === exercise.answer;
  return (
    <form
      className="stack"
      onSubmit={e => {
        e.preventDefault();
        if (choice !== null && !checked) onChecked(choice === exercise.answer);
      }}
    >
      <Prompt text={exercise.prompt} />
      <Choices name={exercise.id} options={exercise.options} answer={exercise.answer} checked={checked} onPick={setChoice} />
      {!checked && (
        <button type="submit" className="btn btn--accent" disabled={choice === null}>
          Проверить
        </button>
      )}
      {checked && (
        <Feedback correct={correct}>
          {!correct && (
            <>
              Правильно: <b lang="en">{exercise.options[exercise.answer]}</b>.{' '}
            </>
          )}
          {exercise.explanation}
        </Feedback>
      )}
    </form>
  );
}

/* ---------- Вписать слово ---------- */

export function GapExercise({ exercise, onChecked, checked }: ExerciseProps<'gap'>) {
  const [value, setValue] = useState('');
  const [correct, setCorrect] = useState(false);
  const [before, after] = exercise.prompt.split('___');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (checked || !value.trim()) return;
    const ok = isAnswerCorrect(value, exercise.answers);
    setCorrect(ok);
    onChecked(ok);
  };
  return (
    <form className="stack" onSubmit={submit}>
      <p className="ex-prompt" lang="en">
        <label>
          {before}
          <input
            className={`gap-input${checked ? (correct ? ' is-correct' : ' is-wrong') : ''}`}
            value={value}
            onChange={e => setValue(e.target.value)}
            readOnly={checked}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="Пропущенное слово"
            size={Math.max(6, (exercise.answers[0] ?? '').length + 2)}
          />
          {after}
        </label>
      </p>
      {exercise.hint && (
        <p className="small muted hint">
          <Icon name="bulb" /> Подсказка: {exercise.hint}
        </p>
      )}
      {!checked && (
        <button type="submit" className="btn btn--accent" disabled={!value.trim()}>
          Проверить
        </button>
      )}
      {checked && (
        <Feedback correct={correct}>
          {!correct && (
            <>
              Правильно: <b lang="en">{exercise.answers[0]}</b>.{' '}
            </>
          )}
          {exercise.explanation}
        </Feedback>
      )}
    </form>
  );
}

/* ---------- Собрать предложение ---------- */

export function OrderExercise({ exercise, onChecked, checked }: ExerciseProps<'order'>) {
  const tokens = useMemo(() => {
    const words = exercise.answer.split(/\s+/).filter(Boolean);
    const all = [...words, ...(exercise.distractors ?? [])].map((w, i) => ({ id: i, w }));
    return seededShuffle(all, exercise.id + exercise.answer);
  }, [exercise]);
  const [picked, setPicked] = useState<number[]>([]);
  const [correct, setCorrect] = useState(false);
  const sentence = picked.map(i => tokens.find(t => t.id === i)!.w).join(' ');

  return (
    <div className="stack">
      <p className="ex-prompt">{exercise.prompt}</p>
      <div className={`order-line${checked ? (correct ? ' is-correct' : ' is-wrong') : ''}`} aria-live="polite" lang="en">
        {picked.length ? (
          picked.map((id, pos) => (
            <button
              key={id}
              type="button"
              className="chip chip--picked"
              disabled={checked}
              onClick={() => setPicked(p => p.filter((_, i) => i !== pos))}
              aria-label={`Убрать слово ${tokens.find(t => t.id === id)!.w}`}
            >
              {tokens.find(t => t.id === id)!.w}
            </button>
          ))
        ) : (
          <span className="muted small">Нажимай на слова по порядку</span>
        )}
      </div>
      <div className="chips" lang="en">
        {tokens.map(t => (
          <button key={t.id} type="button" className="chip" disabled={checked || picked.includes(t.id)} onClick={() => setPicked(p => [...p, t.id])}>
            {t.w}
          </button>
        ))}
      </div>
      {!checked && (
        <div className="row">
          <button
            type="button"
            className="btn btn--accent"
            disabled={!picked.length}
            onClick={() => {
              const ok = isAnswerCorrect(sentence, orderAnswers(exercise.answer, exercise.alternatives));
              setCorrect(ok);
              onChecked(ok);
            }}
          >
            Проверить
          </button>
          <button type="button" className="btn btn--link" onClick={() => setPicked([])} disabled={!picked.length}>
            Сбросить
          </button>
        </div>
      )}
      {checked && (
        <Feedback correct={correct}>
          {!correct && (
            <>
              Правильно: <b lang="en">{exercise.answer}</b>
            </>
          )}
        </Feedback>
      )}
    </div>
  );
}

/* ---------- Сопоставление ---------- */

export function MatchExercise({ exercise, onChecked, checked }: ExerciseProps<'match'>) {
  const right = useMemo(() => seededShuffle(exercise.pairs.map((p, i) => ({ i, text: p[1] })), exercise.id), [exercise]);
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [links, setLinks] = useState<Record<number, number>>({});
  const [mistakes, setMistakes] = useState(0);
  const [wrongFlash, setWrongFlash] = useState<number | null>(null);
  const reported = useRef(false);

  const done = Object.keys(links).length === exercise.pairs.length;
  useEffect(() => {
    if (done && !reported.current) {
      reported.current = true;
      onChecked(mistakes === 0);
    }
  }, [done, mistakes, onChecked]);

  const pickRight = (ri: number) => {
    if (selectedLeft === null) return;
    if (ri === selectedLeft) {
      setLinks(l => ({ ...l, [selectedLeft]: ri }));
      setSelectedLeft(null);
    } else {
      setMistakes(m => m + 1);
      setWrongFlash(ri);
      setTimeout(() => setWrongFlash(null), 500);
    }
  };

  return (
    <div className="stack">
      <p className="ex-prompt">{exercise.prompt}</p>
      <div className="match">
        <ul className="match__col" aria-label="Левая колонка">
          {exercise.pairs.map(([left], i) => (
            <li key={i}>
              <button
                type="button"
                className={`chip chip--block${links[i] !== undefined ? ' is-correct' : selectedLeft === i ? ' is-selected' : ''}`}
                disabled={links[i] !== undefined || checked}
                aria-pressed={selectedLeft === i}
                onClick={() => setSelectedLeft(i)}
                lang="en"
              >
                {left}
              </button>
            </li>
          ))}
        </ul>
        <ul className="match__col" aria-label="Правая колонка">
          {right.map(r => {
            const used = Object.values(links).includes(r.i);
            return (
              <li key={r.i}>
                <button
                  type="button"
                  className={`chip chip--block${used ? ' is-correct' : wrongFlash === r.i ? ' is-wrong' : ''}`}
                  disabled={used || checked || selectedLeft === null}
                  onClick={() => pickRight(r.i)}
                >
                  {r.text}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      {!done && <p className="small muted">Выбери слово слева, затем пару справа.</p>}
      {checked && <Feedback correct={mistakes === 0}>{mistakes ? `Ошибок по ходу: ${mistakes}. Пары собраны.` : 'Все пары с первого раза.'}</Feedback>}
    </div>
  );
}

/* ---------- Аудирование ---------- */

export function ListenExercise({ exercise, onChecked, checked }: ExerciseProps<'listen'>) {
  const [choice, setChoice] = useState<number | null>(null);
  const correct = choice === exercise.answer;
  return (
    <form
      className="stack"
      onSubmit={e => {
        e.preventDefault();
        if (choice !== null && !checked) onChecked(correct);
      }}
    >
      <ListenButton text={exercise.audio} />
      <p className="ex-prompt" lang="en">
        {exercise.prompt}
      </p>
      <Choices name={exercise.id} options={exercise.options} answer={exercise.answer} checked={checked} onPick={setChoice} />
      {!checked && (
        <button type="submit" className="btn btn--accent" disabled={choice === null}>
          Проверить
        </button>
      )}
      {checked && (
        <Feedback correct={correct}>
          <span className="small">
            Текст: <q lang="en">{exercise.audio}</q>
          </span>
        </Feedback>
      )}
    </form>
  );
}

/* ---------- Диктант ---------- */

export function DictationExercise({ exercise, onChecked, checked }: ExerciseProps<'dictation'>) {
  const [value, setValue] = useState('');
  const [correct, setCorrect] = useState(false);
  return (
    <form
      className="stack"
      onSubmit={e => {
        e.preventDefault();
        if (checked || !value.trim()) return;
        const ok = isAnswerCorrect(value, [exercise.audio, ...(exercise.alternatives ?? [])]);
        setCorrect(ok);
        onChecked(ok);
      }}
    >
      <p className="ex-prompt">Прослушай и запиши, что услышал(а).</p>
      <ListenButton text={exercise.audio} />
      <label className="visually-hidden" htmlFor={`dict-${exercise.id}`}>
        Твой текст
      </label>
      <textarea
        id={`dict-${exercise.id}`}
        className={`text-input${checked ? (correct ? ' is-correct' : ' is-wrong') : ''}`}
        rows={2}
        value={value}
        onChange={e => setValue(e.target.value)}
        readOnly={checked}
        autoCapitalize="off"
        spellCheck={false}
        lang="en"
      />
      {!checked && (
        <button type="submit" className="btn btn--accent" disabled={!value.trim()}>
          Проверить
        </button>
      )}
      {checked && (
        <Feedback correct={correct}>
          {!correct && (
            <>
              Правильно: <b lang="en">{exercise.audio}</b>
            </>
          )}
        </Feedback>
      )}
    </form>
  );
}

/* ---------- Произношение ---------- */

export function SpeakExercise({ exercise, onChecked, checked }: ExerciseProps<'speak'>) {
  const supported = isRecognitionSupported();
  const [status, setStatus] = useState<'idle' | 'listening' | 'heard' | 'error'>('idle');
  const [heard, setHeard] = useState('');
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [error, setError] = useState('');

  const record = async () => {
    setStatus('listening');
    setError('');
    try {
      const alternatives = await listenOnce().promise;
      if (!alternatives.length) {
        setStatus('error');
        setError('Ничего не услышал. Проверь микрофон и попробуй ещё раз.');
        return;
      }
      const best = alternatives.map(a => ({ a, s: wordOverlap(exercise.phrase, a) })).sort((x, y) => y.s - x.s)[0]!;
      setHeard(best.a);
      setScore(best.s);
      setAttempts(n => n + 1);
      setStatus('heard');
    } catch (err) {
      setStatus('error');
      const code = err instanceof RecognitionError ? err.message : '';
      setError(
        code === 'not-allowed' || code === 'service-not-allowed'
          ? 'Нет доступа к микрофону. Разреши его в настройках браузера — или отметь упражнение самостоятельно.'
          : 'Не получилось распознать речь. Попробуй ещё раз или отметь упражнение самостоятельно.',
      );
    }
  };

  const passed = score >= 0.7;

  return (
    <div className="stack">
      <p className="ex-prompt">Прочитай вслух:</p>
      <p className="speak-phrase" lang="en">
        {exercise.phrase}
      </p>
      {exercise.translation && <p className="muted small">{exercise.translation}</p>}
      <ListenButton text={exercise.phrase} label="Как это звучит" />
      {supported ? (
        <>
          {!checked && (
            <div className="row">
              <button type="button" className="btn btn--accent" onClick={record} disabled={status === 'listening'}>
                <Icon name="mic" /> {status === 'listening' ? 'Слушаю…' : attempts ? 'Ещё раз' : 'Сказать'}
              </button>
              {(status === 'heard' || status === 'error') && (
                <button type="button" className="btn btn--ghost" onClick={() => onChecked(status === 'heard' && passed)}>
                  Дальше
                </button>
              )}
              {status !== 'heard' && status !== 'listening' && (
                <button type="button" className="btn btn--link" onClick={() => onChecked(true)}>
                  Не могу сейчас говорить — пропустить
                </button>
              )}
            </div>
          )}
          {status === 'heard' && (
            <div className={`feedback ${passed ? 'feedback--ok' : 'feedback--bad'}`} role="status">
              <Stamp text={`${Math.round(score * 100)}%`} tone={passed ? 'ok' : 'miss'} />
              <p className="feedback__text">
                <strong>{passed ? 'Звучит понятно.' : 'Почти.'}</strong> Распознано: <q lang="en">{heard}</q> — совпадение {Math.round(score * 100)}%.
                {!passed && ' Послушай образец и попробуй ещё раз.'}
              </p>
            </div>
          )}
          {status === 'error' && (
            <p className="small" role="alert">
              {error}
            </p>
          )}
        </>
      ) : (
        <>
          <p className="small muted" role="note">
            Твой браузер не умеет распознавать речь (лучше всего это работает в Chrome и Edge). Прослушай образец, повтори вслух
            2–3 раза и отметь, как получилось.
          </p>
          {!checked && (
            <div className="row">
              <button type="button" className="btn btn--accent" onClick={() => onChecked(true)}>
                Повторил(а) вслух
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

/* ---------- Чтение ---------- */

export function ReadingExercise({ exercise, onChecked, checked }: ExerciseProps<'reading'>) {
  const [choices, setChoices] = useState<Record<number, number>>({});
  const allAnswered = exercise.questions.every((_, i) => choices[i] !== undefined);
  const correctCount = exercise.questions.filter((q, i) => choices[i] === q.answer).length;
  return (
    <form
      className="stack"
      onSubmit={e => {
        e.preventDefault();
        if (allAnswered && !checked) onChecked(correctCount === exercise.questions.length);
      }}
    >
      {exercise.title && <h3 lang="en">{exercise.title}</h3>}
      <div className="passage" lang="en">
        <RichText text={exercise.passage} />
      </div>
      {exercise.questions.map((q, i) => (
        <div key={i} className="stack">
          <p className="ex-prompt" lang="en">
            {i + 1}. {q.prompt}
          </p>
          <Choices name={`${exercise.id}-${i}`} options={q.options} answer={q.answer} checked={checked} onPick={c => setChoices(s => ({ ...s, [i]: c }))} />
        </div>
      ))}
      {!checked && (
        <button type="submit" className="btn btn--accent" disabled={!allAnswered}>
          Проверить
        </button>
      )}
      {checked && (
        <Feedback correct={correctCount === exercise.questions.length}>
          Верно {correctCount} из {exercise.questions.length}.
        </Feedback>
      )}
    </form>
  );
}

export function ExerciseView({ exercise, onChecked, checked }: { exercise: Exercise; onChecked: (c: boolean) => void; checked: boolean }) {
  switch (exercise.type) {
    case 'choice':
      return <ChoiceExercise exercise={exercise} onChecked={onChecked} checked={checked} />;
    case 'gap':
      return <GapExercise exercise={exercise} onChecked={onChecked} checked={checked} />;
    case 'order':
      return <OrderExercise exercise={exercise} onChecked={onChecked} checked={checked} />;
    case 'match':
      return <MatchExercise exercise={exercise} onChecked={onChecked} checked={checked} />;
    case 'listen':
      return <ListenExercise exercise={exercise} onChecked={onChecked} checked={checked} />;
    case 'dictation':
      return <DictationExercise exercise={exercise} onChecked={onChecked} checked={checked} />;
    case 'speak':
      return <SpeakExercise exercise={exercise} onChecked={onChecked} checked={checked} />;
    case 'reading':
      return <ReadingExercise exercise={exercise} onChecked={onChecked} checked={checked} />;
  }
}

