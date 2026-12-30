import { existsSync } from 'node:fs';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss';

// Vercel runs the files in api/ in production. This runs the same files under `npm run dev`.
const localApi = () => ({
  name: 'local-api',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const name = req.url.match(/^\/api\/([\w-]+)(?:\?|$)/)?.[1];
      if (!name || !existsSync(`${server.config.root}/api/${name}.js`)) return next();
      try {
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const handler = (await server.ssrLoadModule(`/api/${name}.js`))[req.method];
        const response = handler
          ? await handler(new Request(`http://${req.headers.host}${req.url}`, {
              method: req.method,
              headers: Object.entries(req.headers).filter(([, v]) => typeof v === 'string'),
              body: chunks.length ? Buffer.concat(chunks) : undefined
            }))
          : new Response(null, { status: 405 });
        res.writeHead(response.status, Object.fromEntries(response.headers));
        res.end(await response.text());
      } catch (err) {
        next(err);
      }
    });
  }
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Gives api/ its secrets locally. Only VITE_ names ever reach the browser bundle.
  // Start from the original values each time, so edits to .env apply when Vite restarts itself.
  const original = (globalThis.__tdlOriginalEnv ??= { ...process.env });
  process.env = { ...original };
  process.env = { ...loadEnv(mode, process.cwd(), ''), ...original };
  return {
    plugins: [react(), localApi()],
    css: { postcss: { plugins: [tailwindcss()] } },
    optimizeDeps: { include: ['@supabase/supabase-js'] }, // loaded on demand by the owner portal
    server: {
      port: 3000,
      open: true
    }
  };
});
