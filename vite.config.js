import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Local dev middleware so POST /api/unlock executes the exact same
 * Vercel serverless handler during `npm run dev`.
 */
function localApiPlugin() {
  return {
    name: 'local-vercel-api',
    configureServer(server) {
      server.middlewares.use('/api/unlock', async (req, res) => {
        const { default: handler } = await import('./api/unlock.js');
        await handler(req, res);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localApiPlugin()],
});
