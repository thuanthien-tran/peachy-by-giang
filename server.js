import http from 'node:http';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import {
  applyContentStudioMutation,
  sanitizePublicContentResponse,
} from './api/_content-studio-validator.js';
import {
  getMailerConfig,
  isValidEmail,
  maskEmail,
  resolveNotificationRecipient,
  sendInquiryEmailNotification,
  sendTestEmailNotification,
} from './api/_mailer.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = __dirname;

/* ==========================================================================
   Lightweight .env loader (no external dependencies, isolated per project)
   ========================================================================== */
function loadEnvFile() {
  const envPath = path.join(ROOT_DIR, '.env');
  if (!fs.existsSync(envPath)) return;
  const raw = fs.readFileSync(envPath, 'utf8');
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
}

loadEnvFile();

const PORT = Number(process.env.PORT || 3100);
const HOST = process.env.HOST || '127.0.0.1';
const DATA_ROOT = process.env.PEACHY_DATA_DIR
  ? path.resolve(process.env.PEACHY_DATA_DIR)
  : path.join(ROOT_DIR, 'storage');
const DATA_DIR = path.join(DATA_ROOT, 'data');
const UPLOADS_DIR = path.join(DATA_ROOT, 'uploads');
const MAX_UPLOAD_BYTES = Math.max(1, Number(process.env.MAX_UPLOAD_MB || 50)) * 1024 * 1024;
const MAX_JSON_BYTES = 2 * 1024 * 1024;

const POSTS_FILE = path.join(DATA_DIR, 'posts.json');
const CONTENT_FILE = path.join(DATA_DIR, 'site-content.json');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');
const ALLOWED_SECTIONS = new Set(['creations', 'nextStory', 'faq', 'maker', 'studio', 'music', 'theme', 'contentStudio', 'branding']);
const VALID_SEASONS = new Set(['default', 'christmas', 'tet', 'summer', 'autumn']);

const VALID_INTRO_DURATIONS = new Set(['0.8', '1.2', '1.5', '1.8']);
const VALID_INTRO_FREQS = new Set(['session', 'first', 'always']);

function sanitizeThemeConfig(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  let active = String(src.activeTheme || '').trim().toLowerCase();
  if (!active && src.christmasEnabled === true) active = 'christmas';
  const rawDur = String(src.introDuration ?? '1.5').trim();
  const rawFreq = String(src.introFrequency || 'session').trim().toLowerCase();
  return {
    activeTheme: VALID_SEASONS.has(active) ? active : 'default',
    effectsEnabled: src.effectsEnabled !== false,
    snowfallEnabled: src.snowfallEnabled !== false,
    introEnabled: src.introEnabled !== false,
    introDuration: VALID_INTRO_DURATIONS.has(rawDur) ? rawDur : '1.5',
    introFrequency: VALID_INTRO_FREQS.has(rawFreq) ? rawFreq : 'session',
    announcementEnabled: src.announcementEnabled !== false,
  };
}

function sanitizeBrandingConfig(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const cleanTitle = (v) => String(v || '').replace(/[\r\n\u0000-\u001F\u007F]/g, ' ').trim().slice(0, 120);
  const rawFav = String(src.faviconUrl || '').trim().slice(0, 500);
  const safeFav = /^(?:\/uploads\/|\.\/assets\/|https?:\/\/)/i.test(rawFav) ? rawFav : '';
  return {
    titleEn: cleanTitle(src.titleEn),
    titleVi: cleanTitle(src.titleVi),
    faviconUrl: safeFav,
  };
}

function escapeHtmlAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const UPLOAD_MIME_EXT = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/x-icon': '.ico',
  'image/vnd.microsoft.icon': '.ico',
  'video/mp4': '.mp4',
  'video/quicktime': '.mov',
  'video/webm': '.webm',
  'audio/mpeg': '.mp3',
  'audio/mp3': '.mp3',
  'audio/mp4': '.m4a',
  'audio/x-m4a': '.m4a',
  'audio/aac': '.aac',
  'audio/ogg': '.ogg',
  'audio/wav': '.wav',
  'audio/wave': '.wav',
  'audio/x-wav': '.wav',
  'audio/webm': '.webm',
};

const AUDIO_FALLBACK_EXT = new Set(['.mp3', '.m4a', '.aac', '.ogg', '.wav']);

const STATIC_MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.mov': 'video/quicktime',
  '.webm': 'video/webm',
  '.mp3': 'audio/mpeg',
  '.m4a': 'audio/mp4',
  '.aac': 'audio/aac',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

const PUBLIC_ROOT_FILES = new Set([
  'index.html',
  'admin.html',
  'styles.css',
  'christmas.css',
  'tet.css',
  'summer.css',
  'autumn.css',
  'script.js',
  'christmas.js',
  'tet.js',
  'summer.js',
  'autumn.js',
  'i18n.js',
  'content-studio.js',
  'admin.js',
  'admin-content-studio.js',
]);

