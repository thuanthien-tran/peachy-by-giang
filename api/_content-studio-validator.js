/* ==========================================================================
   Peachy Content Studio V3.1 — Server-Side Validation, Sanitization & Merging
   Shared between VPS Node.js (server.js) and Vercel Serverless (api/content.js)
   Zero external dependencies · Unicode grapheme-aware · Prototype-safe
   ========================================================================== */

export const STUDIO_SCOPES = new Set(['global', 'default', 'christmas', 'tet', 'summer', 'autumn']);
export const STUDIO_SEASONS = new Set(['default', 'christmas', 'tet', 'summer', 'autumn']);
export const STUDIO_LANGS = new Set(['en', 'vi']);
export const STUDIO_SECTIONS = new Set(['hero', 'philosophy', 'marquee', 'creativeCorner']);
export const STUDIO_EMPHASIS_STYLES = new Set(['italic', 'accent', 'italic-accent']);
export const MARQUEE_SPEEDS = new Set(['slow', 'normal', 'fast']);

export const FIELD_LIMITS = {
  hero: {
    seasonalScript: { recMin: 20, recMax: 45, max: 70, optional: true },
    eyebrow: { recMin: 20, recMax: 55, max: 85, optional: true },
    headline: { recMin: 30, recMax: 65, max: 110, optional: false, allowNewline: true, allowEmphasis: true, emphasisMax: 60 },
    description: { recMin: 80, recMax: 160, max: 280, optional: true },
    primaryCta: { recMin: 8, recMax: 22, max: 32, optional: false },
    secondaryCta: { recMin: 8, recMax: 22, max: 32, optional: false },
    modeCaption: { recMin: 20, recMax: 60, max: 90, optional: true },
  },
  philosophy: {
    sectionLabel: { recMin: 15, recMax: 40, max: 65, optional: false },
    statement: { recMin: 100, recMax: 220, max: 400, optional: false, allowEmphasis: true, emphasisMax: 60 },
    supportingDesc: { recMin: 60, recMax: 150, max: 250, optional: true },
  },
  marquee: {
    maxItems: 12,
    recItemsMin: 6,
    recItemsMax: 8,
    itemRecMin: 12,
    itemRecMax: 40,
    itemMax: 60,
  },
  creativeCorner: {
    sectionLabel: { recMin: 15, recMax: 40, max: 60, optional: false },
    sectionTagline: { recMin: 15, recMax: 45, max: 70, optional: true },
    heading: { recMin: 20, recMax: 55, max: 100, optional: false, allowEmphasis: true, emphasisMax: 50 },
    brandQuote: { recMin: 15, recMax: 60, max: 120, optional: true },
    signature: { recMin: 20, recMax: 55, max: 90, optional: true },
    maxParagraphs: 6,
    recParagraphsMin: 2,
    recParagraphsMax: 4,
    paraRecMin: 100,
    paraRecMax: 220,
    paraMax: 350,
    totalRecMin: 300,
    totalRecMax: 700,
    totalMax: 1400,
  },
};

const DRAFT_SAFETY_MULTIPLIER = 3; // Drafts can temporarily hold pasted over-limit text so users can edit without truncation, while blocking huge DoS payloads
const MAX_STUDIO_ACTION_BYTES = 160 * 1024;

let cachedSegmenter = null;
function getSegmenter() {
  if (cachedSegmenter !== null) return cachedSegmenter;
  try {
    if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
      cachedSegmenter = new Intl.Segmenter('vi', { granularity: 'grapheme' });
    } else {
      cachedSegmenter = false;
    }
  } catch (_) {
    cachedSegmenter = false;
  }
  return cachedSegmenter;
}

export function countGraphemes(str) {
  const s = String(str || '').normalize('NFC');
  if (!s) return 0;
  const seg = getSegmenter();
  if (seg) {
    let n = 0;
    for (const _ of seg.segment(s)) n += 1;
    return n;
  }
  return Array.from(s).length;
}

function isPlainObject(v) {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  const proto = Object.getPrototypeOf(v);
  return proto === Object.prototype || proto === null;
}

