import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DEFAULT_ACADEMY_DATA } from '../src/data/seedData.ts';
import type {
  AcademyDatabase,
  PublicUser,
  UserRole,
} from '../src/types/academy.ts';

export interface StoredUser {
  id: string;
  username: string;
  displayName: string;
  role: UserRole;
  passwordHash: string; // salt:hash (scrypt)
  tokenVersion?: number;
  createdAt: string;
}

export function isServerlessRuntime(): boolean {
  return Boolean(process.env.VERCEL === '1' || process.env.VERCEL_ENV || process.env.AWS_LAMBDA_FUNCTION_NAME);
}

const BUNDLED_DATA_DIR = path.resolve(process.cwd(), 'data');
const WRITABLE_ROOT = isServerlessRuntime() ? '/tmp/krantijyoti-academy' : process.cwd();
const DATA_DIR = isServerlessRuntime() ? path.join(WRITABLE_ROOT, 'data') : BUNDLED_DATA_DIR;
const UPLOADS_DIR = isServerlessRuntime()
  ? path.join(WRITABLE_ROOT, 'uploads')
  : path.resolve(process.cwd(), 'uploads');
const DB_FILE = path.join(DATA_DIR, 'academy.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

const KV_DB_KEY = 'kj_academy:db:v1';
const KV_USERS_KEY = 'kj_academy:users:v1';
const KV_UPLOAD_PREFIX = 'kj_academy:upload:v1:';

let lastKvHydrationAt = 0;
let kvHydrationPromise: Promise<void> | null = null;

function getKvConfig(): { url: string; token: string } | null {
  const url = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '').trim().replace(/\/$/, '');
  const token = (process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '').trim();
  if (!url || !token) return null;
  return { url, token };
}

