import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, BENEFICIARIES } from '../data/categories.js';
import { UI_TEXT, pickText } from '../data/translations.js';
import { filterSchemes } from '../services/schemeApi.js';
import SchemeCard from '../components/SchemeCard.jsx';

export default function SchemesView({
  lang,
  schemes,
  filters,
  onChangeFilters,
  onResetFilters,
  onSelectScheme,
}) {
  const t = UI_TEXT[lang];
  const filtered = filterSchemes(schemes, filters);

  const hasActiveFilter =
    Boolean(filters.query) ||
    filters.categoryId !== 'all' ||
    filters.level !== 'all' ||
    filters.beneficiary !== 'all';

  return (
    <div className="section schemes-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">{t.navSchemes}</h1>
          <p className="page-sub">{t.sectionCategoriesSub}</p>
        </div>

        <div className="filter-panel">
          <div className="filter-search-wrap">
            <Search size={19} className="search-icon" aria-hidden="true" />
            <input
              type="search"
              value={filters.query}
              onChange={(e) => onChangeFilters({ query: e.target.value })}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="filter-search-input"
            />
            {filters.query && (
              <button
                type="button"
                className="clear-input-btn"
                onClick={() => onChangeFilters({ query: '' })}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="filter-controls">
            <div className="filter-group">
              <label htmlFor="filter-category">{t.filterCategory}</label>
              <select
                id="filter-category"
                value={filters.categoryId}
                onChange={(e) => onChangeFilters({ categoryId: e.target.value })}
              >
                <option value="all">{t.filterCategoryAll}</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {pickText(c.name, lang)}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="filter-level">{t.filterLevel}</label>
              <select
                id="filter-level"
                value={filters.level}
                onChange={(e) => onChangeFilters({ level: e.target.value })}
              >
                <option value="all">{t.filterLevelAll}</option>
                <option value="state">{t.levelState}</option>
                <option value="central">{t.levelCentral}</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="filter-beneficiary">{t.filterBeneficiary}</label>
              <select
                id="filter-beneficiary"
                value={filters.beneficiary}
                onChange={(e) => onChangeFilters({ beneficiary: e.target.value })}
              >
                {BENEFICIARIES.map((b) => (
                  <option key={b.id} value={b.id}>
                    {pickText(b.label, lang)}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="filter-sort">{t.sortBy}</label>
              <select
                id="filter-sort"
                value={filters.sortBy}
                onChange={(e) => onChangeFilters({ sortBy: e.target.value })}
              >
                <option value="featured">{t.sortFeatured}</option>
                <option value="name">{t.sortName}</option>
                <option value="updated">{t.sortUpdated}</option>
              </select>
            </div>
          </div>

          <div className="filter-meta-row">
            <div className="result-count">
              <SlidersHorizontal size={16} aria-hidden="true" />
              <span>{t.resultsShowing(filtered.length, schemes.length)}</span>
            </div>

            {hasActiveFilter && (
              <button
                type="button"
                className="btn btn-link btn-sm"
                onClick={onResetFilters}
              >
                <X size={15} aria-hidden="true" />
                <span>{t.clearFilters}</span>
              </button>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <h2>{t.noResultsTitle}</h2>
            <p>{t.noResultsDesc}</p>
            <button type="button" className="btn btn-primary" onClick={onResetFilters}>
              {t.clearFilters}
            </button>
          </div>
        ) : (
          <div className="schemes-grid">
            {filtered.map((scheme) => (
              <SchemeCard
                key={scheme.id}
                scheme={scheme}
                lang={lang}
                onSelect={onSelectScheme}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