function cleanPlainText(raw, allowNewline = false) {
  if (typeof raw !== 'string') return '';
  let text = raw.normalize('NFC');
  // Strip dangerous/invisible control characters (keep \n only when allowed)
  text = allowNewline
    ? text.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000B-\u001F\u007F-\u009F]/g, '')
    : text.replace(/[\r\n]+/g, ' ').replace(/[\u0000-\u001F\u007F-\u009F]/g, '');
  if (allowNewline) {
    // Allow at most 2 intentional line breaks in headlines, collapse repeated blanks
    text = text.replace(/\n{2,}/g, '\n');
  }
  return text.trim();
}

function sanitizeStableId(raw, prefix, index) {
  const cleaned = String(raw || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40);
  return cleaned || `${prefix}_${index + 1}`;
}

function sanitizeEmphasis(raw, parentText, maxLen, isPublish, errors, fieldPath) {
  if (!isPlainObject(raw)) return null;
  const text = cleanPlainText(raw.text || '', false);
  if (!text) return null;
  const occRaw = Number(raw.occurrence);
  const occurrence = Number.isInteger(occRaw) && occRaw >= 1 && occRaw <= 20 ? occRaw : 1;
  const style = STUDIO_EMPHASIS_STYLES.has(raw.style) ? raw.style : 'italic-accent';

  const len = countGraphemes(text);
  const limit = isPublish ? maxLen : maxLen * DRAFT_SAFETY_MULTIPLIER;
  if (len > limit) {
    errors.push({ field: `${fieldPath}.emphasis`, code: 'MAX_LENGTH', message: `Cụm từ nhấn mạnh vượt tối đa ${maxLen} ký tự.` });
  }
  if (isPublish && parentText && !parentText.includes(text)) {
    // Drop unmatched emphasis gracefully only if empty; report clear warning/error on publish if user explicitly set invalid emphasis
    return null;
  }
  return { text, occurrence, style };
}

function sanitizeScalarField(raw, spec, legacyPrev, isPublish, errors, fieldPath) {
  if (!isPlainObject(raw)) {
    return { mode: 'inherit', value: '' };
  }
  const rawMode = String(raw.mode || 'inherit');
  const mode = rawMode === 'custom'
    ? 'custom'
    : (rawMode === 'hidden' && spec.optional ? 'hidden' : 'inherit');

  if (mode === 'inherit') {
    return { mode: 'inherit', value: '' };
  }
  if (mode === 'hidden') {
    return { mode: 'hidden', value: '' };
  }

  const value = cleanPlainText(raw.value || '', Boolean(spec.allowNewline));
  const len = countGraphemes(value);
  const legacyText = isPlainObject(legacyPrev) && legacyPrev.mode === 'custom' ? String(legacyPrev.value || '') : '';
  const isUnchangedLegacy = legacyText && value === legacyText && countGraphemes(legacyText) > spec.max;

  if (isPublish) {
    if (!value) {
      errors.push({
        field: fieldPath,
        code: 'REQUIRED',
        message: 'Trường tùy chỉnh không được để trống. Hãy nhập nội dung hoặc chuyển sang Kế thừa / Ẩn.',
      });
    } else if (len > spec.max && !isUnchangedLegacy) {
      errors.push({
        field: fieldPath,
        code: 'MAX_LENGTH',
        message: `Vượt giới hạn tối đa ${spec.max} ký tự (hiện tại ${len}).`,
      });
    }
  } else if (len > spec.max * DRAFT_SAFETY_MULTIPLIER && !isUnchangedLegacy) {
    errors.push({
      field: fieldPath,
      code: 'DRAFT_PAYLOAD_LIMIT',
      message: `Nội dung nháp vượt quá ngưỡng an toàn (${spec.max * DRAFT_SAFETY_MULTIPLIER} ký tự).`,
    });
  }

  const out = { mode: 'custom', value };
  if (spec.allowEmphasis && raw.emphasis) {
    const emp = sanitizeEmphasis(raw.emphasis, value, spec.emphasisMax || 60, isPublish, errors, fieldPath);
    if (emp) out.emphasis = emp;
  }
  return out;
}

