import { Link } from 'react-router-dom';
import { tutor } from '../../content/tutor';
import type { PlacementQuestion } from '../../content/schema';
import type { PlacementOutcome } from '../lib/placement';
import { fillTemplate } from '../lib/offers';
import { levelIndex, nextLevel, weakSkills } from '../lib/placementResult';
import { LEVEL_DESCRIPTIONS, LEVEL_NAMES, SKILL_LABELS } from '../lib/labels';
import { LEVELS, SKILLS, type Skill } from '../lib/store';
import { TutorOffer } from './TutorOffer';

const SKILL_ADVICE: Record<Skill, string> = {
  grammar: 'Грамматика: разбери темы своего уровня в курсе и справочнике — особенно времена и конструкции, где ошибся.',
  vocabulary: 'Лексика: добавляй слова из уроков в словарь и повторяй их каждый день по 5–10 минут.',
  reading: 'Чтение: читай короткие тексты своего уровня и пересказывай главное своими словами.',
  listening: 'Аудирование: слушай упражнения сначала без текста, потом медленно — и повторяй фразы вслух.',
};

interface Props {
  outcome: Pick<PlacementOutcome, 'level' | 'skills'> & Partial<Pick<PlacementOutcome, 'correct' | 'total'>>;
  review?: { question: PlacementQuestion; chosen: number }[];
}

export function PlacementResultView({ outcome, review }: Props) {
  const { level, skills } = outcome;
  const next = nextLevel(level);
  const weak = weakSkills(level, skills);
  const focus = weak.length ? weak : [...SKILLS].sort((a, b) => levelIndex(skills[a]) - levelIndex(skills[b])).slice(0, 2);
  const focusText = focus.map(s => SKILL_LABELS[s]).join(', ');
  const mistakes = review?.filter(r => r.chosen !== r.question.answer) ?? [];
  const offer = next ? tutor.offers.placementResult : tutor.offers.placementResultTop;

  return (
    <div className="result">
      <p className="hand">Your level is…</p>
      <div className="result__hero">
        <div className="level-badge" aria-label={`Уровень ${level}`}>
          {level}
        </div>
        <div>
          <h1 className="result__title">
            Твой уровень — {level} <span className="muted">({LEVEL_NAMES[level]})</span>
          </h1>
          <p className="result__desc">{LEVEL_DESCRIPTIONS[level]}</p>
          {outcome.total ? (
            <p className="muted small">
              Верных ответов: {outcome.correct} из {outcome.total}. Тест адаптивный — важна не доля верных, а то, на какой сложности ты отвечаешь уверенно.
            </p>
          ) : null}
        </div>
      </div>

      <section className="card" aria-labelledby="skills-title">
        <h2 id="skills-title" className="card__title">
          Разбивка по навыкам
        </h2>
        <ul className="skill-bars">
          {SKILLS.map(s => (
            <li key={s} className="skill-bar">
              <span className="skill-bar__name">{SKILL_LABELS[s]}</span>
              <span className="skill-bar__track" aria-hidden="true">
                <span className="skill-bar__fill" style={{ width: `${((levelIndex(skills[s]) + 1) / LEVELS.length) * 100}%` }} />
              </span>
              <strong className="skill-bar__level">{skills[s]}</strong>
            </li>
          ))}
        </ul>
      </section>

      {next && (
        <section className="section-block">
          <h2>Что отделяет тебя от {next}</h2>
          <ul className="advice-list">
            {focus.map(s => (
              <li key={s}>{SKILL_ADVICE[s]}</li>
            ))}
            <li>Разговорная практика: тест не слышит, как ты говоришь, — а на {next} без неё не выйти.</li>
          </ul>
        </section>
      )}

      <TutorOffer
        kind="placementResult"
        title={fillTemplate(offer.title, { level, next: next ?? '', focus: focusText })}
        text={fillTemplate(offer.text, { level, next: next ?? '', focus: focusText })}
        context={{ place: 'placement', level, focus }}
      />

      <div className="row result__actions">
        <Link className="btn btn--accent btn--large" to={`/course#${level.toLowerCase()}`}>
          Начать курс {level} →
        </Link>
        <Link className="btn btn--ghost" to="/vocab">
          Открыть словарь
        </Link>
      </div>

      {mistakes.length > 0 && (
        <details className="card mistakes">
          <summary>Разбор ошибок ({mistakes.length})</summary>
          <ol>
            {mistakes.map(({ question, chosen }) => (
              <li key={question.id}>
                <p lang="en">
                  <span className="tag">{question.level}</span> {question.prompt.replace('___', '_____')}
                </p>
                {question.audio && (
                  <p className="small muted" lang="en">
                    Аудио: «{question.audio}»
                  </p>
                )}
                <p className="small">
                  {chosen >= 0 ? (
                    <>
                      Твой ответ: <s lang="en">{question.options[chosen]}</s> ·{' '}
                    </>
                  ) : (
                    'Пропущено · '
                  )}
                  верно: <strong lang="en">{question.options[question.answer]}</strong>
                </p>
                {question.explanation && <p className="small muted">{question.explanation}</p>}
              </li>
            ))}
          </ol>
        </details>
      )}
    </div>
  );
}

