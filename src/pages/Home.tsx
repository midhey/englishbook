import { Link } from 'react-router-dom';
import { useAppState } from '../lib/store';
import { GoalRing } from '../components/GoalRing';
import { dayKey } from '../lib/dates';
import { isDue } from '../lib/srs';
import { liveStreak, todayXp } from '../lib/streak';
import { usePageTitle } from '../lib/usePageTitle';

const FEATURES = [
  { icon: '🎯', title: 'Тест уровня', text: 'Адаптивный тест за 10 минут: грамматика, лексика, чтение и аудирование. Результат — уровень CEFR по каждому навыку.', to: '/test' },
  { icon: '📚', title: 'Курс A1–C2', text: 'Короткие уроки: объяснение, практику и мини-итог. Упражнения на слух, письмо, порядок слов и произношение.', to: '/course' },
  { icon: '🔁', title: 'Словарь с повторениями', text: 'Слова из уроков сами попадают в словарь и возвращаются ровно тогда, когда начинают забываться.', to: '/vocab' },
  { icon: '🔥', title: 'Стрик и цели', text: 'Дневная цель, серия дней, опыт и сертификат за пройденный уровень.', to: '/progress' },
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
        <div className="container hero__inner">
          <p className="hand hero__hand">Let&apos;s speak English :)</p>
          <h1 className="hero__title">Бесплатный тренажёр английского — от A1 до C2</h1>
          <p className="hero__lead">
            Узнай свой уровень, проходи короткие уроки и повторяй слова по системе интервальных повторений. Без регистрации:
            прогресс хранится в твоём браузере.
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
      </section>
      {(lessonsDone > 0 || xp > 0) && (
        <section className="container" aria-labelledby="today-home">
          <div className="today card">
            <GoalRing value={xpToday} goal={dailyGoal} />
            <div className="today__text">
              <h2 id="today-home" className="card__title">
                Сегодня: {xpToday} из {dailyGoal} XP
              </h2>
              <p className="muted">
                🔥 {streak} {streak === 1 ? 'день' : 'дн.'} подряд · пройдено уроков: {lessonsDone} · слов к повтору: {due}
              </p>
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
      <section className="section">
        <div className="container">
          <h2 className="section__title">Что внутри</h2>
          <ul className="feature-grid">
            {FEATURES.map(f => (
              <li key={f.to} className="card feature">
                <span className="feature__icon" aria-hidden="true">
                  {f.icon}
                </span>
                <h3 className="feature__title">
                  <Link to={f.to}>{f.title}</Link>
                </h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section section--soft">
        <div className="container split">
          <div>
            <h2 className="section__title">Справочник грамматики</h2>
            <p>Понятные объяснения тем с примерами и мини-тренажёром: времена, артикли, условные предложения и другое.</p>
          </div>
          <a className="btn btn--ghost" href="/grammar/">
            Открыть справочник →
          </a>
        </div>
      </section>
    </>
  );
}