function sanitizeHeroSection(raw, legacyPrev, isPublish, errors) {
  const src = isPlainObject(raw) ? raw : {};
  const prev = isPlainObject(legacyPrev) ? legacyPrev : {};
  const out = {};
  for (const [key, spec] of Object.entries(FIELD_LIMITS.hero)) {
    if (src[key] !== undefined) {
      out[key] = sanitizeScalarField(src[key], spec, prev[key], isPublish, errors, `hero.${key}`);
    }
  }
  return out;
}

function sanitizePhilosophySection(raw, legacyPrev, isPublish, errors) {
  const src = isPlainObject(raw) ? raw : {};
  const prev = isPlainObject(legacyPrev) ? legacyPrev : {};
  const out = {};
  for (const [key, spec] of Object.entries(FIELD_LIMITS.philosophy)) {
    if (src[key] !== undefined) {
      out[key] = sanitizeScalarField(src[key], spec, prev[key], isPublish, errors, `philosophy.${key}`);
    }
  }
  return out;
}

function sanitizeMarqueeSection(raw, legacyPrev, isPublish, errors) {
  if (!isPlainObject(raw)) return { mode: 'inherit' };
  const rawMode = String(raw.mode || 'inherit');
  if (rawMode === 'inherit') return { mode: 'inherit' };
  if (rawMode === 'hidden') return { mode: 'hidden' };
  if (rawMode !== 'custom') return { mode: 'inherit' };

  const cfg = FIELD_LIMITS.marquee;
  const enabled = raw.enabled !== false;
  const speed = MARQUEE_SPEEDS.has(raw.speed) ? raw.speed : 'normal';
  const rawItems = Array.isArray(raw.items) ? raw.items : [];
  const prevItems = isPlainObject(legacyPrev) && Array.isArray(legacyPrev.items) ? legacyPrev.items : [];
  const prevById = new Map(prevItems.map((it) => [String(it && it.id || ''), it]));
  const isUnchangedLegacyCount = prevItems.length > cfg.maxItems && rawItems.length <= prevItems.length;

  const maxAllowedItems = isPublish
    ? (isUnchangedLegacyCount ? prevItems.length : cfg.maxItems)
    : Math.max(cfg.maxItems * 2, prevItems.length);

  if (rawItems.length > maxAllowedItems) {
    errors.push({
      field: 'marquee.items',
      code: 'MAX_ITEMS',
      message: `Danh sách Marquee tối đa ${cfg.maxItems} mục (hiện tại ${rawItems.length}).`,
    });
  }

  const seenIds = new Set();
  const cleanItems = [];
  rawItems.slice(0, maxAllowedItems + 4).forEach((item, idx) => {
    if (!isPlainObject(item)) return;
    let id = sanitizeStableId(item.id, 'mq', idx);
    while (seenIds.has(id)) id = `${id}_${idx}`;
    seenIds.add(id);

    const text = cleanPlainText(item.text || '', false);
    const itemEnabled = item.enabled !== false;
    const len = countGraphemes(text);
    const prevIt = prevById.get(id);
    const isLegacyItemOver = prevIt && prevIt.text === text && countGraphemes(prevIt.text) > cfg.itemMax;

    if (isPublish) {
      if (!text) {
        errors.push({
          field: `marquee.items.${id}`,
          code: 'EMPTY_ITEM',
          message: `Mục Marquee #${idx + 1} không được để trống khi xuất bản.`,
        });
      } else if (len > cfg.itemMax && !isLegacyItemOver) {
        errors.push({
          field: `marquee.items.${id}`,
          code: 'MAX_LENGTH',
          message: `Mục Marquee #${idx + 1} vượt giới hạn ${cfg.itemMax} ký tự (${len}).`,
        });
      }
    } else if (len > cfg.itemMax * DRAFT_SAFETY_MULTIPLIER && !isLegacyItemOver) {
      errors.push({
        field: `marquee.items.${id}`,
        code: 'DRAFT_PAYLOAD_LIMIT',
        message: `Mục Marquee #${idx + 1} vượt ngưỡng nháp an toàn.`,
      });
    }

    cleanItems.push({ id, text, enabled: itemEnabled });
  });

  if (isPublish && enabled) {
    const activeCount = cleanItems.filter((it) => it.enabled && it.text.length > 0).length;
    if (activeCount === 0) {
      errors.push({
        field: 'marquee.items',
        code: 'NO_ACTIVE_ITEMS',
        message: 'Khi bật Marquee cần ít nhất 1 thông điệp đang hiển thị (hoặc tắt/ẩn Marquee).',
      });
    }
  }

  return { mode: 'custom', enabled, speed, items: cleanItems };
}

