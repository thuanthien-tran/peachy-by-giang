import crypto from 'node:crypto';
import { list, put } from '@vercel/blob';
import {
  getMailerConfig,
  isValidEmail,
  maskEmail,
  resolveNotificationRecipient,
  sendInquiryEmailNotification,
  sendTestEmailNotification,
} from './_mailer.js';

const INQUIRIES_PATH = 'cms/inquiries.json';
const CONTENT_PATH = 'cms/site-content.json';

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

async function readInquiries() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return { configured: false, inquiries: [] };
  }
  const { blobs } = await list({ prefix: INQUIRIES_PATH, limit: 5 });
  const manifest = blobs.find((b) => b.pathname === INQUIRIES_PATH) || blobs[0];
  if (!manifest) {
    return { configured: true, inquiries: [] };
  }
  const resp = await fetch(`${manifest.url}?t=${Date.now()}`, { cache: 'no-store' });
  if (!resp.ok) {
    return { configured: true, inquiries: [] };
  }
  const data = await resp.json();
  return { configured: true, inquiries: Array.isArray(data) ? data : [] };
}

async function saveInquiries(inquiries) {
  await put(INQUIRIES_PATH, JSON.stringify(inquiries, null, 2), {
    access: 'public',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
  });
  return inquiries;
}

async function readSiteContentSafe() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return {};
  try {
    const { blobs } = await list({ prefix: CONTENT_PATH, limit: 5 });
    const manifest = blobs.find((b) => b.pathname === CONTENT_PATH) || blobs[0];
    if (!manifest) return {};
    const resp = await fetch(`${manifest.url}?t=${Date.now()}`, { cache: 'no-store' });
    if (!resp.ok) return {};
    const data = await resp.json();
    return data && typeof data === 'object' ? data : {};
  } catch (_) {
    return {};
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const action = String((req.query && req.query.action) || '').trim();

    if (req.method === 'POST' && action === 'test-email') {
      const auth = checkAuth(req);
      if (!auth.ok) return res.status(auth.status).json({ ok: false, error: auth.error });
      const cfg = getMailerConfig();
      if (!cfg.configured) {
        return res.status(400).json({
          ok: false,
          error: 'Chưa cấu hình SMTP_USER và SMTP_PASS (Gmail App Password) trong Environment Variables.',
        });
      }
      const siteContent = await readSiteContentSafe();
      const result = await sendTestEmailNotification(siteContent);
      return res.status(200).json({
        ok: true,
        sent: Boolean(result && result.sent),
        to: result && result.to ? result.to : resolveNotificationRecipient(siteContent),
      });
    }

    // Public POST: Customer submits Contact Studio or Custom Piece Inquiry
    if (req.method === 'POST') {
      const name = String(body.name || '').trim().slice(0, 120);
      const email = String(body.email || '').trim().slice(0, 160);
      const message = String(body.message || '').trim().slice(0, 2000);
      const source = body.source === 'custom' ? 'custom' : 'contact';
      const topic = String(body.topic || '').trim().slice(0, 80);
      const piece = String(body.piece || '').trim().slice(0, 80);
      const finish = String(body.finish || '').trim().slice(0, 40);
      const plaqueName = String(body.plaqueName || '').trim().slice(0, 60);

      if (!name || !isValidEmail(email) || !message) {
        return res.status(400).json({ ok: false, error: 'Name, valid email, and message are required.' });
      }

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

      const hasBlob = Boolean(process.env.BLOB_READ_WRITE_TOKEN);
      let storedList = null;
      if (hasBlob) {
        const { inquiries } = await readInquiries();
        storedList = [entry, ...inquiries].slice(0, 300);
        await saveInquiries(storedList);
      }

      let emailed = false;
      try {
        const siteContent = await readSiteContentSafe();
        const mailRes = await sendInquiryEmailNotification(entry, siteContent);
        emailed = Boolean(mailRes && mailRes.sent);
        if (emailed && hasBlob && storedList) {
          entry.notifiedAt = new Date().toISOString();
          await saveInquiries(storedList);
        }
      } catch (mailErr) {
        console.error('[api/inquiries:mail]', mailErr && mailErr.message ? mailErr.message : mailErr);
      }

      return res.status(201).json({ ok: true, stored: hasBlob, emailed, inquiry: entry });
    }

    // Admin-only GET / PUT / DELETE
    const auth = checkAuth(req);
    if (!auth.ok) {
      return res.status(auth.status).json({ ok: false, error: auth.error });
    }

    if (req.method === 'GET') {
      const [{ configured, inquiries }, siteContent] = await Promise.all([
        readInquiries(),
        readSiteContentSafe(),
      ]);
      const cfg = getMailerConfig();
      return res.status(200).json({
        ok: true,
        configured,
        inquiries,
        emailStatus: {
          configured: cfg.configured,
          smtpUserMasked: cfg.user ? maskEmail(cfg.user) : '',
          recipient: resolveNotificationRecipient(siteContent),
        },
      });
    }

    if (!process.env.BLOB_READ_WRITE_TOKEN) {
      return res.status(503).json({ ok: false, error: 'BLOB_READ_WRITE_TOKEN is not configured.' });
    }

    if (req.method === 'PUT' || req.method === 'PATCH') {
      const id = String(body.id || (req.query && req.query.id) || '').trim();
      if (!id) return res.status(400).json({ ok: false, error: 'Missing inquiry id.' });
      const { inquiries } = await readInquiries();
      const next = inquiries.map((item) => {
        if (item.id !== id) return item;
        const updated = { ...item };
        if (body.replied !== undefined) updated.replied = Boolean(body.replied);
        else if (body.note === undefined) updated.replied = !item.replied;
        if (body.note !== undefined) updated.note = String(body.note || '').trim().slice(0, 1000);
        updated.updatedAt = new Date().toISOString();
        return updated;
      });
      await saveInquiries(next);
      return res.status(200).json({ ok: true, inquiries: next });
    }

    if (req.method === 'DELETE') {
      const id = String((req.query && req.query.id) || '').trim();
      if (!id) return res.status(400).json({ ok: false, error: 'Missing inquiry id.' });
      const { inquiries } = await readInquiries();
      const next = inquiries.filter((item) => item.id !== id);
      await saveInquiries(next);
      return res.status(200).json({ ok: true, inquiries: next });
    }

    res.setHeader('Allow', 'GET, POST, PUT, PATCH, DELETE');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  } catch (err) {
    console.error('[api/inquiries]', err);
    return res.status(500).json({ ok: false, error: err.message || 'Internal server error.' });
  }
}
