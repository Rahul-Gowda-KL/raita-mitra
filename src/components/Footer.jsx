import { ExternalLink, Phone } from 'lucide-react';
import { UI_TEXT } from '../data/translations.js';
import { RaitaMitraLogo } from './Header.jsx';

export default function Footer({ lang, onNavigate }) {
  const t = UI_TEXT[lang];

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo-row">
            <RaitaMitraLogo size={36} />
            <div>
              <div className="footer-brand-name">
                {t.brandName} · {lang === 'en' ? 'ರೈತ ಮಿತ್ರ' : 'Raita Mitra'}
              </div>
              <div className="footer-brand-sub">{t.brandSub}</div>
            </div>
          </div>
          <p className="footer-tagline">{t.footerTagline}</p>
        </div>

        <div>
          <h4 className="footer-heading">{t.footerLinks}</h4>
          <ul className="footer-list">
            <li>
              <button type="button" onClick={() => onNavigate('home')}>
                {t.navHome}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('schemes')}>
                {t.navSchemes}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('categories')}>
                {t.navCategories}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('api-data')}>
                {t.navApiData}
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">{t.footerHelp}</h4>
          <ul className="footer-list footer-links-external">
            <li>
              <span className="footer-helpline">
                <Phone size={15} aria-hidden="true" />
                {t.footerKcc}
              </span>
            </li>
            <li>
              <a href="https://raitamitra.karnataka.gov.in" target="_blank" rel="noreferrer">
                raitamitra.karnataka.gov.in <ExternalLink size={13} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href="https://fruits.karnataka.gov.in" target="_blank" rel="noreferrer">
                fruits.karnataka.gov.in <ExternalLink size={13} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href="https://www.data.gov.in" target="_blank" rel="noreferrer">
                data.gov.in (API Provider) <ExternalLink size={13} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p className="footer-vibe-warning">
            <strong>{t.vibeCodedTitle}:</strong> {t.vibeCodedNotice}
          </p>
          <p>{t.footerDisclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
