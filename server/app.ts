import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express, { type Express, type NextFunction, type Request, type Response } from 'express';
import nodemailer from 'nodemailer';
import { askAcademyAssistant, type AssistantMessage } from './assistant.ts';
import { renderRobotsTxt, renderSitemapXml } from './seo.ts';
import {
  cleanText,
  deleteUploadFile,
  ensureStorageDirectories,
  getUploadsDir,
  hashPassword,
  hydrateStoreFromKv,
  isSafeImageUrl,
  persistDatabase,
  persistUsers,
  readDatabase,
  readUploadFile,
  readUsers,
  saveUploadFile,
  slugify,
  toPublicUser,
  verifyPassword,
  type StoredUser,
} from './store.ts';
import { buildWordPressZip } from './wordpressPackager.ts';
import type {
  BlogPost,
  EnquirySubmission,
  FaqItem,
  GalleryCategory,
  GalleryItem,
  ProgrammeItem,
  ScheduleItem,
  SiteSettings,
  UserRole,
} from '../src/types/academy.ts';

dotenv.config();

const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

const TOKEN_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

interface SessionClaims {
  sub: string;
  username: string;
  displayName: string;
  role: UserRole;
  tokenVersion?: number;
  iat: number;
  exp: number;
}

interface AuthenticatedRequest extends Request {
  authUser?: SessionClaims;
}