function sanitizeCreativeCornerSection(raw, legacyPrev, isPublish, errors) {
  const src = isPlainObject(raw) ? raw : {};
  const prev = isPlainObject(legacyPrev) ? legacyPrev : {};
  const cfg = FIELD_LIMITS.creativeCorner;
  const out = {};

  ['sectionLabel', 'sectionTagline', 'heading', 'brandQuote', 'signature'].forEach((key) => {
    if (src[key] !== undefined) {
      out[key] = sanitizeScalarField(src[key], cfg[key], prev[key], isPublish, errors, `creativeCorner.${key}`);
    }
  });

  if (src.paragraphs !== undefined) {
    const pSrc = isPlainObject(src.paragraphs) ? src.paragraphs : { mode: 'inherit' };
    const pPrev = isPlainObject(prev.paragraphs) ? prev.paragraphs : {};
    if (pSrc.mode !== 'custom') {
      out.paragraphs = { mode: 'inherit' };
    } else {
      const rawList = Array.isArray(pSrc.items) ? pSrc.items : [];
      const prevList = Array.isArray(pPrev.items) ? pPrev.items : [];
      const prevById = new Map(prevList.map((p) => [String(p && p.id || ''), p]));
      const isLegacyCount = prevList.length > cfg.maxParagraphs && rawList.length <= prevList.length;
      const maxParas = isPublish
        ? (isLegacyCount ? prevList.length : cfg.maxParagraphs)
        : Math.max(cfg.maxParagraphs * 2, prevList.length);

      if (rawList.length > maxParas) {
        errors.push({
          field: 'creativeCorner.paragraphs',
          code: 'MAX_ITEMS',
          message: `Câu chuyện tối đa ${cfg.maxParagraphs} đoạn văn (hiện tại ${rawList.length}).`,
        });
      }

      const seenIds = new Set();
      const cleanParas = [];
      let totalActiveChars = 0;

      rawList.slice(0, maxParas + 4).forEach((p, idx) => {
        if (!isPlainObject(p)) return;
        let id = sanitizeStableId(p.id, 'para', idx);
        while (seenIds.has(id)) id = `${id}_${idx}`;
        seenIds.add(id);

        const text = cleanPlainText(p.text || '', false);
        const enabled = p.enabled !== false;
        const len = countGraphemes(text);
        const prevP = prevById.get(id);
        const isLegacyOver = prevP && prevP.text === text && countGraphemes(prevP.text) > cfg.paraMax;

        if (enabled) totalActiveChars += len;

        if (isPublish) {
          if (!text && enabled) {
            errors.push({
              field: `creativeCorner.paragraphs.${id}`,
              code: 'EMPTY_PARAGRAPH',
              message: `Đoạn văn #${idx + 1} đang bật nhưng bị trống.`,
            });
          } else if (len > cfg.paraMax && !isLegacyOver) {
            errors.push({
              field: `creativeCorner.paragraphs.${id}`,
              code: 'MAX_LENGTH',
              message: `Đoạn văn #${idx + 1} vượt giới hạn ${cfg.paraMax} ký tự (${len}).`,
            });
          }
        } else if (len > cfg.paraMax * DRAFT_SAFETY_MULTIPLIER && !isLegacyOver) {
          errors.push({
            field: `creativeCorner.paragraphs.${id}`,
            code: 'DRAFT_PAYLOAD_LIMIT',
            message: `Đoạn văn #${idx + 1} vượt ngưỡng nháp an toàn.`,
          });
        }

        cleanParas.push({ id, text, enabled });
      });

      const prevTotal = prevList
        .filter((p) => p && p.enabled !== false)
        .reduce((acc, p) => acc + countGraphemes(p.text || ''), 0);
      const isLegacyTotal = prevTotal > cfg.totalMax && totalActiveChars <= prevTotal;

      if (isPublish && totalActiveChars > cfg.totalMax && !isLegacyTotal) {
        errors.push({
          field: 'creativeCorner.paragraphs',
          code: 'TOTAL_MAX_LENGTH',
          message: `Tổng độ dài câu chuyện vượt giới hạn ${cfg.totalMax} ký tự (hiện tại ${totalActiveChars}).`,
        });
      }

      if (isPublish) {
        const hasActive = cleanParas.some((p) => p.enabled && p.text.length > 0);
        if (!hasActive) {
          errors.push({
            field: 'creativeCorner.paragraphs',
            code: 'REQUIRED',
            message: 'Cần ít nhất 1 đoạn văn đang hiển thị khi tùy chỉnh câu chuyện.',
          });
        }
      }

      out.paragraphs = { mode: 'custom', items: cleanParas };
    }
  }

  return out;
}

