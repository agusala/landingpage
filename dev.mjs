import { createServer } from 'vite';
import { app } from './server/app.js';

const vite = await createServer({
  plugins: [{
    name: 'contact-api',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url?.startsWith('/api/')) return app(req, res, next);
        next();
      });
    },
  }],
});
await vite.listen();
vite.printUrls();
vite.bindCLIShortcuts({ print: true });
