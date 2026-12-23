import { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { UI_TEXT } from '../data/translations.js';

export function RaitaMitraLogo({ size = 38 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="brand-logo-svg"
    >
      <rect width="64" height="64" rx="16" fill="#14532D" />
      <circle cx="44" cy="18" r="8" fill="#F59E0B" />
      <path d="M16 48C16 32 28 20 46 20C46 38 34 48 16 48Z" fill="#4ADE80" />
      <path d="M16 48C26 39 34 31 46 20" stroke="#14532D" strokeWidth="3" strokeLinecap="round" />
      <path d="M14 52H50" stroke="#FEF3C7" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default function Header({ lang, onToggleLang, route, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = UI_TEXT[lang];

  const navItems = [
    { id: 'home', label: t.navHome },
    { id: 'schemes', label: t.navSchemes },
    { id: 'categories', label: t.navCategories },
    { id: 'api-data', label: t.navApiData },
  ];

  const handleNav = (view) => {
    setMenuOpen(false);
    onNavigate(view);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <button
          type="button"
          className="brand-button"
          onClick={() => handleNav('home')}
          aria-label={`${t.brandName} home`}
        >
          <RaitaMitraLogo size={40} />
          <div className="brand-text">
            <span className="brand-name">
              {t.brandName}{' '}
              <span className="brand-name-secondary">
                {lang === 'en' ? 'ರೈತ ಮಿತ್ರ' : 'Raita Mitra'}
              </span>
            </span>
            <span className="brand-sub">{t.brandSub}</span>
          </div>
        </button>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => {
            const active =
              route.view === item.id ||
              (item.id === 'schemes' && route.view === 'detail');
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-link ${active ? 'active' : ''}`}
                onClick={() => handleNav(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="header-actions">
          <div className="lang-switch" role="group" aria-label="Language switch">
            <Globe size={15} className="lang-icon" aria-hidden="true" />
            <button
              type="button"
              className={`lang-btn ${lang === 'kn' ? 'active' : ''}`}
              onClick={() => onToggleLang('kn')}
              aria-pressed={lang === 'kn'}
            >
              ಕನ್ನಡ
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          <div className="container mobile-drawer-inner">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`mobile-nav-link ${route.view === item.id ? 'active' : ''}`}
                onClick={() => handleNav(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