function signToken(claims: SessionClaims): string {
  const payload = Buffer.from(JSON.stringify(claims), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${signature}`;
}

function verifyToken(token: string): SessionClaims | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, signature] = parts;
  if (!payload || !signature) return null;
  const expected = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  const sigBuf = Buffer.from(signature, 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const claims = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as SessionClaims;
    if (!claims || typeof claims.exp !== 'number' || claims.exp < Date.now()) {
      return null;
    }
    if (claims.role !== 'admin' && claims.role !== 'editor') {
      return null;
    }
    return claims;
  } catch {
    return null;
  }
}

function verifyOriginAndCsrfHeader(req: Request, res: Response, next: NextFunction): void {
  if (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS') {
    next();
    return;
  }
  const requestedWith = req.header('x-requested-with');
  const origin = req.header('origin');
  const rawHostHeader = req.header('x-forwarded-host') || req.header('host') || '';
  const hostHeader = rawHostHeader.split(',')[0].trim();

  if (origin && hostHeader) {
    try {
      const parsedOrigin = new URL(origin);
      if (parsedOrigin.host !== hostHeader) {
        res.status(403).json({ error: 'Cross-origin state-changing request rejected.' });
        return;
      }
    } catch {
      res.status(403).json({ error: 'Invalid Origin header.' });
      return;
    }
  }

  if (requestedWith !== 'AcademyFetch') {
    res.status(403).json({ error: 'Missing required CSRF verification header.' });
    return;
  }

  next();
}

function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const authHeader = req.header('authorization') || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  const claims = verifyToken(token);
  if (!claims) {
    res.status(401).json({ error: 'Invalid or expired session token.' });
    return;
  }

  if (claims.sub !== 'env-admin') {
    const users = readUsers();
    const matched = users.find((u) => u.id === claims.sub && u.role === claims.role);
    if (!matched || (matched.tokenVersion ?? 1) !== (claims.tokenVersion ?? 1)) {
      res.status(401).json({ error: 'Session is no longer valid. Please sign in again.' });
      return;
    }
  }

  req.authUser = claims;
  next();
}

function requireRole(...allowedRoles: UserRole[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.authUser) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    if (!allowedRoles.includes(req.authUser.role)) {
      res.status(403).json({
        error: 'Access denied. Your role does not have permission for this administrative action.',
      });
      return;
    }
    next();
  };
}

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const existing = rateBuckets.get(key);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (existing.count >= maxRequests) {
    return false;
  }
  existing.count += 1;
  return true;
}

function detectImageExtension(buffer: Buffer, declaredMime: string): { ext: string; mime: string } | null {
  if (buffer.length < 12) return null;
  const isPng =
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a;
  if (isPng && declaredMime === 'image/png') {
    return { ext: '.png', mime: 'image/png' };
  }
  const isJpeg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  if (isJpeg && (declaredMime === 'image/jpeg' || declaredMime === 'image/jpg')) {
    return { ext: '.jpg', mime: 'image/jpeg' };
  }
  const isWebp =
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP';
  if (isWebp && declaredMime === 'image/webp') {
    return { ext: '.webp', mime: 'image/webp' };
  }
  return null;
}

const VALID_GALLERY_CATEGORIES: GalleryCategory[] = [
  'Training',
  'Matches',
  'Awards',
  'Events',
  'Education',
];

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function sendEnquiryEmailNotification(
  recipientEmail: string,
  submission: EnquirySubmission
): Promise<'sent' | 'not-configured' | 'failed'> {
  const smtpHost = process.env.SMTP_HOST?.trim() || (process.env.GMAIL_USER ? 'smtp.gmail.com' : '');
  const smtpUser = process.env.SMTP_USER?.trim() || process.env.GMAIL_USER?.trim() || '';
  const smtpPass = process.env.SMTP_PASS?.trim() || process.env.GMAIL_APP_PASSWORD?.trim() || '';
  const smtpPort = Number(process.env.SMTP_PORT || 465);

  if (!smtpHost || !smtpUser || !smtpPass) {
    return 'not-configured';
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const fromAddress = process.env.SMTP_FROM?.trim() || smtpUser;
    const subject = `New Selection Trial Enquiry (${submission.district}) — ${submission.name}`;
    const text = [
      `New Selection Trial / Academy Enquiry (${submission.id})`,
      `Name: ${submission.name}`,
      `Age: ${submission.age}`,
      `District: ${submission.district}`,
      `Contact Number: ${submission.contactNumber}`,
      `Education: ${submission.educationDetails}`,
      `Preferred Language: ${submission.preferredLanguage === 'mr' ? 'Marathi' : 'English'}`,
      `Submitted At: ${submission.createdAt}`,
      '',
      'Message:',
      submission.message,
    ].join('\n');

    const html = `
      <div style="font-family:Arial,sans-serif;max-width:600px;border:1px solid #C69B51;border-radius:8px;overflow:hidden;">
        <div style="background:#172B26;color:#F4EBDD;padding:16px 20px;">
          <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#C69B51;">KrantiJyoti Savitri Women's Kabaddi Academy</p>
          <h2 style="margin:6px 0 0;font-size:18px;">New Selection Trial Enquiry</h2>
        </div>
        <div style="padding:20px;background:#FAF5EC;color:#242824;">
          <p><strong>Reference ID:</strong> ${escapeHtmlText(submission.id)}</p>
          <p><strong>Name:</strong> ${escapeHtmlText(submission.name)}</p>
          <p><strong>Age:</strong> ${escapeHtmlText(submission.age)}</p>
          <p><strong>District:</strong> ${escapeHtmlText(submission.district)}</p>
          <p><strong>Contact Number:</strong> ${escapeHtmlText(submission.contactNumber)}</p>
          <p><strong>Education:</strong> ${escapeHtmlText(submission.educationDetails)}</p>
          <p><strong>Preferred Language:</strong> ${submission.preferredLanguage === 'mr' ? 'Marathi' : 'English'}</p>
          <hr style="border:none;border-top:1px solid #ddd;margin:14px 0;" />
          <p style="margin-bottom:4px;"><strong>Message:</strong></p>
          <p style="white-space:pre-wrap;margin-top:0;">${escapeHtmlText(submission.message)}</p>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"KrantiJyoti Savitri Academy" <${fromAddress}>`,
      to: recipientEmail,
      subject,
      text,
      html,
    });
    return 'sent';
  } catch (err) {
    console.error('Failed to send enquiry email notification:', err);
    return 'failed';
  }
}

export function createAcademyApp(): Express {
  ensureStorageDirectories();
  const app = express();
  app.set('trust proxy', 1);

  app.use(express.json({ limit: '8mb' }));

  // Hydrate KV store on serverless runtimes before API or SEO handlers run
  app.use(async (_req: Request, _res: Response, next: NextFunction) => {
    try {
      await hydrateStoreFromKv();
    } catch {
      // Non-fatal fallback to local/tmp state
    }
    next();
  });

  app.use('/api', verifyOriginAndCsrfHeader);

  // SEO Crawling Routes: robots.txt & bilingual XML sitemap
  app.get('/robots.txt', (req: Request, res: Response) => {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(renderRobotsTxt(req));
  });

  app.get(['/sitemap.xml', '/api/sitemap.xml'], (req: Request, res: Response) => {
    const db = readDatabase();
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=1800');
    res.send(renderSitemapXml(db, req));
  });

  // Serve uploaded media safely (works both on local disk and Vercel KV/tmp)
  app.get('/uploads/:filename', async (req: Request, res: Response) => {
    const filename = req.params.filename || '';
    if (!/^[a-f0-9-]+\.(png|jpg|webp)$/i.test(filename)) {
      res.status(400).send('Invalid file name');
      return;
    }
    const buf = await readUploadFile(filename);
    if (!buf) {
      res.status(404).send('Not found');
      return;
    }
    const ext = path.extname(filename).toLowerCase();
    const contentType =
      ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
    res.setHeader('Content-Type', contentType);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.send(buf);
  });

  // Public site payload (no private enquiries or user credentials)
  app.get('/api/public/site', (_req: Request, res: Response) => {
    const db = readDatabase();
    res.json({
      settings: db.settings,
      schedules: db.schedules,
      programmes: db.programmes,
      blogs: db.blogs.filter((b) => b.status === 'published'),
      gallery: db.gallery,
      faqs: db.faqs,
    });
  });

  // Bilingual "Need Help" AI Assistant powered by server-side Gemini 4 Hydrogen
  app.post('/api/assistant', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(`assistant:${clientIp}`, 40, 10 * 60 * 1000)) {
      res.status(429).json({
        error: 'Too many assistant questions from this connection. Please wait a moment and try again.',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const message = cleanText(body.message, 1200);
    const activeLang = body.lang === 'mr' ? 'mr' : 'en';
    const rawHistory = Array.isArray(body.history) ? body.history : [];
    const history: AssistantMessage[] = rawHistory
      .slice(-8)
      .map((item) => {
        const rec = (item ?? {}) as Record<string, unknown>;
        return {
          role: rec.role === 'assistant' ? ('assistant' as const) : ('user' as const),
          text: cleanText(rec.text, 1000),
        };
      })
      .filter((m) => m.text.length > 0);

    if (message.length < 2) {
      res.status(400).json({ error: 'Please enter a question for the Academy Assistant.' });
      return;
    }

    try {
      const db = readDatabase();
      const result = await askAcademyAssistant(db, message, history, activeLang);
      res.json(result);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to reach assistant.';
      if (msg === 'GEMINI_API_KEY_MISSING') {
        res.status(503).json({
          error:
            'Assistant service key is not configured in Settings -> Secrets yet. You can still browse all pages or call +91 84214 58383.',
        });
        return;
      }
      if (msg.includes('403') || msg.includes('PERMISSION_DENIED') || msg.includes('API_KEY_INVALID')) {
        res.status(403).json({
          error: 'Assistant API key permission check failed. Please verify the key in Settings -> Secrets.',
        });
        return;
      }
      if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error: 'Assistant is temporarily busy due to high request volume. Please try again shortly.',
        });
        return;
      }
      if (msg.includes('503') || msg.includes('UNAVAILABLE')) {
        res.status(503).json({
          error: 'Assistant AI service is experiencing temporary high demand. Please retry in a few seconds.',
        });
        return;
      }
      console.error('Assistant error:', err);
      res.status(502).json({
        error: 'Assistant encountered an issue answering right now. Please try again in a moment.',
      });
    }
  });

  // Public enquiry submission with honeypot, validation, rate limiting, and email dispatch
  app.post('/api/enquiries', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(`enquiry:${clientIp}`, 10, 15 * 60 * 1000)) {
      res.status(429).json({
        error: 'Too many submissions from this address. Please try again later or call us directly.',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    if (cleanText(body.website, 100) !== '') {
      res.status(400).json({ error: 'Invalid submission.' });
      return;
    }

    const name = cleanText(body.name, 120);
    const age = cleanText(body.age, 20);
    const district = cleanText(body.district, 120);
    const contactNumber = cleanText(body.contactNumber, 30);
    const educationDetails = cleanText(body.educationDetails, 240);
    const message = cleanText(body.message, 2000);
    const preferredLanguage = body.preferredLanguage === 'mr' ? 'mr' : 'en';

    if (name.length < 2) {
      res.status(400).json({ error: 'Please enter a valid full name.' });
      return;
    }
    const ageNum = Number(age);
    if (!age || Number.isNaN(ageNum) || ageNum < 6 || ageNum > 45) {
      res.status(400).json({ error: 'Please enter a valid age between 6 and 45.' });
      return;
    }
    if (district.length < 2) {
      res.status(400).json({ error: 'Please enter your district.' });
      return;
    }
    const digitsOnly = contactNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      res.status(400).json({ error: 'Please enter a valid 10-digit contact number.' });
      return;
    }
    if (educationDetails.length < 2) {
      res.status(400).json({ error: 'Please provide current school/college or education details.' });
      return;
    }
    if (message.length < 5) {
      res.status(400).json({ error: 'Please include a short enquiry message.' });
      return;
    }

    const db = readDatabase();
    const recipientEmail = cleanText(db.settings.enquiryEmail, 160) || 'krantijyotisavitri11@gmail.com';
    const submission: EnquirySubmission = {
      id: `enq-${crypto.randomUUID().slice(0, 8)}`,
      name,
      age,
      district,
      contactNumber,
      educationDetails,
      message,
      preferredLanguage,
      status: 'new',
      emailRecipient: recipientEmail,
      createdAt: new Date().toISOString(),
    };

    const deliveryStatus = await sendEnquiryEmailNotification(recipientEmail, submission);
    submission.emailDeliveryStatus = deliveryStatus;

    db.enquiries.unshift(submission);
    await persistDatabase(db);

    res.status(201).json({
      id: submission.id,
      createdAt: submission.createdAt,
      recipientEmail,
      emailDeliveryStatus: deliveryStatus,
      message: 'Enquiry saved successfully.',
    });
  });

  // WordPress Theme & Plugin ZIP download routes
  app.get('/api/wordpress/download/:type', async (req: Request, res: Response) => {
    const type = req.params.type;
    if (type !== 'theme' && type !== 'plugin') {
      res.status(400).json({ error: 'Invalid package type. Use theme or plugin.' });
      return;
    }
    try {
      const { filename, buffer } = await buildWordPressZip(type);
      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.setHeader('Content-Length', String(buffer.length));
      res.send(buffer);
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Unable to package WordPress archive.',
      });
    }
  });

  // Auth Bootstrap Status & First-Run Account Setup
  app.get('/api/auth/bootstrap-status', (_req: Request, res: Response) => {
    const users = readUsers();
    const hasAdmin = users.some((u) => u.role === 'admin');
    const hasEditorAccount = users.some((u) => u.role === 'editor');
    const envAdminPasscodeActive = Boolean(
      process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0
    );
    res.json({
      needsFirstAdminSetup: !hasAdmin && !envAdminPasscodeActive,
      needsFirstEditorSetup: !hasEditorAccount && !hasAdmin && !envAdminPasscodeActive,
      envAdminPasscodeActive,
      hasEditorAccount,
    });
  });

  app.post('/api/auth/bootstrap', async (req: Request, res: Response) => {
    const users = readUsers();
    const hasAdmin = users.some((u) => u.role === 'admin');
    const envAdminPasscodeActive = Boolean(
      process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0
    );

    if (hasAdmin || envAdminPasscodeActive) {
      res.status(409).json({
        error: 'Initial administrator account has already been configured.',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const username = cleanText(body.username, 60).toLowerCase();
    const displayName = cleanText(body.displayName, 100);
    const password = typeof body.password === 'string' ? body.password : '';

    if (!/^[a-z0-9._-]{3,40}$/.test(username)) {
      res.status(400).json({
        error: 'Username must be 3-40 lowercase letters, numbers, dots, underscores, or hyphens.',
      });
      return;
    }
    if (users.some((u) => u.username === username)) {
      res.status(409).json({ error: 'That username is already in use by another account.' });
      return;
    }
    if (displayName.length < 2) {
      res.status(400).json({ error: 'Display name must be at least 2 characters.' });
      return;
    }
    if (password.length < 8) {
      res.status(400).json({ error: 'Password must be at least 8 characters long.' });
      return;
    }

    const adminUser: StoredUser = {
      id: `usr-${crypto.randomUUID().slice(0, 8)}`,
      username,
      displayName,
      role: 'admin',
      passwordHash: hashPassword(password),
      tokenVersion: 1,
      createdAt: new Date().toISOString(),
    };
    users.push(adminUser);
    await persistUsers(users);

    const now = Date.now();
    const claims: SessionClaims = {
      sub: adminUser.id,
      username: adminUser.username,
      displayName: adminUser.displayName,
      role: adminUser.role,
      tokenVersion: adminUser.tokenVersion,
      iat: now,
      exp: now + TOKEN_TTL_MS,
    };

    res.status(201).json({
      token: signToken(claims),
      user: toPublicUser(adminUser),
    });
  });

  app.post('/api/auth/bootstrap-editor', async (req: Request, res: Response) => {
    const users = readUsers();
    const hasAdmin = users.some((u) => u.role === 'admin');
    const hasEditor = users.some((u) => u.role === 'editor');
    const envAdminPasscodeActive = Boolean(
      process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0
    );

    if (hasAdmin || hasEditor || envAdminPasscodeActive) {
      res.status(409).json({
        error: 'Editor accounts can only be added or updated from the Administrator dashboard now.',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const username = cleanText(body.username, 60).toLowerCase();
    const displayName = cleanText(body.displayName, 100);
    const password = typeof body.password === 'string' ? body.password : '';

    if (!/^[a-z0-9._-]{3,40}$/.test(username)) {
      res.status(400).json({
        error: 'Username must be 3-40 lowercase letters, numbers, dots, underscores, or hyphens.',
      });
      return;
    }
    if (displayName.length < 2) {
      res.status(400).json({ error: 'Display name must be at least 2 characters.' });
      return;
    }
    if (password.length < 8) {
      res.status(400).json({ error: 'Password must be at least 8 characters long.' });
      return;
    }

    const editorUser: StoredUser = {
      id: `usr-${crypto.randomUUID().slice(0, 8)}`,
      username,
      displayName,
      role: 'editor',
      passwordHash: hashPassword(password),
      tokenVersion: 1,
      createdAt: new Date().toISOString(),
    };
    users.push(editorUser);
    await persistUsers(users);

    const now = Date.now();
    const claims: SessionClaims = {
      sub: editorUser.id,
      username: editorUser.username,
      displayName: editorUser.displayName,
      role: editorUser.role,
      tokenVersion: editorUser.tokenVersion,
      iat: now,
      exp: now + TOKEN_TTL_MS,
    };

    res.status(201).json({
      token: signToken(claims),
      user: toPublicUser(editorUser),
    });
  });

  // Login endpoint
  app.post('/api/auth/login', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(`login:${clientIp}`, 25, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many login attempts. Please wait 15 minutes.' });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const username = cleanText(body.username, 60).toLowerCase();
    const password = typeof body.password === 'string' ? body.password : '';

    if (!username || !password) {
      res.status(400).json({ error: 'Username and password are required.' });
      return;
    }

    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    if (envPasscode && username === 'admin') {
      const providedBuf = Buffer.from(password, 'utf8');
      const expectedBuf = Buffer.from(envPasscode, 'utf8');
      if (providedBuf.length === expectedBuf.length && crypto.timingSafeEqual(providedBuf, expectedBuf)) {
        const now = Date.now();
        const claims: SessionClaims = {
          sub: 'env-admin',
          username: 'admin',
          displayName: 'Academy Administrator',
          role: 'admin',
          iat: now,
          exp: now + TOKEN_TTL_MS,
        };
        res.json({
          token: signToken(claims),
          user: {
            id: 'env-admin',
            username: 'admin',
            displayName: 'Academy Administrator',
            role: 'admin',
            createdAt: new Date().toISOString(),
          },
        });
        return;
      }
    }

    const users = readUsers();
    const matched = users.find((u) => u.username === username);
    if (!matched || !verifyPassword(password, matched.passwordHash)) {
      res.status(401).json({ error: 'Invalid username or password.' });
      return;
    }

    const now = Date.now();
    const claims: SessionClaims = {
      sub: matched.id,
      username: matched.username,
      displayName: matched.displayName,
      role: matched.role,
      tokenVersion: matched.tokenVersion ?? 1,
      iat: now,
      exp: now + TOKEN_TTL_MS,
    };

    res.json({
      token: signToken(claims),
      user: toPublicUser(matched),
    });
  });

  app.get('/api/auth/me', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    const authUser = req.authUser!;
    res.json({
      user: {
        id: authUser.sub,
        username: authUser.username,
        displayName: authUser.displayName,
        role: authUser.role,
      },
    });
  });

  // Self-service credential update
  app.patch(
    '/api/cms/account',
    requireAuth,
    requireRole('admin', 'editor'),
    async (req: AuthenticatedRequest, res: Response) => {
      const authUser = req.authUser!;
      if (authUser.sub === 'env-admin') {
        res.status(400).json({
          error: 'Environment-configured admin passcode cannot be edited from the browser.',
        });
        return;
      }

      const body = (req.body ?? {}) as Record<string, unknown>;
      const currentPassword = typeof body.currentPassword === 'string' ? body.currentPassword : '';
      const newUsername = cleanText(body.username, 60).toLowerCase();
      const newDisplayName = cleanText(body.displayName, 100);
      const newPassword = typeof body.newPassword === 'string' ? body.newPassword : '';

      const users = readUsers();
      const idx = users.findIndex((u) => u.id === authUser.sub);
      if (idx === -1) {
        res.status(404).json({ error: 'Account not found.' });
        return;
      }
      const existing = users[idx];

      if (!currentPassword || !verifyPassword(currentPassword, existing.passwordHash)) {
        res.status(401).json({ error: 'Current password is incorrect.' });
        return;
      }

      const targetUsername = newUsername || existing.username;
      if (!/^[a-z0-9._-]{3,40}$/.test(targetUsername)) {
        res.status(400).json({
          error: 'Username must be 3-40 lowercase letters, numbers, dots, underscores, or hyphens.',
        });
        return;
      }
      if (users.some((u) => u.id !== existing.id && u.username === targetUsername)) {
        res.status(409).json({ error: 'That username is already taken by another account.' });
        return;
      }

      const targetDisplayName = newDisplayName || existing.displayName;
      if (targetDisplayName.length < 2) {
        res.status(400).json({ error: 'Display name must be at least 2 characters.' });
        return;
      }

      if (newPassword && newPassword.length < 8) {
        res.status(400).json({ error: 'New password must be at least 8 characters long.' });
        return;
      }

      const nextTokenVersion = (existing.tokenVersion ?? 1) + 1;
      const updated: StoredUser = {
        ...existing,
        username: targetUsername,
        displayName: targetDisplayName,
        passwordHash: newPassword ? hashPassword(newPassword) : existing.passwordHash,
        tokenVersion: nextTokenVersion,
      };
      users[idx] = updated;
      await persistUsers(users);

      const now = Date.now();
      const claims: SessionClaims = {
        sub: updated.id,
        username: updated.username,
        displayName: updated.displayName,
        role: updated.role,
        tokenVersion: updated.tokenVersion,
        iat: now,
        exp: now + TOKEN_TTL_MS,
      };

      res.json({
        token: signToken(claims),
        user: toPublicUser(updated),
      });
    }
  );

  // Upload image endpoint (Admin & Editor only)
  app.post(
    '/api/upload',
    requireAuth,
    requireRole('admin', 'editor'),
    async (req: AuthenticatedRequest, res: Response) => {
      const body = (req.body ?? {}) as Record<string, unknown>;
      const mimeType = cleanText(body.mimeType, 50).toLowerCase();
      const dataBase64 = typeof body.dataBase64 === 'string' ? body.dataBase64 : '';

      if (!['image/png', 'image/jpeg', 'image/jpg', 'image/webp'].includes(mimeType)) {
        res.status(400).json({ error: 'Only PNG, JPEG, and WebP images are permitted.' });
        return;
      }

      const cleanedBase64 = dataBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '');
      if (!cleanedBase64 || cleanedBase64.length > 7_200_000) {
        res.status(400).json({ error: 'Image exceeds the 5 MB upload limit.' });
        return;
      }

      const buffer = Buffer.from(cleanedBase64, 'base64');
      if (buffer.length === 0 || buffer.length > 5 * 1024 * 1024) {
        res.status(400).json({ error: 'Decoded image exceeds 5 MB or is empty.' });
        return;
      }

      const verified = detectImageExtension(buffer, mimeType);
      if (!verified) {
        res.status(400).json({
          error: 'File content failed image signature verification. Upload a genuine PNG, JPEG, or WebP file.',
        });
        return;
      }

      const safeName = `${crypto.randomUUID()}${verified.ext}`;
      await saveUploadFile(safeName, buffer);
      res.status(201).json({
        url: `/uploads/${safeName}`,
        filename: safeName,
        size: buffer.length,
        mimeType: verified.mime,
      });
    }
  );

  // CMS BLOG & GALLERY ROUTES (Accessible to BOTH Editor and Admin)
  app.get(
    '/api/cms/blogs',
    requireAuth,
    requireRole('admin', 'editor'),
    (_req: AuthenticatedRequest, res: Response) => {
      const db = readDatabase();
      res.json({ blogs: db.blogs });
    }
  );

  app.post(
    '/api/cms/blogs',
    requireAuth,
    requireRole('admin', 'editor'),
    async (req: AuthenticatedRequest, res: Response) => {
      const body = (req.body ?? {}) as Record<string, unknown>;
      const titleEn = cleanText((body.title as Record<string, unknown>)?.en, 200);
      const titleMr = cleanText((body.title as Record<string, unknown>)?.mr, 240);
      const summaryEn = cleanText((body.summary as Record<string, unknown>)?.en, 500);
      const summaryMr = cleanText((body.summary as Record<string, unknown>)?.mr, 600);
      const bodyEn = cleanText((body.body as Record<string, unknown>)?.en, 20000);
      const bodyMr = cleanText((body.body as Record<string, unknown>)?.mr, 25000);
      const catEn = cleanText((body.category as Record<string, unknown>)?.en, 80) || 'Academy News';
      const catMr = cleanText((body.category as Record<string, unknown>)?.mr, 80) || 'अकॅडमी बातम्या';
      const featuredImage = cleanText(body.featuredImage, 500);
      const status = body.status === 'draft' ? 'draft' : 'published';
      const featured = Boolean(body.featured);

      if (!titleEn || !titleMr || !summaryEn || !summaryMr || !bodyEn || !bodyMr) {
        res.status(400).json({
          error: 'Both English and Marathi titles, summaries, and article bodies are required.',
        });
        return;
      }
      if (!isSafeImageUrl(featuredImage)) {
        res.status(400).json({ error: 'Invalid featured image URL.' });
        return;
      }

      const db = readDatabase();
      let slug = slugify(titleEn);
      if (db.blogs.some((b) => b.slug === slug)) {
        slug = `${slug}-${Date.now().toString().slice(-4)}`;
      }

      const newPost: BlogPost = {
        id: `blog-${crypto.randomUUID().slice(0, 8)}`,
        slug,
        title: { en: titleEn, mr: titleMr },
        summary: { en: summaryEn, mr: summaryMr },
        body: { en: bodyEn, mr: bodyMr },
        featuredImage: featuredImage || '/src/assets/images/hero_kabaddi_arena_1796760187357.jpg',
        category: { en: catEn, mr: catMr },
        status,
        publishedAt: cleanText(body.publishedAt, 30) || new Date().toISOString().slice(0, 10),
        authorName: req.authUser?.displayName || 'Academy Editor',
        featured,
      };

      if (featured) {
        db.blogs = db.blogs.map((b) => ({ ...b, featured: false }));
      }
      db.blogs.unshift(newPost);
      await persistDatabase(db);
      res.status(201).json({ blog: newPost });
    }
  );

  app.put(
    '/api/cms/blogs/:id',
    requireAuth,
    requireRole('admin', 'editor'),
    async (req: AuthenticatedRequest, res: Response) => {
      const id = cleanText(req.params.id, 60);
      const db = readDatabase();
      const idx = db.blogs.findIndex((b) => b.id === id);
      if (idx === -1) {
        res.status(404).json({ error: 'Article not found.' });
        return;
      }

      const body = (req.body ?? {}) as Record<string, unknown>;
      const existing = db.blogs[idx];
      const titleEn = cleanText((body.title as Record<string, unknown>)?.en, 200) || existing.title.en;
      const titleMr = cleanText((body.title as Record<string, unknown>)?.mr, 240) || existing.title.mr;
      const summaryEn = cleanText((body.summary as Record<string, unknown>)?.en, 500) || existing.summary.en;
      const summaryMr = cleanText((body.summary as Record<string, unknown>)?.mr, 600) || existing.summary.mr;
      const bodyEn = cleanText((body.body as Record<string, unknown>)?.en, 20000) || existing.body.en;
      const bodyMr = cleanText((body.body as Record<string, unknown>)?.mr, 25000) || existing.body.mr;
      const catEn = cleanText((body.category as Record<string, unknown>)?.en, 80) || existing.category.en;
      const catMr = cleanText((body.category as Record<string, unknown>)?.mr, 80) || existing.category.mr;
      const featuredImage = cleanText(body.featuredImage, 500);
      const status = body.status === 'draft' ? 'draft' : 'published';
      const featured = typeof body.featured === 'boolean' ? body.featured : existing.featured;

      if (featuredImage && !isSafeImageUrl(featuredImage)) {
        res.status(400).json({ error: 'Invalid featured image URL.' });
        return;
      }

      if (featured) {
        db.blogs = db.blogs.map((b) => ({ ...b, featured: false }));
      }

      const updated: BlogPost = {
        ...existing,
        title: { en: titleEn, mr: titleMr },
        summary: { en: summaryEn, mr: summaryMr },
        body: { en: bodyEn, mr: bodyMr },
        category: { en: catEn, mr: catMr },
        featuredImage: featuredImage || existing.featuredImage,
        status,
        featured,
      };
      db.blogs[idx] = updated;
      await persistDatabase(db);
      res.json({ blog: updated });
    }
  );

  app.delete(
    '/api/cms/blogs/:id',
    requireAuth,
    requireRole('admin', 'editor'),
    async (req: AuthenticatedRequest, res: Response) => {
      const id = cleanText(req.params.id, 60);
      const db = readDatabase();
      const before = db.blogs.length;
      db.blogs = db.blogs.filter((b) => b.id !== id);
      if (db.blogs.length === before) {
        res.status(404).json({ error: 'Article not found.' });
        return;
      }
      await persistDatabase(db);
      res.json({ deleted: true });
    }
  );

  app.get(
    '/api/cms/gallery',
    requireAuth,
    requireRole('admin', 'editor'),
    (_req: AuthenticatedRequest, res: Response) => {
      const db = readDatabase();
      res.json({ gallery: db.gallery });
    }
  );

  app.post(
    '/api/cms/gallery',
    requireAuth,
    requireRole('admin', 'editor'),
    async (req: AuthenticatedRequest, res: Response) => {
      const body = (req.body ?? {}) as Record<string, unknown>;
      const titleEn = cleanText((body.title as Record<string, unknown>)?.en, 200);
      const titleMr = cleanText((body.title as Record<string, unknown>)?.mr, 240);
      const descEn = cleanText((body.description as Record<string, unknown>)?.en, 600);
      const descMr = cleanText((body.description as Record<string, unknown>)?.mr, 700);
      const category = cleanText(body.category, 30) as GalleryCategory;
      const imageUrl = cleanText(body.imageUrl, 500);

      if (!titleEn || !titleMr || !imageUrl) {
        res.status(400).json({ error: 'English title, Marathi title, and image are required.' });
        return;
      }
      if (!VALID_GALLERY_CATEGORIES.includes(category)) {
        res.status(400).json({ error: 'Invalid gallery category.' });
        return;
      }
      if (!isSafeImageUrl(imageUrl)) {
        res.status(400).json({ error: 'Invalid image URL.' });
        return;
      }

      const db = readDatabase();
      const item: GalleryItem = {
        id: `gal-${crypto.randomUUID().slice(0, 8)}`,
        title: { en: titleEn, mr: titleMr },
        description: { en: descEn, mr: descMr },
        category,
        imageUrl,
        isPlaceholder: false,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      db.gallery.unshift(item);
      await persistDatabase(db);
      res.status(201).json({ item });
    }
  );

  app.put(
    '/api/cms/gallery/:id',
    requireAuth,
    requireRole('admin', 'editor'),
    async (req: AuthenticatedRequest, res: Response) => {
      const id = cleanText(req.params.id, 60);
      const db = readDatabase();
      const idx = db.gallery.findIndex((g) => g.id === id);
      if (idx === -1) {
        res.status(404).json({ error: 'Gallery item not found.' });
        return;
      }

      const body = (req.body ?? {}) as Record<string, unknown>;
      const existing = db.gallery[idx];
      const titleEn = cleanText((body.title as Record<string, unknown>)?.en, 200) || existing.title.en;
      const titleMr = cleanText((body.title as Record<string, unknown>)?.mr, 240) || existing.title.mr;
      const descEn = cleanText((body.description as Record<string, unknown>)?.en, 600);
      const descMr = cleanText((body.description as Record<string, unknown>)?.mr, 700);
      const category = (cleanText(body.category, 30) || existing.category) as GalleryCategory;
      const imageUrl = cleanText(body.imageUrl, 500) || existing.imageUrl;

      if (!VALID_GALLERY_CATEGORIES.includes(category)) {
        res.status(400).json({ error: 'Invalid gallery category.' });
        return;
      }
      if (!isSafeImageUrl(imageUrl)) {
        res.status(400).json({ error: 'Invalid image URL.' });
        return;
      }

      const updated: GalleryItem = {
        ...existing,
        title: { en: titleEn, mr: titleMr },
        description: {
          en: descEn || existing.description.en,
          mr: descMr || existing.description.mr,
        },
        category,
        imageUrl,
        isPlaceholder: Boolean(body.isPlaceholder ?? false),
      };
      db.gallery[idx] = updated;
      await persistDatabase(db);
      res.json({ item: updated });
    }
  );

  app.delete(
    '/api/cms/gallery/:id',
    requireAuth,
    requireRole('admin', 'editor'),
    async (req: AuthenticatedRequest, res: Response) => {
      const id = cleanText(req.params.id, 60);
      const db = readDatabase();
      const before = db.gallery.length;
      db.gallery = db.gallery.filter((g) => g.id !== id);
      if (db.gallery.length === before) {
        res.status(404).json({ error: 'Gallery item not found.' });
        return;
      }
      await persistDatabase(db);
      res.json({ deleted: true });
    }
  );

  // ADMIN-ONLY ROUTES (403 Forbidden for Editors)
  app.put(
    '/api/admin/settings',
    requireAuth,
    requireRole('admin'),
    async (req: AuthenticatedRequest, res: Response) => {
      const incoming = (req.body ?? {}) as Partial<SiteSettings>;
      const db = readDatabase();
      if (incoming.directorPhotoUrl && !isSafeImageUrl(incoming.directorPhotoUrl)) {
        res.status(400).json({ error: 'Invalid director photo URL.' });
        return;
      }
      if (incoming.donationDetails?.qrImageUrl && !isSafeImageUrl(incoming.donationDetails.qrImageUrl)) {
        res.status(400).json({ error: 'Invalid QR code image URL.' });
        return;
      }
      if (incoming.enquiryEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(incoming.enquiryEmail.trim())) {
        res.status(400).json({ error: 'Please provide a valid enquiry notification email address.' });
        return;
      }
      db.settings = {
        ...db.settings,
        ...incoming,
        enquiryEmail: incoming.enquiryEmail ? cleanText(incoming.enquiryEmail, 160) : db.settings.enquiryEmail,
        googleSiteVerification:
          typeof incoming.googleSiteVerification === 'string'
            ? cleanText(incoming.googleSiteVerification, 120)
            : db.settings.googleSiteVerification,
        donationDetails: {
          ...db.settings.donationDetails,
          ...(incoming.donationDetails ?? {}),
        },
        menuVisibility: {
          ...db.settings.menuVisibility,
          ...(incoming.menuVisibility ?? {}),
        },
      };
      await persistDatabase(db);
      res.json({ settings: db.settings });
    }
  );

  app.put(
    '/api/admin/schedules',
    requireAuth,
    requireRole('admin'),
    async (req: AuthenticatedRequest, res: Response) => {
      const schedules = (req.body as { schedules?: ScheduleItem[] })?.schedules;
      if (!Array.isArray(schedules) || schedules.length === 0) {
        res.status(400).json({ error: 'Schedules array is required.' });
        return;
      }
      const db = readDatabase();
      db.schedules = schedules.map((s) => ({
        id: cleanText(s.id, 40) || `sch-${crypto.randomUUID().slice(0, 6)}`,
        slotKey: s.slotKey === 'daytime' || s.slotKey === 'evening' ? s.slotKey : 'morning',
        title: {
          en: cleanText(s.title?.en, 160),
          mr: cleanText(s.title?.mr, 200),
        },
        timeLabel: {
          en: cleanText(s.timeLabel?.en, 80),
          mr: cleanText(s.timeLabel?.mr, 100),
        },
        description: {
          en: cleanText(s.description?.en, 400),
          mr: cleanText(s.description?.mr, 500),
        },
        icon: s.icon === 'book' || s.icon === 'flame' ? s.icon : 'sun',
      }));
      await persistDatabase(db);
      res.json({ schedules: db.schedules });
    }
  );

  app.put(
    '/api/admin/programmes',
    requireAuth,
    requireRole('admin'),
    async (req: AuthenticatedRequest, res: Response) => {
      const programmes = (req.body as { programmes?: ProgrammeItem[] })?.programmes;
      if (!Array.isArray(programmes)) {
        res.status(400).json({ error: 'Programmes array is required.' });
        return;
      }
      const db = readDatabase();
      db.programmes = programmes;
      await persistDatabase(db);
      res.json({ programmes: db.programmes });
    }
  );

  app.put(
    '/api/admin/faqs',
    requireAuth,
    requireRole('admin'),
    async (req: AuthenticatedRequest, res: Response) => {
      const faqs = (req.body as { faqs?: FaqItem[] })?.faqs;
      if (!Array.isArray(faqs)) {
        res.status(400).json({ error: 'FAQs array is required.' });
        return;
      }
      const db = readDatabase();
      db.faqs = faqs.map((f) => ({
        id: cleanText(f.id, 40) || `faq-${crypto.randomUUID().slice(0, 6)}`,
        category: f.category || 'about',
        question: { en: cleanText(f.question?.en, 300), mr: cleanText(f.question?.mr, 350) },
        answer: { en: cleanText(f.answer?.en, 1500), mr: cleanText(f.answer?.mr, 1800) },
      }));
      await persistDatabase(db);
      res.json({ faqs: db.faqs });
    }
  );

  app.get(
    '/api/admin/enquiries',
    requireAuth,
    requireRole('admin'),
    (_req: AuthenticatedRequest, res: Response) => {
      const db = readDatabase();
      res.json({ enquiries: db.enquiries });
    }
  );

  app.patch(
    '/api/admin/enquiries/:id',
    requireAuth,
    requireRole('admin'),
    async (req: AuthenticatedRequest, res: Response) => {
      const id = cleanText(req.params.id, 60);
      const status = (req.body as { status?: string })?.status;
      if (status !== 'new' && status !== 'reviewed' && status !== 'contacted') {
        res.status(400).json({ error: 'Invalid status.' });
        return;
      }
      const db = readDatabase();
      const idx = db.enquiries.findIndex((e) => e.id === id);
      if (idx === -1) {
        res.status(404).json({ error: 'Enquiry not found.' });
        return;
      }
      db.enquiries[idx].status = status;
      await persistDatabase(db);
      res.json({ enquiry: db.enquiries[idx] });
    }
  );

  app.delete(
    '/api/admin/enquiries/:id',
    requireAuth,
    requireRole('admin'),
    async (req: AuthenticatedRequest, res: Response) => {
      const id = cleanText(req.params.id, 60);
      const db = readDatabase();
      db.enquiries = db.enquiries.filter((e) => e.id !== id);
      await persistDatabase(db);
      res.json({ deleted: true });
    }
  );

  app.get(
    '/api/admin/media',
    requireAuth,
    requireRole('admin'),
    (_req: AuthenticatedRequest, res: Response) => {
      const uploadsDir = getUploadsDir();
      const files = fs.existsSync(uploadsDir)
        ? fs
            .readdirSync(uploadsDir)
            .filter((f) => /^[a-f0-9-]+\.(png|jpg|webp)$/i.test(f))
            .map((filename) => {
              const stat = fs.statSync(path.join(uploadsDir, filename));
              return {
                filename,
                url: `/uploads/${filename}`,
                size: stat.size,
                createdAt: stat.birthtime.toISOString(),
              };
            })
        : [];
      res.json({ files });
    }
  );

  app.delete(
    '/api/admin/media/:filename',
    requireAuth,
    requireRole('admin'),
    async (req: AuthenticatedRequest, res: Response) => {
      const filename = req.params.filename || '';
      if (!/^[a-f0-9-]+\.(png|jpg|webp)$/i.test(filename)) {
        res.status(400).json({ error: 'Invalid filename.' });
        return;
      }
      const deleted = await deleteUploadFile(filename);
      if (!deleted) {
        res.status(404).json({ error: 'File not found.' });
        return;
      }
      res.json({ deleted: true });
    }
  );

  app.get(
    '/api/admin/users',
    requireAuth,
    requireRole('admin'),
    (_req: AuthenticatedRequest, res: Response) => {
      const users = readUsers().map(toPublicUser);
      res.json({ users });
    }
  );

  app.post(
    '/api/admin/users',
    requireAuth,
    requireRole('admin'),
    async (req: AuthenticatedRequest, res: Response) => {
      const body = (req.body ?? {}) as Record<string, unknown>;
      const username = cleanText(body.username, 60).toLowerCase();
      const displayName = cleanText(body.displayName, 100);
      const role = body.role === 'admin' ? 'admin' : 'editor';
      const password = typeof body.password === 'string' ? body.password : '';

      if (!/^[a-z0-9._-]{3,40}$/.test(username)) {
        res.status(400).json({
          error: 'Username must be 3-40 lowercase letters, numbers, dots, underscores, or hyphens.',
        });
        return;
      }
      if (displayName.length < 2) {
        res.status(400).json({ error: 'Display name is required.' });
        return;
      }
      if (password.length < 8) {
        res.status(400).json({ error: 'Password must be at least 8 characters.' });
        return;
      }

      const users = readUsers();
      if (users.some((u) => u.username === username)) {
        res.status(409).json({ error: 'Username already exists.' });
        return;
      }

      const created: StoredUser = {
        id: `usr-${crypto.randomUUID().slice(0, 8)}`,
        username,
        displayName,
        role,
        passwordHash: hashPassword(password),
        tokenVersion: 1,
        createdAt: new Date().toISOString(),
      };
      users.push(created);
      await persistUsers(users);
      res.status(201).json({ user: toPublicUser(created) });
    }
  );

  app.patch(
    '/api/admin/users/:id',
    requireAuth,
    requireRole('admin'),
    async (req: AuthenticatedRequest, res: Response) => {
      const id = cleanText(req.params.id, 60);
      const users = readUsers();
      const idx = users.findIndex((u) => u.id === id);
      if (idx === -1) {
        res.status(404).json({ error: 'User not found.' });
        return;
      }
      const existing = users[idx];
      const body = (req.body ?? {}) as Record<string, unknown>;
      const newUsername = cleanText(body.username, 60).toLowerCase() || existing.username;
      const newDisplayName = cleanText(body.displayName, 100) || existing.displayName;
      const newPassword = typeof body.password === 'string' ? body.password : '';

      if (!/^[a-z0-9._-]{3,40}$/.test(newUsername)) {
        res.status(400).json({
          error: 'Username must be 3-40 lowercase letters, numbers, dots, underscores, or hyphens.',
        });
        return;
      }
      if (users.some((u) => u.id !== id && u.username === newUsername)) {
        res.status(409).json({ error: 'That username is already in use by another account.' });
        return;
      }
      if (newDisplayName.length < 2) {
        res.status(400).json({ error: 'Display name must be at least 2 characters.' });
        return;
      }
      if (newPassword && newPassword.length < 8) {
        res.status(400).json({ error: 'Password must be at least 8 characters.' });
        return;
      }

      const credentialsChanged = newUsername !== existing.username || Boolean(newPassword);
      const nextTokenVersion = credentialsChanged
        ? (existing.tokenVersion ?? 1) + 1
        : existing.tokenVersion ?? 1;

      const updated: StoredUser = {
        ...existing,
        username: newUsername,
        displayName: newDisplayName,
        passwordHash: newPassword ? hashPassword(newPassword) : existing.passwordHash,
        tokenVersion: nextTokenVersion,
      };
      users[idx] = updated;
      await persistUsers(users);

      let refreshedToken: string | undefined;
      if (req.authUser?.sub === updated.id && credentialsChanged) {
        const now = Date.now();
        refreshedToken = signToken({
          sub: updated.id,
          username: updated.username,
          displayName: updated.displayName,
          role: updated.role,
          tokenVersion: updated.tokenVersion,
          iat: now,
          exp: now + TOKEN_TTL_MS,
        });
      }

      res.json({
        user: toPublicUser(updated),
        ...(refreshedToken ? { token: refreshedToken } : {}),
      });
    }
  );

  app.delete(
    '/api/admin/users/:id',
    requireAuth,
    requireRole('admin'),
    async (req: AuthenticatedRequest, res: Response) => {
      const id = cleanText(req.params.id, 60);
      if (req.authUser?.sub === id) {
        res.status(400).json({ error: 'Cannot delete the currently signed-in administrator.' });
        return;
      }
      const users = readUsers();
      const target = users.find((u) => u.id === id);
      if (!target) {
        res.status(404).json({ error: 'User not found.' });
        return;
      }
      if (target.role === 'admin' && users.filter((u) => u.role === 'admin').length <= 1) {
        res.status(400).json({ error: 'At least one administrator account must remain.' });
        return;
      }
      await persistUsers(users.filter((u) => u.id !== id));
      res.json({ deleted: true });
    }
  );

  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  return app;
}
