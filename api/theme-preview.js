import crypto from 'node:crypto';

const VALID_SEASONS = new Set(['default', 'christmas', 'tet', 'summer', 'autumn']);

function safeCompare(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || !b.length) return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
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

function signPreviewToken(config, secret) {
  const payload = {
    ...sanitizeThemeConfig(config),
    exp: Date.now() + 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  return { token: `${encoded}.${sig}`, expiresAt: payload.exp, config: sanitizeThemeConfig(payload) };
}

function verifyPreviewToken(token, secret) {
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

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');

  const secret = process.env.ADMIN_PASSWORD || '';
  if (!secret) {
    return res.status(503).json({ ok: false, error: 'ADMIN_PASSWORD is not configured.' });
  }

  if (req.method === 'GET') {
    const token = String((req.query && req.query.token) || '').trim();
    const config = verifyPreviewToken(token, secret);
    if (!config) {
      return res.status(401).json({ ok: false, valid: false, error: 'Invalid or expired preview token.' });
    }
    return res.status(200).json({ ok: true, valid: true, config });
  }

  if (req.method === 'POST') {
    const provided = String(req.headers['x-admin-password'] || '');
    if (!safeCompare(provided, secret)) {
      return res.status(401).json({ ok: false, error: 'Incorrect admin password.' });
    }
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const { token, expiresAt, config } = signPreviewToken(body, secret);
    return res.status(200).json({
      ok: true,
      token,
      previewUrl: `/?season_preview=${encodeURIComponent(token)}`,
      expiresAt,
      config,
    });
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ ok: false, error: 'Method not allowed.' });
}
