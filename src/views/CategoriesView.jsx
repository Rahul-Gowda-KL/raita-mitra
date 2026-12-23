import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories.js';
import { UI_TEXT, pickText } from '../data/translations.js';
import CategoryIcon from '../components/CategoryIcon.jsx';

export default function CategoriesView({ lang, schemes, onSelectCategory, onSelectScheme }) {
  const t = UI_TEXT[lang];

  return (
    <div className="section categories-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">{t.sectionCategoriesTitle}</h1>
          <p className="page-sub">{t.sectionCategoriesSub}</p>
        </div>

        <div className="categories-detailed-grid">
          {CATEGORIES.map((cat) => {
            const catSchemes = schemes.filter((s) => s.categoryId === cat.id);
            return (
              <div key={cat.id} className="category-detail-card category-detail-static">
                <div
                  className="category-icon-lg"
                  style={{ color: cat.color, backgroundColor: cat.bg }}
                >
                  <CategoryIcon name={cat.icon} size={28} />
                </div>
                <div className="category-detail-body">
                  <h2>{pickText(cat.name, lang)}</h2>
                  <p>{pickText(cat.description, lang)}</p>

                  <ul className="category-inline-schemes">
                    {catSchemes.map((s) => (
                      <li key={s.id}>
                        <button
                          type="button"
                          className="inline-scheme-link"
                          onClick={() => onSelectScheme(s.id)}
                        >
                          <span>{pickText(s.shortTitle || s.name, lang)}</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>

                  <div className="category-detail-foot">
                    <span className="category-pill-count">
                      {t.schemesCount(catSchemes.length)}
                    </span>
                    <button
                      type="button"
                      className="btn btn-link btn-sm"
                      onClick={() => onSelectCategory(cat.id)}
                    >
                      <span>{t.viewAllSchemes}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