async function kvCommand(args: string[]): Promise<unknown> {
  const cfg = getKvConfig();
  if (!cfg) return null;
  try {
    const res = await fetch(cfg.url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(args),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { result?: unknown };
    return json?.result ?? null;
  } catch {
    return null;
  }
}

export function ensureStorageDirectories(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
}

export function getUploadsDir(): string {
  ensureStorageDirectories();
  return UPLOADS_DIR;
}

function normalizeLoadedDatabase(parsed: Partial<AcademyDatabase>): AcademyDatabase {
  const mergedSettings = {
    ...DEFAULT_ACADEMY_DATA.settings,
    ...(parsed.settings ?? {}),
    donationDetails: {
      ...DEFAULT_ACADEMY_DATA.settings.donationDetails,
      ...(parsed.settings?.donationDetails ?? {}),
    },
  };
  if (!mergedSettings.directorPhotoUrl) {
    mergedSettings.directorPhotoUrl = DEFAULT_ACADEMY_DATA.settings.directorPhotoUrl;
  }
  if (!mergedSettings.enquiryEmail) {
    mergedSettings.enquiryEmail = DEFAULT_ACADEMY_DATA.settings.enquiryEmail;
  }
  const existingGallery = Array.isArray(parsed.gallery) ? parsed.gallery : [];
  const hasOnlyOldSeed =
    existingGallery.length <= 5 && existingGallery.some((g) => g.isPlaceholder === true);
  return {
    settings: mergedSettings,
    schedules: Array.isArray(parsed.schedules) ? parsed.schedules : DEFAULT_ACADEMY_DATA.schedules,
    programmes: Array.isArray(parsed.programmes) ? parsed.programmes : DEFAULT_ACADEMY_DATA.programmes,
    blogs:
      Array.isArray(parsed.blogs) && parsed.blogs.length >= DEFAULT_ACADEMY_DATA.blogs.length
        ? parsed.blogs
        : DEFAULT_ACADEMY_DATA.blogs,
    gallery: hasOnlyOldSeed || existingGallery.length === 0 ? DEFAULT_ACADEMY_DATA.gallery : existingGallery,
    faqs: Array.isArray(parsed.faqs) ? parsed.faqs : DEFAULT_ACADEMY_DATA.faqs,
    enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
  };
}

export async function hydrateStoreFromKv(force = false): Promise<void> {
  ensureStorageDirectories();
  const cfg = getKvConfig();
  if (!cfg) return;

  const now = Date.now();
  if (!force && now - lastKvHydrationAt < 4000) {
    return;
  }
  if (kvHydrationPromise) {
    return kvHydrationPromise;
  }

  kvHydrationPromise = (async () => {
    try {
      const [rawDb, rawUsers] = await Promise.all([
        kvCommand(['GET', KV_DB_KEY]),
        kvCommand(['GET', KV_USERS_KEY]),
      ]);
      if (typeof rawDb === 'string' && rawDb.length > 2) {
        try {
          const normalized = normalizeLoadedDatabase(JSON.parse(rawDb) as Partial<AcademyDatabase>);
          const tmpFile = `${DB_FILE}.${crypto.randomUUID()}.tmp`;
          fs.writeFileSync(tmpFile, JSON.stringify(normalized, null, 2), 'utf8');
          fs.renameSync(tmpFile, DB_FILE);
        } catch {
          // Ignore malformed KV payload
        }
      }
      if (typeof rawUsers === 'string' && rawUsers.startsWith('[')) {
        try {
          const parsedUsers = JSON.parse(rawUsers);
          if (Array.isArray(parsedUsers)) {
            const tmpUsers = `${USERS_FILE}.${crypto.randomUUID()}.tmp`;
            fs.writeFileSync(tmpUsers, JSON.stringify(parsedUsers, null, 2), 'utf8');
            fs.renameSync(tmpUsers, USERS_FILE);
          }
        } catch {
          // Ignore malformed KV users
        }
      }
      lastKvHydrationAt = Date.now();
    } finally {
      kvHydrationPromise = null;
    }
  })();

  return kvHydrationPromise;
}

export function readDatabase(): AcademyDatabase {
  ensureStorageDirectories();
  if (!fs.existsSync(DB_FILE)) {
    const bundledDb = path.join(BUNDLED_DATA_DIR, 'academy.json');
    if (isServerlessRuntime() && fs.existsSync(bundledDb)) {
      try {
        const rawBundled = fs.readFileSync(bundledDb, 'utf8');
        const normalized = normalizeLoadedDatabase(JSON.parse(rawBundled) as Partial<AcademyDatabase>);
        fs.writeFileSync(DB_FILE, JSON.stringify(normalized, null, 2), 'utf8');
        return normalized;
      } catch {
        // Fallback to seed data
      }
    }
    const initial = structuredClone(DEFAULT_ACADEMY_DATA);
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<AcademyDatabase>;
    return normalizeLoadedDatabase(parsed);
  } catch {
    const fallback = structuredClone(DEFAULT_ACADEMY_DATA);
    fs.writeFileSync(DB_FILE, JSON.stringify(fallback, null, 2), 'utf8');
    return fallback;
  }
}

export function writeDatabase(db: AcademyDatabase): void {
  ensureStorageDirectories();
  const payload = JSON.stringify(db, null, 2);
  const tmpFile = `${DB_FILE}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tmpFile, payload, 'utf8');
  fs.renameSync(tmpFile, DB_FILE);
  lastKvHydrationAt = Date.now();
  if (getKvConfig()) {
    void kvCommand(['SET', KV_DB_KEY, payload]);
  }
}

export async function persistDatabase(db: AcademyDatabase): Promise<void> {
  ensureStorageDirectories();
  const payload = JSON.stringify(db, null, 2);
  const tmpFile = `${DB_FILE}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tmpFile, payload, 'utf8');
  fs.renameSync(tmpFile, DB_FILE);
  lastKvHydrationAt = Date.now();
  if (getKvConfig()) {
    await kvCommand(['SET', KV_DB_KEY, payload]);
  }
}

export function readUsers(): StoredUser[] {
  ensureStorageDirectories();
  if (!fs.existsSync(USERS_FILE)) {
    const bundledUsers = path.join(BUNDLED_DATA_DIR, 'users.json');
    if (isServerlessRuntime() && fs.existsSync(bundledUsers)) {
      try {
        const rawBundled = fs.readFileSync(bundledUsers, 'utf8');
        const parsedBundled = JSON.parse(rawBundled);
        if (Array.isArray(parsedBundled)) {
          fs.writeFileSync(USERS_FILE, JSON.stringify(parsedBundled, null, 2), 'utf8');
          return parsedBundled as StoredUser[];
        }
      } catch {
        // Fallback to empty users list
      }
    }
    fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2), 'utf8');
    return [];
  }
  try {
    const raw = fs.readFileSync(USERS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredUser[]) : [];
  } catch {
    return [];
  }
}

