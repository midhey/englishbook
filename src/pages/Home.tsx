import { Link } from 'react-router-dom';
import { courses, itTracks } from '../../content';
import { useAppState } from '../lib/store';
import { GoalRing } from '../components/GoalRing';
import { Icon } from '../components/Icon';
import { Stamp } from '../components/Stamp';
import { dayKey } from '../lib/dates';
import { PLACEMENT } from '../lib/placement';
import { isDue } from '../lib/srs';
import { liveStreak, todayXp } from '../lib/streak';
import { usePageTitle } from '../lib/usePageTitle';

const lessonTotal = courses.reduce((n, c) => n + c.units.reduce((m, u) => m + u.lessons.length, 0), 0);
const unitTotal = courses.reduce((n, c) => n + c.units.length, 0);
const itLessonTotal = itTracks.reduce((n, t) => n + t.units.reduce((m, u) => m + u.lessons.length, 0), 0);

/** Главная устроена как оглавление учебника: разделы по порядку, у каждого — что внутри и сколько. */
const CONTENTS = [
  {
    title: 'Тест уровня',
    to: '/test',
    meta: `${PLACEMENT.MIN}–${PLACEMENT.MAX} вопросов`,
    text: 'Грамматика, лексика, чтение и аудирование. Вопросы подстраиваются под ответы, в конце — уровень по каждому навыку отдельно.',
  },
  {
    title: 'Курс A1–C2',
    to: '/course',
    meta: `${lessonTotal} уроков`,
    text: `${unitTotal} юнитов. В уроке правило по-русски, диалог с озвучкой, 8–14 слов с транскрипцией и 10–16 упражнений: на слух, письмо, порядок слов, произношение.`,
  },
  {
    title: 'Английский для IT',
    to: '/it',
    meta: `${itLessonTotal} уроков`,
    text: `${itTracks.length} трека: IT-словарь и код вслух, дейли и созвоны, баг-репорты и код-ревью, документация, собеседования и карьера. Рабочие ситуации, готовые фразы и те же упражнения, что в курсе.`,
  },
  {
    title: 'Словарь',
    to: '/vocab',
    meta: 'карточки SM-2',
    text: 'Слова пройденных уроков и свои. Карточка возвращается, когда слово начинает забываться: через день, через неделю, через месяц.',
  },
  {
    title: 'Прогресс',
    to: '/progress',
    meta: 'цель в XP',
    text: 'Дневная цель, серия дней, карта уровней и сертификат за пройденный уровень.',
  },
  {
    title: 'Справочник грамматики',
    to: '/grammar/',
    meta: 'A1–C2',
    text: 'Статья на каждую грамматическую тему курса: формулы, примеры с переводом, типичные ошибки и мини-тренажёр.',
    external: true,
  },
] as const;

export function Home() {
  usePageTitle(null);
  const placement = useAppState(s => s.placement);
  const lessonsDone = useAppState(s => Object.keys(s.lessons).length);
  const xp = useAppState(s => s.xp);
  const dailyGoal = useAppState(s => s.dailyGoal);
  const today = dayKey();
  const xpToday = useAppState(s => todayXp(s, today));
  const streak = useAppState(s => liveStreak(s, today));
  const due = useAppState(s => Object.values(s.vocab).filter(c => isDue(c, today)).length);

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__inner">
            <p className="hand hero__hand">Let&apos;s speak English :)</p>
            <h1 className="hero__title">
              Английский от <mark>A1</mark> до <mark>C2</mark> — короткими уроками
            </h1>
            <p className="hero__lead">
              Сначала тест: {PLACEMENT.MIN}–{PLACEMENT.MAX} вопросов, и ты знаешь свой уровень по каждому навыку. Потом уроки: правило, диалог, упражнения,
              а слова из них сами попадают в словарь и возвращаются на повторение. Бесплатно, без регистрации, прогресс
              хранится в браузере.
            </p>
            <div className="hero__actions">
              {placement ? (
                <>
                  <Link className="btn btn--accent btn--large" to="/course">
                    Продолжить курс ({placement.level}) →
                  </Link>
                  <Link className="btn btn--ghost" to="/test">
                    Пройти тест заново
                  </Link>
                </>
              ) : (
                <>
                  <Link className="btn btn--accent btn--large" to="/test">
                    Узнать свой уровень →
                  </Link>
                  <Link className="btn btn--ghost" to="/course">
                    Сразу к урокам
                  </Link>
                </>
              )}
            </div>
          </div>
          <figure className="hero__card index-card" aria-hidden="true">
            <span className="index-card__tag">A1 · Unit 2</span>
            <p className="index-card__prompt" lang="en">
              It&apos;s <span className="index-card__gap">an</span> umbrella.
            </p>
            <p className="index-card__note">umbrella /ʌmˈbrɛlə/ — зонт</p>
            <p className="index-card__rule">an — перед гласным звуком</p>
            <Stamp text="ВЕРНО" tone="ok" />
          </figure>
        </div>
      </section>
      {(lessonsDone > 0 || xp > 0) && (
        <section className="container" aria-labelledby="today-home">
          <div className="today card">
            <GoalRing value={xpToday} goal={dailyGoal} />
            <div className="today__text">
              <h2 id="today-home" className="card__title">
                Сегодня: {xpToday} из {dailyGoal} XP
              </h2>
              <ul className="facts">
                <li>
                  <Icon name="flame" className="icon--flame" /> {streak} {streak === 1 ? 'день' : 'дн.'} подряд
                </li>
                <li>
                  <Icon name="books" /> уроков пройдено: {lessonsDone}
                </li>
                <li>
                  <Icon name="cards" /> слов к повтору: {due}
                </li>
              </ul>
              <p className="row">
                {due > 0 && (
                  <Link className="btn btn--small btn--accent" to="/vocab">
                    Повторить слова
                  </Link>
                )}
                <Link className="btn btn--small btn--ghost" to="/progress">
                  Мой прогресс
                </Link>
              </p>
            </div>
          </div>
        </section>
      )}
      <section className="section" aria-labelledby="contents-title">
        <div className="container">
          <h2 id="contents-title" className="section__title">
            Содержание
          </h2>
          <ol className="contents">
            {CONTENTS.map((item, i) => (
              <li key={item.to} className="contents__item">
                <span className="contents__num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="contents__body">
                  <h3 className="contents__title">
                    {'external' in item ? <a href={item.to}>{item.title}</a> : <Link to={item.to}>{item.title}</Link>}
                    <span className="contents__leader" aria-hidden="true" />
                    <span className="contents__meta">{item.meta}</span>
                  </h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
