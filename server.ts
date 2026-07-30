import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

import healthHandler from './api/health';
import assistantHandler from './api/assistant';
import contactHandler from './api/contact';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Health check
  app.all('/api/health', (req, res) => healthHandler(req as any, res as any));

  // API Route: AI Assistant Chat (Alex's Developer AI Twin)
  app.all('/api/assistant', (req, res) => assistantHandler(req as any, res as any));

  // API Route: Contact Submission
  app.all('/api/contact', (req, res) => contactHandler(req as any, res as any));

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