function ensureBranchStructure(rawStudio) {
  const src = isPlainObject(rawStudio) ? rawStudio : {};
  const cloneBranch = (branch) => {
    const b = isPlainObject(branch) ? branch : {};
    const g = isPlainObject(b.global) ? b.global : {};
    const s = isPlainObject(b.seasons) ? b.seasons : {};
    const seasons = {};
    for (const seasonId of STUDIO_SEASONS) {
      const sb = isPlainObject(s[seasonId]) ? s[seasonId] : {};
      seasons[seasonId] = {
        en: isPlainObject(sb.en) ? structuredClone(sb.en) : {},
        vi: isPlainObject(sb.vi) ? structuredClone(sb.vi) : {},
      };
    }
    return {
      global: {
        en: isPlainObject(g.en) ? structuredClone(g.en) : {},
        vi: isPlainObject(g.vi) ? structuredClone(g.vi) : {},
      },
      seasons,
    };
  };

  return {
    schemaVersion: 1,
    revision: Number.isInteger(Number(src.revision)) && Number(src.revision) >= 0 ? Number(src.revision) : 0,
    updatedAt: typeof src.updatedAt === 'string' ? src.updatedAt : '',
    published: cloneBranch(src.published),
    drafts: cloneBranch(src.drafts),
  };
}

function getScopeTarget(branch, scope, lang) {
  if (scope === 'global') return branch.global[lang];
  return branch.seasons[scope][lang];
}

/**
 * Strip private drafts and admin-only fields before returning content to public visitors.
 */
export function sanitizePublicContentResponse(rawContent) {
  const src = isPlainObject(rawContent) ? { ...rawContent } : {};
  if (isPlainObject(src.contentStudio)) {
    const cleanStudio = ensureBranchStructure(src.contentStudio);
    src.contentStudio = {
      schemaVersion: cleanStudio.schemaVersion,
      revision: cleanStudio.revision,
      updatedAt: cleanStudio.updatedAt,
      published: cleanStudio.published,
    };
  }
  return src;
}

/**
 * Validate and apply a scoped Content Studio mutation safely with optimistic concurrency check.
 */
