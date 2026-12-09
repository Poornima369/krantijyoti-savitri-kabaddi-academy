import fs from 'node:fs';
import path from 'node:path';
import express, { type Request, type Response } from 'express';
import { createAcademyApp } from './server/app.ts';
import { findBuiltIndexHtmlPath, injectSeoIntoHtml } from './server/seo.ts';
import { readDatabase } from './server/store.ts';

const PORT = Number(process.env.PORT || 3000);

async function startServer(): Promise<void> {
  const app = createAcademyApp();

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req: Request, res: Response, next) => {
      try {
        const indexPath = path.resolve(process.cwd(), 'index.html');
        const rawTemplate = fs.readFileSync(indexPath, 'utf8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawTemplate);
        const withSeo = injectSeoIntoHtml(transformed, readDatabase(), req);
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(withSeo);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (req: Request, res: Response) => {
      const indexHtmlPath = findBuiltIndexHtmlPath();
      if (!indexHtmlPath) {
        res.status(404).send('Build output not found. Run npm run build.');
        return;
      }
      const rawHtml = fs.readFileSync(indexHtmlPath, 'utf8');
      const withSeo = injectSeoIntoHtml(rawHtml, readDatabase(), req);
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.send(withSeo);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KrantiJyoti Savitri Academy server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
