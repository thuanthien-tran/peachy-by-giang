/* ==========================================================================
   Peachy By Giang — Zero-Dependency Gmail SMTP Mailer (App Password)
   Supports implicit TLS (465, default) and STARTTLS (587) over Node built-ins.
   Shared between server.js (VPS) and api/inquiries.js (Vercel Serverless).
   ========================================================================== */

import net from 'node:net';
import tls from 'node:tls';
import crypto from 'node:crypto';

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"\r\n]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export function isValidEmail(raw) {
  const val = String(raw || '').trim();
  return val.length <= 160 && EMAIL_RE.test(val);
}

function stripHeaderBreaks(raw) {
  return String(raw || '').replace(/[\r\n\u0000-\u001F\u007F]/g, ' ').trim();
}

function escHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function encodeRfc2047(text) {
  const clean = stripHeaderBreaks(text);
  if (/^[\x20-\x7E]*$/.test(clean)) return clean;
  return `=?UTF-8?B?${Buffer.from(clean, 'utf8').toString('base64')}?=`;
}

function toBase64Lines(str) {
  const b64 = Buffer.from(String(str || ''), 'utf8').toString('base64');
  return b64.replace(/.{1,76}/g, '$&\r\n').replace(/\r\n$/, '');
}

export function getMailerConfig() {
  const user = stripHeaderBreaks(process.env.SMTP_USER || '');
  // Gmail App Passwords are often copied as 4 groups separated by spaces; strip spaces safely
  const pass = String(process.env.SMTP_PASS || '').replace(/\s+/g, '').trim();
  const host = stripHeaderBreaks(process.env.SMTP_HOST || 'smtp.gmail.com') || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT || 465) || 465;
  const fromName = stripHeaderBreaks(process.env.SMTP_FROM_NAME || 'Peachy By Giang') || 'Peachy By Giang';
  return {
    configured: Boolean(isValidEmail(user) && pass.length >= 8),
    host,
    port,
    user,
    pass,
    fromName,
  };
}

export function maskEmail(raw) {
  const val = stripHeaderBreaks(raw);
  const at = val.indexOf('@');
  if (at <= 1) return val;
  const local = val.slice(0, at);
  const domain = val.slice(at);
  const visible = local.slice(0, Math.min(3, local.length));
  return `${visible}***${domain}`;
}

function createSmtpReader(socket) {
  let buffer = '';
  let waiter = null;
  let closedErr = null;

  const tryFlush = () => {
    if (!waiter) return;
    const lines = buffer.split(/\r\n/);
    // Keep trailing incomplete fragment
    const lastIdx = lines.length - 1;
    let completeUpTo = -1;
    let collected = [];

    for (let i = 0; i < lastIdx; i++) {
      const line = lines[i];
      if (!line) continue;
      collected.push(line);
      // Multi-line SMTP reply ends when 4th char is space ("250 ...") instead of '-' ("250-...")
      if (/^\d{3}(?:\s|$)/.test(line)) {
        completeUpTo = i;
        break;
      }
    }

    if (completeUpTo >= 0) {
      const consumed = lines.slice(0, completeUpTo + 1).join('\r\n') + '\r\n';
      buffer = buffer.slice(consumed.length);
      const code = Number(collected[collected.length - 1].slice(0, 3));
      const { resolve } = waiter;
      waiter = null;
      resolve({ code, lines: collected, raw: collected.join('\n') });
    }
  };

  socket.on('data', (chunk) => {
    buffer += chunk.toString('utf8');
    tryFlush();
  });

  const onFail = (err) => {
    closedErr = err instanceof Error ? err : new Error(String(err || 'SMTP connection closed'));
    if (waiter) {
      const { reject } = waiter;
      waiter = null;
      reject(closedErr);
    }
  };

  socket.on('error', onFail);
  socket.on('timeout', () => onFail(new Error('SMTP connection timed out.')));
  socket.on('close', () => {
    if (!closedErr) closedErr = new Error('SMTP connection closed unexpectedly.');
    if (waiter) {
      const { reject } = waiter;
      waiter = null;
      reject(closedErr);
    }
  });

  return {
    readReply() {
      if (closedErr) return Promise.reject(closedErr);
      return new Promise((resolve, reject) => {
        waiter = { resolve, reject };
        tryFlush();
      });
    },
    async cmd(line, expectedCodes, label) {
      socket.write(`${line}\r\n`);
      const reply = await this.readReply();
      if (!expectedCodes.includes(reply.code)) {
        throw new Error(`SMTP ${label || 'command'} failed (${reply.code}): ${reply.lines[reply.lines.length - 1]}`);
      }
      return reply;
    },
  };
}

