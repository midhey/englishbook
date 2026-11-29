import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { tutor } from '../../content/tutor';
import { useTheme } from '../lib/theme';
import { Icon } from './Icon';

const NAV = [
  { to: '/test', label: 'Тест уровня' },
  { to: '/course', label: 'Курс' },
  { to: '/it', label: 'IT English' },
  { to: '/vocab', label: 'Словарь' },
  { to: '/progress', label: 'Прогресс' },
] as const;

const THEME_LABEL = { system: 'Тема: как в системе', dark: 'Тема: тёмная', light: 'Тема: светлая' } as const;
const THEME_ICON = { system: 'contrast', dark: 'moon', light: 'sun' } as const;

export function Layout() {
  const { theme, cycle } = useTheme();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo?.(0, 0);
  }, [location.pathname]);

  return (
    <div className="shell">
      <a className="skip-link" href="#main">
        К содержимому
      </a>
      <header className="site-header">
        <div className="container site-header__row">
          <Link to="/" className="logo">
            <span className="logo__mark" aria-hidden="true">
              V
            </span>
            <span className="logo__text">EnglishBook</span>
          </Link>
          <nav className={`site-nav${open ? ' is-open' : ''}`} id="site-nav" aria-label="Основное меню">
            {NAV.map(item => (
              <NavLink key={item.to} to={item.to} className="site-nav__link">
                {item.label}
              </NavLink>
            ))}
            <a className="site-nav__link" href="/grammar/">
              Грамматика
            </a>
          </nav>
          <div className="site-header__actions">
            <button type="button" className="icon-btn" onClick={cycle} aria-label={THEME_LABEL[theme]} title={THEME_LABEL[theme]}>
              <Icon name={THEME_ICON[theme]} />
            </button>
            <NavLink to="/tutor" className="btn btn--small btn--accent site-header__cta">
              <span className="only-wide">{tutor.nav.button}</span>
              <span className="only-narrow">{tutor.nav.buttonShort}</span>
            </NavLink>
            <button
              type="button"
              className="icon-btn menu-btn"
              aria-expanded={open}
              aria-controls="site-nav"
              aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
              onClick={() => setOpen(o => !o)}
            >
              <Icon name={open ? 'close' : 'menu'} />
            </button>
          </div>
        </div>
      </header>
      <main id="main" className="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container site-footer__row">
          <p className="site-footer__sign">
            {tutor.signature} <Icon name="heart" className="icon--heart" />
          </p>
          <nav aria-label="Служебные ссылки" className="site-footer__links">
            <Link to="/about">О проекте</Link>
            <Link to="/privacy">Конфиденциальность</Link>
            <a href="/grammar/">Справочник грамматики</a>
            <a href={tutor.landingUrl} target="_blank" rel="noopener">
              {tutor.brand}
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
