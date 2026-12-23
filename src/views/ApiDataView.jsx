import { useState } from 'react';
import {
  Database,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';
import { UI_TEXT } from '../data/translations.js';
import { API_PROVIDER_COMPARISON } from '../data/verifiedSchemes.js';

const VERIFIED_OGD_RESOURCES = [
  {
    label: 'PM-KISAN Village & Gender-wise Beneficiaries',
    dept: 'Ministry of Agriculture & Farmers Welfare',
    id: '388208c6-d82a-4190-90df-91aa2c326fec',
    updated: '21/12/2026',
  },
  {
    label: 'PM-KISAN State/UT-wise Eligible Beneficiaries',
    dept: 'Rajya Sabha / MoA&FW',
    id: 'bb4d3a19-ee01-4775-ac2e-11458fab7a1a',
    updated: '04/04/2024',
  },
  {
    label: 'PMFBY Crop Insurance State/UT-wise Details',
    dept: 'Rajya Sabha / MoA&FW',
    id: 'ed6e38bf-2296-4d77-af57-3f31495dfffa',
    updated: '21/02/2023',
  },
  {
    label: 'Karnataka Total Agriculture Land Holders',
    dept: 'Directorate of Economics & Statistics, Karnataka',
    id: '15752518-baff-4672-8186-a41829c70496',
    updated: '14/01/2022',
  },
  {
    label: 'Scheme-wise Funds: Animal Husbandry, Dairying & Fisheries',
    dept: 'Ministry of Fisheries, Animal Husbandry & Dairying',
    id: '8facde7a-24d7-4498-826c-f8ba625ba65f',
    updated: '08/09/2021',
  },
  {
    label: 'Integrated Scheme on Agriculture Census (State/UT-wise)',
    dept: 'Rajya Sabha / MoA&FW',
    id: 'a0aba1a4-ff09-4503-a69b-e6f7f95d5391',
    updated: '28/01/2022',
  },
];

export default function ApiDataView({
  lang,
  apiStatus,
  liveData,
  loadingLive,
  onTestApi,
}) {
  const [customResourceId, setCustomResourceId] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const t = UI_TEXT[lang];

  const isLive = Boolean(liveData?.ok && liveData?.records?.length > 0);
  const columns = isLive ? Object.keys(liveData.records[0]).slice(0, 7) : [];

  const handleTest = (e) => {
    e.preventDefault();
    onTestApi({
      resourceId: customResourceId.trim(),
      state: stateFilter.trim(),
      forceRefresh: true,
    });
  };

  return (
    <div className="section api-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">{t.apiPageTitle}</h1>
          <p className="page-sub">{t.apiPageSub}</p>
        </div>

        {/* Status Card */}
        <div className="api-status-card">
          <div className="api-status-head">
            <div className="api-status-title-row">
              <Database size={24} aria-hidden="true" />
              <h2>{t.apiStatusCardTitle}</h2>
            </div>
            <span className={`api-pill ${isLive ? 'api-pill-live' : 'api-pill-ref'}`}>
              {isLive ? t.apiLiveBadge : t.apiFallbackBadge}
            </span>
          </div>

          <div className="api-status-grid">
            <div className="status-kv">
              <span>Selected Single Provider</span>
              <strong>Open Government Data Platform (data.gov.in)</strong>
            </div>
            <div className="status-kv">
              <span>Server Proxy Route</span>
              <strong>/api/ogd-schemes (Vite dev + Netlify Function)</strong>
            </div>
            <div className="status-kv">
              <span>Key Security</span>
              <strong>
                <ShieldCheck size={15} aria-hidden="true" /> Server-side only (never in client bundle)
              </strong>
            </div>
            <div className="status-kv">
              <span>Proxy Configured</span>
              <strong>{apiStatus?.configured ? 'Yes (DATA_GOV_API_KEY + Resource ID)' : 'Pending user API key'}</strong>
            </div>
          </div>

          {apiStatus?.message && (
            <p className="api-status-msg">{apiStatus.message}</p>
          )}

          <form className="api-test-form" onSubmit={handleTest}>
            <input
              type="text"
              value={customResourceId}
              onChange={(e) => setCustomResourceId(e.target.value)}
              placeholder="Optional Resource UUID (uses DATA_GOV_RESOURCE_ID if empty)"
              aria-label="data.gov.in Resource UUID"
            />
            <input
              type="text"
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              placeholder="Optional state filter (e.g. Karnataka)"
              aria-label="State filter"
            />
            <button type="submit" className="btn btn-primary" disabled={loadingLive}>
              <RefreshCw size={16} className={loadingLive ? 'spin' : ''} aria-hidden="true" />
              <span>{loadingLive ? t.apiTestingBtn : t.apiTestBtn}</span>
            </button>
          </form>

          {liveData && !liveData.ok && (
            <div className="legal-alert" style={{ marginTop: '1rem' }}>
              <AlertTriangle size={20} aria-hidden="true" />
              <p>{liveData.message}</p>
            </div>
          )}

          {isLive && (
            <div className="live-results-section">
              <div className="live-results-meta">
                <strong>{liveData.title}</strong>
                <span>
                  Source: {liveData.source} · Showing {liveData.records.length} of {liveData.total}{' '}
                  {liveData.fromCache ? '(server cached)' : '(live fetch)'}
                </span>
              </div>
              <div className="ogd-table-wrap">
                <table className="ogd-table">
                  <thead>
                    <tr>
                      {columns.map((c) => (
                        <th key={c}>{c}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {liveData.records.slice(0, 15).map((row, idx) => (
                      <tr key={idx}>
                        {columns.map((c) => (
                          <td key={c}>{String(row[c] ?? '—')}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Limitation Note */}
        <div className="limitation-card">
          <AlertTriangle size={24} aria-hidden="true" />
          <div>
            <h3>{t.apiLimitationTitle}</h3>
            <p>{t.apiLimitationDesc}</p>
          </div>
        </div>

        {/* Provider Comparison Table */}
        <section className="api-sub-section">
          <h2 className="section-title">{t.apiComparisonTitle}</h2>
          <div className="ogd-table-wrap">
            <table className="ogd-table comparison-table">
              <thead>
                <tr>
                  <th>Provider</th>
                  <th>Free API</th>
                  <th>Registration</th>
                  <th>PAN / GST Required?</th>
                  <th>API Key</th>
                  <th>Coverage & Notes</th>
                </tr>
              </thead>
              <tbody>
                {API_PROVIDER_COMPARISON.map((row) => (
                  <tr key={row.name} className={row.selected ? 'row-selected' : ''}>
                    <td>
                      <strong>{row.name}</strong>
                      {row.selected && (
                        <span className="selected-tag">
                          <CheckCircle2 size={13} aria-hidden="true" /> Selected
                        </span>
                      )}
                    </td>
                    <td>{row.free}</td>
                    <td>{row.registration}</td>
                    <td>{row.panGst}</td>
                    <td>{row.apiKey}</td>
                    <td>
                      <strong>{row.coverage}</strong>
                      <div className="table-note">{row.notes}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Verified Public Resource IDs */}
        <section className="api-sub-section">
          <h2 className="section-title">Verified Public Resource IDs on data.gov.in</h2>
          <div className="ogd-table-wrap">
            <table className="ogd-table">
              <thead>
                <tr>
                  <th>Dataset Title</th>
                  <th>Department / Source</th>
                  <th>Updated</th>
                  <th>Resource ID (UUID)</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {VERIFIED_OGD_RESOURCES.map((res) => (
                  <tr key={res.id}>
                    <td><strong>{res.label}</strong></td>
                    <td>{res.dept}</td>
                    <td>{res.updated}</td>
                    <td><code>{res.id}</code></td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => {
                          setCustomResourceId(res.id);
                          onTestApi({ resourceId: res.id, state: stateFilter.trim(), forceRefresh: true });
                        }}
                      >
                        Use &amp; Test
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Setup Guide */}
        <section className="api-sub-section">
          <h2 className="section-title">{t.apiSetupTitle}</h2>
          <ol className="steps-list">
            <li className="step-item">
              <span className="step-number">1</span>
              <div className="step-text">
                Register a free account at{' '}
                <a href="https://www.data.gov.in" target="_blank" rel="noreferrer">
                  data.gov.in <ExternalLink size={13} aria-hidden="true" />
                </a>{' '}
                using your email/mobile OTP (no PAN, GST, or business verification needed).
              </div>
            </li>
            <li className="step-item">
              <span className="step-number">2</span>
              <div className="step-text">
                Open <strong>My Account → API Key</strong> on data.gov.in to copy your personal API key.
              </div>
            </li>
            <li className="step-item">
              <span className="step-number">3</span>
              <div className="step-text">
                Search the catalog for an agriculture/scheme dataset (such as PM-KISAN, PMFBY, or Karnataka agriculture data) and copy its <strong>Resource ID (UUID)</strong> from the dataset’s API tab.
              </div>
            </li>
            <li className="step-item">
              <span className="step-number">4</span>
              <div className="step-text">
                Copy <code>.env.example</code> to <code>.env</code> locally (never commit it!), paste <code>DATA_GOV_API_KEY</code> and <code>DATA_GOV_RESOURCE_ID</code>, and restart <code>npm run dev</code>. On Netlify, add the exact same variables under <em>Site settings → Environment variables</em>.
              </div>
            </li>
          </ol>
        </section>
      </div>
    </div>
  );
}