function upgradeToTls(rawSocket, host, timeoutMs) {
  return new Promise((resolve, reject) => {
    const tlsSock = tls.connect(
      {
        socket: rawSocket,
        servername: host,
        minVersion: 'TLSv1.2',
      },
      () => resolve(tlsSock)
    );
    tlsSock.setTimeout(timeoutMs);
    tlsSock.once('error', reject);
  });
}

function connectSocket(host, port, timeoutMs) {
  if (port === 465) {
    return new Promise((resolve, reject) => {
      const sock = tls.connect(
        { host, port, servername: host, minVersion: 'TLSv1.2' },
        () => resolve({ sock, startTls: false })
      );
      sock.setTimeout(timeoutMs);
      sock.once('error', reject);
    });
  }
  return new Promise((resolve, reject) => {
    const sock = net.connect({ host, port }, () => resolve({ sock, startTls: port === 587 }));
    sock.setTimeout(timeoutMs);
    sock.once('error', reject);
  });
}

export async function sendSmtpMail({ to, replyTo, subject, textBody, htmlBody, timeoutMs = 10000 }) {
  const cfg = getMailerConfig();
  if (!cfg.configured) {
    return { sent: false, skipped: true, reason: 'SMTP_USER / SMTP_PASS chưa được cấu hình.' };
  }

  const recipient = stripHeaderBreaks(to);
  if (!isValidEmail(recipient)) {
    throw new Error('Địa chỉ email nhận không hợp lệ.');
  }

  const cleanReplyTo = isValidEmail(replyTo) ? stripHeaderBreaks(replyTo) : '';
  const ehloHost = 'peachybygiang.art';
  const boundary = `----peachy_${crypto.randomBytes(12).toString('hex')}`;
  const messageId = `<${Date.now()}.${crypto.randomBytes(6).toString('hex')}@${ehloHost}>`;

  const headers = [
    `From: ${encodeRfc2047(cfg.fromName)} <${cfg.user}>`,
    `To: <${recipient}>`,
    ...(cleanReplyTo ? [`Reply-To: <${cleanReplyTo}>`] : []),
    `Subject: ${encodeRfc2047(subject)}`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: ${messageId}`,
    `MIME-Version: 1.0`,
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
  ];

  const mimeParts = [
    `--${boundary}`,
    `Content-Type: text/plain; charset=UTF-8`,
    `Content-Transfer-Encoding: base64`,
    ``,
    toBase64Lines(textBody || ''),
    `--${boundary}`,
    `Content-Type: text/html; charset=UTF-8`,
    `Content-Transfer-Encoding: base64`,
    ``,
    toBase64Lines(htmlBody || ''),
    `--${boundary}--`,
  ];

  const fullMessage = `${headers.join('\r\n')}\r\n\r\n${mimeParts.join('\r\n')}`;

  let activeSock = null;
  try {
    const conn = await connectSocket(cfg.host, cfg.port, timeoutMs);
    activeSock = conn.sock;
    let reader = createSmtpReader(activeSock);

    const greeting = await reader.readReply();
    if (greeting.code !== 220) {
      throw new Error(`SMTP greeting rejected (${greeting.code})`);
    }

    await reader.cmd(`EHLO ${ehloHost}`, [250], 'EHLO');

    if (conn.startTls) {
      await reader.cmd('STARTTLS', [220], 'STARTTLS');
      activeSock = await upgradeToTls(activeSock, cfg.host, timeoutMs);
      reader = createSmtpReader(activeSock);
      await reader.cmd(`EHLO ${ehloHost}`, [250], 'EHLO-TLS');
    }

    const authToken = Buffer.from(`\0${cfg.user}\0${cfg.pass}`, 'utf8').toString('base64');
    await reader.cmd(`AUTH PLAIN ${authToken}`, [235], 'AUTH');
    await reader.cmd(`MAIL FROM:<${cfg.user}>`, [250], 'MAIL FROM');
    await reader.cmd(`RCPT TO:<${recipient}>`, [250, 251], 'RCPT TO');
    await reader.cmd('DATA', [354], 'DATA');

    // Dot-stuffing not triggered because headers are ASCII & body is base64, still guard leading dots
    const stuffed = fullMessage.replace(/^\./gm, '..');
    activeSock.write(`${stuffed}\r\n.\r\n`);
    const dataAck = await reader.readReply();
    if (dataAck.code !== 250) {
      throw new Error(`SMTP DATA rejected (${dataAck.code})`);
    }

    try {
      activeSock.write('QUIT\r\n');
    } catch (_) {}

    return { sent: true, to: recipient, messageId };
  } finally {
    if (activeSock && !activeSock.destroyed) {
      try { activeSock.end(); } catch (_) {}
      setTimeout(() => {
        try { if (activeSock && !activeSock.destroyed) activeSock.destroy(); } catch (_) {}
      }, 250).unref?.();
    }
  }
}

export function resolveNotificationRecipient(siteContent) {
  const makerEmail = siteContent && siteContent.maker && siteContent.maker.email;
  if (isValidEmail(makerEmail)) return stripHeaderBreaks(makerEmail);
  const envNotify = process.env.NOTIFY_EMAIL;
  if (isValidEmail(envNotify)) return stripHeaderBreaks(envNotify);
  const smtpUser = process.env.SMTP_USER;
  if (isValidEmail(smtpUser)) return stripHeaderBreaks(smtpUser);
  return 'giangpeachy@gmail.com';
}

export async function sendInquiryEmailNotification(entry, siteContent) {
  const recipient = resolveNotificationRecipient(siteContent);
  const isCustom = entry.source === 'custom';
  const kindLabel = isCustom ? 'ĐƠN ĐẶT LÀM RIÊNG (04)' : 'LIÊN HỆ STUDIO (09)';
  const titleTag = isCustom
    ? (entry.plaqueName || entry.piece || 'Custom Piece')
    : (entry.topic || 'Contact');

  const subject = `[Peachy By Giang] ${isCustom ? 'Yêu cầu đặt riêng mới' : 'Tin nhắn mới'} từ ${stripHeaderBreaks(entry.name)} (${stripHeaderBreaks(titleTag)})`;

  const createdVn = (() => {
    try {
      return new Date(entry.createdAt || Date.now()).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
    } catch (_) {
      return entry.createdAt || '';
    }
  })();

  const detailLines = [
    `Loại yêu cầu: ${kindLabel}`,
    `Khách hàng: ${entry.name}`,
    `Email khách: ${entry.email}`,
    ...(entry.topic ? [`Chủ đề: ${entry.topic}`] : []),
    ...(entry.piece ? [`Tác phẩm chọn: ${entry.piece}`] : []),
    ...(entry.finish ? [`Màu bảng gỗ: ${entry.finish}`] : []),
    ...(entry.plaqueName ? [`Tên khắc vàng: "${entry.plaqueName}"`] : []),
    `Thời gian: ${createdVn}`,
  ];

  const textBody = [
    `PEACHY BY GIANG — THÔNG BÁO ${kindLabel}`,
    '==========================================',
    ...detailLines,
    '',
    'Lời nhắn của khách:',
    entry.message || '(Không có lời nhắn)',
    '',
    '------------------------------------------',
    'Bạn có thể bấm Trả lời (Reply) trực tiếp email này để phản hồi khách hàng,',
    'hoặc quản lý tại https://peachybygiang.art/admin (mục Hộp thư).',
  ].join('\n');

  const rowsHtml = [
    ['Loại yêu cầu', kindLabel],
    ['Khách hàng', entry.name],
    ['Email khách', entry.email],
    ...(entry.topic ? [['Chủ đề', entry.topic]] : []),
    ...(entry.piece ? [['Tác phẩm', entry.piece]] : []),
    ...(entry.finish ? [['Màu bảng gỗ', entry.finish]] : []),
    ...(entry.plaqueName ? [['Tên khắc ánh vàng', `"${entry.plaqueName}"`]] : []),
    ['Thời gian (VN)', createdVn],
  ]
    .map(
      ([k, v]) => `
        <tr>
          <td style="padding:8px 12px;border-bottom:1px solid #EFE4D6;color:#7A6457;font-size:13px;width:155px;vertical-align:top;">${escHtml(k)}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #EFE4D6;color:#2B1E19;font-size:14px;font-weight:600;">${escHtml(v)}</td>
        </tr>`
    )
    .join('');

  const htmlBody = `<!DOCTYPE html>
<html lang="vi">
<body style="margin:0;padding:24px;background:#FAF5EE;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#2B1E19;">
  <div style="max-width:600px;margin:0 auto;background:#FFFBF6;border:1px solid #E8DAC8;border-radius:18px;overflow:hidden;box-shadow:0 12px 32px rgba(43,30,25,0.08);">
    <div style="background:linear-gradient(135deg,#131A2C 0%,#261D26 100%);padding:22px 24px;color:#FFF9F1;">
      <div style="font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:#F4B95A;font-weight:700;">PEACHY BY GIANG · STUDIO INBOX</div>
      <h2 style="margin:6px 0 0;font-size:21px;font-weight:600;">${escHtml(isCustom ? 'Có yêu cầu đặt làm riêng mới ✦' : 'Có tin nhắn liên hệ mới ✦')}</h2>
    </div>
    <div style="padding:20px 24px;">
      <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">${rowsHtml}</table>
      <div style="background:#FAF3E9;border-left:3px solid #D9825B;border-radius:8px;padding:14px 16px;margin-bottom:18px;">
        <div style="font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#8E6E5D;margin-bottom:6px;font-weight:700;">Lời nhắn của khách</div>
        <div style="font-size:14.5px;line-height:1.6;white-space:pre-wrap;color:#2B1E19;">${escHtml(entry.message || '')}</div>
      </div>
      <div style="font-size:12.5px;color:#7A6457;line-height:1.5;">
        Bấm <strong>Reply (Trả lời)</strong> email này để nhắn trực tiếp cho <strong>${escHtml(entry.name)}</strong> (<a href="mailto:${escHtml(entry.email)}" style="color:#C56840;">${escHtml(entry.email)}</a>), hoặc mở tab <strong>Hộp thư</strong> trong <a href="https://peachybygiang.art/admin" style="color:#C56840;">Admin</a>.
      </div>
    </div>
  </div>
</body>
</html>`;

  return await sendSmtpMail({
    to: recipient,
    replyTo: entry.email,
    subject,
    textBody,
    htmlBody,
  });
}

export async function sendTestEmailNotification(siteContent) {
  const recipient = resolveNotificationRecipient(siteContent);
  const nowVn = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
  const textBody = [
    'Peachy By Giang — Kiểm tra kết nối Gmail App Password thành công!',
    `Email nhận thông báo đơn hàng & liên hệ hiện tại: ${recipient}`,
    `Thời gian kiểm tra: ${nowVn}`,
    'Từ nay khi có khách gửi form Đặt riêng (04) hoặc Liên hệ (09), hệ thống sẽ lưu vào Hộp thư Admin và tự động báo về Gmail này.',
  ].join('\n');

  const htmlBody = `<!DOCTYPE html>
<html lang="vi">
<body style="margin:0;padding:24px;background:#FAF5EE;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#2B1E19;">
  <div style="max-width:560px;margin:0 auto;background:#FFFBF6;border:1px solid #E8DAC8;border-radius:16px;padding:24px;">
    <div style="font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#C56840;font-weight:700;">PEACHY BY GIANG · EMAIL TEST</div>
    <h2 style="margin:8px 0 12px;font-size:20px;">Kết nối Gmail App Password thành công! ✦</h2>
    <p style="font-size:14px;line-height:1.6;margin:0 0 10px;">Email nhận thông báo đơn đặt riêng &amp; liên hệ hiện tại: <strong>${escHtml(recipient)}</strong></p>
    <p style="font-size:13px;color:#7A6457;margin:0;">Thời gian kiểm tra: ${escHtml(nowVn)}</p>
  </div>
</body>
</html>`;

  return await sendSmtpMail({
    to: recipient,
    subject: '[Peachy By Giang] Kiểm tra kết nối Gmail App Password thành công ✦',
    textBody,
    htmlBody,
  });
}