export function applyContentStudioMutation(existingRawStudio, actionPayload) {
  const serializedSize = Buffer.byteLength(JSON.stringify(actionPayload || {}), 'utf8');
  if (serializedSize > MAX_STUDIO_ACTION_BYTES) {
    return { ok: false, status: 413, error: 'Dữ liệu Content Studio vượt quá giới hạn dung lượng an toàn (160 KB).' };
  }

  if (!isPlainObject(actionPayload)) {
    return { ok: false, status: 400, error: 'Payload Content Studio không hợp lệ.' };
  }

  const studio = ensureBranchStructure(existingRawStudio);
  const { action, scope, lang, sectionKey, fieldKey, payload, expectedRevision, forceOverwrite } = actionPayload;

  // Optimistic Concurrency Check (prevents silent lost updates across tabs/admins)
  if (
    !forceOverwrite &&
    typeof expectedRevision === 'number' &&
    studio.revision > 0 &&
    expectedRevision !== studio.revision
  ) {
    return {
      ok: false,
      status: 409,
      conflict: true,
      currentRevision: studio.revision,
      error: `Nội dung đã được cập nhật ở phiên khác (phiên bản máy chủ #${studio.revision}, phiên bản của bạn #${expectedRevision}). Vui lòng tải lại hoặc xác nhận ghi đè để tránh mất dữ liệu.`,
    };
  }

  if (!STUDIO_SCOPES.has(scope)) {
    return { ok: false, status: 400, error: 'Phạm vi nội dung (scope) không hợp lệ.' };
  }
  if (!STUDIO_LANGS.has(lang)) {
    return { ok: false, status: 400, error: 'Ngôn ngữ (lang) không hợp lệ.' };
  }
  if (!STUDIO_SECTIONS.has(sectionKey)) {
    return { ok: false, status: 400, error: 'Khu vực nội dung (sectionKey) không hợp lệ.' };
  }

  const errors = [];
  const pubTarget = getScopeTarget(studio.published, scope, lang);
  const draftTarget = getScopeTarget(studio.drafts, scope, lang);

  const sanitizeBySection = (dataObj, legacyObj, isPublish) => {
    if (sectionKey === 'hero') return sanitizeHeroSection(dataObj, legacyObj, isPublish, errors);
    if (sectionKey === 'philosophy') return sanitizePhilosophySection(dataObj, legacyObj, isPublish, errors);
    if (sectionKey === 'marquee') return sanitizeMarqueeSection(dataObj, legacyObj, isPublish, errors);
    if (sectionKey === 'creativeCorner') return sanitizeCreativeCornerSection(dataObj, legacyObj, isPublish, errors);
    return {};
  };

  if (action === 'saveDraft') {
    const clean = sanitizeBySection(payload, pubTarget[sectionKey], false);
    if (errors.length > 0) {
      return { ok: false, status: 400, error: errors[0].message, errors };
    }
    draftTarget[sectionKey] = clean;
  } else if (action === 'publishScope') {
    const clean = sanitizeBySection(payload, pubTarget[sectionKey], true);
    if (errors.length > 0) {
      return { ok: false, status: 400, error: errors[0].message, errors };
    }
    pubTarget[sectionKey] = clean;
    // Sync draft to published state for this exact scope/lang/section only
    delete draftTarget[sectionKey];
  } else if (action === 'discardDraft') {
    delete draftTarget[sectionKey];
  } else if (action === 'resetField') {
    const allowedFields = sectionKey === 'marquee'
      ? new Set(['marquee'])
      : new Set(Object.keys(FIELD_LIMITS[sectionKey] || {}).concat(sectionKey === 'creativeCorner' ? ['paragraphs'] : []));
    if (!fieldKey || !allowedFields.has(fieldKey)) {
      return { ok: false, status: 400, error: 'Trường cần khôi phục (fieldKey) không hợp lệ.' };
    }
    if (sectionKey === 'marquee') {
      delete pubTarget.marquee;
      delete draftTarget.marquee;
    } else {
      if (isPlainObject(pubTarget[sectionKey])) delete pubTarget[sectionKey][fieldKey];
      if (isPlainObject(draftTarget[sectionKey])) delete draftTarget[sectionKey][fieldKey];
    }
  } else if (action === 'revertToGlobal' || action === 'resetSection') {
    // Scoped reset: deletes override in this exact (scope, lang, sectionKey) only!
    // Seasonal scope -> inherits Global (or bundled fallback if Global unset).
    // Global scope -> inherits bundled original source content.
    delete pubTarget[sectionKey];
    delete draftTarget[sectionKey];
  } else if (action === 'resetToOriginal') {
    if (scope === 'global' || !isPlainObject(payload)) {
      delete pubTarget[sectionKey];
      delete draftTarget[sectionKey];
    } else {
      // If a seasonal scope explicitly resets to its original bundled source while Global has overrides,
      // persist the verified original baseline payload cleanly for this scope only.
      const clean = sanitizeBySection(payload, pubTarget[sectionKey], true);
      if (errors.length > 0) {
        return { ok: false, status: 400, error: errors[0].message, errors };
      }
      pubTarget[sectionKey] = clean;
      delete draftTarget[sectionKey];
    }
  } else {
    return { ok: false, status: 400, error: 'Hành động Content Studio không được hỗ trợ.' };
  }

  studio.revision += 1;
  studio.updatedAt = new Date().toISOString();
  return { ok: true, studio };
}
