import fs from 'node:fs';
import type { Request, Response } from 'express';
import { createAcademyApp } from '../server/app.ts';
import { findBuiltIndexHtmlPath, injectSeoIntoHtml } from '../server/seo.ts';
import { readDatabase } from '../server/store.ts';

const app = createAcademyApp();

app.get('*', (req: Request, res: Response) => {
  const indexHtmlPath = findBuiltIndexHtmlPath();
  if (!indexHtmlPath) {
    res.status(404).send('Application bundle not found.');
    return;
  }
  const rawHtml = fs.readFileSync(indexHtmlPath, 'utf8');
  const withSeo = injectSeoIntoHtml(rawHtml, readDatabase(), req);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  res.status(200).send(withSeo);
});

export default app;
