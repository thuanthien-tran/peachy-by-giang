/* ==========================================================================
   PEACHY CONTENT STUDIO V3.1 — ADMIN CONTROLLER (admin-content-studio.js)
   Loaded ONLY on admin.html (zero public bundle cost)
   - Global Content + Seasonal Overrides (Default / Christmas / Tết) + VI/EN
   - 3-State Semantics: inherit | custom | hidden
   - Hero, Philosophy (01 /), Marquee Manager (Drag + Keyboard), Creative Corner (06 / + Paragraphs)
   - Safe Text-Segment Emphasis Picker with Occurrence Disambiguation
   - Realistic Same-Origin Live Preview Iframe (Desktop/Tablet/Mobile/320 + Day/Night + RM)
   - Draft Isolation, Scoped Publish Confirmation, Revert to Global vs Reset to Original, 409 Conflict Guard
   ========================================================================== */

(() => {
  const $ = (id) => document.getElementById(id);

  const SCOPE_META = [
    { id: 'global', label: 'Dùng chung (Global)', short: 'Global', isSeason: false },
    { id: 'default', label: 'Default Theme', short: 'Default', isSeason: true },
    { id: 'christmas', label: 'Christmas Wonderland ✦', short: 'Christmas', isSeason: true },
    { id: 'tet', label: 'Tết Nguyên Đán ✿', short: 'Tết', isSeason: true },
    { id: 'summer', label: 'Summer Daydream ☀', short: 'Summer', isSeason: true },
    { id: 'autumn', label: 'Autumn Whisper 🍁', short: 'Autumn', isSeason: true },
  ];

  const SECTION_META = [
    { id: 'hero', label: '1. Hero Section', badge: 'HERO' },
    { id: 'philosophy', label: '2. Philosophy (01 /)', badge: '01 /' },
    { id: 'marquee', label: '3. Scrolling Marquee', badge: 'MARQUEE' },
    { id: 'creativeCorner', label: '4. Creative Corner (06 /)', badge: '06 /' },
  ];

  const FIELD_LABELS = {
    hero: {
      seasonalScript: {
        label: 'Seasonal Script (Dòng chữ viết tay đầu Hero)',
        hint: 'Khuyến nghị 20–45 ký tự (tối đa 70). Dòng trang trí tùy chọn — có thể ẩn hoàn toàn.',
        multiline: false,
      },
      eyebrow: {
        label: 'Eyebrow / Badge (Nhãn nhỏ phía trên tiêu đề)',
        hint: 'Khuyến nghị 20–55 ký tự (tối đa 85). Có thể ẩn nếu muốn Hero tối giản hơn.',
        multiline: false,
      },
      headline: {
        label: 'Main Headline (Tiêu đề lớn Hero — H1)',
        hint: 'Khuyến nghị 30–65 ký tự (tối đa 110). Có thể xuống dòng bằng Enter (tối đa 2 dòng). Bắt buộc.',
        multiline: true,
        rows: 2,
      },
      description: {
        label: 'Hero Description (Đoạn mô tả dưới tiêu đề)',
        hint: 'Khuyến nghị 80–160 ký tự (tối đa 280). Nội dung dài sẽ tự điều chỉnh nhịp dòng trên mobile.',
        multiline: true,
        rows: 3,
      },
      primaryCta: {
        label: 'Primary CTA Label (Chữ nút chính — giữ nguyên hành động cuộn tới Tác phẩm)',
        hint: 'Khuyến nghị 8–22 ký tự (tối đa 32). Chỉ thay đổi chữ hiển thị, không đổi chức năng nút.',
        multiline: false,
      },
      secondaryCta: {
        label: 'Secondary CTA Label (Chữ nút công tắc ánh sáng Daylight / Night Glow)',
        hint: 'Khuyến nghị 8–22 ký tự (tối đa 32). Để "Kế thừa" sẽ tự đổi chữ theo Ban ngày / Ban đêm.',
        multiline: false,
      },
      modeCaption: {
        label: 'Hero Bottom Caption (Dòng mô tả nhỏ góc dưới trái Hero — Desktop)',
        hint: 'Khuyến nghị 20–60 ký tự (tối đa 90). Để "Kế thừa" sẽ tự đổi theo chế độ Ban ngày / Đèn đêm.',
        multiline: false,
      },
    },
    philosophy: {
      sectionLabel: {
        label: 'Section Label (Nhãn sau số cố định 01 /)',
        hint: 'Khuyến nghị 15–40 ký tự (tối đa 65). Tiền tố "01 /" được hệ thống giữ cố định.',
        fixedPrefix: '01 /',
        multiline: false,
      },
      statement: {
        label: 'Philosophy Statement (Tuyên ngôn nghệ thuật chính)',
        hint: 'Khuyến nghị 100–220 ký tự (tối đa 400). Hiển thị đầy đủ không cắt chữ, tự thích ứng cỡ chữ.',
        multiline: true,
        rows: 4,
      },
      supportingDesc: {
        label: 'Supporting Description (Đoạn giải thích phụ — tùy chọn)',
        hint: 'Khuyến nghị 60–150 ký tự (tối đa 250). Mặc định đang ẩn; chỉ hiển thị trên web khi bạn chọn Tùy chỉnh.',
        multiline: true,
        rows: 3,
      },
    },
    creativeCorner: {
      sectionLabel: {
        label: 'Section Label (Nhãn sau số cố định 06 /)',
        hint: 'Khuyến nghị 15–40 ký tự (tối đa 60). Tiền tố "06 /" được giữ cố định.',
        fixedPrefix: '06 /',
        multiline: false,
      },
      sectionTagline: {
        label: 'Section Tagline (Cụm chữ phụ sau dấu · trên dòng Kicker)',
        hint: 'Khuyến nghị 15–45 ký tự (tối đa 70). Khi ẩn, dấu chấm "·" ngăn cách sẽ tự biến mất.',
        multiline: false,
      },
      heading: {
        label: 'Main Heading (Tiêu đề mục Góc Sáng Tạo)',
        hint: 'Khuyến nghị 20–55 ký tự (tối đa 100). Bắt buộc.',
        multiline: false,
      },
      brandQuote: {
        label: 'Brand Quote (Câu trích dẫn thương hiệu)',
        hint: 'Khuyến nghị 15–60 ký tự (tối đa 120). Có thể ẩn nếu không cần.',
        multiline: false,
      },
      signature: {
        label: 'Signature (Dòng chữ ký / nguồn gốc bên dưới Quote)',
        hint: 'Khuyến nghị 20–55 ký tự (tối đa 90). Khi ẩn cả Quote và Signature, đường kẻ phân cách tự biến mất.',
        multiline: false,
      },
    },
  };

  function getCS() {
    return window.PeachyContentStudio || null;
  }

  function getBridge() {
    return window.__peachyAdminBridge || null;
  }

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function createEmptyStudio() {
    return {
      schemaVersion: 1,
      revision: 0,
      updatedAt: '',
      published: {
        global: { en: {}, vi: {} },
        seasons: {
          default: { en: {}, vi: {} },
          christmas: { en: {}, vi: {} },
          tet: { en: {}, vi: {} },
        },
      },
      drafts: {
        global: { en: {}, vi: {} },
        seasons: {
          default: { en: {}, vi: {} },
          christmas: { en: {}, vi: {} },
          tet: { en: {}, vi: {} },
        },
      },
    };
  }

  function cloneStudioNormalized(raw) {
    const base = createEmptyStudio();
    if (!raw || typeof raw !== 'object') return base;
    base.revision = Number.isInteger(Number(raw.revision)) ? Number(raw.revision) : 0;
    base.updatedAt = typeof raw.updatedAt === 'string' ? raw.updatedAt : '';
    ['published', 'drafts'].forEach((branchKey) => {
      const srcB = raw[branchKey];
      if (!srcB || typeof srcB !== 'object') return;
      if (srcB.global) {
        if (srcB.global.en) base[branchKey].global.en = structuredClone(srcB.global.en);
        if (srcB.global.vi) base[branchKey].global.vi = structuredClone(srcB.global.vi);
      }
      if (srcB.seasons) {
        ['default', 'christmas', 'tet'].forEach((sid) => {
          if (srcB.seasons[sid]) {
            if (srcB.seasons[sid].en) base[branchKey].seasons[sid].en = structuredClone(srcB.seasons[sid].en);
            if (srcB.seasons[sid].vi) base[branchKey].seasons[sid].vi = structuredClone(srcB.seasons[sid].vi);
          }
        });
      }
    });
    return base;
  }

  /* ------------------------------------------------------------------------
     Editor Working State (Preserves unsaved edits across scope/lang/section!)
     ------------------------------------------------------------------------ */
  const state = {
    serverStudio: createEmptyStudio(),
    workingDrafts: createEmptyStudio(), // Working edits live inside workingDrafts.drafts
    dirtyScopes: new Set(), // Keys: `${scope}|${lang}|${section}`
    scope: 'tet',
    lang: 'vi',
    section: 'hero',
    previewViewport: 'desktop', // desktop (1280) | tablet (768) | mobile (375) | mini (320)
    previewThemeMode: 'editing', // editing | published
    previewLighting: 'night', // night | day
    previewReducedMotion: false,
    previewReady: false,
    previewSyncTimer: null,
    conflictData: null,
    initialized: false,
  };

  function scopeKey(scope = state.scope, lang = state.lang, section = state.section) {
    return `${scope}|${lang}|${section}`;
  }

  function getBranchObj(studioObj, branchKey, scope, lang) {
    if (scope === 'global') return studioObj[branchKey].global[lang];
    return studioObj[branchKey].seasons[scope][lang];
  }

  function getEffectiveSectionForEditor(scope, lang, section) {
    // Working local draft takes priority over server draft, which takes priority over server published
    const work = getBranchObj(state.workingDrafts, 'drafts', scope, lang)[section];
    if (work !== undefined) return work;
    const srvDraft = getBranchObj(state.serverStudio, 'drafts', scope, lang)[section];
    if (srvDraft !== undefined) return structuredClone(srvDraft);
    const srvPub = getBranchObj(state.serverStudio, 'published', scope, lang)[section];
    if (srvPub !== undefined) return structuredClone(srvPub);
    return section === 'marquee' ? { mode: 'inherit' } : {};
  }

  function ensureWorkingSection(scope = state.scope, lang = state.lang, section = state.section) {
    const target = getBranchObj(state.workingDrafts, 'drafts', scope, lang);
    if (target[section] === undefined) {
      target[section] = getEffectiveSectionForEditor(scope, lang, section);
    }
    return target[section];
  }

  function markDirty(scope = state.scope, lang = state.lang, section = state.section) {
    state.dirtyScopes.add(scopeKey(scope, lang, section));
    updateHeaderIndicators();
    schedulePreviewSync(false);
  }

  function hasSavedServerDraft(scope = state.scope, lang = state.lang, section = state.section) {
    return getBranchObj(state.serverStudio, 'drafts', scope, lang)[section] !== undefined;
  }

  function hasPublishedOverride(scope = state.scope, lang = state.lang, section = state.section) {
    const pub = getBranchObj(state.serverStudio, 'published', scope, lang)[section];
    if (!pub || typeof pub !== 'object') return false;
    if (section === 'marquee') return pub.mode === 'custom' || pub.mode === 'hidden';
    return Object.values(pub).some((f) => f && typeof f === 'object' && (f.mode === 'custom' || f.mode === 'hidden'));
  }

  /* ------------------------------------------------------------------------
     Validation Engine (Matches Server Policy 100%, Never Truncates Input)
     ------------------------------------------------------------------------ */
  function validateCurrentSection() {
    const CS = getCS();
    if (!CS) return { valid: true, errors: [], warnings: [] };

    const secData = getEffectiveSectionForEditor(state.scope, state.lang, state.section);
    const pubPrev = getBranchObj(state.serverStudio, 'published', state.scope, state.lang)[state.section] || {};
    const errors = [];
    const warnings = [];

    const checkScalar = (fieldKey, spec) => {
      const f = secData && secData[fieldKey];
      if (!f || f.mode !== 'custom') return;
      const val = String(f.value || '').trim();
      const len = CS.countGraphemes(val);
      const prevF = pubPrev && pubPrev[fieldKey];
      const legacyOver = prevF && prevF.mode === 'custom' && prevF.value === val && CS.countGraphemes(prevF.value) > spec.max;

      if (!val) {
        errors.push({ field: fieldKey, msg: `${FIELD_LABELS[state.section][fieldKey].label}: không được để trống khi chọn Tùy chỉnh.` });
      } else if (len > spec.max && !legacyOver) {
        errors.push({ field: fieldKey, msg: `${FIELD_LABELS[state.section][fieldKey].label}: vượt giới hạn tối đa ${spec.max} ký tự (${len}/${spec.max}).` });
      } else if (legacyOver) {
        warnings.push({ field: fieldKey, msg: `Nội dung cũ đang vượt ${spec.max} ký tự (${len}). Hệ thống vẫn giữ an toàn nếu bạn không sửa trường này.` });
      } else if (len > spec.recMax) {
        warnings.push({ field: fieldKey, msg: `${FIELD_LABELS[state.section][fieldKey].label}: dài hơn khoảng khuyến nghị (${spec.recMin}–${spec.recMax}) — giao diện sẽ tự động điều chỉnh cỡ chữ và thêm dòng.` });
      }

      if (spec.allowEmphasis && f.emphasis && f.emphasis.text) {
        const empText = String(f.emphasis.text).trim();
        const empLen = CS.countGraphemes(empText);
        if (empLen > (spec.emphasisMax || 60)) {
          errors.push({ field: fieldKey, msg: `Cụm từ nhấn mạnh vượt tối đa ${spec.emphasisMax || 60} ký tự.` });
        } else if (val && !val.includes(empText)) {
          warnings.push({ field: fieldKey, msg: `Cụm từ nhấn mạnh "${empText}" không có trong nội dung — sẽ hiển thị bình thường không lỗi.` });
        }
      }
    };

    if (state.section === 'hero') {
      Object.entries(CS.LIMITS.hero).forEach(([k, spec]) => checkScalar(k, spec));
    } else if (state.section === 'philosophy') {
      Object.entries(CS.LIMITS.philosophy).forEach(([k, spec]) => checkScalar(k, spec));
    } else if (state.section === 'creativeCorner') {
      ['sectionLabel', 'sectionTagline', 'heading', 'brandQuote', 'signature'].forEach((k) => {
        checkScalar(k, CS.LIMITS.creativeCorner[k]);
      });
      const paras = secData && secData.paragraphs;
      if (paras && paras.mode === 'custom') {
        const cfg = CS.LIMITS.creativeCorner;
        const list = Array.isArray(paras.items) ? paras.items : [];
        const prevList = pubPrev && pubPrev.paragraphs && Array.isArray(pubPrev.paragraphs.items) ? pubPrev.paragraphs.items : [];
        const prevMap = new Map(prevList.map((p) => [p.id, p]));
        if (list.length > cfg.maxParagraphs && list.length > prevList.length) {
          errors.push({ field: 'paragraphs', msg: `Tối đa ${cfg.maxParagraphs} đoạn văn (hiện có ${list.length}).` });
        }
        let total = 0;
        let activeCount = 0;
        list.forEach((p, idx) => {
          const t = String(p.text || '').trim();
          const len = CS.countGraphemes(t);
          const prevP = prevMap.get(p.id);
          const legacyOver = prevP && prevP.text === t && CS.countGraphemes(prevP.text) > cfg.paraMax;
          if (p.enabled !== false) {
            total += len;
            if (t) activeCount += 1;
            else errors.push({ field: `para_${p.id}`, msg: `Đoạn #${idx + 1} đang bật nhưng để trống.` });
          }
          if (len > cfg.paraMax && !legacyOver) {
            errors.push({ field: `para_${p.id}`, msg: `Đoạn #${idx + 1} vượt giới hạn ${cfg.paraMax} ký tự (${len}/${cfg.paraMax}).` });
          }
        });
        if (total > cfg.totalMax) {
          errors.push({ field: 'paragraphs', msg: `Tổng độ dài câu chuyện vượt ${cfg.totalMax} ký tự (${total}/${cfg.totalMax}).` });
        } else if (total > cfg.totalRecMax) {
          warnings.push({ field: 'paragraphs', msg: `Tổng câu chuyện (${total} ký tự) dài hơn khoảng khuyến nghị (${cfg.totalRecMin}–${cfg.totalRecMax}) — thẻ sẽ tự kéo giãn chiều cao.` });
        }
        if (activeCount === 0) {
          errors.push({ field: 'paragraphs', msg: 'Cần ít nhất 1 đoạn văn đang hiển thị.' });
        }
      }
    } else if (state.section === 'marquee') {
      if (secData && secData.mode === 'custom') {
        const cfg = CS.LIMITS.marquee;
        const list = Array.isArray(secData.items) ? secData.items : [];
        const prevList = pubPrev && Array.isArray(pubPrev.items) ? pubPrev.items : [];
        const prevMap = new Map(prevList.map((it) => [it.id, it]));
        if (list.length > cfg.maxItems && list.length > prevList.length) {
          errors.push({ field: 'marquee', msg: `Marquee tối đa ${cfg.maxItems} mục (hiện có ${list.length}).` });
        }
        let activeCount = 0;
        list.forEach((it, idx) => {
          const t = String(it.text || '').trim();
          const len = CS.countGraphemes(t);
          const prevIt = prevMap.get(it.id);
          const legacyOver = prevIt && prevIt.text === t && CS.countGraphemes(prevIt.text) > cfg.itemMax;
          if (!t) {
            errors.push({ field: `mq_${it.id}`, msg: `Mục Marquee #${idx + 1} không được để trống.` });
          } else if (len > cfg.itemMax && !legacyOver) {
            errors.push({ field: `mq_${it.id}`, msg: `Mục Marquee #${idx + 1} vượt giới hạn ${cfg.itemMax} ký tự (${len}/${cfg.itemMax}).` });
          }
          if (it.enabled !== false && t) activeCount += 1;
        });
        if (secData.enabled !== false && activeCount === 0) {
          errors.push({ field: 'marquee', msg: 'Khi bật Marquee cần ít nhất 1 mục đang hiển thị (hoặc tắt Marquee).' });
        }
      }
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  /* ------------------------------------------------------------------------
     Field Length Badge & Accessible Counter Helper
     ------------------------------------------------------------------------ */
  function buildCounterStatus(len, recMin, recMax, max, isRequiredEmpty) {
    if (isRequiredEmpty) {
      return { cls: 'is-err', text: `✕ Bắt buộc (${len}/${max}) — Không được để trống` };
    }
    if (len > max) {
      return { cls: 'is-err', text: `✕ Vượt giới hạn (${len}/${max}) — Cần rút gọn trước khi xuất bản` };
    }
    if (len > recMax) {
      return { cls: 'is-warn', text: `⚠ Dài (${len}/${max}, khuyến nghị ${recMin}–${recMax}) — Bố cục sẽ tự xuống dòng` };
    }
    if (len > 0 && len < recMin) {
      return { cls: 'is-info', text: `• Ngắn gọn (${len}/${max}, khuyến nghị ${recMin}–${recMax}) — Hợp lệ` };
    }
    return { cls: 'is-ok', text: `✓ Cân đối (${len}/${max})` };
  }

  /* ------------------------------------------------------------------------
     Inheritance Context Helper (Shows exact source when inheriting)
     ------------------------------------------------------------------------ */
  function getInheritedPreview(fieldKey) {
    const CS = getCS();
    if (!CS) return { label: 'Nội dung gốc', value: '' };
    const effectiveSeason = state.scope === 'global' ? 'default' : state.scope;
    // Resolve WITHOUT current scope override so user sees what "Kế thừa" resolves to!
    const tmpStudio = cloneStudioNormalized(state.workingDrafts);
    // Clear current scope's draft & published for this field to inspect fallback chain
    const clearIn = (bKey) => {
      const target = getBranchObj(tmpStudio, bKey, state.scope, state.lang)[state.section];
      if (target && typeof target === 'object') {
        if (state.section === 'marquee') delete getBranchObj(tmpStudio, bKey, state.scope, state.lang).marquee;
        else delete target[fieldKey];
      }
    };
    clearIn('drafts');
    clearIn('published');

    // Merge server published for fallback lookup
    const mergedForFallback = {
      published: structuredClone(state.serverStudio.published),
      drafts: structuredClone(tmpStudio.drafts),
    };
    if (state.scope !== 'global') {
      const sPub = mergedForFallback.published.seasons[state.scope][state.lang][state.section];
      if (sPub && fieldKey !== 'marquee') delete sPub[fieldKey];
      else if (fieldKey === 'marquee') delete mergedForFallback.published.seasons[state.scope][state.lang].marquee;
    } else {
      const gPub = mergedForFallback.published.global[state.lang][state.section];
      if (gPub && fieldKey !== 'marquee') delete gPub[fieldKey];
      else if (fieldKey === 'marquee') delete mergedForFallback.published.global[state.lang].marquee;
    }

    const res = CS.resolveAll(mergedForFallback, effectiveSeason, state.lang, { useDraft: true });
    if (state.section === 'marquee') {
      const mq = res.marquee;
      return {
        source: mq.source,
        label: mq.source === 'global' ? 'Đang kế thừa: Dùng chung (Global)' : 'Đang kế thừa: Nội dung gốc',
        value: mq.items.map((i) => i.text).join(' · '),
        items: mq.items,
        speed: mq.speed,
        enabled: mq.enabled,
      };
    }
    if (fieldKey === 'paragraphs') {
      const p = res.creativeCorner.paragraphs;
      return {
        source: p.source,
        label: p.source === 'global' ? 'Đang kế thừa: Dùng chung (Global)' : 'Đang kế thừa: Câu chuyện gốc',
        items: p.items,
      };
    }
    const fieldRes = res[state.section][fieldKey] || { value: '', hidden: false, source: 'bundled' };
    const seasonTitle = SCOPE_META.find((s) => s.id === effectiveSeason)?.short || effectiveSeason;
    const label = fieldRes.source === 'global'
      ? 'Đang kế thừa: Dùng chung (Global)'
      : state.scope === 'global'
        ? 'Mặc định theo từng giao diện mùa'
        : `Đang kế thừa: Gốc ${seasonTitle}`;
    return {
      source: fieldRes.source,
      label,
      value: fieldRes.hidden ? '(Mặc định đang ẩn)' : (fieldRes.value || ''),
      emphasis: fieldRes.emphasis || null,
    };
  }

  /* ------------------------------------------------------------------------
     Renderers for Each Editor View
     ------------------------------------------------------------------------ */
  function renderScalarFieldCard(fieldKey, spec) {
    const CS = getCS();
    const meta = FIELD_LABELS[state.section][fieldKey];
    const secData = getEffectiveSectionForEditor(state.scope, state.lang, state.section);
    const f = (secData && secData[fieldKey]) || { mode: 'inherit', value: '' };
    const mode = f.mode === 'custom' ? 'custom' : (f.mode === 'hidden' && spec.optional ? 'hidden' : 'inherit');
    const inherited = getInheritedPreview(fieldKey);

    const card = document.createElement('div');
    card.className = `cs-field-card is-mode-${mode}`;
    card.dataset.fieldKey = fieldKey;

    const badgeText = mode === 'custom'
      ? (state.scope === 'global' ? 'Tùy chỉnh Dùng chung' : `Ghi đè riêng (${SCOPE_META.find((s) => s.id === state.scope)?.short})`)
      : mode === 'hidden'
        ? 'Đang ẩn có chủ đích'
        : inherited.label;

    const badgeCls = mode === 'custom' ? 'is-custom' : mode === 'hidden' ? 'is-hidden-badge' : 'is-inherit';
    const inputId = `cs-in-${state.section}-${fieldKey}`;
    const msgId = `cs-msg-${state.section}-${fieldKey}`;

    card.innerHTML = `
      <div class="cs-field-head">
        <div class="cs-field-title-wrap">
          <label for="${inputId}" class="cs-field-label">${escHtml(meta.label)}</label>
          <span class="cs-inherit-badge ${badgeCls}">${escHtml(badgeText)}</span>
        </div>
        <div class="cs-mode-pills" role="group" aria-label="Chế độ trường ${escHtml(meta.label)}">
          <button type="button" class="cs-mode-btn${mode === 'inherit' ? ' is-active' : ''}" data-set-mode="inherit">Kế thừa</button>
          <button type="button" class="cs-mode-btn${mode === 'custom' ? ' is-active' : ''}" data-set-mode="custom">Tùy chỉnh</button>
          ${spec.optional ? `<button type="button" class="cs-mode-btn${mode === 'hidden' ? ' is-active' : ''}" data-set-mode="hidden">Ẩn</button>` : ''}
          <button type="button" class="cs-reset-field-btn" title="Khôi phục riêng trường này">↺</button>
        </div>
      </div>
      <p class="cs-field-hint">${escHtml(meta.hint)}</p>
      <div class="cs-field-body"></div>
    `;

    const body = card.querySelector('.cs-field-body');

    if (mode === 'inherit') {
      const previewText = inherited.value || '(Trống / Ẩn mặc định)';
      body.innerHTML = `
        <div class="cs-inherited-preview">
          ${meta.fixedPrefix ? `<span class="cs-fixed-prefix">${escHtml(meta.fixedPrefix)}</span>` : ''}
          <span class="cs-inherited-val">${escHtml(previewText)}</span>
          <button type="button" class="btn-sm cs-quick-customize">Sửa nội dung này ✎</button>
        </div>
      `;
      body.querySelector('.cs-quick-customize').addEventListener('click', () => {
        const work = ensureWorkingSection();
        work[fieldKey] = {
          mode: 'custom',
          value: inherited.value === '(Mặc định đang ẩn)' ? '' : inherited.value,
          ...(spec.allowEmphasis && inherited.emphasis ? { emphasis: structuredClone(inherited.emphasis) } : {}),
        };
        markDirty();
        renderEditorFields();
      });
    } else if (mode === 'hidden') {
      body.innerHTML = `<div class="cs-hidden-note">Trường tùy chọn này đang được ẩn hoàn toàn khỏi giao diện công khai (không để lại khoảng trống hay dấu ngăn cách thừa).</div>`;
    } else {
      const val = typeof f.value === 'string' ? f.value : '';
      const len = CS.countGraphemes(val);
      const st = buildCounterStatus(len, spec.recMin, spec.recMax, spec.max, !val.trim());

      const inputWrap = document.createElement('div');
      inputWrap.className = meta.fixedPrefix ? 'cs-prefixed-input' : 'cs-input-wrap';
      if (meta.fixedPrefix) {
        const pre = document.createElement('span');
        pre.className = 'cs-fixed-prefix-box';
        pre.textContent = meta.fixedPrefix;
        inputWrap.appendChild(pre);
      }

      const control = meta.multiline ? document.createElement('textarea') : document.createElement('input');
      if (!meta.multiline) control.type = 'text';
      else control.rows = meta.rows || 3;
      control.id = inputId;
      control.value = val;
      control.setAttribute('aria-describedby', msgId);
      control.placeholder = inherited.value && inherited.value !== '(Mặc định đang ẩn)' ? inherited.value : 'Nhập nội dung...';
      inputWrap.appendChild(control);
      body.appendChild(inputWrap);

      const counterEl = document.createElement('div');
      counterEl.id = msgId;
      counterEl.className = `cs-counter ${st.cls}`;
      counterEl.textContent = st.text;
      body.appendChild(counterEl);

      // Safe Emphasis Picker (only for Headline, Philosophy Statement, Creative Corner Heading)
      let empWarnEl = null;
      let occSelect = null;
      let empInput = null;

      if (spec.allowEmphasis) {
        const emp = f.emphasis || { text: '', occurrence: 1, style: 'italic-accent' };
        const empBox = document.createElement('div');
        empBox.className = 'cs-emphasis-box';
        empBox.innerHTML = `
          <div class="cs-emphasis-row">
            <div class="cs-emp-col">
              <label for="${inputId}-emp">Từ / cụm từ nhấn mạnh (không nhập HTML)</label>
              <input type="text" id="${inputId}-emp" value="${escHtml(emp.text || '')}" placeholder="VD: glowing, Tết, shape..." />
            </div>
            <div class="cs-emp-col-sm">
              <label for="${inputId}-emp-style">Kiểu hiển thị</label>
              <select id="${inputId}-emp-style">
                <option value="italic-accent"${emp.style === 'italic-accent' || !emp.style ? ' selected' : ''}>Nghiêng + Màu nhấn</option>
                <option value="italic"${emp.style === 'italic' ? ' selected' : ''}>Chỉ in nghiêng</option>
                <option value="accent"${emp.style === 'accent' ? ' selected' : ''}>Chỉ màu nhấn</option>
              </select>
            </div>
            <div class="cs-emp-col-xs">
              <label for="${inputId}-emp-occ">Vị trí xuất hiện</label>
              <select id="${inputId}-emp-occ"></select>
            </div>
          </div>
          <div class="cs-emp-feedback" id="${inputId}-emp-fb"></div>
        `;
        body.appendChild(empBox);

        empInput = empBox.querySelector(`#${inputId}-emp`);
        const styleSelect = empBox.querySelector(`#${inputId}-emp-style`);
        occSelect = empBox.querySelector(`#${inputId}-emp-occ`);
        empWarnEl = empBox.querySelector(`#${inputId}-emp-fb`);

        const syncEmphasisControls = (parentVal) => {
          const needle = empInput.value.trim();
          const occCount = needle ? CS.countOccurrences(parentVal, needle) : 0;
          const curOcc = Math.min(Math.max(1, Number((ensureWorkingSection()[fieldKey]?.emphasis?.occurrence) || 1)), Math.max(1, occCount));

          occSelect.innerHTML = '';
          const totalOpts = Math.max(1, occCount);
          for (let i = 1; i <= totalOpts; i++) {
            const opt = document.createElement('option');
            opt.value = String(i);
            opt.textContent = `#${i}`;
            if (i === curOcc) opt.selected = true;
            occSelect.appendChild(opt);
          }
          occSelect.disabled = occCount <= 1;

          if (!needle) {
            empWarnEl.className = 'cs-emp-feedback';
            empWarnEl.textContent = 'Để trống nếu không cần từ nhấn mạnh.';
          } else if (CS.countGraphemes(needle) > (spec.emphasisMax || 60)) {
            empWarnEl.className = 'cs-emp-feedback is-err';
            empWarnEl.textContent = `✕ Cụm từ nhấn mạnh vượt tối đa ${spec.emphasisMax || 60} ký tự.`;
          } else if (occCount === 0) {
            empWarnEl.className = 'cs-emp-feedback is-warn';
            empWarnEl.textContent = `⚠ Không tìm thấy "${needle}" trong nội dung trên (nhập đúng chữ hoa/thường và dấu).`;
          } else {
            empWarnEl.className = 'cs-emp-feedback is-ok';
            empWarnEl.textContent = occCount > 1
              ? `✓ Tìm thấy ${occCount} lần — đang nhấn mạnh vị trí #${curOcc}.`
              : `✓ Đang nhấn mạnh cụm từ "${needle}".`;
          }
        };

        const updateEmphasisState = () => {
          const work = ensureWorkingSection();
          if (!work[fieldKey]) work[fieldKey] = { mode: 'custom', value: control.value };
          const needle = empInput.value.trim();
          if (!needle) {
            delete work[fieldKey].emphasis;
          } else {
            work[fieldKey].emphasis = {
              text: needle,
              occurrence: Number(occSelect.value) || 1,
              style: styleSelect.value || 'italic-accent',
            };
          }
          syncEmphasisControls(control.value);
          markDirty();
          updateActionButtons();
        };

        empInput.addEventListener('input', updateEmphasisState);
        styleSelect.addEventListener('change', updateEmphasisState);
        occSelect.addEventListener('change', updateEmphasisState);
        syncEmphasisControls(val);
      }

      control.addEventListener('input', () => {
        const work = ensureWorkingSection();
        const prevEmp = work[fieldKey] && work[fieldKey].emphasis;
        work[fieldKey] = {
          mode: 'custom',
          value: control.value,
          ...(prevEmp ? { emphasis: prevEmp } : {}),
        };
        const nextLen = CS.countGraphemes(control.value.trim());
        const nextSt = buildCounterStatus(nextLen, spec.recMin, spec.recMax, spec.max, !control.value.trim());
        counterEl.className = `cs-counter ${nextSt.cls}`;
        counterEl.textContent = nextSt.text;
        if (spec.allowEmphasis && empInput && empWarnEl && occSelect) {
          const needle = empInput.value.trim();
          const occCount = needle ? CS.countOccurrences(control.value, needle) : 0;
          if (needle && occCount === 0) {
            empWarnEl.className = 'cs-emp-feedback is-warn';
            empWarnEl.textContent = `⚠ Không tìm thấy "${needle}" trong nội dung vừa sửa.`;
          } else if (needle && occCount > 0) {
            empWarnEl.className = 'cs-emp-feedback is-ok';
            empWarnEl.textContent = `✓ Đang nhấn mạnh cụm từ "${needle}".`;
          }
        }
        markDirty();
        updateActionButtons();
      });
    }

    // Mode pill handlers
    card.querySelectorAll('[data-set-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextMode = btn.dataset.setMode;
        const work = ensureWorkingSection();
        if (nextMode === 'inherit') {
          work[fieldKey] = { mode: 'inherit', value: '' };
        } else if (nextMode === 'hidden' && spec.optional) {
          work[fieldKey] = { mode: 'hidden', value: '' };
        } else if (nextMode === 'custom') {
          const existingVal = work[fieldKey] && work[fieldKey].mode === 'custom'
            ? work[fieldKey].value
            : (inherited.value === '(Mặc định đang ẩn)' ? '' : inherited.value);
          work[fieldKey] = {
            mode: 'custom',
            value: existingVal,
            ...(spec.allowEmphasis && inherited.emphasis ? { emphasis: structuredClone(inherited.emphasis) } : {}),
          };
        }
        markDirty();
        renderEditorFields();
      });
    });

    // Per-field Reset button
    card.querySelector('.cs-reset-field-btn').addEventListener('click', async () => {
      if (!confirm(`Khôi phục riêng trường "${meta.label}" về trạng thái Kế thừa?`)) return;
      await sendStudioAction('resetField', { fieldKey });
    });

    return card;
  }

  /* ------------------------------------------------------------------------
     Scrolling Marquee List Manager (Drag & Drop + Keyboard Reorder + Limits)
     ------------------------------------------------------------------------ */
  function renderMarqueeManager(container) {
    const CS = getCS();
    const cfg = CS.LIMITS.marquee;
    const mqData = getEffectiveSectionForEditor(state.scope, state.lang, 'marquee') || { mode: 'inherit' };
    const mode = mqData.mode === 'custom' ? 'custom' : mqData.mode === 'hidden' ? 'hidden' : 'inherit';
    const inherited = getInheritedPreview('marquee');

    const topCard = document.createElement('div');
    topCard.className = 'cs-field-card';
    topCard.innerHTML = `
      <div class="cs-field-head">
        <div class="cs-field-title-wrap">
          <span class="cs-field-label">Dải chữ chạy ngang (Scrolling Marquee)</span>
          <span class="cs-inherit-badge ${mode === 'custom' ? 'is-custom' : mode === 'hidden' ? 'is-hidden-badge' : 'is-inherit'}">
            ${mode === 'custom' ? 'Danh sách tùy chỉnh' : mode === 'hidden' ? 'Đang ẩn toàn bộ Marquee' : escHtml(inherited.label)}
          </span>
        </div>
        <div class="cs-mode-pills">
          <button type="button" class="cs-mode-btn${mode === 'inherit' ? ' is-active' : ''}" data-mq-mode="inherit">Kế thừa</button>
          <button type="button" class="cs-mode-btn${mode === 'custom' ? ' is-active' : ''}" data-mq-mode="custom">Tùy chỉnh</button>
          <button type="button" class="cs-mode-btn${mode === 'hidden' ? ' is-active' : ''}" data-mq-mode="hidden">Ẩn</button>
        </div>
      </div>
      <p class="cs-field-hint">Tốc độ được tính tự động theo độ dài thực tế để không bị giật hay tăng tốc khi thêm/bớt mục. Hỗ trợ tối đa ${cfg.maxItems} thông điệp (khuyến nghị ${cfg.recItemsMin}–${cfg.recItemsMax}), mỗi mục tối đa ${cfg.itemMax} ký tự.</p>
    `;

    topCard.querySelectorAll('[data-mq-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextMode = btn.dataset.mqMode;
        const branch = getBranchObj(state.workingDrafts, 'drafts', state.scope, state.lang);
        if (nextMode === 'inherit') {
          branch.marquee = { mode: 'inherit' };
        } else if (nextMode === 'hidden') {
          branch.marquee = { mode: 'hidden' };
        } else {
          const baseItems = (mqData.mode === 'custom' && Array.isArray(mqData.items))
            ? structuredClone(mqData.items)
            : structuredClone(inherited.items || CS.getBundledSection(state.scope === 'global' ? 'default' : state.scope, state.lang, 'marquee').items);
          branch.marquee = {
            mode: 'custom',
            enabled: mqData.enabled !== false,
            speed: mqData.speed || inherited.speed || 'normal',
            items: baseItems,
          };
        }
        markDirty();
        renderEditorFields();
      });
    });

    container.appendChild(topCard);

    if (mode === 'inherit') {
      const box = document.createElement('div');
      box.className = 'cs-inherited-preview';
      box.innerHTML = `
        <span class="cs-inherited-val">${escHtml(inherited.value || '(Trống)')}</span>
        <button type="button" class="btn-sm cs-quick-customize">Tùy chỉnh danh sách Marquee ✎</button>
      `;
      box.querySelector('.cs-quick-customize').addEventListener('click', () => {
        topCard.querySelector('[data-mq-mode="custom"]').click();
      });
      topCard.appendChild(box);
      return;
    }

    if (mode === 'hidden') {
      const note = document.createElement('div');
      note.className = 'cs-hidden-note';
      note.textContent = 'Toàn bộ khu vực Scrolling Marquee đang được ẩn an toàn trên phạm vi này (không còn viền hay khoảng trống thừa).';
      topCard.appendChild(note);
      return;
    }

    // Custom Marquee Controls
    const items = Array.isArray(mqData.items) ? mqData.items : [];
    const activeCount = items.filter((it) => it.enabled !== false && String(it.text || '').trim()).length;

    const controls = document.createElement('div');
    controls.className = 'cs-mq-controls';
    controls.innerHTML = `
      <label class="cs-check-pill">
        <input type="checkbox" id="cs-mq-enabled"${mqData.enabled !== false ? ' checked' : ''} />
        <span>Bật hiển thị Marquee</span>
      </label>
      <div class="cs-speed-wrap">
        <label for="cs-mq-speed">Tốc độ chạy:</label>
        <select id="cs-mq-speed">
          <option value="slow"${mqData.speed === 'slow' ? ' selected' : ''}>Chậm (25 px/s)</option>
          <option value="normal"${!mqData.speed || mqData.speed === 'normal' ? ' selected' : ''}>Bình thường (40 px/s)</option>
          <option value="fast"${mqData.speed === 'fast' ? ' selected' : ''}>Nhanh (60 px/s)</option>
        </select>
      </div>
      <div class="cs-mq-counters">
        <span class="cs-pill-stat${items.length > cfg.maxItems ? ' is-err' : ''}">Tổng: <strong>${items.length} / ${cfg.maxItems}</strong></span>
        <span class="cs-pill-stat">Đang hiện: <strong>${activeCount}</strong></span>
      </div>
    `;
    topCard.appendChild(controls);

    controls.querySelector('#cs-mq-enabled').addEventListener('change', (e) => {
      ensureWorkingSection().enabled = e.target.checked;
      markDirty();
      updateActionButtons();
    });
    controls.querySelector('#cs-mq-speed').addEventListener('change', (e) => {
      ensureWorkingSection().speed = e.target.value;
      markDirty();
    });

    const listEl = document.createElement('div');
    listEl.className = 'cs-block-list';
    let dragFromIdx = -1;

    items.forEach((item, idx) => {
      const len = CS.countGraphemes(item.text || '');
      const st = buildCounterStatus(len, cfg.itemRecMin, cfg.itemRecMax, cfg.itemMax, !String(item.text || '').trim());
      const row = document.createElement('div');
      row.className = `cs-block-row${item.enabled === false ? ' is-disabled-block' : ''}`;
      row.draggable = true;
      row.dataset.idx = String(idx);

      row.innerHTML = `
        <div class="cs-block-head">
          <span class="cs-drag-handle" title="Kéo thả để đổi thứ tự" aria-hidden="true">⋮⋮</span>
          <span class="cs-block-num">#${idx + 1}</span>
          <label class="cs-inline-toggle">
            <input type="checkbox" class="cs-mq-item-toggle"${item.enabled !== false ? ' checked' : ''} />
            <span>${item.enabled !== false ? 'Hiện' : 'Ẩn'}</span>
          </label>
          <div class="cs-block-actions">
            <button type="button" class="btn-sm" data-act="up" ${idx === 0 ? 'disabled' : ''} aria-label="Đưa mục #${idx + 1} lên">↑</button>
            <button type="button" class="btn-sm" data-act="down" ${idx === items.length - 1 ? 'disabled' : ''} aria-label="Đưa mục #${idx + 1} xuống">↓</button>
            <button type="button" class="btn-sm" data-act="dup" ${items.length >= cfg.maxItems ? 'disabled' : ''} title="Nhân bản mục này">Nhân bản</button>
            <button type="button" class="btn-sm is-danger" data-act="del" aria-label="Xóa mục #${idx + 1}">Xóa</button>
          </div>
        </div>
        <input type="text" class="cs-mq-item-input" value="${escHtml(item.text || '')}" placeholder="Nhập thông điệp ngắn (12–40 ký tự)..." aria-label="Nội dung Marquee #${idx + 1}" />
        <div class="cs-counter ${st.cls}">${st.text}</div>
      `;

      const inp = row.querySelector('.cs-mq-item-input');
      const cnt = row.querySelector('.cs-counter');
      inp.addEventListener('input', () => {
        const work = ensureWorkingSection();
        work.items[idx].text = inp.value;
        const l2 = CS.countGraphemes(inp.value.trim());
        const st2 = buildCounterStatus(l2, cfg.itemRecMin, cfg.itemRecMax, cfg.itemMax, !inp.value.trim());
        cnt.className = `cs-counter ${st2.cls}`;
        cnt.textContent = st2.text;
        markDirty();
        updateActionButtons();
      });

      row.querySelector('.cs-mq-item-toggle').addEventListener('change', (e) => {
        const work = ensureWorkingSection();
        work.items[idx].enabled = e.target.checked;
        markDirty();
        renderEditorFields();
      });

      const moveItem = (from, to) => {
        if (from === to || to < 0 || to >= items.length) return;
        const work = ensureWorkingSection();
        const [moved] = work.items.splice(from, 1);
        work.items.splice(to, 0, moved);
        markDirty();
        renderEditorFields();
      };

      row.querySelector('[data-act="up"]').addEventListener('click', () => moveItem(idx, idx - 1));
      row.querySelector('[data-act="down"]').addEventListener('click', () => moveItem(idx, idx + 1));
      row.querySelector('[data-act="dup"]').addEventListener('click', () => {
        const work = ensureWorkingSection();
        if (work.items.length >= cfg.maxItems) return;
        work.items.splice(idx + 1, 0, {
          id: `mq_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
          text: item.text,
          enabled: item.enabled !== false,
        });
        markDirty();
        renderEditorFields();
      });
      row.querySelector('[data-act="del"]').addEventListener('click', () => {
        const work = ensureWorkingSection();
        work.items.splice(idx, 1);
        markDirty();
        renderEditorFields();
      });

      row.addEventListener('dragstart', (e) => {
        dragFromIdx = idx;
        row.classList.add('is-dragging');
        if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
      });
      row.addEventListener('dragend', () => {
        row.classList.remove('is-dragging');
        listEl.querySelectorAll('.is-drag-over').forEach((n) => n.classList.remove('is-drag-over'));
      });
      row.addEventListener('dragover', (e) => {
        e.preventDefault();
        row.classList.add('is-drag-over');
      });
      row.addEventListener('dragleave', () => row.classList.remove('is-drag-over'));
      row.addEventListener('drop', (e) => {
        e.preventDefault();
        row.classList.remove('is-drag-over');
        if (dragFromIdx >= 0 && dragFromIdx !== idx) moveItem(dragFromIdx, idx);
        dragFromIdx = -1;
      });

      listEl.appendChild(row);
    });

    topCard.appendChild(listEl);

    const footer = document.createElement('div');
    footer.className = 'cs-block-footer';
    footer.innerHTML = `
      <button type="button" class="btn-ghost" id="cs-mq-add" ${items.length >= cfg.maxItems ? 'disabled' : ''}>+ Thêm thông điệp (${items.length}/${cfg.maxItems})</button>
      <button type="button" class="btn-sm" id="cs-mq-restore">Khôi phục 6 mục mặc định</button>
    `;
    topCard.appendChild(footer);

    footer.querySelector('#cs-mq-add').addEventListener('click', () => {
      const work = ensureWorkingSection();
      if (work.items.length >= cfg.maxItems) return;
      work.items.push({
        id: `mq_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
        text: '',
        enabled: true,
      });
      markDirty();
      renderEditorFields();
    });

    footer.querySelector('#cs-mq-restore').addEventListener('click', () => {
      if (!confirm('Điền lại 6 thông điệp Marquee gốc vào bản nháp hiện tại?')) return;
      const work = ensureWorkingSection();
      const orig = CS.getBundledSection(state.scope === 'global' ? 'default' : state.scope, state.lang, 'marquee');
      work.items = structuredClone(orig.items);
      work.enabled = true;
      work.speed = 'normal';
      markDirty();
      renderEditorFields();
    });
  }

  /* ------------------------------------------------------------------------
     Creative Corner Paragraph Block Editor (Max 6 Paragraphs / 1,400 Total)
     ------------------------------------------------------------------------ */
  function renderParagraphBlockEditor(container) {
    const CS = getCS();
    const cfg = CS.LIMITS.creativeCorner;
    const secData = getEffectiveSectionForEditor(state.scope, state.lang, 'creativeCorner') || {};
    const pData = secData.paragraphs || { mode: 'inherit' };
    const mode = pData.mode === 'custom' ? 'custom' : 'inherit';
    const inherited = getInheritedPreview('paragraphs');

    const card = document.createElement('div');
    card.className = 'cs-field-card';
    card.innerHTML = `
      <div class="cs-field-head">
        <div class="cs-field-title-wrap">
          <span class="cs-field-label">Story Paragraphs (Các đoạn kể chuyện thương hiệu)</span>
          <span class="cs-inherit-badge ${mode === 'custom' ? 'is-custom' : 'is-inherit'}">
            ${mode === 'custom' ? 'Đoạn văn tùy chỉnh' : escHtml(inherited.label)}
          </span>
        </div>
        <div class="cs-mode-pills">
          <button type="button" class="cs-mode-btn${mode === 'inherit' ? ' is-active' : ''}" data-p-mode="inherit">Kế thừa</button>
          <button type="button" class="cs-mode-btn${mode === 'custom' ? ' is-active' : ''}" data-p-mode="custom">Tùy chỉnh</button>
        </div>
      </div>
      <p class="cs-field-hint">Tối đa ${cfg.maxParagraphs} đoạn (khuyến nghị ${cfg.recParagraphsMin}–${cfg.recParagraphsMax}), mỗi đoạn tối đa ${cfg.paraMax} ký tự, tổng câu chuyện tối đa ${cfg.totalMax.toLocaleString('vi-VN')} ký tự. Ảnh slideshow bên cạnh vẫn quản lý tại tab “Giang &amp; Studio (05–06)”.</p>
    `;

    card.querySelectorAll('[data-p-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const work = ensureWorkingSection();
        if (btn.dataset.pMode === 'inherit') {
          work.paragraphs = { mode: 'inherit' };
        } else {
          const baseItems = (pData.mode === 'custom' && Array.isArray(pData.items))
            ? structuredClone(pData.items)
            : structuredClone(inherited.items || CS.getBundledSection('default', state.lang, 'creativeCorner').paragraphs);
          work.paragraphs = { mode: 'custom', items: baseItems };
        }
        markDirty();
        renderEditorFields();
      });
    });

    container.appendChild(card);

    if (mode === 'inherit') {
      const box = document.createElement('div');
      box.className = 'cs-inherited-preview';
      const summary = (inherited.items || []).map((p, i) => `(${i + 1}) ${p.text}`).join('  ');
      box.innerHTML = `
        <span class="cs-inherited-val">${escHtml(summary.slice(0, 260))}${summary.length > 260 ? '…' : ''}</span>
        <button type="button" class="btn-sm cs-quick-customize">Sửa các đoạn câu chuyện ✎</button>
      `;
      box.querySelector('.cs-quick-customize').addEventListener('click', () => {
        card.querySelector('[data-p-mode="custom"]').click();
      });
      card.appendChild(box);
      return;
    }

    const items = Array.isArray(pData.items) ? pData.items : [];
    const totalChars = items
      .filter((p) => p.enabled !== false)
      .reduce((acc, p) => acc + CS.countGraphemes(String(p.text || '').trim()), 0);

    const statsBar = document.createElement('div');
    statsBar.className = 'cs-mq-counters';
    statsBar.style.marginBottom = '0.75rem';
    statsBar.innerHTML = `
      <span class="cs-pill-stat${items.length > cfg.maxParagraphs ? ' is-err' : ''}">Số đoạn: <strong>${items.length} / ${cfg.maxParagraphs}</strong></span>
      <span class="cs-pill-stat${totalChars > cfg.totalMax ? ' is-err' : totalChars > cfg.totalRecMax ? ' is-warn' : ''}" id="cs-story-total-pill">Tổng câu chuyện: <strong>${totalChars} / ${cfg.totalMax}</strong> ký tự</span>
    `;
    card.appendChild(statsBar);

    const listEl = document.createElement('div');
    listEl.className = 'cs-block-list';
    let dragFromIdx = -1;

    items.forEach((para, idx) => {
      const len = CS.countGraphemes(String(para.text || '').trim());
      const st = buildCounterStatus(len, cfg.paraRecMin, cfg.paraRecMax, cfg.paraMax, para.enabled !== false && !String(para.text || '').trim());
      const row = document.createElement('div');
      row.className = `cs-block-row${para.enabled === false ? ' is-disabled-block' : ''}`;
      row.draggable = true;

      row.innerHTML = `
        <div class="cs-block-head">
          <span class="cs-drag-handle" title="Kéo thả để đổi thứ tự" aria-hidden="true">⋮⋮</span>
          <span class="cs-block-num">Đoạn #${idx + 1}</span>
          <label class="cs-inline-toggle">
            <input type="checkbox" class="cs-p-toggle"${para.enabled !== false ? ' checked' : ''} />
            <span>${para.enabled !== false ? 'Hiện' : 'Ẩn'}</span>
          </label>
          <div class="cs-block-actions">
            <button type="button" class="btn-sm" data-act="up" ${idx === 0 ? 'disabled' : ''} aria-label="Đưa đoạn #${idx + 1} lên">↑</button>
            <button type="button" class="btn-sm" data-act="down" ${idx === items.length - 1 ? 'disabled' : ''} aria-label="Đưa đoạn #${idx + 1} xuống">↓</button>
            <button type="button" class="btn-sm is-danger" data-act="del" aria-label="Xóa đoạn #${idx + 1}">Xóa</button>
          </div>
        </div>
        <textarea rows="3" class="cs-p-textarea" placeholder="Nhập nội dung đoạn văn (khuyến nghị 100–220 ký tự)..." aria-label="Đoạn văn #${idx + 1}">${escHtml(para.text || '')}</textarea>
        <div class="cs-counter ${st.cls}">${st.text}</div>
      `;

      const ta = row.querySelector('.cs-p-textarea');
      const cnt = row.querySelector('.cs-counter');
      ta.addEventListener('input', () => {
        const work = ensureWorkingSection();
        work.paragraphs.items[idx].text = ta.value;
        const l2 = CS.countGraphemes(ta.value.trim());
        const st2 = buildCounterStatus(l2, cfg.paraRecMin, cfg.paraRecMax, cfg.paraMax, work.paragraphs.items[idx].enabled !== false && !ta.value.trim());
        cnt.className = `cs-counter ${st2.cls}`;
        cnt.textContent = st2.text;

        const nextTotal = work.paragraphs.items
          .filter((p) => p.enabled !== false)
          .reduce((acc, p) => acc + CS.countGraphemes(String(p.text || '').trim()), 0);
        const totalPill = $('cs-story-total-pill');
        if (totalPill) {
          totalPill.className = `cs-pill-stat${nextTotal > cfg.totalMax ? ' is-err' : nextTotal > cfg.totalRecMax ? ' is-warn' : ''}`;
          totalPill.innerHTML = `Tổng câu chuyện: <strong>${nextTotal} / ${cfg.totalMax}</strong> ký tự`;
        }
        markDirty();
        updateActionButtons();
      });

      row.querySelector('.cs-p-toggle').addEventListener('change', (e) => {
        const work = ensureWorkingSection();
        work.paragraphs.items[idx].enabled = e.target.checked;
        markDirty();
        renderEditorFields();
      });

      const movePara = (from, to) => {
        if (from === to || to < 0 || to >= items.length) return;
        const work = ensureWorkingSection();
        const [moved] = work.paragraphs.items.splice(from, 1);
        work.paragraphs.items.splice(to, 0, moved);
        markDirty();
        renderEditorFields();
      };

      row.querySelector('[data-act="up"]').addEventListener('click', () => movePara(idx, idx - 1));
      row.querySelector('[data-act="down"]').addEventListener('click', () => movePara(idx, idx + 1));
      row.querySelector('[data-act="del"]').addEventListener('click', () => {
        const work = ensureWorkingSection();
        work.paragraphs.items.splice(idx, 1);
        markDirty();
        renderEditorFields();
      });

      row.addEventListener('dragstart', (e) => {
        dragFromIdx = idx;
        row.classList.add('is-dragging');
        if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
      });
      row.addEventListener('dragend', () => {
        row.classList.remove('is-dragging');
        listEl.querySelectorAll('.is-drag-over').forEach((n) => n.classList.remove('is-drag-over'));
      });
      row.addEventListener('dragover', (e) => {
        e.preventDefault();
        row.classList.add('is-drag-over');
      });
      row.addEventListener('dragleave', () => row.classList.remove('is-drag-over'));
      row.addEventListener('drop', (e) => {
        e.preventDefault();
        row.classList.remove('is-drag-over');
        if (dragFromIdx >= 0 && dragFromIdx !== idx) movePara(dragFromIdx, idx);
        dragFromIdx = -1;
      });

      listEl.appendChild(row);
    });

    card.appendChild(listEl);

    const footer = document.createElement('div');
    footer.className = 'cs-block-footer';
    footer.innerHTML = `
      <button type="button" class="btn-ghost" id="cs-p-add" ${items.length >= cfg.maxParagraphs ? 'disabled' : ''}>+ Thêm đoạn văn (${items.length}/${cfg.maxParagraphs})</button>
      <button type="button" class="btn-sm" id="cs-p-restore">Khôi phục 3 đoạn gốc</button>
    `;
    card.appendChild(footer);

    footer.querySelector('#cs-p-add').addEventListener('click', () => {
      const work = ensureWorkingSection();
      if (work.paragraphs.items.length >= cfg.maxParagraphs) return;
      work.paragraphs.items.push({
        id: `para_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
        text: '',
        enabled: true,
      });
      markDirty();
      renderEditorFields();
    });

    footer.querySelector('#cs-p-restore').addEventListener('click', () => {
      if (!confirm('Điền lại 3 đoạn câu chuyện gốc vào bản nháp hiện tại?')) return;
      const work = ensureWorkingSection();
      work.paragraphs.items = structuredClone(CS.getBundledSection('default', state.lang, 'creativeCorner').paragraphs);
      markDirty();
      renderEditorFields();
    });
  }

  function renderEditorFields() {
    const CS = getCS();
    const wrap = $('cs-fields-wrap');
    if (!wrap || !CS) return;
    wrap.textContent = '';

    if (state.section === 'hero') {
      Object.entries(CS.LIMITS.hero).forEach(([k, spec]) => {
        wrap.appendChild(renderScalarFieldCard(k, spec));
      });
    } else if (state.section === 'philosophy') {
      Object.entries(CS.LIMITS.philosophy).forEach(([k, spec]) => {
        wrap.appendChild(renderScalarFieldCard(k, spec));
      });
    } else if (state.section === 'marquee') {
      renderMarqueeManager(wrap);
    } else if (state.section === 'creativeCorner') {
      ['sectionLabel', 'sectionTagline', 'heading', 'brandQuote', 'signature'].forEach((k) => {
        wrap.appendChild(renderScalarFieldCard(k, CS.LIMITS.creativeCorner[k]));
      });
      renderParagraphBlockEditor(wrap);
    }

    updateHeaderIndicators();
    updateActionButtons();
  }

  function updateHeaderIndicators() {
    const curScopeObj = SCOPE_META.find((s) => s.id === state.scope) || SCOPE_META[0];
    const curSecObj = SECTION_META.find((s) => s.id === state.section) || SECTION_META[0];

    document.querySelectorAll('[data-cs-scope]').forEach((btn) => {
      const id = btn.dataset.csScope;
      btn.classList.toggle('is-active', id === state.scope);
      const hasDirty = Array.from(state.dirtyScopes).some((k) => k.startsWith(`${id}|`));
      btn.classList.toggle('has-dirty', hasDirty);
    });
    document.querySelectorAll('[data-cs-lang]').forEach((btn) => {
      const l = btn.dataset.csLang;
      btn.classList.toggle('is-active', l === state.lang);
      const hasCustomOrDraft =
        hasPublishedOverride(state.scope, l, state.section) ||
        hasSavedServerDraft(state.scope, l, state.section) ||
        state.dirtyScopes.has(scopeKey(state.scope, l, state.section));
      const dot = btn.querySelector('.cs-lang-dot');
      if (dot) dot.classList.toggle('is-filled', hasCustomOrDraft);
    });
    document.querySelectorAll('[data-cs-section]').forEach((btn) => {
      const sid = btn.dataset.csSection;
      btn.classList.toggle('is-active', sid === state.section);
      btn.classList.toggle('has-dirty', state.dirtyScopes.has(scopeKey(state.scope, state.lang, sid)));
    });

    const summaryEl = $('cs-scope-summary');
    if (summaryEl) {
      const dirty = state.dirtyScopes.has(scopeKey());
      const draftSaved = hasSavedServerDraft();
      const published = hasPublishedOverride();
      const scopeDesc = state.scope === 'global'
        ? 'Nội dung dùng chung (Global)'
        : `Nội dung riêng theo mùa: ${curScopeObj.label}`;
      summaryEl.innerHTML = `
        <span class="cs-ctx-chip">${escHtml(scopeDesc)}</span>
        <span class="cs-ctx-chip">${state.lang === 'vi' ? 'Tiếng Việt (VI)' : 'English (EN)'}</span>
        <span class="cs-ctx-chip">${escHtml(curSecObj.label)}</span>
        <span class="cs-ctx-chip is-rev">Rev #${state.serverStudio.revision || 0}</span>
        ${dirty ? '<span class="cs-ctx-chip is-dirty">● Chưa lưu</span>' : ''}
        ${draftSaved ? '<span class="cs-ctx-chip is-draft">● Có bản nháp trên server</span>' : ''}
        ${published ? '<span class="cs-ctx-chip is-pub">● Đang xuất bản riêng</span>' : '<span class="cs-ctx-chip">● Đang kế thừa / gốc</span>'}
      `;
    }

    const revertBtn = $('cs-btn-revert-global');
    if (revertBtn) {
      revertBtn.classList.toggle('is-hidden', state.scope === 'global');
    }
    const discardBtn = $('cs-btn-discard-draft');
    if (discardBtn) {
      const canDiscard = state.dirtyScopes.has(scopeKey()) || hasSavedServerDraft();
      discardBtn.classList.toggle('is-hidden', !canDiscard);
    }
  }

  function updateActionButtons() {
    const check = validateCurrentSection();
    const pubBtn = $('cs-btn-publish');
    const summaryBox = $('cs-validation-summary');
    if (pubBtn) pubBtn.disabled = !check.valid;
    if (summaryBox) {
      if (!check.valid) {
        summaryBox.className = 'cs-val-summary is-err';
        summaryBox.innerHTML = `<strong>Không thể xuất bản (${check.errors.length} lỗi):</strong><ul>${check.errors.map((e) => `<li>${escHtml(e.msg)}</li>`).join('')}</ul>`;
      } else if (check.warnings.length > 0) {
        summaryBox.className = 'cs-val-summary is-warn';
        summaryBox.innerHTML = `<strong>Lưu ý hiển thị:</strong><ul>${check.warnings.map((w) => `<li>${escHtml(w.msg)}</li>`).join('')}</ul>`;
      } else {
        summaryBox.className = 'cs-val-summary is-hidden';
        summaryBox.textContent = '';
      }
    }
  }

  /* ------------------------------------------------------------------------
     Realistic Live Preview Controller (Isolated Iframe + Debounced PostMessage)
     ------------------------------------------------------------------------ */
  const VIEWPORT_WIDTHS = {
    desktop: 1280,
    tablet: 768,
    mobile: 375,
    mini: 320,
  };

  function getPreviewSeasonId() {
    if (state.previewThemeMode === 'published') {
      const b = getBridge();
      return b ? b.getActivePublishedTheme() : 'default';
    }
    return state.scope === 'global' ? 'default' : state.scope;
  }

  function updatePreviewFrameScale() {
    const stage = $('cs-preview-stage');
    const frame = $('cs-preview-iframe');
    if (!stage || !frame) return;
    const targetW = VIEWPORT_WIDTHS[state.previewViewport] || 1280;
    const availW = Math.max(260, stage.clientWidth - 20);
    const scale = Math.min(1, availW / targetW);
    const targetH = targetW <= 430 ? 740 : 820;

    frame.style.width = `${targetW}px`;
    frame.style.height = `${targetH}px`;
    frame.style.transform = `translateX(-50%) scale(${scale.toFixed(4)})`;
    stage.style.height = `${Math.round(targetH * scale) + 22}px`;

    const badge = $('cs-preview-dims');
    if (badge) {
      badge.textContent = `${targetW}px · ${Math.round(scale * 100)}%`;
    }
  }

  function buildPreviewStudioPayload() {
    // Merge workingDrafts on top of serverStudio WITHOUT mutating public storage
    const merged = cloneStudioNormalized(state.serverStudio);
    const copyWorking = (scope, lang) => {
      const workObj = getBranchObj(state.workingDrafts, 'drafts', scope, lang);
      const dstObj = getBranchObj(merged, 'drafts', scope, lang);
      Object.entries(workObj).forEach(([secKey, val]) => {
        if (val !== undefined) dstObj[secKey] = structuredClone(val);
      });
    };
    ['global', 'default', 'christmas', 'tet'].forEach((sc) => {
      ['en', 'vi'].forEach((lg) => copyWorking(sc, lg));
    });
    return merged;
  }

  function pushPreviewUpdate(scrollToSection = false) {
    const frame = $('cs-preview-iframe');
    if (!frame || !frame.contentWindow || !state.previewReady) return;
    frame.contentWindow.postMessage(
      {
        type: 'peachy:content-preview',
        studioData: buildPreviewStudioPayload(),
        season: getPreviewSeasonId(),
        lang: state.lang,
        lighting: state.previewLighting,
        reducedMotion: state.previewReducedMotion,
        scrollToSection: scrollToSection ? state.section : null,
      },
      window.location.origin
    );
  }

  function schedulePreviewSync(scrollToSection = false) {
    clearTimeout(state.previewSyncTimer);
    state.previewSyncTimer = setTimeout(() => {
      pushPreviewUpdate(scrollToSection);
    }, scrollToSection ? 30 : 120);
  }

  function ensurePreviewIframeLoaded() {
    const frame = $('cs-preview-iframe');
    if (!frame) return;
    if (!frame.getAttribute('src')) {
      frame.setAttribute('src', './?content_preview=1');
    }
    updatePreviewFrameScale();
  }

  /* ------------------------------------------------------------------------
     API Persistence (Scoped Draft / Publish / Reset + 409 Conflict Guard)
     ------------------------------------------------------------------------ */
  function setStudioStatus(msg, isError = false, previewAnchor = '') {
    const el = $('cs-status');
    if (!el) return;
    el.classList.toggle('is-error', isError);
    if (previewAnchor && !isError) {
      el.innerHTML = `${escHtml(msg)} <a href="./?cms=${Date.now()}#${previewAnchor}" target="_blank" rel="noopener" style="color:var(--accent);text-decoration:underline;margin-left:0.4rem;">Mở trang công khai ↗</a>`;
    } else {
      el.textContent = msg;
    }
  }

  function showConflictBanner(conflictPayload) {
    state.conflictData = conflictPayload;
    const box = $('cs-conflict-banner');
    if (!box) return;
    box.classList.remove('is-hidden');
    const txt = $('cs-conflict-text');
    if (txt) txt.textContent = conflictPayload.error || 'Phát hiện xung đột phiên bản nội dung trên máy chủ.';
  }

  function hideConflictBanner() {
    state.conflictData = null;
    const box = $('cs-conflict-banner');
    if (box) box.classList.add('is-hidden');
  }

  function buildOriginalBaselinePayload(scope, lang, sectionKey) {
    const CS = getCS();
    const s = scope === 'global' ? 'default' : scope;
    const orig = CS.getBundledSection(s, lang, sectionKey);
    if (sectionKey === 'marquee') {
      return { mode: 'custom', enabled: orig.enabled !== false, speed: orig.speed || 'normal', items: orig.items };
    }
    if (sectionKey === 'creativeCorner') {
      const out = {};
      ['sectionLabel', 'sectionTagline', 'heading', 'brandQuote', 'signature'].forEach((k) => {
        const b = orig[k];
        out[k] = b.hidden ? { mode: 'hidden', value: '' } : { mode: 'custom', value: b.value, ...(b.emphasis ? { emphasis: b.emphasis } : {}) };
      });
      out.paragraphs = { mode: 'custom', items: orig.paragraphs };
      return out;
    }
    const out = {};
    Object.entries(orig).forEach(([k, b]) => {
      out[k] = b.hidden
        ? { mode: 'hidden', value: '' }
        : { mode: 'custom', value: b.value, ...(b.emphasis ? { emphasis: b.emphasis } : {}) };
    });
    return out;
  }

  async function sendStudioAction(action, extra = {}) {
    const bridge = getBridge();
    if (!bridge) return;

    const payload = extra.payload !== undefined
      ? extra.payload
      : getEffectiveSectionForEditor(state.scope, state.lang, state.section);

    const reqBody = {
      action,
      scope: state.scope,
      lang: state.lang,
      sectionKey: state.section,
      fieldKey: extra.fieldKey,
      payload,
      expectedRevision: state.serverStudio.revision,
      forceOverwrite: Boolean(extra.forceOverwrite),
    };

    const actionBusyMap = {
      saveDraft: 'Đang lưu bản nháp riêng tư...',
      publishScope: 'Đang xuất bản nội dung...',
      discardDraft: 'Đang hủy bản nháp...',
      resetField: 'Đang khôi phục trường...',
      revertToGlobal: 'Đang xóa ghi đè để kế thừa Global...',
      resetSection: 'Đang reset khu vực...',
      resetToOriginal: 'Đang khôi phục nội dung gốc...',
    };
    setStudioStatus(actionBusyMap[action] || 'Đang xử lý...');
    hideConflictBanner();

    try {
      if (!bridge.isApiAvailable()) {
        // Local static fallback (only mutates localStorage when user clicks publish/save)
        const nextStudio = cloneStudioNormalized(state.serverStudio);
        const pubT = getBranchObj(nextStudio, 'published', state.scope, state.lang);
        const drfT = getBranchObj(nextStudio, 'drafts', state.scope, state.lang);
        if (action === 'saveDraft') drfT[state.section] = structuredClone(payload);
        else if (action === 'publishScope') {
          pubT[state.section] = structuredClone(payload);
          delete drfT[state.section];
        } else if (action === 'discardDraft') delete drfT[state.section];
        else if (action === 'resetField' && extra.fieldKey) {
          if (pubT[state.section]) delete pubT[state.section][extra.fieldKey];
          if (drfT[state.section]) delete drfT[state.section][extra.fieldKey];
        } else if (action === 'revertToGlobal' || action === 'resetSection') {
          delete pubT[state.section];
          delete drfT[state.section];
        } else if (action === 'resetToOriginal') {
          if (state.scope === 'global') {
            delete pubT[state.section];
            delete drfT[state.section];
          } else {
            pubT[state.section] = structuredClone(payload);
            delete drfT[state.section];
          }
        }
        nextStudio.revision += 1;
        nextStudio.updatedAt = new Date().toISOString();
        bridge.saveLocalCms('contentStudio', nextStudio);
        onServerMutationSuccess(action, nextStudio);
        return;
      }

      const res = await fetch('/api/content', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': bridge.getPassword(),
        },
        body: JSON.stringify({ section: 'contentStudio', data: reqBody }),
      });
      const json = await res.json();

      if (res.status === 409 && json.conflict) {
        showConflictBanner({ ...json, pendingAction: action, pendingExtra: extra });
        setStudioStatus(json.error || 'Phát hiện xung đột phiên bản.', true);
        return;
      }

      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Không thể lưu nội dung.');
      }

      bridge.setCmsContent(json.content || {});
      onServerMutationSuccess(action, (json.content && json.content.contentStudio) || createEmptyStudio());
    } catch (err) {
      setStudioStatus(err.message || 'Lỗi kết nối khi lưu nội dung.', true);
    }
  }

  function onServerMutationSuccess(action, nextStudio) {
    state.serverStudio = cloneStudioNormalized(nextStudio);
    // Clear working buffer ONLY for the mutated scope/lang/section (keep other dirty tabs intact!)
    delete getBranchObj(state.workingDrafts, 'drafts', state.scope, state.lang)[state.section];
    state.dirtyScopes.delete(scopeKey());
    renderEditorFields();
    schedulePreviewSync(false);

    const anchorMap = { hero: 'hero', philosophy: 'manifesto', marquee: 'manifesto', creativeCorner: 'studio' };
    const scopeLabel = SCOPE_META.find((s) => s.id === state.scope)?.label || state.scope;
    const secLabel = SECTION_META.find((s) => s.id === state.section)?.label || state.section;

    if (action === 'saveDraft') {
      setStudioStatus(`Đã lưu bản nháp (${scopeLabel} · ${state.lang.toUpperCase()} · ${secLabel}). Khách truy cập công khai chưa thấy thay đổi này.`);
    } else if (action === 'publishScope') {
      setStudioStatus(`Đã xuất bản thành công: ${scopeLabel} · ${state.lang.toUpperCase()} · ${secLabel}!`, false, anchorMap[state.section]);
    } else if (action === 'discardDraft') {
      setStudioStatus('Đã hủy bản nháp và khôi phục về trạng thái đang xuất bản.');
    } else if (action === 'resetField') {
      setStudioStatus('Đã khôi phục trường về trạng thái Kế thừa.');
    } else if (action === 'revertToGlobal') {
      setStudioStatus(`Đã xóa ghi đè riêng của ${scopeLabel} — đang kế thừa Global Content.`);
    } else if (action === 'resetToOriginal') {
      setStudioStatus('Đã khôi phục về đúng nội dung gốc ban đầu của website.');
    } else {
      setStudioStatus('Đã đặt lại khu vực nội dung.');
    }
  }

  /* ------------------------------------------------------------------------
     Event Wiring & Boot
     ------------------------------------------------------------------------ */
  function bindEventsOnce() {
    if (state.initialized) return;
    state.initialized = true;

    document.querySelectorAll('[data-cs-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.scope = btn.dataset.csScope;
        renderEditorFields();
        schedulePreviewSync(true);
      });
    });

    document.querySelectorAll('[data-cs-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lang = btn.dataset.csLang === 'en' ? 'en' : 'vi';
        renderEditorFields();
        schedulePreviewSync(false);
      });
    });

    document.querySelectorAll('[data-cs-section]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.section = btn.dataset.csSection;
        renderEditorFields();
        schedulePreviewSync(true);
      });
    });

    // Preview toolbar controls
    document.querySelectorAll('[data-cs-vp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.previewViewport = btn.dataset.csVp;
        document.querySelectorAll('[data-cs-vp]').forEach((b) => b.classList.toggle('is-active', b === btn));
        updatePreviewFrameScale();
      });
    });

    document.querySelectorAll('[data-cs-plight]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.previewLighting = btn.dataset.csPlight === 'day' ? 'day' : 'night';
        document.querySelectorAll('[data-cs-plight]').forEach((b) => b.classList.toggle('is-active', b === btn));
        schedulePreviewSync(false);
      });
    });

    const themeModeSel = $('cs-preview-theme-mode');
    if (themeModeSel) {
      themeModeSel.addEventListener('change', () => {
        state.previewThemeMode = themeModeSel.value === 'published' ? 'published' : 'editing';
        schedulePreviewSync(false);
      });
    }

    const rmCheck = $('cs-preview-rm');
    if (rmCheck) {
      rmCheck.addEventListener('change', () => {
        state.previewReducedMotion = rmCheck.checked;
        schedulePreviewSync(false);
      });
    }

    const scrollBtn = $('cs-preview-scroll');
    if (scrollBtn) {
      scrollBtn.addEventListener('click', () => pushPreviewUpdate(true));
    }

    // Main action buttons
    if ($('cs-btn-save-draft')) {
      $('cs-btn-save-draft').addEventListener('click', () => sendStudioAction('saveDraft'));
    }

    if ($('cs-btn-publish')) {
      $('cs-btn-publish').addEventListener('click', () => {
        const check = validateCurrentSection();
        if (!check.valid) {
          updateActionButtons();
          return;
        }
        const scopeLabel = SCOPE_META.find((s) => s.id === state.scope)?.label || state.scope;
        const secLabel = SECTION_META.find((s) => s.id === state.section)?.label || state.section;
        const langLabel = state.lang === 'vi' ? 'Tiếng Việt (VI)' : 'English (EN)';
        const msg =
          `Xác nhận XUẤT BẢN công khai cho phạm vi sau?\n\n` +
          `• Phạm vi: ${scopeLabel}\n` +
          `• Ngôn ngữ: ${langLabel}\n` +
          `• Khu vực: ${secLabel}\n\n` +
          `(Các mùa khác, ngôn ngữ khác và bản nháp ở khu vực khác sẽ KHÔNG bị ảnh hưởng.)`;
        if (!confirm(msg)) return;
        sendStudioAction('publishScope');
      });
    }

    if ($('cs-btn-discard-draft')) {
      $('cs-btn-discard-draft').addEventListener('click', async () => {
        if (!confirm('Hủy toàn bộ thay đổi nháp ở khu vực đang chọn và quay về bản đang xuất bản?')) return;
        delete getBranchObj(state.workingDrafts, 'drafts', state.scope, state.lang)[state.section];
        state.dirtyScopes.delete(scopeKey());
        if (hasSavedServerDraft()) {
          await sendStudioAction('discardDraft');
        } else {
          renderEditorFields();
          schedulePreviewSync(false);
          setStudioStatus('Đã hủy thay đổi chưa lưu.');
        }
      });
    }

    if ($('cs-btn-revert-global')) {
      $('cs-btn-revert-global').addEventListener('click', async () => {
        if (state.scope === 'global') return;
        const scopeLabel = SCOPE_META.find((s) => s.id === state.scope)?.label || state.scope;
        if (!confirm(`Xóa toàn bộ ghi đè riêng của "${scopeLabel}" tại mục này để kế thừa Global Content (không xóa dữ liệu Global)?`)) return;
        await sendStudioAction('revertToGlobal');
      });
    }

    if ($('cs-btn-reset-original')) {
      $('cs-btn-reset-original').addEventListener('click', async () => {
        const scopeLabel = SCOPE_META.find((s) => s.id === state.scope)?.label || state.scope;
        const note = state.scope === 'global'
          ? 'Khôi phục Global Content của mục này về nội dung gốc ban đầu trong mã nguồn?'
          : `Khôi phục mục này của "${scopeLabel}" về đúng nội dung gốc ban đầu của mùa (khác với Kế thừa Global)?`;
        if (!confirm(note)) return;
        const origPayload = state.scope === 'global'
          ? undefined
          : buildOriginalBaselinePayload(state.scope, state.lang, state.section);
        await sendStudioAction('resetToOriginal', { payload: origPayload });
      });
    }

    // Conflict resolution buttons
    if ($('cs-conflict-reload')) {
      $('cs-conflict-reload').addEventListener('click', () => {
        if (state.conflictData && state.conflictData.content && state.conflictData.content.contentStudio) {
          state.serverStudio = cloneStudioNormalized(state.conflictData.content.contentStudio);
          delete getBranchObj(state.workingDrafts, 'drafts', state.scope, state.lang)[state.section];
          state.dirtyScopes.delete(scopeKey());
          hideConflictBanner();
          renderEditorFields();
          schedulePreviewSync(false);
          setStudioStatus('Đã tải phiên bản mới nhất từ máy chủ.');
        }
      });
    }
    if ($('cs-conflict-force')) {
      $('cs-conflict-force').addEventListener('click', () => {
        if (!state.conflictData) return;
        const { pendingAction, pendingExtra } = state.conflictData;
        if (!confirm('Ghi đè phiên bản trên máy chủ bằng nội dung bạn đang soạn?')) return;
        sendStudioAction(pendingAction, { ...(pendingExtra || {}), forceOverwrite: true });
      });
    }

    // Listen for preview iframe ready handshake
    window.addEventListener('message', (event) => {
      if (event.origin !== window.location.origin) return;
      if (event.data && event.data.type === 'peachy:content-preview-ready') {
        state.previewReady = true;
        updatePreviewFrameScale();
        pushPreviewUpdate(true);
      }
    });

    window.addEventListener('resize', () => {
      const panel = $('tab-content-studio');
      if (panel && !panel.classList.contains('is-hidden')) {
        updatePreviewFrameScale();
      }
    }, { passive: true });

    // Unsaved changes browser navigation guard
    window.addEventListener('beforeunload', (e) => {
      if (state.dirtyScopes.size > 0) {
        e.preventDefault();
        e.returnValue = '';
      }
    });

    // Shortcut from Appearance tab
    const jumpBtn = $('th-open-content-studio');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => {
        const bridge = getBridge();
        if (bridge) {
          const activeSeason = bridge.getActivePublishedTheme();
          if (['default', 'christmas', 'tet'].includes(activeSeason)) state.scope = activeSeason;
          bridge.openTab('content-studio');
        }
      });
    }
  }

  function hydrate(cmsContent) {
    bindEventsOnce();
    const rawStudio = cmsContent && cmsContent.contentStudio ? cmsContent.contentStudio : null;
    state.serverStudio = cloneStudioNormalized(rawStudio);
    // Pick current active published season as sensible initial scope on first load
    const activeTheme = cmsContent && cmsContent.theme && cmsContent.theme.activeTheme;
    if (['default', 'christmas', 'tet'].includes(activeTheme) && state.dirtyScopes.size === 0) {
      state.scope = activeTheme;
    }
    renderEditorFields();
    if (state.previewReady) {
      schedulePreviewSync(false);
    }
  }

  function onTabActivated() {
    bindEventsOnce();
    ensurePreviewIframeLoaded();
    renderEditorFields();
    setTimeout(() => {
      updatePreviewFrameScale();
      if (state.previewReady) pushPreviewUpdate(false);
    }, 60);
  }

  window.PeachyAdminContentStudio = {
    hydrate,
    onTabActivated,
    hasUnsavedChanges: () => state.dirtyScopes.size > 0,
  };
})();