const DEFAULT_SEED_POSTS = [
  {
    id: 'seed_cat_clip',
    mediaType: 'video',
    mediaUrl: './assets/tiny-cat-clip.mp4',
    posterUrl: './assets/tiny-cat-poster.webp',
    tag: 'Meet the Cat',
    date: '2026-11-26',
    pinned: false,
    hidden: false,
    captionVi: 'Chú mèo đen tí hon nằm gọn trên đầu ngón tay — đôi mắt vàng và chiếc vòng cổ trăng khuyết đều được vẽ từng nét một trong ánh đèn tối ở góc bàn nhỏ.',
    captionEn: 'Our tiny midnight clay cat sitting right on my fingertips—golden eyes and crescent moon collar hand-painted brushstroke by brushstroke at my desk.',
  },
  {
    id: 'seed_dragon_wip',
    mediaType: 'image',
    mediaUrl: './assets/step-02-dragon.webp',
    tag: 'Behind the Clay',
    date: '2026-11-22',
    pinned: false,
    hidden: false,
    captionVi: 'Từng chiếc sừng nhỏ xíu của chú rồng trắng đang thành hình. Làm chậm lại một chút để mỗi đường nặn đều giữ được nét dịu dàng riêng.',
    captionEn: 'Shaping each tiny horn on the upcoming white dragon. Slowing down so every curve holds a gentle handmade warmth.',
  },
  {
    id: 'seed_studio_corner',
    mediaType: 'image',
    mediaUrl: './assets/studio-02.webp',
    tag: 'Studio Note',
    date: '2026-11-18',
    pinned: false,
    hidden: false,
    captionVi: 'Một buổi chiều nắng nghiêng qua khung cửa sổ nhỏ — nơi mấy hũ màu acrylic, đất sét mềm và chú gấu tốt nghiệp cùng nhau tạo nên những góc nhỏ phát sáng.',
    captionEn: 'A sunlit afternoon by the window—acrylic jars, soft clay, and quiet daydreams slowly becoming glowing miniature worlds.',
  },
];

async function ensureStorageDirs() {
  await fsp.mkdir(DATA_DIR, { recursive: true });
  await fsp.mkdir(UPLOADS_DIR, { recursive: true });
  if (!fs.existsSync(POSTS_FILE)) {
    const tmpPath = `${POSTS_FILE}.${crypto.randomBytes(4).toString('hex')}.tmp`;
    await fsp.writeFile(tmpPath, JSON.stringify(DEFAULT_SEED_POSTS, null, 2), 'utf8');
    await fsp.rename(tmpPath, POSTS_FILE);
  }
}

/* ==========================================================================
   Helpers: Security Headers, Auth, Rate Limiting, JSON I/O
   ========================================================================== */
function getSecurityHeaders(extra = {}) {
  return {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    ...extra,
  };
}

function safeCompare(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || !b.length) return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

const loginAttempts = new Map();
const LOGIN_WINDOW_MS = 5 * 60 * 1000;
const LOGIN_LOCK_MS = 3 * 60 * 1000;
const MAX_FAILED_LOGINS = 5;

const inquiryRateMap = new Map();
const INQUIRY_WINDOW_MS = 10 * 60 * 1000;
const MAX_INQUIRIES_PER_WINDOW = 6;

function getClientIp(req) {
  const rawRemote = (req.socket && req.socket.remoteAddress) || '';
  const isLocalProxy =
    rawRemote === '127.0.0.1' ||
    rawRemote === '::1' ||
    rawRemote === '::ffff:127.0.0.1';
  if (isLocalProxy) {
    const realIp = String(req.headers['x-real-ip'] || '').trim();
    if (realIp) return realIp;
    const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    if (fwd) return fwd;
  }
  return rawRemote || 'unknown';
}

function checkAuth(req) {
  const expected = process.env.ADMIN_PASSWORD || '';
  if (!expected) {
    return {
      ok: false,
      status: 503,
      error: 'ADMIN_PASSWORD chưa được cấu hình trong file .env trên VPS.',
    };
  }

  const ip = getClientIp(req);
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (entry && entry.lockedUntil > now) {
    const waitSec = Math.ceil((entry.lockedUntil - now) / 1000);
    return {
      ok: false,
      status: 429,
      error: `Bạn đã nhập sai quá nhiều lần. Vui lòng thử lại sau ${waitSec} giây.`,
    };
  }

  const provided = String(req.headers['x-admin-password'] || '');
  if (!safeCompare(provided, expected)) {
    const fresh = !entry || now - entry.firstFail > LOGIN_WINDOW_MS;
    const count = fresh ? 1 : entry.count + 1;
    const nextEntry = {
      count,
      firstFail: fresh ? now : entry.firstFail,
      lockedUntil: count >= MAX_FAILED_LOGINS ? now + LOGIN_LOCK_MS : 0,
    };
    loginAttempts.set(ip, nextEntry);
    if (nextEntry.lockedUntil > now) {
      return {
        ok: false,
        status: 429,
        error: 'Bạn đã nhập sai quá 5 lần. Tài khoản tạm khóa 3 phút để bảo vệ hệ thống.',
      };
    }
    return { ok: false, status: 401, error: 'Sai mật khẩu quản trị.' };
  }

  if (entry) loginAttempts.delete(ip);
  return { ok: true };
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, getSecurityHeaders({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Robots-Tag': 'noindex, nofollow',
  }));
  res.end(body);
}

