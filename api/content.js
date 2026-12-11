import crypto from 'node:crypto';
import { list, put } from '@vercel/blob';
import {
  applyContentStudioMutation,
  sanitizePublicContentResponse,
} from './_content-studio-validator.js';

const CONTENT_PATH = 'cms/site-content.json';
const ALLOWED_SECTIONS = new Set(['creations', 'nextStory', 'faq', 'maker', 'studio', 'music', 'theme', 'contentStudio', 'branding']);
const VALID_SEASONS = new Set(['default', 'christmas', 'tet', 'summer', 'autumn']);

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

function safeCompare(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || !b.length) return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function checkAuth(req) {
  const expected = process.env.ADMIN_PASSWORD || '';
  if (!expected) {
    return { ok: false, status: 503, error: 'ADMIN_PASSWORD is not configured in Vercel Environment Variables.' };
  }
  const provided = String(req.headers['x-admin-password'] || '');
  if (!safeCompare(provided, expected)) {
    return { ok: false, status: 401, error: 'Incorrect admin password.' };
  }
  return { ok: true };
}

async function readContentFromBlob() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return { configured: false, content: {} };
  }
  const { blobs } = await list({ prefix: CONTENT_PATH, limit: 5 });
  const manifest = blobs.find((b) => b.pathname === CONTENT_PATH) || blobs[0];
  if (!manifest) {
    return { configured: true, content: {} };
  }
  const resp = await fetch(`${manifest.url}?t=${Date.now()}`, { cache: 'no-store' });
  if (!resp.ok) {
    return { configured: true, content: {} };
  }
  const data = await resp.json();
  return { configured: true, content: data && typeof data === 'object' ? data : {} };
}

async function saveContentToBlob(content) {
  await put(CONTENT_PATH, JSON.stringify(content, null, 2), {
    access: 'public',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
  });
  return content;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  try {
    if (req.method === 'GET') {
      const { configured, content: rawContent } = await readContentFromBlob();
      const wantsDrafts = String((req.query && req.query.includeDrafts) || '') === '1';
      let content = sanitizePublicContentResponse(rawContent);
      if (wantsDrafts) {
        const expected = process.env.ADMIN_PASSWORD || '';
        const provided = String(req.headers['x-admin-password'] || '');
        if (expected && safeCompare(provided, expected)) {
          content = rawContent;
        }
      }
      return res.status(200).json({ ok: true, configured, content });
    }

    const auth = checkAuth(req);
    if (!auth.ok) {
      return res.status(auth.status).json({ ok: false, error: auth.error });
    }

    if (!process.env.BLOB_READ_WRITE_TOKEN) {
      return res.status(503).json({
        ok: false,
        error: 'BLOB_READ_WRITE_TOKEN is not configured. Connect a Vercel Blob store in your Vercel Dashboard.',
      });
    }

    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});

    if (req.method === 'PUT' || req.method === 'POST') {
      const { content } = await readContentFromBlob();
      const next = { ...content };

      if (body.section === 'contentStudio') {
        const result = applyContentStudioMutation(next.contentStudio, body.data);
        if (!result.ok) {
          return res.status(result.status || 400).json({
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
        return res.status(400).json({ ok: false, error: 'Provide a valid section or content payload.' });
      }

      next.updatedAt = new Date().toISOString();
      await saveContentToBlob(next);
      return res.status(200).json({
        ok: true,
        content: next,
        revision: next.contentStudio ? next.contentStudio.revision : 0,
      });
    }

    if (req.method === 'DELETE') {
      const section = String((req.query && req.query.section) || '').trim();
      const { content } = await readContentFromBlob();
      const next = { ...content };
      if (section && ALLOWED_SECTIONS.has(section)) {
        delete next[section];
      } else {
        for (const key of ALLOWED_SECTIONS) delete next[key];
      }
      next.updatedAt = new Date().toISOString();
      await saveContentToBlob(next);
      return res.status(200).json({ ok: true, content: next });
    }

    res.setHeader('Allow', 'GET, POST, PUT, DELETE');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  } catch (err) {
    console.error('[api/content]', err);
    return res.status(500).json({ ok: false, error: err.message || 'Internal server error.' });
  }
}
