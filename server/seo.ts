import fs from 'node:fs';
import path from 'node:path';
import type { Request } from 'express';
import { buildRouteSeoMeta, normalizePublicRoute } from '../src/lib/seo.ts';
import type { AcademyDatabase } from '../src/types/academy.ts';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function resolveSiteOrigin(req: Request): string {
  const configured = process.env.APP_URL?.trim();
  if (configured && configured !== 'MY_APP_URL' && /^https?:\/\//i.test(configured)) {
    return configured.replace(/\/$/, '');
  }
  const protoHeader = (req.header('x-forwarded-proto') || req.protocol || 'https').split(',')[0].trim();
  const hostHeader = (req.header('x-forwarded-host') || req.header('host') || 'localhost:3000')
    .split(',')[0]
    .trim();
  return `${protoHeader}://${hostHeader}`;
}

export function renderRobotsTxt(req: Request): string {
  const origin = resolveSiteOrigin(req);
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /academy-dashboard/',
    'Disallow: /editor-portal/',
    'Disallow: /editor-dashboard/',
    'Disallow: /api/',
    '',
    `Sitemap: ${origin}/sitemap.xml`,
    '',
  ].join('\n');
}

export function renderSitemapXml(db: AcademyDatabase, req: Request): string {
  const origin = resolveSiteOrigin(req);
  const today = new Date().toISOString().slice(0, 10);

  const staticRoutes = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/about', priority: '0.9', changefreq: 'monthly' },
    { path: '/director', priority: '0.9', changefreq: 'monthly' },
    { path: '/programmes', priority: '0.9', changefreq: 'monthly' },
    { path: '/timings', priority: '0.9', changefreq: 'weekly' },
    { path: '/gallery', priority: '0.85', changefreq: 'weekly' },
    { path: '/blog', priority: '0.9', changefreq: 'weekly' },
    { path: '/donate', priority: '0.9', changefreq: 'monthly' },
    { path: '/faq', priority: '0.85', changefreq: 'monthly' },
    { path: '/contact', priority: '0.95', changefreq: 'monthly' },
  ];

  const entries: string[] = [];

  const pushBilingualEntry = (enRoute: string, priority: string, changefreq: string, lastmod: string) => {
    const mrRoute = enRoute === '/' ? '/mr' : `/mr${enRoute}`;
    const enUrl = `${origin}${enRoute}`;
    const mrUrl = `${origin}${mrRoute}`;
    for (const loc of [enUrl, mrUrl]) {
      entries.push(
        [
          '  <url>',
          `    <loc>${escapeHtmlAttr(loc)}</loc>`,
          `    <lastmod>${lastmod}</lastmod>`,
          `    <changefreq>${changefreq}</changefreq>`,
          `    <priority>${priority}</priority>`,
          `    <xhtml:link rel="alternate" hreflang="en" href="${escapeHtmlAttr(enUrl)}" />`,
          `    <xhtml:link rel="alternate" hreflang="mr" href="${escapeHtmlAttr(mrUrl)}" />`,
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtmlAttr(enUrl)}" />`,
          '  </url>',
        ].join('\n')
      );
    }
  };

  for (const item of staticRoutes) {
    pushBilingualEntry(item.path, item.priority, item.changefreq, today);
  }

  for (const post of db.blogs) {
    if (post.status !== 'published') continue;
    const lastmod = /^\d{4}-\d{2}-\d{2}$/.test(post.publishedAt) ? post.publishedAt : today;
    pushBilingualEntry(`/blog/${post.slug}`, '0.85', 'monthly', lastmod);
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');
}