async function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_JSON_BYTES) {
        reject(new Error('JSON payload too large.'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8').trim();
        resolve(text ? JSON.parse(text) : {});
      } catch (_) {
        reject(new Error('Invalid JSON payload.'));
      }
    });
    req.on('error', reject);
  });
}

async function readJsonFile(filePath, fallback) {
  try {
    const raw = await fsp.readFile(filePath, 'utf8');
    return { exists: true, data: JSON.parse(raw) };
  } catch (err) {
    if (err && err.code === 'ENOENT') {
      return { exists: false, data: fallback };
    }
    throw err;
  }
}

async function writeJsonFile(filePath, data) {
  await ensureStorageDirs();
  const tmpPath = `${filePath}.${crypto.randomBytes(4).toString('hex')}.tmp`;
  await fsp.writeFile(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  await fsp.rename(tmpPath, filePath);
}

function sortPosts(posts) {
  return [...posts].sort((a, b) => {
    const pinDiff = (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0);
    if (pinDiff !== 0) return pinDiff;
    return String(b.date || '').localeCompare(String(a.date || ''));
  });
}

function resolveInside(baseDir, relPath) {
  const normalized = path.normalize(relPath).replace(/^([/\\])+/, '');
  const resolved = path.resolve(baseDir, normalized);
  if (resolved !== baseDir && !resolved.startsWith(baseDir + path.sep)) {
    return null;
  }
  return resolved;
}

function sanitizeFolder(raw) {
  const parts = String(raw || 'cms/media')
    .split('/')
    .map((p) => p.replace(/[^a-zA-Z0-9_-]/g, ''))
    .filter(Boolean)
    .slice(0, 3);
  return parts.length ? parts.join('/') : 'media';
}

/* ==========================================================================
   API Handlers (100% compatible with Peachy frontend & /admin)
   ========================================================================== */
async function handleJournalApi(req, res, urlObj) {
  if (req.method === 'GET') {
    const { exists, data } = await readJsonFile(POSTS_FILE, []);
    const all = Array.isArray(data) ? sortPosts(data) : [];
    const includeHidden = urlObj.searchParams.get('all') === '1';
    const posts = includeHidden ? all : all.filter((p) => !p.hidden);
    return sendJson(res, 200, {
      ok: true,
      runtime: 'vps',
      configured: true,
      initialized: exists,
      posts,
    });
  }

  const auth = checkAuth(req);
  if (!auth.ok) return sendJson(res, auth.status, { ok: false, error: auth.error });

  if (req.method === 'POST' && urlObj.searchParams.get('action') === 'verify') {
    return sendJson(res, 200, {
      ok: true,
      runtime: 'vps',
      blobConfigured: true,
    });
  }

  const body = req.method === 'DELETE' ? {} : await readJsonBody(req);

  if (req.method === 'POST') {
    const mediaUrl = String(body.mediaUrl || '').trim();
    const mediaType = body.mediaType === 'video' ? 'video' : 'image';
    const captionVi = String(body.captionVi || '').trim().slice(0, 800);
    const captionEn = String(body.captionEn || '').trim().slice(0, 800);
    const tag = String(body.tag || 'Studio Note').trim().slice(0, 40);
    const date = String(body.date || new Date().toISOString().slice(0, 10)).trim().slice(0, 20);
    const pinned = Boolean(body.pinned);
    const hidden = Boolean(body.hidden);

    if (!mediaUrl || (!captionVi && !captionEn)) {
      return sendJson(res, 400, { ok: false, error: 'Media URL and at least one caption are required.' });
    }

    const { data } = await readJsonFile(POSTS_FILE, []);
    const existing = Array.isArray(data) ? data : [];
    const newPost = {
      id: `post_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`,
      mediaUrl,
      mediaType,
      captionVi: captionVi || captionEn,
      captionEn: captionEn || captionVi,
      tag,
      date,
      pinned,
      hidden,
      createdAt: new Date().toISOString(),
    };

    const sorted = sortPosts([newPost, ...existing]);
    await writeJsonFile(POSTS_FILE, sorted);
    return sendJson(res, 201, { ok: true, post: newPost, posts: sorted });
  }

  if (req.method === 'PUT' || req.method === 'PATCH') {
    const id = String(body.id || urlObj.searchParams.get('id') || '').trim();
    if (!id) return sendJson(res, 400, { ok: false, error: 'Missing post id.' });

    const { data } = await readJsonFile(POSTS_FILE, []);
    const posts = Array.isArray(data) ? data : [];
    const idx = posts.findIndex((p) => p.id === id);
    if (idx === -1) return sendJson(res, 404, { ok: false, error: 'Post not found.' });

    const cur = posts[idx];
    const nextMediaUrl = body.mediaUrl ? String(body.mediaUrl).trim() : cur.mediaUrl;
    const nextMediaType = body.mediaType ? (body.mediaType === 'video' ? 'video' : 'image') : cur.mediaType;
    const nextCaptionVi = body.captionVi !== undefined ? String(body.captionVi).trim().slice(0, 800) : cur.captionVi;
    const nextCaptionEn = body.captionEn !== undefined ? String(body.captionEn).trim().slice(0, 800) : cur.captionEn;

    const updatedPost = {
      ...cur,
      mediaUrl: nextMediaUrl,
      mediaType: nextMediaType,
      captionVi: nextCaptionVi || nextCaptionEn || cur.captionVi,
      captionEn: nextCaptionEn || nextCaptionVi || cur.captionEn,
      tag: body.tag !== undefined ? String(body.tag).trim().slice(0, 40) : cur.tag,
      date: body.date !== undefined ? String(body.date).trim().slice(0, 20) : cur.date,
      pinned: body.pinned !== undefined ? Boolean(body.pinned) : Boolean(cur.pinned),
      hidden: body.hidden !== undefined ? Boolean(body.hidden) : Boolean(cur.hidden),
      updatedAt: new Date().toISOString(),
    };

    const nextList = [...posts];
    nextList[idx] = updatedPost;
    const sorted = sortPosts(nextList);
    await writeJsonFile(POSTS_FILE, sorted);
    return sendJson(res, 200, { ok: true, post: updatedPost, posts: sorted });
  }

  if (req.method === 'DELETE') {
    const id = String(urlObj.searchParams.get('id') || '').trim();
    if (!id) return sendJson(res, 400, { ok: false, error: 'Missing post id.' });

    const { data } = await readJsonFile(POSTS_FILE, []);
    const posts = Array.isArray(data) ? data : [];
    const target = posts.find((p) => p.id === id);
    if (!target) return sendJson(res, 404, { ok: false, error: 'Post not found.' });

    const nextList = sortPosts(posts.filter((p) => p.id !== id));
    await writeJsonFile(POSTS_FILE, nextList);

    if (typeof target.mediaUrl === 'string' && target.mediaUrl.startsWith('/uploads/')) {
      const targetFile = resolveInside(UPLOADS_DIR, target.mediaUrl.slice('/uploads/'.length));
      if (targetFile) {
        fsp.unlink(targetFile).catch(() => {});
      }
    }

    return sendJson(res, 200, { ok: true, posts: nextList });
  }

  return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
}

async function handleContentApi(req, res, urlObj) {
  if (req.method === 'GET') {
    const { data } = await readJsonFile(CONTENT_FILE, {});
    const rawContent = data && typeof data === 'object' ? data : {};
    const wantsDrafts = urlObj.searchParams.get('includeDrafts') === '1';
    let content = sanitizePublicContentResponse(rawContent);
    if (wantsDrafts) {
      const provided = String(req.headers['x-admin-password'] || '');
      const expected = process.env.ADMIN_PASSWORD || '';
      if (expected && safeCompare(provided, expected)) {
        content = rawContent;
      }
    }
    return sendJson(res, 200, { ok: true, runtime: 'vps', configured: true, content });
  }

  const auth = checkAuth(req);
  if (!auth.ok) return sendJson(res, auth.status, { ok: false, error: auth.error });

  if (req.method === 'PUT' || req.method === 'POST') {
    const body = await readJsonBody(req);
    const { data } = await readJsonFile(CONTENT_FILE, {});
    const next = data && typeof data === 'object' ? { ...data } : {};

    if (body.section === 'contentStudio') {
      const result = applyContentStudioMutation(next.contentStudio, body.data);
      if (!result.ok) {
        return sendJson(res, result.status || 400, {
          ok: false,
          error: result.error,
          errors: result.errors || undefined,
          conflict: result.conflict || undefined,
          currentRevision: result.currentRevision,
          content: result.conflict ? next : undefined,
        });
      }
      next.contentStudio = result.studio;
    } else if (body.section && ALLOWED_SECTIONS.has(body.section)) {
      next[body.section] = body.section === 'theme'
        ? sanitizeThemeConfig(body.data)
        : body.section === 'branding'
          ? sanitizeBrandingConfig(body.data)
          : body.data;
    } else if (body.content && typeof body.content === 'object') {
      for (const key of ALLOWED_SECTIONS) {
        if (key === 'contentStudio') continue;
        if (body.content[key] !== undefined) {
          next[key] = key === 'theme'
            ? sanitizeThemeConfig(body.content[key])
            : key === 'branding'
              ? sanitizeBrandingConfig(body.content[key])
              : body.content[key];
        }
      }
    } else {
      return sendJson(res, 400, { ok: false, error: 'Provide a valid section or content payload.' });
    }

    next.updatedAt = new Date().toISOString();
    await writeJsonFile(CONTENT_FILE, next);
    return sendJson(res, 200, {
      ok: true,
      content: next,
      revision: next.contentStudio ? next.contentStudio.revision : 0,
    });
  }

  if (req.method === 'DELETE') {
    const section = String(urlObj.searchParams.get('section') || '').trim();
    const { data } = await readJsonFile(CONTENT_FILE, {});
    const next = data && typeof data === 'object' ? { ...data } : {};
    if (section && ALLOWED_SECTIONS.has(section)) {
      delete next[section];
    } else {
      for (const key of ALLOWED_SECTIONS) delete next[key];
    }
    next.updatedAt = new Date().toISOString();
    await writeJsonFile(CONTENT_FILE, next);
    return sendJson(res, 200, { ok: true, content: next });
  }

  return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
}

async function handleInquiriesApi(req, res, urlObj) {
  if (req.method === 'POST' && urlObj.searchParams.get('action') === 'test-email') {
    const auth = checkAuth(req);
    if (!auth.ok) return sendJson(res, auth.status, { ok: false, error: auth.error });
    const cfg = getMailerConfig();
    if (!cfg.configured) {
      return sendJson(res, 400, {
        ok: false,
        error: 'Chưa cấu hình SMTP_USER và SMTP_PASS (Gmail App Password) trong file .env trên VPS.',
      });
    }
    const contentRes = await readJsonFile(CONTENT_FILE, {});
    const siteContent = contentRes && contentRes.data && typeof contentRes.data === 'object' ? contentRes.data : {};
    const result = await sendTestEmailNotification(siteContent);
    return sendJson(res, 200, {
      ok: true,
      sent: Boolean(result && result.sent),
      to: result && result.to ? result.to : resolveNotificationRecipient(siteContent),
    });
  }

  if (req.method === 'POST') {
    const ip = getClientIp(req);
    const now = Date.now();
    const rate = inquiryRateMap.get(ip);
    const freshRate = !rate || now - rate.windowStart > INQUIRY_WINDOW_MS;
    const count = freshRate ? 1 : rate.count + 1;
    if (count > MAX_INQUIRIES_PER_WINDOW) {
      return sendJson(res, 429, {
        ok: false,
        error: 'Bạn gửi tin nhắn quá nhanh. Vui lòng thử lại sau vài phút.',
      });
    }
    inquiryRateMap.set(ip, {
      windowStart: freshRate ? now : rate.windowStart,
      count,
    });

    const body = await readJsonBody(req);
    const name = String(body.name || '').trim().slice(0, 120);
    const email = String(body.email || '').trim().slice(0, 160);
    const message = String(body.message || '').trim().slice(0, 2000);
    const source = body.source === 'custom' ? 'custom' : 'contact';
    const topic = String(body.topic || '').trim().slice(0, 80);
    const piece = String(body.piece || '').trim().slice(0, 80);
    const finish = String(body.finish || '').trim().slice(0, 40);
    const plaqueName = String(body.plaqueName || '').trim().slice(0, 60);

    if (!name || !isValidEmail(email) || !message) {
      return sendJson(res, 400, { ok: false, error: 'Name, valid email, and message are required.' });
    }

    const { data } = await readJsonFile(INQUIRIES_FILE, []);
    const inquiries = Array.isArray(data) ? data : [];
    const entry = {
      id: `inq_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`,
      source,
      name,
      email,
      topic,
      piece,
      finish,
      plaqueName,
      message,
      replied: false,
      createdAt: new Date().toISOString(),
    };

    const next = [entry, ...inquiries].slice(0, 300);
    await writeJsonFile(INQUIRIES_FILE, next);

    let emailed = false;
    try {
      const contentRes = await readJsonFile(CONTENT_FILE, {});
      const siteContent = contentRes && contentRes.data && typeof contentRes.data === 'object' ? contentRes.data : {};
      const mailRes = await sendInquiryEmailNotification(entry, siteContent);
      emailed = Boolean(mailRes && mailRes.sent);
      if (emailed) {
        entry.notifiedAt = new Date().toISOString();
        await writeJsonFile(INQUIRIES_FILE, next);
      }
    } catch (mailErr) {
      console.error('[inquiries:mail]', mailErr && mailErr.message ? mailErr.message : mailErr);
    }

    return sendJson(res, 201, { ok: true, stored: true, emailed, inquiry: entry });
  }

  const auth = checkAuth(req);
  if (!auth.ok) return sendJson(res, auth.status, { ok: false, error: auth.error });

  if (req.method === 'GET') {
    const [{ data }, contentRes] = await Promise.all([
      readJsonFile(INQUIRIES_FILE, []),
      readJsonFile(CONTENT_FILE, {}),
    ]);
    const inquiries = Array.isArray(data) ? data : [];
    const siteContent = contentRes && contentRes.data && typeof contentRes.data === 'object' ? contentRes.data : {};
    const cfg = getMailerConfig();
    return sendJson(res, 200, {
      ok: true,
      configured: true,
      inquiries,
      emailStatus: {
        configured: cfg.configured,
        smtpUserMasked: cfg.user ? maskEmail(cfg.user) : '',
        recipient: resolveNotificationRecipient(siteContent),
      },
    });
  }

  if (req.method === 'PUT' || req.method === 'PATCH') {
    const body = await readJsonBody(req);
    const id = String(body.id || urlObj.searchParams.get('id') || '').trim();
    if (!id) return sendJson(res, 400, { ok: false, error: 'Missing inquiry id.' });
    const { data } = await readJsonFile(INQUIRIES_FILE, []);
    const inquiries = Array.isArray(data) ? data : [];
    const next = inquiries.map((item) => {
      if (item.id !== id) return item;
      const updated = { ...item };
      if (body.replied !== undefined) updated.replied = Boolean(body.replied);
      else if (body.note === undefined) updated.replied = !item.replied;
      if (body.note !== undefined) updated.note = String(body.note || '').trim().slice(0, 1000);
      updated.updatedAt = new Date().toISOString();
      return updated;
    });
    await writeJsonFile(INQUIRIES_FILE, next);
    return sendJson(res, 200, { ok: true, inquiries: next });
  }

  if (req.method === 'DELETE') {
    const id = String(urlObj.searchParams.get('id') || '').trim();
    if (!id) return sendJson(res, 400, { ok: false, error: 'Missing inquiry id.' });
    const { data } = await readJsonFile(INQUIRIES_FILE, []);
    const inquiries = Array.isArray(data) ? data : [];
    const next = inquiries.filter((item) => item.id !== id);
    await writeJsonFile(INQUIRIES_FILE, next);
    return sendJson(res, 200, { ok: true, inquiries: next });
  }

  return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
}

async function handleUploadApi(req, res, urlObj) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
  }

  const auth = checkAuth(req);
  if (!auth.ok) return sendJson(res, auth.status, { ok: false, error: auth.error });

  const mime = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
  const requestedExt = path.extname(String(urlObj.searchParams.get('filename') || '')).toLowerCase();
  let extFromMime = UPLOAD_MIME_EXT[mime];
  if (!extFromMime && (mime === 'application/octet-stream' || !mime) && AUDIO_FALLBACK_EXT.has(requestedExt)) {
    extFromMime = requestedExt;
  }
  if (!extFromMime) {
    return sendJson(res, 400, {
      ok: false,
      error: `Định dạng tệp không được hỗ trợ (${mime || 'unknown'}). Chỉ hỗ trợ JPG, PNG, WebP, GIF, MP4, MOV, WebM, MP3, M4A, AAC, OGG, WAV.`,
    });
  }

  const contentLength = Number(req.headers['content-length'] || 0);
  if (contentLength > MAX_UPLOAD_BYTES) {
    return sendJson(res, 413, {
      ok: false,
      error: `Tệp vượt quá giới hạn ${Math.round(MAX_UPLOAD_BYTES / 1048576)} MB.`,
    });
  }

  const folder = sanitizeFolder(req.headers['x-upload-folder'] || urlObj.searchParams.get('folder'));
  const rawName = String(urlObj.searchParams.get('filename') || 'media').replace(/\.[^.]+$/, '');
  const safeBase = rawName.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 48) || 'media';
  const fileName = `${Date.now()}-${crypto.randomBytes(3).toString('hex')}-${safeBase}${extFromMime}`;
  const relPath = path.posix.join(folder, fileName);
  const destPath = resolveInside(UPLOADS_DIR, relPath);
  if (!destPath) return sendJson(res, 400, { ok: false, error: 'Invalid upload path.' });

  await fsp.mkdir(path.dirname(destPath), { recursive: true });

  await new Promise((resolve, reject) => {
    let totalBytes = 0;
    let aborted = false;
    const out = fs.createWriteStream(destPath);

    const fail = (err) => {
      if (aborted) return;
      aborted = true;
      out.destroy();
      fsp.unlink(destPath).catch(() => {});
      reject(err);
    };

    req.on('data', (chunk) => {
      totalBytes += chunk.length;
      if (totalBytes > MAX_UPLOAD_BYTES) {
        req.destroy();
        fail(new Error(`Tệp vượt quá giới hạn ${Math.round(MAX_UPLOAD_BYTES / 1048576)} MB.`));
      }
    });
    req.on('error', fail);
    out.on('error', fail);
    out.on('finish', resolve);
    req.pipe(out);
  });

  return sendJson(res, 200, {
    ok: true,
    url: `/uploads/${relPath}`,
  });
}

