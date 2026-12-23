import { VERIFIED_SCHEMES } from '../data/verifiedSchemes.js';

const CACHE_KEY_STATUS = 'rm_ogd_status_v1';
const CACHE_KEY_RECORDS = 'rm_ogd_records_v1';
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes client-side cache

function readCache(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || Date.now() - parsed.savedAt > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify({ savedAt: Date.now(), data }));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Checks whether the secure server-side proxy for data.gov.in is configured.
 * Never touches or requests API keys in the browser.
 */
export async function fetchApiStatus({ forceRefresh = false } = {}) {
  if (!forceRefresh) {
    const cached = readCache(CACHE_KEY_STATUS);
    if (cached) return cached;
  }

  try {
    const res = await fetch('/api/ogd-status', { headers: { Accept: 'application/json' } });
    if (!res.ok) {
      throw new Error(`Status endpoint returned HTTP ${res.status}`);
    }
    const data = await res.json();
    writeCache(CACHE_KEY_STATUS, data);
    return data;
  } catch {
    return {
      ok: false,
      provider: 'data.gov.in',
      providerName: 'Open Government Data (OGD) Platform India',
      configured: false,
      hasApiKey: false,
      resourceCount: 0,
      resources: [],
      message:
        'Server proxy not reachable in this static preview. Verified official-source catalog is active.',
    };
  }
}

/**
 * Fetches live records from the single selected API provider (data.gov.in)
 * via the secure server proxy (/api/ogd-schemes).
 */
export async function fetchLiveOgdRecords({
  resourceId = '',
  limit = 20,
  offset = 0,
  state = '',
  forceRefresh = false,
} = {}) {
  const cacheKey = `${CACHE_KEY_RECORDS}_${resourceId || 'default'}_${limit}_${offset}_${state}`;
  if (!forceRefresh) {
    const cached = readCache(cacheKey);
    if (cached) return { ...cached, fromBrowserCache: true };
  }

  const params = new URLSearchParams({
    limit: String(limit),
    offset: String(offset),
  });
  if (resourceId) params.set('resourceId', resourceId);
  if (state) params.set('state', state);

  try {
    const res = await fetch(`/api/ogd-schemes?${params.toString()}`, {
      headers: { Accept: 'application/json' },
    });
    const data = await res.json();
    if (data && data.ok) {
      const normalized = {
        ...data,
        records: deduplicateRecords(data.records || []),
      };
      writeCache(cacheKey, normalized);
      return normalized;
    }
    return data;
  } catch {
    return {
      ok: false,
      reason: 'network_error',
      provider: 'data.gov.in',
      message: 'Could not reach the /api/ogd-schemes proxy endpoint. Showing verified catalog.',
      records: [],
    };
  }
}

/**
 * Deduplicates tabular API records cleanly using serialized normalized values.
 */
function deduplicateRecords(records) {
  const seen = new Set();
  const out = [];
  for (const row of records) {
    if (!row || typeof row !== 'object') continue;
    const key = JSON.stringify(row);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(row);
  }
  return out;
}

/**
 * Attempts to match live data.gov.in records to a scheme based on keywords
 * without fabricating any missing numbers.
 */
export function findMatchingOgdRecords(scheme, livePayload) {
  if (!livePayload?.ok || !Array.isArray(livePayload.records) || livePayload.records.length === 0) {
    return [];
  }
  const needles = [
    scheme.shortTitle?.en,
    ...(scheme.keywords || []).slice(0, 4),
  ]
    .filter(Boolean)
    .map((s) => String(s).toLowerCase());

  return livePayload.records
    .filter((row) => {
      const haystack = Object.values(row)
        .filter((v) => v != null)
        .join(' ')
        .toLowerCase();
      return (
        haystack.includes('karnataka') ||
        needles.some((needle) => needle.length >= 4 && haystack.includes(needle))
      );
    })
    .slice(0, 5);
}

/**
 * Returns the deduplicated verified scheme catalog.
 */
export function getVerifiedSchemes() {
  const seen = new Set();
  return VERIFIED_SCHEMES.filter((scheme) => {
    if (!scheme?.id || seen.has(scheme.id)) return false;
    seen.add(scheme.id);
    return true;
  });
}

/**
 * Bilingual search + filtering across scheme name, department, overview,
 * benefits, and Kannada/English keywords.
 */
export function filterSchemes(
  schemes,
  { query = '', categoryId = 'all', level = 'all', beneficiary = 'all', sortBy = 'featured' } = {}
) {
  const q = query.trim().toLowerCase();

  let list = schemes.filter((s) => {
    if (categoryId !== 'all' && s.categoryId !== categoryId) return false;
    if (level !== 'all') {
      if (level === 'state' && s.level !== 'state' && s.level !== 'joint') return false;
      if (level === 'central' && s.level !== 'central' && s.level !== 'joint') return false;
    }
    if (beneficiary !== 'all' && !(s.beneficiaries || []).includes(beneficiary)) return false;

    if (q) {
      const haystack = [
        s.name?.en,
        s.name?.kn,
        s.shortTitle?.en,
        s.shortTitle?.kn,
        s.department?.en,
        s.department?.kn,
        s.benefitHighlight?.en,
        s.benefitHighlight?.kn,
        s.overview?.en,
        s.overview?.kn,
        ...(s.keywords || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return q.split(/\s+/).every((term) => haystack.includes(term));
    }

    return true;
  });

  if (sortBy === 'name') {
    list = [...list].sort((a, b) => (a.name?.en || '').localeCompare(b.name?.en || ''));
  } else if (sortBy === 'updated') {
    list = [...list].sort((a, b) => (b.lastVerified || '').localeCompare(a.lastVerified || ''));
  } else {
    list = [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }

  return list;
}