export function writeUsers(users: StoredUser[]): void {
  ensureStorageDirectories();
  const payload = JSON.stringify(users, null, 2);
  const tmpFile = `${USERS_FILE}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tmpFile, payload, 'utf8');
  fs.renameSync(tmpFile, USERS_FILE);
  lastKvHydrationAt = Date.now();
  if (getKvConfig()) {
    void kvCommand(['SET', KV_USERS_KEY, payload]);
  }
}

export async function persistUsers(users: StoredUser[]): Promise<void> {
  ensureStorageDirectories();
  const payload = JSON.stringify(users, null, 2);
  const tmpFile = `${USERS_FILE}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tmpFile, payload, 'utf8');
  fs.renameSync(tmpFile, USERS_FILE);
  lastKvHydrationAt = Date.now();
  if (getKvConfig()) {
    await kvCommand(['SET', KV_USERS_KEY, payload]);
  }
}

export async function saveUploadFile(filename: string, buffer: Buffer): Promise<void> {
  const uploadsDir = getUploadsDir();
  const resolved = path.resolve(uploadsDir, filename);
  if (!resolved.startsWith(uploadsDir + path.sep)) {
    throw new Error('Invalid upload path.');
  }
  fs.writeFileSync(resolved, buffer);
  if (getKvConfig()) {
    await kvCommand(['SET', `${KV_UPLOAD_PREFIX}${filename}`, buffer.toString('base64')]);
  }
}

export async function readUploadFile(filename: string): Promise<Buffer | null> {
  const uploadsDir = getUploadsDir();
  const resolved = path.resolve(uploadsDir, filename);
  if (!resolved.startsWith(uploadsDir + path.sep)) {
    return null;
  }
  if (fs.existsSync(resolved)) {
    return fs.readFileSync(resolved);
  }
  if (isServerlessRuntime()) {
    const bundled = path.resolve(process.cwd(), 'uploads', filename);
    if (bundled.startsWith(path.resolve(process.cwd(), 'uploads') + path.sep) && fs.existsSync(bundled)) {
      return fs.readFileSync(bundled);
    }
  }
  if (getKvConfig()) {
    const b64 = await kvCommand(['GET', `${KV_UPLOAD_PREFIX}${filename}`]);
    if (typeof b64 === 'string' && b64.length > 0) {
      const buf = Buffer.from(b64, 'base64');
      fs.writeFileSync(resolved, buf);
      return buf;
    }
  }
  return null;
}

export async function deleteUploadFile(filename: string): Promise<boolean> {
  const uploadsDir = getUploadsDir();
  const resolved = path.resolve(uploadsDir, filename);
  if (!resolved.startsWith(uploadsDir + path.sep)) {
    return false;
  }
  let removed = false;
  if (fs.existsSync(resolved)) {
    fs.unlinkSync(resolved);
    removed = true;
  }
  if (getKvConfig()) {
    const delCount = await kvCommand(['DEL', `${KV_UPLOAD_PREFIX}${filename}`]);
    if (typeof delCount === 'number' && delCount > 0) {
      removed = true;
    }
  }
  return removed;
}

export function toPublicUser(user: StoredUser): PublicUser {
  return {
    id: user.id,
    username: user.username,
    displayName: user.displayName,
    role: user.role,
    createdAt: user.createdAt,
  };
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derived = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derived.length) return false;
  return crypto.timingSafeEqual(keyBuf, derived);
}

export function cleanText(value: unknown, maxLength = 5000): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\0/g, '').trim().slice(0, maxLength);
}

export function isSafeImageUrl(url: string): boolean {
  if (!url) return true;
  if (url.startsWith('/uploads/') || url.startsWith('/assets/') || url.startsWith('/src/assets/')) {
    return true;
  }
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80) || `article-${Date.now()}`;
}
