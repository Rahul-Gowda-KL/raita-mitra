import { useState, useMemo, useRef } from 'react';
import {
  ArrowRight,
  Database,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  IdCard,
  FileText,
  Landmark,
  Clock,
  RefreshCw,
  LayoutGrid,
  List,
  Layers,
  Search,
  Building2,
} from 'lucide-react';
import { CATEGORIES, CATEGORY_BY_ID } from '../data/categories.js';
import { UI_TEXT, pickText } from '../data/translations.js';
import { filterSchemes } from '../services/schemeApi.js';
import CategoryIcon from '../components/CategoryIcon.jsx';
import SchemeCard, { LevelBadge } from '../components/SchemeCard.jsx';

export default function HomeView({
  lang,
  schemes,
  apiStatus,
  liveData,
  loadingLive,
  onRefreshLive,
  onSelectScheme,
  onNavigate,
}) {
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grouped'); // 'grouped' | 'list' | 'cards'
  const [optionalQuery, setOptionalQuery] = useState('');
  const listSectionRef = useRef(null);
  const t = UI_TEXT[lang];

  const stateCount = schemes.filter((s) => s.level === 'state' || s.level === 'joint').length;
  const centralCount = schemes.filter((s) => s.level === 'central' || s.level === 'joint').length;
  const latestSchemes = [...schemes]
    .sort((a, b) => (b.lastVerified || '').localeCompare(a.lastVerified || ''))
    .slice(0, 4);

  const countByCategory = useMemo(
    () =>
      schemes.reduce((acc, s) => {
        acc[s.categoryId] = (acc[s.categoryId] || 0) + 1;
        return acc;
      }, {}),
    [schemes]
  );

  const visibleSchemes = useMemo(
    () =>
      filterSchemes(schemes, {
        query: optionalQuery,
        categoryId: selectedCategory,
        level: selectedLevel,
        sortBy: 'featured',
      }),
    [schemes, optionalQuery, selectedCategory, selectedLevel]
  );

  const groupedCategories = useMemo(() => {
    const activeCats =
      selectedCategory === 'all'
        ? CATEGORIES
        : CATEGORIES.filter((c) => c.id === selectedCategory);
    return activeCats
      .map((cat) => ({
        category: cat,
        items: visibleSchemes.filter((s) => s.categoryId === cat.id),
      }))
      .filter((g) => g.items.length > 0);
  }, [visibleSchemes, selectedCategory]);

  const jumpToList = (catId = null, level = null) => {
    if (catId !== null) setSelectedCategory(catId);
    if (level !== null) setSelectedLevel(level);
    listSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const isLive = Boolean(liveData?.ok && liveData?.records?.length > 0);

  return (
    <div className="home-view">
      {/* Compact Welcoming Header Banner — NO forced search box */}
      <section className="hero-section hero-compact">
        <div className="hero-pattern" aria-hidden="true" />
        <div className="container hero-compact-inner">
          <div className="hero-badge">
            <span className="hero-dot" aria-hidden="true" />
            <span>{t.heroBadge}</span>
          </div>

          <h1 className="hero-title">{t.heroTitle}</h1>
          <p className="hero-subtitle">{t.heroSubtitle}</p>

          <div className="hero-action-row">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => jumpToList('all', 'all')}
            >
              <span>
                {t.schemesJumpBtn} ({schemes.length})
              </span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn hero-ghost-btn"
              onClick={() => jumpToList('all', 'state')}
            >
              {t.levelState} ({stateCount})
            </button>
            <button
              type="button"
              className="btn hero-ghost-btn"
              onClick={() => jumpToList('all', 'central')}
            >
              {t.levelCentral} ({centralCount})
            </button>
          </div>
        </div>
      </section>

      {/* Transparent API Status Strip */}
      <section className="api-banner-wrap">
        <div className="container">
          <div className={`api-banner ${isLive ? 'is-live' : 'is-fallback'}`}>
            <div className="api-banner-left">
              <div className="api-banner-icon">
                {isLive ? (
                  <CheckCircle2 size={20} aria-hidden="true" />
                ) : (
                  <Database size={20} aria-hidden="true" />
                )}
              </div>
              <div>
                <div className="api-banner-title">
                  <span>{isLive ? t.apiBannerTitleLive : t.apiBannerTitleFallback}</span>
                  <span className={`api-pill ${isLive ? 'api-pill-live' : 'api-pill-ref'}`}>
                    {isLive
                      ? t.sourceTagApi
                      : apiStatus
                        ? t.apiFallbackBadge
                        : t.apiLoadingBadge}
                  </span>
                </div>
                <p className="api-banner-desc">
                  {isLive
                    ? `${liveData.title} — ${liveData.records.length} live records loaded from api.data.gov.in.`
                    : t.apiBannerDescFallback}
                </p>
              </div>
            </div>

            <div className="api-banner-actions">
              {apiStatus?.configured && (
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={onRefreshLive}
                  disabled={loadingLive}
                >
                  <RefreshCw size={15} className={loadingLive ? 'spin' : ''} aria-hidden="true" />
                  <span>{t.liveDataRefresh}</span>
                </button>
              )}
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => onNavigate('api-data')}
              >
                <span>{t.apiBannerBtn}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Honest Vibe-Coded Accuracy Disclaimer */}
      <section className="disclaimer-strip-wrap">
        <div className="container">
          <div className="vibe-disclaimer-bar" role="note" aria-label={t.vibeCodedTitle}>
            <AlertTriangle size={20} aria-hidden="true" />
            <p>
              <strong>{t.vibeCodedTitle}:</strong> {t.vibeCodedNotice}
            </p>
          </div>
        </div>
      </section>

      {/* IMMEDIATE FULL LIST OF SCHEMES — No searching needed */}
      <section className="section schemes-showcase-section" ref={listSectionRef}>
        <div className="container">
          <div className="showcase-header">
            <div>
              <h2 className="section-title">
                {t.allSchemesLiveHeading} ({visibleSchemes.length})
              </h2>
              <p className="section-sub">{t.allSchemesLiveSub}</p>
            </div>

            <div className="view-mode-switch" role="group" aria-label="List layout">
              <button
                type="button"
                className={`mode-btn ${viewMode === 'grouped' ? 'active' : ''}`}
                onClick={() => setViewMode('grouped')}
                aria-pressed={viewMode === 'grouped'}
              >
                <Layers size={16} aria-hidden="true" />
                <span>{t.viewModeGrouped}</span>
              </button>
              <button
                type="button"
                className={`mode-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
                aria-pressed={viewMode === 'list'}
              >
                <List size={16} aria-hidden="true" />
                <span>{t.viewModeList}</span>
              </button>
              <button
                type="button"
                className={`mode-btn ${viewMode === 'cards' ? 'active' : ''}`}
                onClick={() => setViewMode('cards')}
                aria-pressed={viewMode === 'cards'}
              >
                <LayoutGrid size={16} aria-hidden="true" />
                <span>{t.viewModeCards}</span>
              </button>
            </div>
          </div>

          {/* One-tap Level Tabs + Optional Tiny Filter */}
          <div className="one-tap-bar">
            <div className="level-tabs" role="tablist" aria-label={t.filterLevel}>
              <button
                type="button"
                role="tab"
                aria-selected={selectedLevel === 'all'}
                className={`level-tab ${selectedLevel === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedLevel('all')}
              >
                {t.tabAll} ({schemes.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={selectedLevel === 'state'}
                className={`level-tab ${selectedLevel === 'state' ? 'active' : ''}`}
                onClick={() => setSelectedLevel('state')}
              >
                {t.tabState} ({stateCount})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={selectedLevel === 'central'}
                className={`level-tab ${selectedLevel === 'central' ? 'active' : ''}`}
                onClick={() => setSelectedLevel('central')}
              >
                {t.tabCentral} ({centralCount})
              </button>
            </div>

            <div className="optional-filter-box">
              <Search size={16} aria-hidden="true" />
              <input
                type="search"
                value={optionalQuery}
                onChange={(e) => setOptionalQuery(e.target.value)}
                placeholder={t.optionalSearchPlaceholder}
                aria-label={t.optionalSearchPlaceholder}
              />
            </div>
          </div>

          {/* One-tap Category Pills */}
          <div className="category-pill-strip" role="group" aria-label={t.filterCategory}>
            <button
              type="button"
              className={`cat-pill ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              {t.tabAll} ({schemes.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`cat-pill ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                <CategoryIcon name={cat.icon} size={15} />
                <span>{pickText(cat.shortName, lang)}</span>
                <span className="cat-pill-num">{countByCategory[cat.id] || 0}</span>
              </button>
            ))}
          </div>

          {/* Visible Scheme Content */}
          {visibleSchemes.length === 0 ? (
            <div className="empty-state">
              <h2>{t.noResultsTitle}</h2>
              <p>{t.noResultsDesc}</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedLevel('all');
                  setOptionalQuery('');
                }}
              >
                {t.clearFilters}
              </button>
            </div>
          ) : viewMode === 'grouped' ? (
            <div className="grouped-sectors">
              {groupedCategories.map(({ category, items }) => (
                <div key={category.id} className="sector-group-block">
                  <div className="sector-group-header">
                    <div
                      className="sector-group-icon"
                      style={{ color: category.color, backgroundColor: category.bg }}
                    >
                      <CategoryIcon name={category.icon} size={22} />
                    </div>
                    <div>
                      <h3 className="sector-group-title">{pickText(category.name, lang)}</h3>
                      <p className="sector-group-desc">{pickText(category.description, lang)}</p>
                    </div>
                    <span className="sector-group-count">
                      {t.schemesCount(items.length)}
                    </span>
                  </div>

                  <div className="scheme-list-rows">
                    {items.map((scheme) => (
                      <button
                        key={scheme.id}
                        type="button"
                        className="scheme-list-row"
                        onClick={() => onSelectScheme(scheme.id)}
                      >
                        <div className="scheme-row-left">
                          <div className="scheme-row-badges">
                            <LevelBadge level={scheme.level} lang={lang} />
                            <span className="scheme-row-benefit">
                              <CheckCircle2 size={14} aria-hidden="true" />
                              {pickText(scheme.benefitHighlight, lang)}
                            </span>
                          </div>
                          <h4 className="scheme-row-title">{pickText(scheme.name, lang)}</h4>
                          <p className="scheme-row-summary">{pickText(scheme.overview, lang)}</p>
                          <span className="scheme-row-dept">
                            <Building2 size={14} aria-hidden="true" />
                            {pickText(scheme.department, lang)}
                          </span>
                        </div>
                        <div className="scheme-row-cta">
                          <span>{t.viewDetails}</span>
                          <ArrowRight size={17} aria-hidden="true" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : viewMode === 'list' ? (
            <div className="scheme-list-rows flat-list">
              {visibleSchemes.map((scheme, idx) => {
                const cat = CATEGORY_BY_ID[scheme.categoryId];
                return (
                  <button
                    key={scheme.id}
                    type="button"
                    className="scheme-list-row"
                    onClick={() => onSelectScheme(scheme.id)}
                  >
                    <div className="scheme-row-index">{idx + 1}</div>
                    <div className="scheme-row-left">
                      <div className="scheme-row-badges">
                        <LevelBadge level={scheme.level} lang={lang} />
                        {cat && (
                          <span
                            className="badge badge-category"
                            style={{ color: cat.color, backgroundColor: cat.bg }}
                          >
                            <CategoryIcon name={cat.icon} size={13} />
                            <span>{pickText(cat.shortName, lang)}</span>
                          </span>
                        )}
                        <span className="scheme-row-benefit">
                          <CheckCircle2 size={14} aria-hidden="true" />
                          {pickText(scheme.benefitHighlight, lang)}
                        </span>
                      </div>
                      <h4 className="scheme-row-title">{pickText(scheme.name, lang)}</h4>
                      <p className="scheme-row-summary">{pickText(scheme.overview, lang)}</p>
                    </div>
                    <div className="scheme-row-cta">
                      <span>{t.viewDetails}</span>
                      <ArrowRight size={17} aria-hidden="true" />
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="schemes-grid">
              {visibleSchemes.map((scheme) => (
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
      </section>

      {/* Before You Apply in Karnataka */}
      <section className="section section-tinted">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">{t.sectionPrepTitle}</h2>
              <p className="section-sub">{t.sectionPrepSub}</p>
            </div>
          </div>

          <div className="prep-grid">
            <div className="prep-card">
              <div className="prep-icon">
                <IdCard size={26} aria-hidden="true" />
              </div>
              <h3>{t.prep1Title}</h3>
              <p>{t.prep1Desc}</p>
            </div>
            <div className="prep-card">
              <div className="prep-icon">
                <FileText size={26} aria-hidden="true" />
              </div>
              <h3>{t.prep2Title}</h3>
              <p>{t.prep2Desc}</p>
            </div>
            <div className="prep-card">
              <div className="prep-icon">
                <Landmark size={26} aria-hidden="true" />
              </div>
              <h3>{t.prep3Title}</h3>
              <p>{t.prep3Desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Updates & Live API Preview */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">{t.sectionUpdatesTitle}</h2>
              <p className="section-sub">{t.sectionUpdatesSub}</p>
            </div>
          </div>

          <div className="updates-grid">
            <div className="updates-list">
              {latestSchemes.map((scheme) => (
                <button
                  key={scheme.id}
                  type="button"
                  className="update-row"
                  onClick={() => onSelectScheme(scheme.id)}
                >
                  <div className="update-row-main">
                    <div className="update-row-meta">
                      <LevelBadge level={scheme.level} lang={lang} />
                      <span className="update-date">
                        <Clock size={13} aria-hidden="true" />
                        {scheme.lastVerified}
                      </span>
                    </div>
                    <h3 className="update-row-title">{pickText(scheme.name, lang)}</h3>
                    <p className="update-row-benefit">{pickText(scheme.benefitHighlight, lang)}</p>
                  </div>
                  <ArrowRight size={18} className="update-arrow" aria-hidden="true" />
                </button>
              ))}
            </div>

            <div className="live-preview-card">
              <div className="live-preview-head">
                <Database size={20} aria-hidden="true" />
                <h3>{t.liveDataTableTitle}</h3>
              </div>

              {isLive ? (
                <div className="live-records-mini">
                  <p className="live-dataset-meta">
                    <strong>{liveData.title}</strong> ({liveData.records.length} / {liveData.total})
                  </p>
                  <ul className="live-row-list">
                    {liveData.records.slice(0, 4).map((row, idx) => {
                      const entries = Object.entries(row).slice(0, 3);
                      return (
                        <li key={idx} className="live-row-item">
                          {entries.map(([k, v]) => (
                            <span key={k} className="live-kv">
                              <strong>{k}:</strong> {String(v ?? '—')}
                            </span>
                          ))}
                        </li>
                      );
                    })}
                  </ul>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => onNavigate('api-data')}
                  >
                    {t.apiBannerBtn}
                  </button>
                </div>
              ) : (
                <div className="live-empty-box">
                  <AlertCircle size={22} aria-hidden="true" />
                  <p>{t.liveDataEmpty}</p>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onNavigate('api-data')}
                  >
                    {t.apiBannerBtn}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