/* ==========================================================================
   Static File Server (Allowlisted Paths + HTTP 206 Range Support for Video)
   ========================================================================== */
function resolvePublicStaticFile(pathname) {
  let cleanPath = pathname;
  try {
    cleanPath = decodeURIComponent(pathname);
  } catch (_) {
    return null;
  }

  if (cleanPath === '/' || cleanPath === '/index.html') {
    return path.join(ROOT_DIR, 'index.html');
  }
  if (cleanPath === '/admin' || cleanPath === '/admin/' || cleanPath === '/admin.html') {
    return path.join(ROOT_DIR, 'admin.html');
  }

  const trimmed = cleanPath.replace(/^\/+/, '');
  if (PUBLIC_ROOT_FILES.has(trimmed)) {
    return path.join(ROOT_DIR, trimmed);
  }
  if (trimmed.startsWith('assets/')) {
    return resolveInside(path.join(ROOT_DIR, 'assets'), trimmed.slice('assets/'.length));
  }
  if (trimmed.startsWith('uploads/')) {
    return resolveInside(UPLOADS_DIR, trimmed.slice('uploads/'.length));
  }
  return null;
}

async function serveStatic(req, res, pathname) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  const filePath = resolvePublicStaticFile(pathname);
  if (!filePath) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  let stat;
  try {
    stat = await fsp.stat(filePath);
    if (!stat.isFile()) throw new Error('Not a file');
  } catch (_) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = STATIC_MIME[ext] || 'application/octet-stream';
  const cacheControl =
    ext === '.html'
      ? 'no-cache'
      : ext === '.js' || ext === '.css'
        ? 'public, max-age=3600'
        : 'public, max-age=2592000';
  const extraSec = {};
  if (pathname.startsWith('/uploads/')) {
    extraSec['Content-Security-Policy'] = "default-src 'none'; img-src 'self'; media-src 'self';";
  }
  if (pathname === '/admin' || pathname === '/admin/' || pathname === '/admin.html') {
    extraSec['X-Robots-Tag'] = 'noindex, nofollow';
  }

  const rangeHeader = req.headers.range;
  if (rangeHeader && stat.size > 0) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
    if (match) {
      let start = match[1] ? Number(match[1]) : 0;
      let end = match[2] ? Number(match[2]) : stat.size - 1;
      if (!match[1] && match[2]) {
        start = Math.max(0, stat.size - Number(match[2]));
        end = stat.size - 1;
      }
      if (start >= stat.size || end >= stat.size || start > end) {
        res.writeHead(416, getSecurityHeaders({ 'Content-Range': `bytes */${stat.size}` }));
        res.end();
        return;
      }

      res.writeHead(206, getSecurityHeaders({
        'Content-Range': `bytes ${start}-${end}/${stat.size}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': end - start + 1,
        'Content-Type': contentType,
        'Cache-Control': cacheControl,
        ...extraSec,
      }));
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      fs.createReadStream(filePath, { start, end }).pipe(res);
      return;
    }
  }

  res.writeHead(200, getSecurityHeaders({
    'Content-Type': contentType,
    'Content-Length': stat.size,
    'Accept-Ranges': 'bytes',
    'Cache-Control': cacheControl,
    ...extraSec,
  }));
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  fs.createReadStream(filePath).pipe(res);
}

/* ==========================================================================
   Seasonal Theme Preview Tokens & Zero-Flash Index SSR Injection
   ========================================================================== */
const SEASON_SSR_ASSETS = {
  christmas: { cssId: 'peachy-christmas-css', css: './christmas.css?v=10', jsId: 'peachy-christmas-js', js: './christmas.js?v=10' },
  tet: { cssId: 'peachy-tet-css', css: './tet.css?v=3', jsId: 'peachy-tet-js', js: './tet.js?v=3' },
  summer: { cssId: 'peachy-summer-css', css: './summer.css?v=2', jsId: 'peachy-summer-js', js: './summer.js?v=2' },
  autumn: { cssId: 'peachy-autumn-css', css: './autumn.css?v=1', jsId: 'peachy-autumn-js', js: './autumn.js?v=1' },
};

function signPreviewToken(config) {
  const secret = process.env.ADMIN_PASSWORD || '';
  const clean = sanitizeThemeConfig(config);
  const payload = { ...clean, exp: Date.now() + 60 * 60 * 1000 };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  return { token: `${encoded}.${sig}`, expiresAt: payload.exp, config: clean };
}

function verifyPreviewToken(token) {
  const secret = process.env.ADMIN_PASSWORD || '';
  if (!token || !secret || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  if (!safeCompare(sig, expectedSig)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!parsed || typeof parsed !== 'object' || Number(parsed.exp) <= Date.now()) return null;
    return sanitizeThemeConfig(parsed);
  } catch (_) {
    return null;
  }
}

async function handleThemePreviewApi(req, res, urlObj) {
  if (req.method === 'GET') {
    const token = String(urlObj.searchParams.get('token') || '').trim();
    const cfg = verifyPreviewToken(token);
    if (!cfg) {
      return sendJson(res, 401, { ok: false, valid: false, error: 'Liên kết xem trước không hợp lệ hoặc đã hết hạn.' });
    }
    return sendJson(res, 200, { ok: true, valid: true, config: cfg });
  }

  if (req.method === 'POST') {
    const auth = checkAuth(req);
    if (!auth.ok) return sendJson(res, auth.status, { ok: false, error: auth.error });
    const body = await readJsonBody(req);
    const { token, expiresAt, config } = signPreviewToken(body);
    return sendJson(res, 200, {
      ok: true,
      token,
      previewUrl: `/?season_preview=${encodeURIComponent(token)}`,
      expiresAt,
      config,
    });
  }

  return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
}

async function serveIndexHtml(req, res, urlObj) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  const indexPath = path.join(ROOT_DIR, 'index.html');
  let html = await fsp.readFile(indexPath, 'utf8');

  const { data } = await readJsonFile(CONTENT_FILE, {});
  const storedTheme = sanitizeThemeConfig(data && data.theme);

  const previewToken = String(urlObj.searchParams.get('season_preview') || '').trim();
  const previewConfig = previewToken ? verifyPreviewToken(previewToken) : null;
  const isContentPreview = urlObj.searchParams.get('content_preview') === '1';
  const isPreview = Boolean(previewConfig) || isContentPreview;
  const effective = previewConfig || storedTheme;
  const seasonAsset = SEASON_SSR_ASSETS[effective.activeTheme] || null;
  const publicContent = sanitizePublicContentResponse(data);
  const publicStudioPayload = publicContent.contentStudio
    ? JSON.stringify(publicContent.contentStudio).replace(/</g, '\\u003c')
    : 'null';

  // SSR inject data-season & published Content Studio so initial paint has zero flash
  const seasonPayload = JSON.stringify({
    ...effective,
    isPreview: Boolean(previewConfig),
  }).replace(/</g, '\\u003c');

  html = html.replace(
    /<html\b([^>]*)>/i,
    (match, attrs) => `<html${attrs} data-season="${effective.activeTheme}">`
  );

  const forceReplayIntro = urlObj.searchParams.get('replay_intro') === '1';
  if (effective.introEnabled === false && !forceReplayIntro) {
    html = html.replace(/<body\s+class="is-intro-active">/i, '<body>');
    html = html.replace(
      /<div\s+class="intro-preloader"\s+id="intro-preloader"/i,
      '<div class="intro-preloader is-done" id="intro-preloader" style="display:none"'
    );
  }

  const branding = sanitizeBrandingConfig(data && data.branding);
  const ssrTitle = branding.titleEn || branding.titleVi;
  if (ssrTitle) {
    html = html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtmlAttr(ssrTitle)}</title>`);
  }
  if (branding.faviconUrl) {
    const safeFavEsc = escapeHtmlAttr(branding.faviconUrl);
    html = html.replace(
      /<link\s+rel="icon"[^>]*>/i,
      `<link rel="icon" href="${safeFavEsc}" />`
    );
    html = html.replace(
      /<link\s+rel="apple-touch-icon"[^>]*>/i,
      `<link rel="apple-touch-icon" href="${safeFavEsc}" />`
    );
  }

  const headInject = [
    `<script>window.__PEACHY_SEASON__=${seasonPayload};window.__PEACHY_CONTENT_STUDIO__=${publicStudioPayload};</script>`,
    seasonAsset
      ? `<link rel="stylesheet" href="${seasonAsset.css}" id="${seasonAsset.cssId}" />`
      : '',
  ]
    .filter(Boolean)
    .join('\n  ');

  html = html.replace('</head>', `  ${headInject}\n</head>`);

  if (seasonAsset) {
    html = html.replace(
      /(<script\s+src="\.\/script\.js[^"]*"\s+defer><\/script>)/i,
      `$1\n  <script src="${seasonAsset.js}" id="${seasonAsset.jsId}" defer></script>`
    );
  }

  const buf = Buffer.from(html, 'utf8');
  const headers = getSecurityHeaders({
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Length': buf.length,
    'Cache-Control': isPreview ? 'no-store' : 'no-cache',
    ...(isPreview ? { 'X-Robots-Tag': 'noindex, nofollow' } : {}),
  });

  res.writeHead(200, headers);
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  res.end(buf);
}

/* ==========================================================================
   Server Boot
   ========================================================================== */
const server = http.createServer(async (req, res) => {
  try {
    const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const pathname = urlObj.pathname;

    if (pathname === '/health') {
      return sendJson(res, 200, { ok: true, service: 'peachy-tiny-studio', runtime: 'vps' });
    }
    if (pathname === '/api/journal') {
      return await handleJournalApi(req, res, urlObj);
    }
    if (pathname === '/api/content') {
      return await handleContentApi(req, res, urlObj);
    }
    if (pathname === '/api/inquiries') {
      return await handleInquiriesApi(req, res, urlObj);
    }
    if (pathname === '/api/upload') {
      return await handleUploadApi(req, res, urlObj);
    }
    if (pathname === '/api/theme-preview') {
      return await handleThemePreviewApi(req, res, urlObj);
    }
    if (pathname === '/' || pathname === '/index.html') {
      return await serveIndexHtml(req, res, urlObj);
    }

    return await serveStatic(req, res, pathname);
  } catch (err) {
    console.error('[server]', err);
    if (!res.headersSent) {
      const status = err && String(err.message).includes('vượt quá') ? 413 : 500;
      return sendJson(res, status, { ok: false, error: err.message || 'Internal server error.' });
    }
    res.destroy();
  }
});

ensureStorageDirs()
  .then(() => {
    server.listen(PORT, HOST, () => {
      console.log(`Peachy Tiny Studio running at http://${HOST}:${PORT}`);
      console.log(`Isolated storage directory: ${DATA_ROOT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to initialize storage:', err);
    process.exit(1);
  });
