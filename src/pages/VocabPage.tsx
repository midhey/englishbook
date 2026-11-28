import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ListenButton } from '../components/ListenButton';
import { Icon } from '../components/Icon';
import { dayKey, daysBetween } from '../lib/dates';
import { addXp, unlockAchievements, XP } from '../lib/progress';
import { cardId, dueQueue, GRADES, newCard, previewInterval, review, type GradeName } from '../lib/srs';
import { getState, setState, useAppState, type SrsCard } from '../lib/store';
import { usePageTitle } from '../lib/usePageTitle';

const GRADE_BUTTONS: { name: GradeName; label: string; key: string }[] = [
  { name: 'again', label: 'Не помню', key: '1' },
  { name: 'hard', label: 'С трудом', key: '2' },
  { name: 'good', label: 'Помню', key: '3' },
  { name: 'easy', label: 'Легко', key: '4' },
];

function intervalLabel(days: number): string {
  if (days <= 1) return 'завтра';
  if (days < 30) return `через ${days} дн.`;
  return `через ${Math.round(days / 30)} мес.`;
}

export function VocabPage() {
  usePageTitle('Словарь и повторения');
  const vocab = useAppState(s => s.vocab);
  const today = dayKey();
  const cards = useMemo(() => Object.values(vocab), [vocab]);
  const queue = useMemo(() => dueQueue(cards, today), [cards, today]);
  const [session, setSession] = useState<string[] | null>(null);

  if (session) return <ReviewSession ids={session} onClose={() => setSession(null)} />;

  return (
    <div className="container page">
      <p className="hand">Repeat, repeat, remember</p>
      <h1>Мой словарь</h1>
      <p className="lead muted">
        Слова из уроков попадают сюда автоматически. Повторения по системе SM-2: слово возвращается, когда ты начинаешь его
        забывать, — так оно переходит в долгую память.
      </p>
      <div className="vocab-stats">
        <div className="stat">
          <strong>{cards.length}</strong>
          <span>слов</span>
        </div>
        <div className="stat">
          <strong>{queue.length}</strong>
          <span>на сегодня</span>
        </div>
        <div className="stat">
          <strong>{cards.filter(c => c.interval >= 21).length}</strong>
          <span>выучено</span>
        </div>
      </div>
      <p className="row">
        <button type="button" className="btn btn--accent btn--large" disabled={!queue.length} onClick={() => setSession(queue.map(c => c.id))}>
          {queue.length ? `Повторить ${queue.length} →` : 'На сегодня всё повторено'}
        </button>
        {!cards.length && (
          <Link className="btn btn--ghost" to="/course">
            Пройти первый урок
          </Link>
        )}
      </p>
      <AddWordForm />
      {cards.length > 0 && <WordList cards={cards} today={today} />}
    </div>
  );
}

