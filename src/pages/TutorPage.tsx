import { tutor } from '../../content/tutor';
import { TutorOffer } from '../components/TutorOffer';
import { useAppState } from '../lib/store';
import { usePageTitle } from '../lib/usePageTitle';
import { weakSkills } from '../lib/placementResult';

export function TutorPage() {
  usePageTitle('Занятия с преподавателем');
  const placement = useAppState(s => s.placement);
  const focus = placement ? weakSkills(placement.level, placement.skills) : [];

  return (
    <div className="container page">
      <p className="hand">Nice to see you ♡</p>
      <h1>Занятия с преподавателем</h1>
      <div className="split split--top">
        <div className="prose">
          <p>{tutor.about}</p>
          <p>{tutor.education}</p>
          <ul className="checklist">
            {tutor.formats.map(f => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p>
            Приложение помогает заниматься самостоятельно, а с преподавателем легче разговориться: живая речь, вопросы,
            ошибки, которые видит только человек.
          </p>
        </div>
        <div className="card">
          <h2 className="card__title">Стоимость</h2>
          <ul className="price-list">
            {tutor.prices.map(p => (
              <li key={p.title}>
                <span>
                  {p.title} <small>· {p.note}</small>
                </span>
                <strong>{p.price}</strong>
              </li>
            ))}
          </ul>
          <p className="muted small">Все занятия онлайн и индивидуально. Подробнее — на сайте <a href={tutor.landingUrl} target="_blank" rel="noopener">{tutor.brand}</a>.</p>
        </div>
      </div>
      <TutorOffer
        kind="nav"
        title={tutor.offers.nav.title}
        text={tutor.offers.nav.text}
        context={{ place: 'nav', level: placement?.level, focus }}
      />
    </div>
  );
}
