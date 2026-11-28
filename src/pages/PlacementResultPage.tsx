import { Link } from 'react-router-dom';
import { PlacementResultView } from '../components/PlacementResultView';
import { useAppState, type Level, type Skill } from '../lib/store';
import { usePageTitle } from '../lib/usePageTitle';

export function PlacementResultPage() {
  usePageTitle('Результат теста уровня');
  const placement = useAppState(s => s.placement);
  if (!placement) {
    return (
      <div className="container page page--narrow">
        <h1>Результата пока нет</h1>
        <p>Пройди тест — это займёт около 10 минут.</p>
        <Link className="btn btn--accent" to="/test">
          Пройти тест →
        </Link>
      </div>
    );
  }
  return (
    <div className="container page">
      <PlacementResultView outcome={{ level: placement.level, skills: placement.skills as Record<Skill, Level> }} />
      <p className="muted small">Тест пройден {new Date(placement.takenAt).toLocaleDateString('ru-RU')}.</p>
      <Link className="btn btn--link" to="/test">
        Пройти тест заново
      </Link>
    </div>
  );
}
