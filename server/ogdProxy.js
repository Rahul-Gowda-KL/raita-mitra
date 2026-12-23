// Shared server-side helper for calling the SINGLE selected API provider:
// Open Government Data Platform India (https://api.data.gov.in)
// Keeps DATA_GOV_API_KEY strictly on the server (never bundled into client JS).

const OGD_BASE_URL = 'https://api.data.gov.in/resource';

const DEFAULT_HEADERS = {
  Accept: 'application/json',
  'User-Agent': 'RaitaMitra/1.0 (+Karnataka-Farmer-Scheme-Portal)',
};

const responseCache = new Map();

export function parseResourceList(env) {
  const resources = [];
  const primaryId = (env.DATA_GOV_RESOURCE_ID || '').trim();
  if (primaryId) {
    resources.push({
      key: 'primary',
      label: 'Primary Agriculture & Scheme Dataset',
      resourceId: primaryId,
    });
  }

  const extra = (env.DATA_GOV_EXTRA_RESOURCES || '').trim();
  if (extra) {
    for (const entry of extra.split(',')) {
      const trimmed = entry.trim();
      if (!trimmed) continue;
      const [labelPart, idPart] = trimmed.includes(':')
        ? trimmed.split(':', 2)
        : ['Dataset', trimmed];
      const resourceId = (idPart || '').trim();
      if (!resourceId) continue;
      resources.push({
        key: labelPart.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'extra',
        label: labelPart.trim() || 'Additional OGD Dataset',
        resourceId,
      });
    }
  }

  return resources;
}

function getCacheTtlMs(env) {
  const seconds = Number(env.DATA_GOV_CACHE_TTL_SECONDS || 1800);
  if (!Number.isFinite(seconds) || seconds < 60) return 30 * 60 * 1000;
  return seconds * 1000;
}

function isValidUuid(id) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
}

export async function fetchOgdResource({
  apiKey,
  resourceId,
  limit = 25,
  offset = 0,
  filters = {},
  cacheTtlMs = 30 * 60 * 1000,
}) {
  if (!isValidUuid(resourceId)) {
    throw new Error('Invalid data.gov.in resource ID format (expected UUID).');
  }

  const safeLimit = Math.min(Math.max(Number(limit) || 25, 1), 100);
  const safeOffset = Math.max(Number(offset) || 0, 0);

  const params = new URLSearchParams({
    'api-key': apiKey,
    format: 'json',
    limit: String(safeLimit),
    offset: String(safeOffset),
  });

  for (const [k, v] of Object.entries(filters)) {
    if (v && /^[a-zA-Z0-9_.\- ]+$/.test(k)) {
      params.set(`filters[${k}]`, String(v).trim());
    }
  }

  // Never include api-key in cache key or error messages
  const cacheKey = `${resourceId}|${safeLimit}|${safeOffset}|${JSON.stringify(filters)}`;
  const cached = responseCache.get(cacheKey);
  if (cached && Date.now() - cached.fetchedAt < cacheTtlMs) {
    return { ...cached.payload, fromCache: true };
  }

  const url = `${OGD_BASE_URL}/${encodeURIComponent(resourceId)}?${params.toString()}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);

  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: DEFAULT_HEADERS,
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(`data.gov.in returned HTTP ${res.status} (${res.statusText || 'request failed'})`);
    }

    const json = await res.json();
    const payload = {
      ok: true,
      provider: 'data.gov.in',
      resourceId,
      title: json.title || 'Open Government Data Resource',
      description: json.desc || '',
      org: Array.isArray(json.org) ? json.org : json.org ? [json.org] : [],
      sector: Array.isArray(json.sector) ? json.sector : json.sector ? [json.sector] : [],
      source: json.source || 'data.gov.in',
      updatedDate: json.updated_date || json.created_date || null,
      total: Number(json.total ?? (Array.isArray(json.records) ? json.records.length : 0)),
      count: Number(json.count ?? (Array.isArray(json.records) ? json.records.length : 0)),
      fields: Array.isArray(json.field) ? json.field : [],
      records: Array.isArray(json.records) ? json.records : [],
      fetchedAt: new Date().toISOString(),
      fromCache: false,
    };

    responseCache.set(cacheKey, { fetchedAt: Date.now(), payload });
    return payload;
  } finally {
    clearTimeout(timer);
  }
}

export async function handleOgdProxyRequest({ env, query = {} }) {
  const apiKey = (env.DATA_GOV_API_KEY || '').trim();
  const resources = parseResourceList(env);
  const mode = (query.mode || 'records').toLowerCase();

  if (mode === 'status') {
    return {
      statusCode: 200,
      body: {
        ok: true,
        provider: 'data.gov.in',
        providerName: 'Open Government Data (OGD) Platform India',
        configured: Boolean(apiKey && resources.length > 0),
        hasApiKey: Boolean(apiKey),
        resourceCount: resources.length,
        resources: resources.map(({ key, label, resourceId }) => ({ key, label, resourceId })),
        message: apiKey
          ? resources.length > 0
            ? 'Live data.gov.in API proxy is configured and ready.'
            : 'DATA_GOV_API_KEY is set, but DATA_GOV_RESOURCE_ID is still empty.'
          : 'DATA_GOV_API_KEY is not configured yet. Serving verified official-source reference catalog.',
      },
    };
  }

  if (!apiKey) {
    return {
      statusCode: 200,
      body: {
        ok: false,
        reason: 'missing_api_key',
        provider: 'data.gov.in',
        message:
          'DATA_GOV_API_KEY is not configured on the server. Add your free data.gov.in key to .env (locally) or Netlify Environment Variables (production).',
        records: [],
      },
    };
  }

  const requestedResourceId = (query.resourceId || '').trim();
  const resourceId = requestedResourceId || (resources[0]?.resourceId ?? '');

  if (!resourceId) {
    return {
      statusCode: 200,
      body: {
        ok: false,
        reason: 'missing_resource_id',
        provider: 'data.gov.in',
        message:
          'DATA_GOV_RESOURCE_ID is not configured. Pick a dataset UUID from data.gov.in and set it in .env.',
        records: [],
      },
    };
  }

  // Only allow configured resource IDs or valid UUIDs requested by the user explicitly
  const filters = {};
  if (query.state) {
    filters.state = query.state;
  }

  try {
    const result = await fetchOgdResource({
      apiKey,
      resourceId,
      limit: query.limit || 25,
      offset: query.offset || 0,
      filters,
      cacheTtlMs: getCacheTtlMs(env),
    });

    return { statusCode: 200, body: result };
  } catch (err) {
    return {
      statusCode: 502,
      body: {
        ok: false,
        reason: 'upstream_error',
        provider: 'data.gov.in',
        message: err?.message || 'Failed to fetch data from api.data.gov.in.',
        records: [],
      },
    };
  }
}