export function findBuiltIndexHtmlPath(): string | null {
  const candidates = [
    path.resolve(process.cwd(), 'dist', '_template.html'),
    path.resolve(process.cwd(), 'dist', 'index.html'),
    path.resolve(process.cwd(), 'index.html'),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}

export function injectSeoIntoHtml(rawHtml: string, db: AcademyDatabase, req: Request): string {
  const origin = resolveSiteOrigin(req);
  const parsed = normalizePublicRoute(req.path || '/');
  const meta = buildRouteSeoMeta(db, req.path || '/', origin, parsed.lang);

  const cleanRoute = meta.normalizedPath === '/' ? '' : meta.normalizedPath;
  const enHref = `${origin}${cleanRoute || '/'}`;
  const mrHref = `${origin}/mr${cleanRoute}`;
  const canonicalHref = meta.lang === 'mr' ? mrHref : enHref;
  const envToken = process.env.GOOGLE_SITE_VERIFICATION?.trim() || '';
  const validEnvToken = envToken && !envToken.endsWith('.html') ? envToken : '';
  const dbToken = db.settings.googleSiteVerification?.trim() || '';
  const validDbToken = dbToken && !dbToken.endsWith('.html') ? dbToken : '';
  const verificationToken =
    validEnvToken || validDbToken || 'XwsFBETgYTqlXUq4MY7SOxJ1DCnIZZ8KXyUAimHM7WU';

  let html = rawHtml
    .replace(/<html lang="[^"]*">/, `<html lang="${meta.lang}">`)
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlAttr(meta.title)}</title>`)
    .replace(
      /<meta\s+name="description"[^>]*content="[^"]*"[^>]*\/?>/i,
      `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`
    )
    .replace(
      /<meta\s+name="robots"[^>]*content="[^"]*"[^>]*\/?>/i,
      `<meta name="robots" content="${escapeHtmlAttr(meta.robots)}" />`
    )
    .replace(/\s*<meta\s+name="google-site-verification"[^>]*\/?>/gi, '')
    .replace(
      /<meta\s+property="og:type"[^>]*content="[^"]*"[^>]*\/?>/i,
      `<meta property="og:type" content="${meta.ogType}" />`
    )
    .replace(
      /<meta\s+property="og:title"[^>]*content="[^"]*"[^>]*\/?>/i,
      `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"[^>]*content="[^"]*"[^>]*\/?>/i,
      `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`
    )
    .replace(
      /<meta\s+property="og:image"[^>]*content="[^"]*"[^>]*\/?>/i,
      `<meta property="og:image" content="${escapeHtmlAttr(meta.image)}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[^>]*content="[^"]*"[^>]*\/?>/i,
      `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[^>]*content="[^"]*"[^>]*\/?>/i,
      `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"[^>]*content="[^"]*"[^>]*\/?>/i,
      `<meta name="twitter:image" content="${escapeHtmlAttr(meta.image)}" />`
    );

  const extraHeadTags = [
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalHref)}" />`,
    `<link rel="alternate" hreflang="en" href="${escapeHtmlAttr(enHref)}" />`,
    `<link rel="alternate" hreflang="mr" href="${escapeHtmlAttr(mrHref)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtmlAttr(enHref)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalHref)}" />`,
    `<meta property="og:locale" content="${meta.lang === 'mr' ? 'mr_IN' : 'en_IN'}" />`,
    verificationToken
      ? `<meta name="google-site-verification" content="${escapeHtmlAttr(verificationToken)}" />`
      : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  const serializedJsonLd = JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c');
  const jsonLdScriptRegex = /<script\b[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/i;
  const injectedHeadFragment = `${extraHeadTags}\n    <script id="kj-route-jsonld" type="application/ld+json">${serializedJsonLd}</script>`;
  if (jsonLdScriptRegex.test(html)) {
    html = html.replace(jsonLdScriptRegex, injectedHeadFragment);
  } else {
    html = html.replace('</head>', `    ${injectedHeadFragment}\n  </head>`);
  }

  // Add clean semantic noscript summary so non-JS bots immediately index authentic content
  if (meta.robots.startsWith('index')) {
    const summaryBlock = `<noscript><main style="padding:24px;font-family:sans-serif;max-width:860px;margin:0 auto;"><h1>${escapeHtmlAttr(meta.title)}</h1><p>${escapeHtmlAttr(meta.description)}</p><p>${escapeHtmlAttr(db.settings.academyName.en)} (${escapeHtmlAttr(db.settings.academyName.mr)}) — ${escapeHtmlAttr(db.settings.address.en)} | Phone: ${escapeHtmlAttr(db.settings.phones.join(', '))}</p></main></noscript>`;
    html = html.replace('<div id="root"></div>', `<div id="root"></div>\n    ${summaryBlock}`);
  }

  return html;
}
