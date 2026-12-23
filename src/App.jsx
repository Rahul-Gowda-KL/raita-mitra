import { useEffect, useMemo, useState, useCallback } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomeView from './views/HomeView.jsx';
import SchemesView from './views/SchemesView.jsx';
import CategoriesView from './views/CategoriesView.jsx';
import SchemeDetailView from './views/SchemeDetailView.jsx';
import ApiDataView from './views/ApiDataView.jsx';
import {
  fetchApiStatus,
  fetchLiveOgdRecords,
  getVerifiedSchemes,
} from './services/schemeApi.js';

const DEFAULT_FILTERS = {
  query: '',
  categoryId: 'all',
  level: 'all',
  beneficiary: 'all',
  sortBy: 'featured',
};

function parseHash() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw || raw === 'home') return { view: 'home', schemeId: null };
  if (raw === 'schemes') return { view: 'schemes', schemeId: null };
  if (raw === 'categories') return { view: 'categories', schemeId: null };
  if (raw === 'api-data') return { view: 'api-data', schemeId: null };
  if (raw.startsWith('scheme/')) {
    return { view: 'detail', schemeId: raw.slice('scheme/'.length) };
  }
  return { view: 'home', schemeId: null };
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('rm_lang');
      return saved === 'kn' || saved === 'en' ? saved : 'en';
    } catch {
      return 'en';
    }
  });
  const [route, setRoute] = useState(parseHash);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [apiStatus, setApiStatus] = useState(null);
  const [liveData, setLiveData] = useState(null);
  const [loadingLive, setLoadingLive] = useState(false);

  const schemes = useMemo(() => getVerifiedSchemes(), []);

  useEffect(() => {
    document.documentElement.lang = lang === 'kn' ? 'kn' : 'en';
    try {
      localStorage.setItem('rm_lang', lang);
    } catch {
      // Ignore storage failures
    }
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const loadLiveData = useCallback(
    async ({ resourceId = '', state = '', forceRefresh = false } = {}) => {
      setLoadingLive(true);
      try {
        const result = await fetchLiveOgdRecords({
          resourceId,
          state,
          limit: 20,
          forceRefresh,
        });
        setLiveData(result);
      } finally {
        setLoadingLive(false);
      }
    },
    []
  );

  useEffect(() => {
    let active = true;
    fetchApiStatus().then((status) => {
      if (!active) return;
      setApiStatus(status);
      if (status?.configured) {
        loadLiveData();
      }
    });
    return () => {
      active = false;
    };
  }, [loadLiveData]);

  const navigate = (view, schemeId = null) => {
    if (view === 'detail' && schemeId) {
      window.location.hash = `#/scheme/${encodeURIComponent(schemeId)}`;
    } else if (view === 'home') {
      window.location.hash = '#/home';
    } else {
      window.location.hash = `#/${view}`;
    }
  };

  const handleSelectCategory = (categoryId) => {
    setFilters({ ...DEFAULT_FILTERS, categoryId });
    navigate('schemes');
  };

  const handleSelectScheme = (schemeId) => {
    navigate('detail', schemeId);
  };

  const handleChangeFilters = (patch) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const activeScheme =
    route.view === 'detail'
      ? schemes.find((s) => s.id === route.schemeId) || null
      : null;

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Header
        lang={lang}
        onToggleLang={setLang}
        route={route}
        onNavigate={(view) => navigate(view)}
      />

      <main id="main-content" className="main-content">
        {route.view === 'home' && (
          <HomeView
            lang={lang}
            schemes={schemes}
            apiStatus={apiStatus}
            liveData={liveData}
            loadingLive={loadingLive}
            onRefreshLive={() => loadLiveData({ forceRefresh: true })}
            onSelectScheme={handleSelectScheme}
            onNavigate={(view) => navigate(view)}
          />
        )}

        {route.view === 'schemes' && (
          <SchemesView
            lang={lang}
            schemes={schemes}
            filters={filters}
            onChangeFilters={handleChangeFilters}
            onResetFilters={handleResetFilters}
            onSelectScheme={handleSelectScheme}
          />
        )}

        {route.view === 'categories' && (
          <CategoriesView
            lang={lang}
            schemes={schemes}
            onSelectCategory={handleSelectCategory}
            onSelectScheme={handleSelectScheme}
          />
        )}

        {route.view === 'detail' && (
          <SchemeDetailView
            lang={lang}
            scheme={activeScheme}
            allSchemes={schemes}
            liveData={liveData}
            onBack={() => navigate('schemes')}
            onSelectScheme={handleSelectScheme}
            onSelectCategory={handleSelectCategory}
          />
        )}

        {route.view === 'api-data' && (
          <ApiDataView
            lang={lang}
            apiStatus={apiStatus}
            liveData={liveData}
            loadingLive={loadingLive}
            onTestApi={loadLiveData}
          />
        )}
      </main>

      <Footer lang={lang} onNavigate={(view) => navigate(view)} />
    </div>
  );
}