function ReviewSession({ ids, onClose }: { ids: string[]; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [reverse, setReverse] = useState(false);
  const [stats, setStats] = useState({ again: 0, ok: 0 });
  const [requeue, setRequeue] = useState<string[]>([]);
  const order = useMemo(() => [...ids, ...requeue], [ids, requeue]);
  const card = useAppState(s => s.vocab[order[index] ?? '']);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const today = dayKey();

  useEffect(() => {
    headingRef.current?.focus();
  }, [index]);

  const grade = (name: GradeName) => {
    if (!card) return;
    setState(s => {
      let st = { ...s, vocab: { ...s.vocab, [card.id]: review(card, GRADES[name], today) } };
      st = addXp(st, XP.reviewCard, today);
      return unlockAchievements(st, today).state;
    });
    // «Не помню» — показать ещё раз в конце сессии
    if (name === 'again' && !requeue.includes(card.id)) setRequeue(r => [...r, card.id]);
    setStats(s => (name === 'again' ? { ...s, again: s.again + 1 } : { ...s, ok: s.ok + 1 }));
    setRevealed(false);
    setIndex(i => i + 1);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (!revealed && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        setRevealed(true);
      } else if (revealed) {
        const g = GRADE_BUTTONS.find(b => b.key === e.key);
        if (g) grade(g.name);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!card || index >= order.length) {
    return (
      <div className="container page page--narrow">
        <p className="hand">Nice work</p>
        <h1 tabIndex={-1} ref={headingRef} className="focus-heading">
          Повторение закончено
        </h1>
        <p>
          Карточек: {stats.ok + stats.again}. Вспомнил(а) сразу: {stats.ok}, повторили ещё раз: {stats.again}.
        </p>
        <p className="row">
          <button type="button" className="btn btn--accent" onClick={onClose}>
            К словарю
          </button>
          <Link className="btn btn--ghost" to="/course">
            К урокам
          </Link>
        </p>
      </div>
    );
  }

  const front = reverse ? card.translation : card.word;
  const back = reverse ? card.word : card.translation;

  return (
    <div className="container page page--narrow">
      <div className="row space-between">
        <p className="muted small">
          Карточка {index + 1} из {order.length}
        </p>
        <label className="small switch">
          <input type="checkbox" checked={reverse} onChange={e => setReverse(e.target.checked)} /> русский → английский
        </label>
      </div>
      <div className="test-progress" aria-hidden="true">
        <div className="test-progress__bar" style={{ width: `${(index / order.length) * 100}%` }} />
      </div>
      <section className="flashcard index-card" aria-live="polite">
        <h1 className="flashcard__front focus-heading" tabIndex={-1} ref={headingRef} lang={reverse ? 'ru' : 'en'}>
          {front}
        </h1>
        {!reverse && card.ipa && <p className="ipa muted">{card.ipa}</p>}
        {!reverse && <ListenButton text={card.word} compact slow={false} />}
        {revealed ? (
          <div className="flashcard__back">
            <p className="flashcard__answer" lang={reverse ? 'en' : 'ru'}>
              {back}
            </p>
            {reverse && card.ipa && <p className="ipa muted">{card.ipa}</p>}
            {reverse && <ListenButton text={card.word} compact slow={false} />}
            {card.example && (
              <p className="flashcard__example" lang="en">
                {card.example} <ListenButton text={card.example} compact slow={false} />
              </p>
            )}
          </div>
        ) : (
          <button type="button" className="btn btn--accent" onClick={() => setRevealed(true)}>
            Показать ответ <span className="small">(пробел)</span>
          </button>
        )}
      </section>
      {revealed && (
        <div className="grades" role="group" aria-label="Насколько легко вспомнилось">
          {GRADE_BUTTONS.map(b => (
            <button key={b.name} type="button" className={`btn grade grade--${b.name}`} onClick={() => grade(b.name)}>
              <span>{b.label}</span>
              <span className="small muted">
                {b.key} · {intervalLabel(previewInterval(card, b.name, today))}
              </span>
            </button>
          ))}
        </div>
      )}
      <p>
        <button type="button" className="btn btn--link" onClick={onClose}>
          Закончить
        </button>
      </p>
    </div>
  );
}

function AddWordForm() {
  const [word, setWord] = useState('');
  const [translation, setTranslation] = useState('');
  const [example, setExample] = useState('');
  const [message, setMessage] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const id = cardId(word);
    if (!id || !translation.trim()) return;
    if (getState().vocab[id]) {
      setMessage(`«${word.trim()}» уже есть в словаре.`);
      return;
    }
    const card = newCard({ id, word: word.trim(), translation: translation.trim(), example: example.trim() || undefined, source: 'user' }, dayKey());
    setState(s => unlockAchievements({ ...s, vocab: { ...s.vocab, [id]: card } }, dayKey()).state);
    setMessage(`Добавлено: ${card.word}`);
    setWord('');
    setTranslation('');
    setExample('');
  };

  return (
    <details className="card add-word">
      <summary>
        <Icon name="plus" /> Добавить своё слово
      </summary>
      <form className="form-grid" onSubmit={submit}>
        <label>
          Слово или фраза (англ.)
          <input className="text-input" value={word} onChange={e => setWord(e.target.value)} required lang="en" autoCapitalize="off" />
        </label>
        <label>
          Перевод
          <input className="text-input" value={translation} onChange={e => setTranslation(e.target.value)} required />
        </label>
        <label className="form-grid__wide">
          Пример (необязательно)
          <input className="text-input" value={example} onChange={e => setExample(e.target.value)} lang="en" />
        </label>
        <div className="form-grid__wide row">
          <button type="submit" className="btn btn--accent">
            Добавить
          </button>
          {message && (
            <span role="status" className="small">
              {message}
            </span>
          )}
        </div>
      </form>
    </details>
  );
}

function WordList({ cards, today }: { cards: SrsCard[]; today: string }) {
  const [query, setQuery] = useState('');
  const filtered = cards
    .filter(c => !query || c.word.toLowerCase().includes(query.toLowerCase()) || c.translation.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => a.word.localeCompare(b.word));
  const remove = (id: string) => setState(s => {
    const vocab = { ...s.vocab };
    delete vocab[id];
    return { ...s, vocab };
  });

  return (
    <section className="word-list" aria-labelledby="words-title">
      <div className="row space-between">
        <h2 id="words-title">Все слова</h2>
        <label className="search">
          <span className="visually-hidden">Поиск по словарю</span>
          <input className="text-input" type="search" placeholder="Поиск…" value={query} onChange={e => setQuery(e.target.value)} />
        </label>
      </div>
      <ul className="words">
        {filtered.map(c => {
          const inDays = daysBetween(today, c.due);
          return (
            <li key={c.id} className="word">
              <ListenButton text={c.word} compact slow={false} />
              <span className="word__main">
                <b lang="en">{c.word}</b>
                {c.ipa && <span className="ipa muted small"> {c.ipa}</span>} — {c.translation}
                {c.example && (
                  <span className="small muted word__example" lang="en">
                    {c.example}
                  </span>
                )}
              </span>
              <span className="small muted word__due">{c.reps === 0 && c.lapses === 0 ? 'новое' : inDays <= 0 ? 'сегодня' : intervalLabel(inDays)}</span>
              <button type="button" className="btn btn--link small" onClick={() => remove(c.id)} aria-label={`Удалить ${c.word}`}>
                <Icon name="close" />
              </button>
            </li>
          );
        })}
      </ul>
      {!filtered.length && <p className="muted">Ничего не нашлось.</p>}
    </section>
  );
}
