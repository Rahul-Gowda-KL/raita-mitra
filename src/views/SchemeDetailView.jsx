import { useState } from 'react';
import {
  ArrowLeft,
  Building2,
  CalendarCheck,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  FileCheck2,
  ListOrdered,
  Printer,
  Share2,
  Check,
  Database,
  Square,
  CheckSquare,
} from 'lucide-react';
import { CATEGORY_BY_ID } from '../data/categories.js';
import { UI_TEXT, pickText } from '../data/translations.js';
import { findMatchingOgdRecords } from '../services/schemeApi.js';
import CategoryIcon from '../components/CategoryIcon.jsx';
import SchemeCard, { LevelBadge } from '../components/SchemeCard.jsx';

export default function SchemeDetailView({
  lang,
  scheme,
  allSchemes,
  liveData,
  onBack,
  onSelectScheme,
  onSelectCategory,
}) {
  const [checkedDocs, setCheckedDocs] = useState({});
  const [copied, setCopied] = useState(false);
  const t = UI_TEXT[lang];

  if (!scheme) {
    return (
      <div className="section container">
        <div className="empty-state">
          <h2>{t.noResultsTitle}</h2>
          <button type="button" className="btn btn-primary" onClick={onBack}>
            {t.backToSchemes}
          </button>
        </div>
      </div>
    );
  }

  const category = CATEGORY_BY_ID[scheme.categoryId];
  const secondaryLang = lang === 'en' ? 'kn' : 'en';
  const benefits = scheme.benefits?.[lang] || scheme.benefits?.en || [];
  const eligibility = scheme.eligibility?.[lang] || scheme.eligibility?.en || [];
  const documents = scheme.documents?.[lang] || scheme.documents?.en || [];
  const steps = scheme.steps?.[lang] || scheme.steps?.en || [];
  const matchingOgd = findMatchingOgdRecords(scheme, liveData);

  const relatedSchemes = allSchemes
    .filter((s) => s.id !== scheme.id && s.categoryId === scheme.categoryId)
    .slice(0, 3);

  const toggleDoc = (idx) => {
    setCheckedDocs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="section detail-page">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <button type="button" onClick={onBack} className="breadcrumb-back">
            <ArrowLeft size={17} aria-hidden="true" />
            <span>{t.backToSchemes}</span>
          </button>
        </nav>

        <article className="detail-card">
          <header className="detail-header">
            <div className="detail-badges">
              <LevelBadge level={scheme.level} lang={lang} />
              {category && (
                <button
                  type="button"
                  className="badge badge-category badge-clickable"
                  style={{ color: category.color, backgroundColor: category.bg }}
                  onClick={() => onSelectCategory(category.id)}
                >
                  <CategoryIcon name={category.icon} size={14} />
                  <span>{pickText(category.name, lang)}</span>
                </button>
              )}
              <span className="badge badge-verified">
                <CalendarCheck size={13} aria-hidden="true" />
                <span>
                  {t.lastVerifiedLabel}: {scheme.lastVerified}
                </span>
              </span>
            </div>

            <h1 className="detail-title">{pickText(scheme.name, lang)}</h1>
            <p className="detail-title-secondary">{pickText(scheme.name, secondaryLang)}</p>

            <div className="detail-meta-row">
              <div className="detail-dept">
                <Building2 size={18} aria-hidden="true" />
                <div>
                  <span className="meta-label">{t.departmentLabel}</span>
                  <span className="meta-value">{pickText(scheme.department, lang)}</span>
                </div>
              </div>
              <div className="detail-highlight-box">
                <CheckCircle2 size={20} aria-hidden="true" />
                <span>{pickText(scheme.benefitHighlight, lang)}</span>
              </div>
            </div>

            <div className="detail-actions">
              <a
                href={scheme.applyUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <span>{t.officialApplyBtn}</span>
                <ExternalLink size={17} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => window.print()}
              >
                <Printer size={17} aria-hidden="true" />
                <span>{t.printChecklistBtn}</span>
              </button>
              <button type="button" className="btn btn-outline" onClick={handleCopyLink}>
                {copied ? <Check size={17} aria-hidden="true" /> : <Share2 size={17} aria-hidden="true" />}
                <span>{copied ? t.copiedText : t.shareBtn}</span>
              </button>
            </div>
          </header>

          <div className="detail-body">
            {/* Overview */}
            <section className="detail-section">
              <h2>{t.detailOverview}</h2>
              <p className="detail-prose">{pickText(scheme.overview, lang)}</p>
            </section>

            {/* Benefits */}
            <section className="detail-section detail-section-highlight">
              <h2>
                <CheckCircle2 size={21} aria-hidden="true" />
                <span>{t.detailBenefits}</span>
              </h2>
              <ul className="detail-bullet-list">
                {benefits.length > 0 ? (
                  benefits.map((item, idx) => <li key={idx}>{item}</li>)
                ) : (
                  <li>{t.missingFieldNote}</li>
                )}
              </ul>
            </section>

            {/* Eligibility */}
            <section className="detail-section">
              <h2>{t.detailEligibility}</h2>
              <div className="legal-alert">
                <AlertTriangle size={20} aria-hidden="true" />
                <p>{t.detailEligibilityNote}</p>
              </div>
              <ul className="detail-bullet-list">
                {eligibility.length > 0 ? (
                  eligibility.map((item, idx) => <li key={idx}>{item}</li>)
                ) : (
                  <li>{t.missingFieldNote}</li>
                )}
              </ul>
            </section>

            {/* Required Documents Interactive Checklist */}
            <section className="detail-section">
              <h2>
                <FileCheck2 size={21} aria-hidden="true" />
                <span>{t.detailDocuments}</span>
              </h2>
              <p className="detail-hint">{t.detailDocumentsHint}</p>
              <ul className="doc-checklist">
                {documents.map((doc, idx) => {
                  const done = Boolean(checkedDocs[idx]);
                  return (
                    <li key={idx}>
                      <button
                        type="button"
                        className={`doc-check-btn ${done ? 'checked' : ''}`}
                        onClick={() => toggleDoc(idx)}
                        aria-pressed={done}
                      >
                        {done ? (
                          <CheckSquare size={20} aria-hidden="true" />
                        ) : (
                          <Square size={20} aria-hidden="true" />
                        )}
                        <span>{doc}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* Step-by-step Application Procedure */}
            <section className="detail-section">
              <h2>
                <ListOrdered size={21} aria-hidden="true" />
                <span>{t.detailSteps}</span>
              </h2>
              <ol className="steps-list">
                {steps.map((step, idx) => (
                  <li key={idx} className="step-item">
                    <span className="step-number">{idx + 1}</span>
                    <span className="step-text">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* Official Links & Sources */}
            <section className="detail-section detail-sources-box">
              <h2>{t.detailSources}</h2>
              <div className="sources-grid">
                <a
                  href={scheme.applyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="source-link-card"
                >
                  <div>
                    <span className="meta-label">{t.detailApplyLink}</span>
                    <strong>{scheme.applyUrl.replace(/^https?:\/\//, '')}</strong>
                  </div>
                  <ExternalLink size={18} aria-hidden="true" />
                </a>
                <a
                  href={scheme.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="source-link-card"
                >
                  <div>
                    <span className="meta-label">{t.detailSourceLink}</span>
                    <strong>{scheme.sourceLabel}</strong>
                  </div>
                  <ExternalLink size={18} aria-hidden="true" />
                </a>
              </div>
              <p className="detail-source-foot">
                {t.lastVerifiedLabel}: <strong>{scheme.lastVerified}</strong>
              </p>
            </section>

            {/* Optional Live Matching Open Data Records */}
            {matchingOgd.length > 0 && (
              <section className="detail-section">
                <h2>
                  <Database size={21} aria-hidden="true" />
                  <span>{t.detailLiveMetrics}</span>
                </h2>
                <div className="ogd-table-wrap">
                  <table className="ogd-table">
                    <thead>
                      <tr>
                        {Object.keys(matchingOgd[0]).slice(0, 6).map((col) => (
                          <th key={col}>{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {matchingOgd.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {Object.keys(matchingOgd[0]).slice(0, 6).map((col) => (
                            <td key={col}>{String(row[col] ?? '—')}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </div>
        </article>

        {/* Related Schemes */}
        {relatedSchemes.length > 0 && (
          <section className="related-section">
            <h2 className="section-title">{t.detailRelated}</h2>
            <div className="schemes-grid">
              {relatedSchemes.map((s) => (
                <SchemeCard
                  key={s.id}
                  scheme={s}
                  lang={lang}
                  onSelect={onSelectScheme}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
