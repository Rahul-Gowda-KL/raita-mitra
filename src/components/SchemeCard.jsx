import { ArrowRight, Building2, CheckCircle2 } from 'lucide-react';
import { CATEGORY_BY_ID } from '../data/categories.js';
import { UI_TEXT, pickText } from '../data/translations.js';
import CategoryIcon from './CategoryIcon.jsx';

export function LevelBadge({ level, lang }) {
  const t = UI_TEXT[lang];
  if (level === 'state') {
    return <span className="badge badge-state">{t.levelState}</span>;
  }
  if (level === 'joint') {
    return <span className="badge badge-joint">{t.levelJoint}</span>;
  }
  return <span className="badge badge-central">{t.levelCentral}</span>;
}

export default function SchemeCard({ scheme, lang, onSelect }) {
  const t = UI_TEXT[lang];
  const category = CATEGORY_BY_ID[scheme.categoryId];

  return (
    <article className="scheme-card">
      <div className="scheme-card-top">
        <div className="scheme-badges">
          <LevelBadge level={scheme.level} lang={lang} />
          {category && (
            <span
              className="badge badge-category"
              style={{ color: category.color, backgroundColor: category.bg }}
            >
              <CategoryIcon name={category.icon} size={13} />
              <span>{pickText(category.shortName, lang)}</span>
            </span>
          )}
        </div>
      </div>

      <h3 className="scheme-card-title">{pickText(scheme.name, lang)}</h3>

      <p className="scheme-card-dept">
        <Building2 size={15} aria-hidden="true" />
        <span>{pickText(scheme.department, lang)}</span>
      </p>

      <div className="scheme-benefit-chip">
        <CheckCircle2 size={16} aria-hidden="true" />
        <span>{pickText(scheme.benefitHighlight, lang)}</span>
      </div>

      <p className="scheme-card-overview">{pickText(scheme.overview, lang)}</p>

      <div className="scheme-card-footer">
        <span className="scheme-source-mini">
          {t.sourceTagVerified} · {scheme.lastVerified}
        </span>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => onSelect(scheme.id)}
        >
          <span>{t.viewDetails}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
