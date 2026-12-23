import { handleOgdProxyRequest } from '../server/ogdProxy.js';

export default async function handler(req, res) {
  const query =
    req.query && typeof req.query === 'object'
      ? req.query
      : Object.fromEntries(new URL(req.url || '/', 'http://localhost').searchParams.entries());

  try {
    const { statusCode, body } = await handleOgdProxyRequest({
      env: process.env,
      query,
    });
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return res.status(statusCode).json(body);
  } catch {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.status(500).json({
      ok: false,
      reason: 'proxy_error',
      provider: 'data.gov.in',
      message: 'Unexpected proxy error while contacting data.gov.in.',
      records: [],
    });
  }
}
