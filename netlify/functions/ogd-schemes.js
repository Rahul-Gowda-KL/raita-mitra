import { handleOgdProxyRequest } from '../../server/ogdProxy.js';

export async function handler(event) {
  const query = event.queryStringParameters || {};
  const { statusCode, body } = await handleOgdProxyRequest({
    env: process.env,
    query,
  });

  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
    body: JSON.stringify(body),
  };
}
