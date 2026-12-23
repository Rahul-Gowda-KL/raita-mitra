import { handleOgdProxyRequest } from '../server/ogdProxy.js';

export default async function handler(_req, res) {
  try {
    const { statusCode, body } = await handleOgdProxyRequest({
      env: process.env,
      query: { mode: 'status' },
    });
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    return res.status(statusCode).json(body);
  } catch {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.status(500).json({
      ok: false,
      provider: 'data.gov.in',
      configured: false,
      message: 'Unable to check data.gov.in proxy status.',
    });
  }
}
