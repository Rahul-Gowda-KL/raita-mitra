import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { handleOgdProxyRequest } from './server/ogdProxy.js';

function ogdApiProxyPlugin() {
  return {
    name: 'raita-mitra-ogd-proxy',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url) return next();
        const url = new URL(req.url, 'http://localhost');
        if (url.pathname !== '/api/ogd-schemes' && url.pathname !== '/api/ogd-status') {
          return next();
        }

        // Load latest .env without exposing secrets to client bundle
        const env = { ...process.env, ...loadEnv(server.config.mode, process.cwd(), '') };
        const query = Object.fromEntries(url.searchParams.entries());
        if (url.pathname === '/api/ogd-status') {
          query.mode = 'status';
        }

        try {
          const { statusCode, body } = await handleOgdProxyRequest({ env, query });
          res.statusCode = statusCode;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify(body));
        } catch {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(
            JSON.stringify({
              ok: false,
              reason: 'proxy_error',
              message: 'Unexpected proxy error while contacting data.gov.in.',
            })
          );
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), ogdApiProxyPlugin()],
  base: './',
});
