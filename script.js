/* ==========================================================================
   Peachy Tiny Studio — Interactive Motion & Diorama Experience
   ========================================================================== */

(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const motionTier = (() => {
    if (prefersReducedMotion) return 'reduced';
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const saveData = Boolean(conn && conn.saveData);
    const cores = Number(navigator.hardwareConcurrency || 4);
    const mem = Number(navigator.deviceMemory || 4);
    if (saveData || cores <= 2 || mem <= 2) return 'lite';
    if (window.innerWidth <= 640 || cores < 4) return 'standard';
    return 'enhanced';
  })();
  root.setAttribute('data-motion', motionTier);
  let currentLang = (() => {
    try {
      return localStorage.getItem('peachy-lang') === 'vi' ? 'vi' : 'en';
    } catch (_) {
      return 'en';
    }
  })();

  function getDict() {
    const dict = window.PEACHY_I18N || {};
    return dict[currentLang] || dict.en || null;
  }

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url, fallback = '') {
    const val = String(url || '').trim();
    if (!val) return fallback;
    if (/^(https?:\/\/|\.\/|\/|data:image\/|data:video\/)/i.test(val)) return val;
    return fallback;
  }

  function safeAudioUrl(url, fallback = '') {
    const val = String(url || '').trim();
    if (!val) return fallback;
    if (/^(https?:\/\/|\.\/|\/|data:audio\/)/i.test(val)) return val;
    return fallback;
  }

  function safeEmail(raw, fallback = 'giangpeachy@gmail.com') {
    const val = String(raw || '').trim();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return val;
    return fallback;
  }

  /* ------------------------------------------------------------------------
     1. Dual-Theme Controller: Daylight Cottage ↔ Night Glow
     ------------------------------------------------------------------------ */
  const headerToggle = document.getElementById('header-theme-toggle');
  const headerIcon = document.getElementById('header-switch-icon');
  const headerLabel = document.getElementById('header-switch-label');
  const heroLightToggle = document.getElementById('hero-light-toggle');
  const heroLightLabel = document.getElementById('hero-light-label');
  const heroCaption = document.getElementById('hero-mode-caption');
  const drawerThemeToggle = document.getElementById('drawer-theme-toggle');

  function applyTheme(theme, persist = true) {
    const isNight = theme === 'night';
    const d = getDict();
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-lighting', isNight ? 'night' : 'daylight');
    if (persist) {
      try {
        localStorage.setItem('peachy-theme', theme);
      } catch (_) {}
    }

    if (headerToggle) headerToggle.setAttribute('aria-checked', String(isNight));
    if (headerIcon) headerIcon.textContent = isNight ? '🌙' : '☀️';
    if (headerLabel) headerLabel.textContent = d ? (isNight ? d.theme.toDay : d.theme.toNight) : (isNight ? 'Daylight' : 'Night Glow');
    if (heroLightLabel) heroLightLabel.textContent = d ? (isNight ? d.theme.heroToDay : d.theme.heroToNight) : (isNight ? 'Switch to Daylight' : 'Flip the Lights On');
    if (heroCaption) {
      heroCaption.textContent = d
        ? (isNight ? d.theme.captionNight : d.theme.captionDay)
        : (isNight ? 'VIEWING: GLOWING CLAY LANTERN SCENE (NIGHT GLOW)' : 'VIEWING: SUNLIT WOODLAND TEA ROOM (DAYLIGHT)');
    }
    if (drawerThemeToggle) {
      drawerThemeToggle.innerHTML = d
        ? `<span>${isNight ? d.theme.drawerToDay : d.theme.drawerToNight}</span>`
        : (isNight ? '<span>Switch to Daylight</span>' : '<span>Switch to Night Glow</span>');
    }
    if (window.PeachyChristmas && window.PeachyChristmas.mounted) {
      window.PeachyChristmas.applyChristmasCopy({ lightingOnly: true });
    }
    if (window.PeachyTet && window.PeachyTet.mounted) {
      window.PeachyTet.applyTetCopy({ lightingOnly: true });
    }
    if (window.PeachySummer && window.PeachySummer.mounted) {
      window.PeachySummer.applySummerCopy({ lightingOnly: true });
    }
    if (window.PeachyAutumn && window.PeachyAutumn.mounted) {
      window.PeachyAutumn.applyAutumnCopy({ lightingOnly: true });
    }
    if (window.PeachyContentStudio && typeof window.PeachyContentStudio.applyHeroLightingOnly === 'function') {
      window.PeachyContentStudio.applyHeroLightingOnly();
    }
  }

  window.__setPeachyLighting = (theme, persist = true) => {
    const next = theme === 'day' ? 'day' : 'night';
    triggerThemeRipple(null, next);
    triggerLanternIgnition();
    applyTheme(next, persist);
  };

  const themeRippleEl = document.getElementById('theme-ripple');
  function triggerThemeRipple(ev, nextTheme) {
    if (!themeRippleEl || prefersReducedMotion) return;
    const rect = ev && ev.currentTarget ? ev.currentTarget.getBoundingClientRect() : null;
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 80;
    const y = rect ? rect.top + rect.height / 2 : 36;
    themeRippleEl.style.left = `${x}px`;
    themeRippleEl.style.top = `${y}px`;
    themeRippleEl.style.background =
      nextTheme === 'night'
        ? 'radial-gradient(circle, rgba(244, 185, 90, 0.45) 0%, rgba(16, 26, 54, 0.3) 55%, transparent 72%)'
        : 'radial-gradient(circle, rgba(255, 232, 182, 0.55) 0%, rgba(250, 245, 238, 0.3) 55%, transparent 72%)';
    themeRippleEl.classList.remove('is-rippling');
    void themeRippleEl.offsetWidth;
    themeRippleEl.classList.add('is-rippling');
  }

  const heroStageEl = document.querySelector('.hero-stage');
  let igniteTimer = null;
  function triggerLanternIgnition() {
    if (!heroStageEl || prefersReducedMotion) return;
    heroStageEl.scrollLeft = 0;
    heroStageEl.classList.remove('is-igniting');
    void heroStageEl.offsetWidth;
    heroStageEl.classList.add('is-igniting');
    clearTimeout(igniteTimer);
    igniteTimer = setTimeout(() => {
      heroStageEl.classList.remove('is-igniting');
    }, 950);
  }

  function toggleTheme(ev) {
    const current = root.getAttribute('data-theme') || 'night';
    const next = current === 'day' ? 'night' : 'day';
    triggerThemeRipple(ev, next);
    triggerLanternIgnition();
    applyTheme(next);
  }

  const previewLightingParam = (() => {
    try {
      const p = new URLSearchParams(window.location.search).get('lighting');
      return p === 'day' || p === 'night' ? p : null;
    } catch (_) {
      return null;
    }
  })();

  const savedTheme = (() => {
    try { return localStorage.getItem('peachy-theme'); } catch (_) { return null; }
  })();
  if (previewLightingParam) {
    applyTheme(previewLightingParam, false);
  } else {
    applyTheme(savedTheme === 'day' ? 'day' : 'night', true);
  }

  [headerToggle, heroLightToggle, drawerThemeToggle].forEach((btn) => {
    if (btn) btn.addEventListener('click', toggleTheme);
  });

  /* ------------------------------------------------------------------------
     2. Mobile Drawer Toggle
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
      mobileDrawer.setAttribute('aria-hidden', String(!open));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.setAttribute('aria-hidden', 'true');
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Live Scroll Progress (Pill %, Top 2px Bar, Floating Back-to-Top Ring)
     ------------------------------------------------------------------------ */
  const scrollPctEl = document.getElementById('scroll-pct');
  const readingBar = document.getElementById('reading-progress-bar');
  const fabTopBtn = document.getElementById('fab-top-btn');
  const fabRingFill = document.getElementById('fab-ring-fill');
  const RING_CIRCUMFERENCE = 2 * Math.PI * 21; // ~131.95

  let cachedMaxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  let lastScrollPct = -1;
  let lastReadingStep = -1;
  let lastShowFabTop = null;

  function refreshMaxScroll() {
    cachedMaxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }
  window.addEventListener('resize', refreshMaxScroll, { passive: true });
  window.addEventListener('load', refreshMaxScroll, { passive: true });
  if ('ResizeObserver' in window && document.body) {
    new ResizeObserver(refreshMaxScroll).observe(document.body);
  }
  if (fabRingFill) {
    fabRingFill.style.strokeDasharray = `${RING_CIRCUMFERENCE}`;
  }

  function updateScrollPct() {
    const y = window.scrollY;
    const ratio = cachedMaxScroll > 0 ? Math.min(1, Math.max(0, y / cachedMaxScroll)) : 0;
    const pct = Math.round(ratio * 100);
    const showTop = y > 360;

    if (fabTopBtn && showTop !== lastShowFabTop) {
      lastShowFabTop = showTop;
      fabTopBtn.classList.toggle('is-visible', showTop);
      if (showTop && fabRingFill) {
        fabRingFill.style.strokeDashoffset = `${(RING_CIRCUMFERENCE * (1 - ratio)).toFixed(1)}`;
      }
    }
    if (pct !== lastScrollPct) {
      lastScrollPct = pct;
      if (scrollPctEl) scrollPctEl.textContent = `${pct}%`;
      if (showTop && fabRingFill) {
        fabRingFill.style.strokeDashoffset = `${(RING_CIRCUMFERENCE * (1 - pct / 100)).toFixed(1)}`;
      }
    }
    const readingStep = Math.round(ratio * 400);
    if (readingBar && readingStep !== lastReadingStep) {
      lastReadingStep = readingStep;
      readingBar.style.transform = `scaleX(${(readingStep / 400).toFixed(4)})`;
    }
  }
  let scrollTickPending = false;
  window.addEventListener(
    'scroll',
    () => {
      if (scrollTickPending) return;
      scrollTickPending = true;
      requestAnimationFrame(() => {
        scrollTickPending = false;
        updateScrollPct();
      });
    },
    { passive: true }
  );
  updateScrollPct();

  if (fabTopBtn) {
    fabTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* Shared Swipe-Down-To-Close Gesture for Lightbox & Journal Modals */
  function attachSwipeDismiss(overlayEl, cardEl, closeFn) {
    if (!overlayEl || !cardEl) return;
    let startY = 0;
    let deltaY = 0;
    let tracking = false;

    cardEl.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length !== 1 || !overlayEl.classList.contains('is-open')) return;
        if (cardEl.scrollTop > 4) return;
        startY = e.touches[0].clientY;
        deltaY = 0;
        tracking = true;
      },
      { passive: true }
    );

    cardEl.addEventListener(
      'touchmove',
      (e) => {
        if (!tracking || e.touches.length !== 1) return;
        const dy = e.touches[0].clientY - startY;
        if (dy > 8) {
          deltaY = dy;
          cardEl.classList.add('is-swiping');
          const damp = Math.min(220, dy * 0.72);
          cardEl.style.transform = `translate3d(0, ${damp.toFixed(1)}px, 0) scale(${(1 - damp * 0.00045).toFixed(3)})`;
          overlayEl.style.opacity = `${Math.max(0.25, 1 - damp / 280).toFixed(2)}`;
        }
      },
      { passive: true }
    );

    const endSwipe = () => {
      if (!tracking) return;
      tracking = false;
      cardEl.classList.remove('is-swiping');
      cardEl.style.transform = '';
      overlayEl.style.opacity = '';
      if (deltaY > 95) {
        closeFn();
      }
      deltaY = 0;
    };

    cardEl.addEventListener('touchend', endSwipe, { passive: true });
    cardEl.addEventListener('touchcancel', endSwipe, { passive: true });
  }

  /* ------------------------------------------------------------------------
     3B. Floating Quick-Chat Menu & Full-Screen Lightbox Image Zoom
     ------------------------------------------------------------------------ */
  const fabChatBtn = document.getElementById('fab-chat-btn');
  const fabChatMenu = document.getElementById('fab-chat-menu');
  const fabContactLink = document.getElementById('fab-opt-contact-link');

  function closeFabChat() {
    if (!fabChatMenu || !fabChatBtn) return;
    fabChatMenu.classList.remove('is-open');
    fabChatMenu.setAttribute('aria-hidden', 'true');
    fabChatBtn.setAttribute('aria-expanded', 'false');
  }

  if (fabChatBtn && fabChatMenu) {
    fabChatBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = fabChatMenu.classList.toggle('is-open');
      fabChatMenu.setAttribute('aria-hidden', String(!open));
      fabChatBtn.setAttribute('aria-expanded', String(open));
    });
    if (fabContactLink) fabContactLink.addEventListener('click', closeFabChat);
    document.addEventListener('click', (e) => {
      if (!fabChatMenu.contains(e.target) && e.target !== fabChatBtn) closeFabChat();
    });
  }

  // Shared Aperture FLIP Expand from clicked image/card into Modal
  function runSharedExpand(targetEl, sourceEl) {
    if (!targetEl || !sourceEl || prefersReducedMotion || motionTier === 'lite' || typeof targetEl.animate !== 'function') return;
    const srcRect = sourceEl.getBoundingClientRect();
    const dstRect = targetEl.getBoundingClientRect();
    if (!srcRect.width || !srcRect.height || !dstRect.width || !dstRect.height) return;
    const dx = srcRect.left + srcRect.width / 2 - (dstRect.left + dstRect.width / 2);
    const dy = srcRect.top + srcRect.height / 2 - (dstRect.top + dstRect.height / 2);
    const sx = Math.max(0.2, Math.min(1, srcRect.width / dstRect.width));
    const sy = Math.max(0.2, Math.min(1, srcRect.height / dstRect.height));
    targetEl.animate(
      [
        { transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`, opacity: 0.4 },
        { transform: 'translate3d(0, 0, 0) scale(1, 1)', opacity: 1 },
      ],
      { duration: 380, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'none' }
    );
  }

  // Lightbox Zoom
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeLightboxBtn = document.getElementById('close-lightbox');

  function openLightbox(src, caption, sourceEl = null) {
    if (!lightboxModal || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || 'Peachy Tiny Studio creation';
    if (lightboxCaption) {
      lightboxCaption.textContent = caption || 'PEACHY TINY STUDIO';
    }
    lightboxModal.classList.add('is-open');
    lightboxModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (sourceEl) {
      requestAnimationFrame(() => runSharedExpand(lightboxModal.querySelector('.lightbox-figure'), sourceEl));
    }
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('is-open');
    lightboxModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (closeLightboxBtn && lightboxModal) {
    closeLightboxBtn.addEventListener('click', closeLightbox);
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
    attachSwipeDismiss(lightboxModal, lightboxModal.querySelector('.lightbox-figure'), closeLightbox);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeFabChat();
      if (lightboxModal && lightboxModal.classList.contains('is-open')) closeLightbox();
    }
  });

  // Attach click-to-zoom on key showcase photos (skip when interactive loupe mode is active)
  const zoomMainImg = document.getElementById('gallery-main-img');
  if (zoomMainImg) {
    zoomMainImg.addEventListener('click', () => {
      const stageWrap = galleryStage ? galleryStage.closest('.gallery-stage-wrap') : null;
      if (stageWrap && stageWrap.classList.contains('is-loupe-mode')) return;
      openLightbox(zoomMainImg.src, zoomMainImg.alt, zoomMainImg);
    });
  }
  const zoomPlaqueImg = document.querySelector('.plaque-real img');
  if (zoomPlaqueImg) {
    zoomPlaqueImg.addEventListener('click', () => openLightbox(zoomPlaqueImg.src, zoomPlaqueImg.alt, zoomPlaqueImg));
  }
  const zoomStudioImg = document.getElementById('studio-slide-img');
  if (zoomStudioImg) {
    zoomStudioImg.addEventListener('click', () => openLightbox(zoomStudioImg.src, zoomStudioImg.alt, zoomStudioImg));
  }

  /* ------------------------------------------------------------------------
     4. Ambient Particles Canvas (2-Plane Depth + Adaptive Density):
        - Night Glow: Warm Golden Fireflies
        - Daylight: Shimmering Morning Sun Dust Motes + Gentle Peach Petals
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('fireflies-canvas');
  if (canvas && !prefersReducedMotion && motionTier !== 'lite') {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let ambientRaf = null;
    const isCompactViewport = motionTier !== 'enhanced';

    const fireflies = Array.from({ length: isCompactViewport ? 11 : 22 }, (_, i) => {
      const near = i % 3 === 0;
      return {
        x: Math.random(),
        y: Math.random(),
        r: near ? 1.9 + Math.random() * 1.6 : 1.0 + Math.random() * 1.1,
        depth: near ? 0.00018 : 0.00007,
        vx: (Math.random() - 0.5) * (near ? 0.00028 : 0.00016),
        vy: -0.0001 - Math.random() * (near ? 0.0002 : 0.00012),
        phase: Math.random() * Math.PI * 2,
      };
    });

    const sunMotes = Array.from({ length: isCompactViewport ? 10 : 18 }, (_, i) => {
      const near = i % 3 === 0;
      return {
        x: Math.random(),
        y: Math.random(),
        r: near ? 2.0 + Math.random() * 1.6 : 1.1 + Math.random() * 1.2,
        vx: 0.00008 + Math.random() * 0.00014,
        vy: -0.00006 - Math.random() * 0.00012,
        phase: Math.random() * Math.PI * 2,
      };
    });

    const petals = Array.from({ length: isCompactViewport ? 5 : 9 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 4.5 + Math.random() * 4,
      vx: 0.00018 + Math.random() * 0.00022,
      vy: 0.00016 + Math.random() * 0.0002,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.014,
      sway: Math.random() * Math.PI * 2,
      tint: Math.random() > 0.4 ? '244, 174, 148' : '255, 224, 198',
    }));

    function resizeCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    function makeGlowSprite(innerColor, midColor, outerColor) {
      const c = document.createElement('canvas');
      c.width = 40;
      c.height = 40;
      const gctx = c.getContext('2d');
      const g = gctx.createRadialGradient(20, 20, 0, 20, 20, 20);
      g.addColorStop(0, innerColor);
      if (midColor) g.addColorStop(0.45, midColor);
      g.addColorStop(1, outerColor);
      gctx.fillStyle = g;
      gctx.fillRect(0, 0, 40, 40);
      return c;
    }

    const fireflySprite = makeGlowSprite('rgba(255, 219, 138, 1)', null, 'rgba(244, 185, 90, 0)');
    const sunMoteSprite = makeGlowSprite('rgba(255, 245, 214, 1)', 'rgba(242, 180, 118, 0.65)', 'rgba(242, 180, 118, 0)');
    let lastAmbientDraw = 0;

    const isSeasonalCanvasActive = () => {
      const s = root.getAttribute('data-season');
      return s === 'christmas' || s === 'tet';
    };

    function drawAmbient(time) {
      if (document.hidden || isSeasonalCanvasActive()) {
        if (isSeasonalCanvasActive()) {
          ctx.clearRect(0, 0, width, height);
        }
        ambientRaf = null;
        return;
      }
      if (time - lastAmbientDraw < 32) {
        ambientRaf = requestAnimationFrame(drawAmbient);
        return;
      }
      lastAmbientDraw = time;

      ctx.clearRect(0, 0, width, height);
      const isNight = root.getAttribute('data-theme') === 'night';

      if (isNight) {
        for (const p of fireflies) {
          p.x = (p.x + p.vx + 1) % 1;
          p.y = (p.y + p.vy + 1) % 1;
          ctx.globalAlpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(time * 0.0018 + p.phase));
          const rad = p.r * 5;
          ctx.drawImage(fireflySprite, p.x * width - rad, p.y * height - rad, rad * 2, rad * 2);
        }
        ctx.globalAlpha = 1;
      } else {
        // Warm morning sun dust motes
        for (const m of sunMotes) {
          m.x = (m.x + m.vx + 1) % 1;
          m.y = (m.y + m.vy + 1) % 1;
          ctx.globalAlpha = 0.22 + 0.45 * (0.5 + 0.5 * Math.sin(time * 0.0015 + m.phase));
          const rad = m.r * 5.2;
          ctx.drawImage(sunMoteSprite, m.x * width - rad, m.y * height - rad, rad * 2, rad * 2);
        }
        ctx.globalAlpha = 1;

        // Gentle drifting peach-blossom petals
        for (const pt of petals) {
          pt.x = (pt.x + pt.vx + Math.sin(time * 0.0012 + pt.sway) * 0.00018 + 1) % 1;
          pt.y = (pt.y + pt.vy + 1) % 1;
          pt.rot += pt.vrot;
          const px = pt.x * width;
          const py = pt.y * height;

          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(pt.rot);
          ctx.fillStyle = `rgba(${pt.tint}, 0.58)`;
          ctx.beginPath();
          ctx.ellipse(0, 0, pt.size, pt.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      ambientRaf = requestAnimationFrame(drawAmbient);
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !ambientRaf && !isSeasonalCanvasActive()) {
        ambientRaf = requestAnimationFrame(drawAmbient);
      }
    });
    const ambientSeasonObs = new MutationObserver(() => {
      const pauseBase = isSeasonalCanvasActive();
      canvas.style.display = pauseBase ? 'none' : '';
      if (pauseBase) {
        if (ambientRaf) {
          cancelAnimationFrame(ambientRaf);
          ambientRaf = null;
        }
        ctx.clearRect(0, 0, width, height);
      } else if (!document.hidden && !ambientRaf) {
        resizeCanvas();
        ambientRaf = requestAnimationFrame(drawAmbient);
      }
    });
    ambientSeasonObs.observe(root, { attributes: true, attributeFilter: ['data-season'] });
    if (isSeasonalCanvasActive()) {
      canvas.style.display = 'none';
    } else {
      ambientRaf = requestAnimationFrame(drawAmbient);
    }
  }

  /* ------------------------------------------------------------------------
     5. Interactive Shoppable Diorama Gallery + Hotspot Pins
     ------------------------------------------------------------------------ */
  const DIORAMAS = {
    shrine: {
      name: 'The Moonlit Cat Shrine',
      edition: 'EDITION 1 OF 1',
      story:
        'Under the glow of midnight lanterns, a tiny guardian watches over the stars. Sculpted with an ornate golden archway, hand-painted drifting lantern backdrop, and a curious clay black cat wearing a crescent moon collar.',
      specs: [
        { label: 'MEDIUM', value: 'Soft Clay & Gilded Wood' },
        { label: 'LIGHTING', value: 'Built-in Warm LED Switch' },
        { label: 'PERSONALIZATION', value: 'Optional Gold Back Plaque' },
        { label: 'ORIGIN', value: 'Handmade in Vietnam' },
      ],
      etsyUrl: 'https://www.etsy.com/shop/PeachyByGiang',
      angles: [
        { src: './assets/shrine-main.webp', label: 'Night Glow' },
        { src: './assets/shrine-blue.webp', label: 'Blue Moon' },
        { src: './assets/shrine-gold.webp', label: 'Golden Arch' },
        {
          type: 'video',
          src: './assets/tiny-cat-clip.mp4',
          poster: './assets/tiny-cat-poster.webp',
          label: 'Meet the Cat',
        },
      ],
      hotspots: [
        {
          id: '01',
          x: 52,
          y: 23,
          title: 'Crescent Moon & Star Charm',
          desc: 'A tiny golden moon and star suspended gently beneath the hand-carved shrine arch.',
        },
        {
          id: '02',
          x: 50,
          y: 59,
          title: 'Hand-Sculpted Midnight Cat',
          desc: 'Shaped entirely by hand from soft clay, painted with expressive golden eyes and a miniature crescent moon collar.',
        },
        {
          id: '03',
          x: 34,
          y: 42,
          title: 'Floating Lantern Sky',
          desc: 'Deep blue midnight backdrop painted in layered acrylic strokes with warm glowing miniature lanterns.',
        },
        {
          id: '04',
          x: 72,
          y: 44,
          title: 'Gilded Ancient Pillars',
          desc: 'Individually carved and brushed with antique metallic gold leaf accents.',
        },
      ],
    },
    cottage: {
      name: 'Secret Garden Cottage Tea Room',
      edition: 'EDITION 1 OF 1',
      story:
        'A palm-sized vintage woodland room where afternoon tea never ends. Complete with tiny sculpted pastries, a green floral teapot, a microscopic hand-painted copy of “The Secret Garden”, and a glowing fairy-light tree.',
      specs: [
        { label: 'MEDIUM', value: 'Clay, Felt & Miniature Wood' },
        { label: 'LIGHTING', value: 'Glowing Tree & Heart Lantern' },
        { label: 'HIGHLIGHT', value: 'Micro “Secret Garden” Book' },
        { label: 'ORIGIN', value: 'Handmade in Vietnam' },
      ],
      etsyUrl: 'https://www.etsy.com/shop/PeachyByGiang',
      angles: [
        { src: './assets/cottage-full.webp', label: 'Full Room' },
        { src: './assets/cottage-tea.webp', label: 'Tea Table' },
        { src: './assets/cottage-window.webp', label: 'Moonlit View' },
      ],
      hotspots: [
        {
          id: '01',
          x: 73,
          y: 46,
          title: 'Glowing Heart Clay Lantern',
          desc: 'Hanging from the enchanted tree branch—flip the switch and warm golden light shines through the tiny heart cutout.',
        },
        {
          id: '02',
          x: 54,
          y: 58,
          title: 'Miniature Woodland Tea Table',
          desc: 'Freshly sculpted pastries, wild berries, and a hand-painted sage green floral teapot.',
        },
        {
          id: '03',
          x: 41,
          y: 49,
          title: 'Handcrafted Cottage Companion',
          desc: 'Softly sculpted woodland girl with textured braids and a delicate floral dress.',
        },
        {
          id: '04',
          x: 26,
          y: 27,
          title: 'Tiny Bookshelf & Classics',
          desc: 'Hand-bound miniature books resting above a vintage framed wildflower painting.',
        },
      ],
    },
  };

  const DEFAULT_DIORAMAS_SNAPSHOT = structuredClone(DIORAMAS);
  let activePieceKey = 'shrine';
  let activeAngleIndex = 0;
  let activeHotspotIndex = 0;
  let hotspotTl = null;

  const galleryStage = document.getElementById('gallery-stage');
  const mainImg = document.getElementById('gallery-main-img');
  const crossfadeImg = document.getElementById('gallery-crossfade-img');
  const angleBadge = document.getElementById('gallery-angle-badge');
  let galleryRenderSeq = 0;
  const hotspotsLayer = document.getElementById('hotspots-layer');
  const hotspotCard = document.getElementById('hotspot-card');
  const hotspotPointer = document.getElementById('hotspot-pointer');
  const hotspotAccentLine = document.getElementById('hotspot-accent-line');
  const hotspotTag = document.getElementById('hotspot-tag');
  const hotspotTitle = document.getElementById('hotspot-title');
  const hotspotDesc = document.getElementById('hotspot-desc');
  const hotspotPrev = document.getElementById('hotspot-prev');
  const hotspotNext = document.getElementById('hotspot-next');
  const hotspotClose = document.getElementById('hotspot-close');
  const thumbStrip = document.getElementById('thumb-strip');
  const pieceEdition = document.getElementById('piece-edition');
  const pieceName = document.getElementById('piece-name');
  const pieceStory = document.getElementById('piece-story');
  const pieceSpecs = document.getElementById('piece-specs');
  const pieceEtsyBtn = document.getElementById('piece-etsy-btn');
  const galleryVideoStage = document.getElementById('gallery-video-stage');
  const galleryVideo = document.getElementById('gallery-video');
  const galleryVideoBackdrop = document.getElementById('gallery-video-backdrop');
  const galleryVideoSoundBtn = document.getElementById('gallery-video-sound-btn');
  const galleryVideoSoundIcon = document.getElementById('gallery-video-sound-icon');
  const galleryVideoReplay = document.getElementById('gallery-video-replay');
  const galleryVideoReplayBtn = document.getElementById('gallery-video-replay-btn');
  const gallerySpotlight = document.getElementById('gallery-spotlight');
  const galleryLoupe = document.getElementById('gallery-loupe');
  const galleryLoupeToggle = document.getElementById('gallery-loupe-toggle');
  const galleryStageWrap = galleryStage ? galleryStage.closest('.gallery-stage-wrap') : null;

  /* Shared Dual-Buffer Preloaded Image Crossfade (Gallery & Studio) */
  function crossfadeDualImage({ mainImgEl, bufferImgEl, stageEl, nextSrc, nextAlt, seqObj, fallbackSrc }) {
    if (!mainImgEl) return;
    const seq = ++seqObj.val;
    const safeSrc = safeUrl(nextSrc, fallbackSrc);
    const currentAbs = mainImgEl.currentSrc || mainImgEl.getAttribute('src') || '';
    const norm = (u) => {
      try { return new URL(u, window.location.href).href; } catch (_) { return u; }
    };

    mainImgEl.style.opacity = '1';
    if (norm(currentAbs) === norm(safeSrc) && mainImgEl.complete) {
      mainImgEl.alt = nextAlt;
      if (bufferImgEl) bufferImgEl.classList.remove('is-active');
      if (stageEl) stageEl.classList.remove('is-transitioning');
      return;
    }

    if (bufferImgEl && stageEl && !prefersReducedMotion) {
      bufferImgEl.src = currentAbs || safeSrc;
      bufferImgEl.classList.add('is-active');
      stageEl.classList.add('is-transitioning');

      const commit = () => {
        if (seq !== seqObj.val) return;
        mainImgEl.src = safeSrc;
        mainImgEl.alt = nextAlt;
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (seq !== seqObj.val) return;
            bufferImgEl.classList.remove('is-active');
            stageEl.classList.remove('is-transitioning');
          });
        });
      };

      const loader = new Image();
      loader.onload = commit;
      loader.onerror = commit;
      loader.src = safeSrc;
      if (loader.complete) commit();
    } else {
      mainImgEl.src = safeSrc;
      mainImgEl.alt = nextAlt;
    }
  }

  let isLoupeMode = false;
  let loupeRect = null;
  let loupeTargetX = 0;
  let loupeTargetY = 0;
  let loupeCurrX = 0;
  let loupeCurrY = 0;
  let loupeRaf = null;
  let loupeActive = false;

  function refreshLoupeRect() {
    loupeRect = galleryStage ? galleryStage.getBoundingClientRect() : null;
    return loupeRect;
  }

  function hideLoupe() {
    loupeActive = false;
    if (loupeRaf) {
      cancelAnimationFrame(loupeRaf);
      loupeRaf = null;
    }
    if (galleryLoupe) galleryLoupe.classList.add('is-hidden');
  }

  function renderLoupeFrame() {
    if (!loupeActive || !isLoupeMode || !galleryLoupe || !loupeRect || !mainImg) {
      loupeRaf = null;
      return;
    }
    if (prefersReducedMotion) {
      loupeCurrX = loupeTargetX;
      loupeCurrY = loupeTargetY;
    } else {
      loupeCurrX += (loupeTargetX - loupeCurrX) * 0.28;
      loupeCurrY += (loupeTargetY - loupeCurrY) * 0.28;
    }

    const zoom = 2.1;
    const lensRadius = galleryLoupe.offsetWidth ? galleryLoupe.offsetWidth / 2 : 72;
    const src = mainImg.currentSrc || mainImg.src;
    if (src && loupeRect.width && loupeRect.height) {
      const bgW = loupeRect.width * zoom;
      const bgH = loupeRect.height * zoom;
      const bgX = lensRadius - loupeCurrX * zoom;
      const bgY = lensRadius - loupeCurrY * zoom;

      galleryLoupe.style.setProperty('--loupe-x', `${loupeCurrX.toFixed(1)}px`);
      galleryLoupe.style.setProperty('--loupe-y', `${loupeCurrY.toFixed(1)}px`);
      if (galleryLoupe.dataset.lastSrc !== src) {
        galleryLoupe.style.backgroundImage = `url("${src}")`;
        galleryLoupe.dataset.lastSrc = src;
      }
      galleryLoupe.style.backgroundSize = `${bgW.toFixed(1)}px ${bgH.toFixed(1)}px`;
      galleryLoupe.style.backgroundPosition = `${bgX.toFixed(1)}px ${bgY.toFixed(1)}px`;
      galleryLoupe.classList.remove('is-hidden');
    }

    if (!prefersReducedMotion && (Math.abs(loupeTargetX - loupeCurrX) > 0.25 || Math.abs(loupeTargetY - loupeCurrY) > 0.25)) {
      loupeRaf = requestAnimationFrame(renderLoupeFrame);
    } else {
      loupeRaf = null;
    }
  }

  function setLoupeMode(active) {
    isLoupeMode = Boolean(active);
    if (galleryStageWrap) {
      galleryStageWrap.classList.toggle('is-loupe-mode', isLoupeMode);
    }
    if (galleryLoupeToggle) {
      galleryLoupeToggle.classList.toggle('is-active', isLoupeMode);
      galleryLoupeToggle.setAttribute('aria-pressed', String(isLoupeMode));
    }
    if (!isLoupeMode) {
      hideLoupe();
    } else if (galleryStage) {
      const r = refreshLoupeRect();
      requestAnimationFrame(() => {
        if (!r) return;
        loupeCurrX = loupeTargetX = r.width * 0.5;
        loupeCurrY = loupeTargetY = r.height * 0.52;
        loupeActive = true;
        renderLoupeFrame();
      });
    }
  }

  function updateLoupePosition(clientX, clientY, isTouch = false) {
    if (!isLoupeMode || !galleryLoupe || !galleryStage || !mainImg) return;
    if (galleryVideoStage && !galleryVideoStage.classList.contains('is-hidden')) {
      hideLoupe();
      return;
    }

    const stageRect = loupeRect || refreshLoupeRect();
    if (!stageRect || !stageRect.width || !stageRect.height) return;

    const sx = clientX - stageRect.left;
    const rawSy = clientY - stageRect.top;
    if (sx < 0 || rawSy < 0 || sx > stageRect.width || rawSy > stageRect.height) {
      hideLoupe();
      return;
    }

    // Offset lens slightly above touch point on mobile so finger does not occlude detail
    const sy = isTouch ? Math.max(24, rawSy - 34) : rawSy;
    if (!loupeActive) {
      loupeCurrX = sx;
      loupeCurrY = sy;
    }
    loupeTargetX = sx;
    loupeTargetY = sy;
    loupeActive = true;
    if (!loupeRaf) loupeRaf = requestAnimationFrame(renderLoupeFrame);
  }

  if (galleryStage && galleryLoupe) {
    const onLoupeMove = (e) => {
      if (!isLoupeMode) return;
      if (e.target.closest('#gallery-loupe-toggle') || e.target.closest('#gallery-video-stage')) {
        hideLoupe();
        return;
      }
      if (e.type === 'pointerdown' || !loupeRect) refreshLoupeRect();
      updateLoupePosition(e.clientX, e.clientY, e.pointerType === 'touch');
    };

    galleryStage.addEventListener('pointerenter', refreshLoupeRect, { passive: true });
    galleryStage.addEventListener('pointerdown', onLoupeMove);
    galleryStage.addEventListener('pointermove', onLoupeMove);
    galleryStage.addEventListener('pointerleave', () => {
      if (isLoupeMode && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        hideLoupe();
      }
    });
  }

  if (galleryLoupeToggle && galleryLoupe) {
    galleryLoupeToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      setLoupeMode(!isLoupeMode);
    });
  }

  function positionHotspotCard(spot, allSpots = []) {
    if (!hotspotCard || !galleryStage || !spot) return;
    if (window.innerWidth <= 640) {
      hotspotCard.style.width = '';
      hotspotCard.style.left = '';
      hotspotCard.style.top = '';
      return;
    }

    const stageW = galleryStage.clientWidth;
    const stageH = galleryStage.clientHeight;
    if (!stageW || !stageH) return;

    const cardW = Math.min(276, stageW - 24);
    const cardH = 162;
    const pad = 12;
    const gap = 24;
    const pinClearance = 24;
    hotspotCard.style.width = `${cardW}px`;

    const px = (spot.x / 100) * stageW;
    const py = (spot.y / 100) * stageH;
    const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

    // Outward X anchor pushes left-side pins flush left & right-side pins flush right to clear center pins/subject
    const outwardX =
      spot.x <= 46
        ? clamp(px - cardW * 0.82, pad, stageW - cardW - pad)
        : spot.x >= 56
        ? clamp(px - cardW * 0.18, pad, stageW - cardW - pad)
        : clamp(px - cardW / 2, pad, stageW - cardW - pad);

    // Unclamped side offsets so a side never gets pushed back over the active pin
    const candidates = [
      { side: 'right',  left: px + gap,         top: clamp(py - cardH * 0.45, pad, stageH - cardH - pad) },
      { side: 'left',   left: px - cardW - gap, top: clamp(py - cardH * 0.45, pad, stageH - cardH - pad) },
      { side: 'bottom', left: outwardX,         top: py + gap },
      { side: 'top',    left: outwardX,         top: py - cardH - gap },
    ];

    // Score candidates: strictly stay inside stage bounds, avoid covering ANY pin, stay near active pin & outward from center
    const centerX = stageW * 0.5;
    const centerY = stageH * 0.46;
    let best = candidates[2];
    let bestScore = Infinity;

    for (const c of candidates) {
      const outOfBounds =
        c.left < pad ||
        c.left + cardW > stageW - pad ||
        c.top < pad ||
        c.top + cardH > stageH - pad;

      let overlapCount = 0;
      for (const s of allSpots) {
        const sx = (s.x / 100) * stageW;
        const sy = (s.y / 100) * stageH;
        if (
          sx >= c.left - pinClearance &&
          sx <= c.left + cardW + pinClearance &&
          sy >= c.top - pinClearance &&
          sy <= c.top + cardH + pinClearance
        ) {
          overlapCount += s.id === spot.id ? 10 : 1;
        }
      }

      const cardCx = c.left + cardW / 2;
      const cardCy = c.top + cardH / 2;
      const distToPin = Math.hypot(cardCx - px, cardCy - py);
      const distFromCenter = Math.hypot(cardCx - centerX, cardCy - centerY);
      const score = (outOfBounds ? 50000 : 0) + overlapCount * 5000 + distToPin - distFromCenter * 0.65;

      if (score < bestScore) {
        bestScore = score;
        best = c;
      }
    }

    best.left = clamp(best.left, pad, stageW - cardW - pad);
    best.top = clamp(best.top, pad, stageH - cardH - pad);

    hotspotCard.style.left = `${Math.round(best.left)}px`;
    hotspotCard.style.top = `${Math.round(best.top)}px`;
    hotspotCard.setAttribute('data-side', best.side);

    // Align pointer arrow directly toward the active pin
    if (hotspotPointer) {
      hotspotPointer.style.left = '';
      hotspotPointer.style.right = '';
      hotspotPointer.style.top = '';
      hotspotPointer.style.bottom = '';
      if (best.side === 'bottom' || best.side === 'top') {
        const ptrX = clamp(px - best.left - 6, 18, cardW - 30);
        hotspotPointer.style.left = `${Math.round(ptrX)}px`;
      } else {
        const ptrY = clamp(py - best.top - 6, 18, cardH - 30);
        hotspotPointer.style.top = `${Math.round(ptrY)}px`;
      }
    }
  }

  window.addEventListener('resize', () => {
    const piece = DIORAMAS[activePieceKey];
    if (piece && piece.hotspots && piece.hotspots.length && activeAngleIndex === 0 && !hotspotCard.classList.contains('is-hidden')) {
      const spot = piece.hotspots[activeHotspotIndex] || piece.hotspots[0];
      if (spot) positionHotspotCard(spot, piece.hotspots);
    }
  });

  function showHotspot(spot, animate = true) {
    if (!hotspotCard) return;
    const piece = DIORAMAS[activePieceKey];
    const d = getDict();
    const locPiece = (!piece || !piece._fromCms) && d && d.creations && d.creations.pieces[activePieceKey];
    const total = piece ? piece.hotspots.length : 4;
    let idx = 0;
    if (piece) {
      idx = piece.hotspots.findIndex((h) => h.id === spot.id);
      if (idx >= 0) activeHotspotIndex = idx;
    }
    const locSpot = locPiece && locPiece.hotspots[activeHotspotIndex] ? locPiece.hotspots[activeHotspotIndex] : spot;
    const prefix = d && d.creations ? d.creations.detailPrefix : 'DETAIL';

    hotspotTag.textContent = `${prefix} ${spot.id} / 0${total}`;
    hotspotTitle.textContent = locSpot.title;
    hotspotDesc.textContent = locSpot.desc;
    hotspotCard.classList.remove('is-hidden');
    positionHotspotCard(spot, piece ? piece.hotspots : [spot]);

    hotspotsLayer.querySelectorAll('.hotspot-pin').forEach((pin) => {
      pin.classList.toggle('is-active', pin.dataset.id === spot.id);
    });
    if (gallerySpotlight) {
      gallerySpotlight.style.setProperty('--spot-x', `${spot.x}%`);
      gallerySpotlight.style.setProperty('--spot-y', `${spot.y}%`);
      gallerySpotlight.classList.add('is-active');
    }

    // Trigger luminous border sheen sweep
    hotspotCard.classList.remove('is-animating');
    void hotspotCard.offsetWidth;
    if (!prefersReducedMotion) {
      hotspotCard.classList.add('is-animating');
    }

    // Editorial staggered reveal with GSAP (frame stays rock-solid; inner content & sheen animate)
    if (animate && !prefersReducedMotion && typeof window.gsap !== 'undefined') {
      if (hotspotTl) hotspotTl.kill();
      hotspotTl = gsap.timeline();
      hotspotTl
        .fromTo(
          hotspotAccentLine,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.55, ease: 'power2.out' },
          0
        )
        .fromTo(
          hotspotTag,
          { y: 5, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.28, ease: 'power2.out' },
          0.03
        )
        .fromTo(
          hotspotTitle,
          { y: 8, opacity: 0, filter: 'blur(4px)' },
          { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.38, ease: 'power3.out' },
          0.08
        )
        .fromTo(
          hotspotDesc,
          { y: 7, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.38, ease: 'power2.out' },
          0.14
        );
    } else if (hotspotAccentLine) {
      hotspotAccentLine.style.transform = 'scaleX(1)';
    }
  }

  function stepHotspot(delta) {
    const piece = DIORAMAS[activePieceKey];
    if (!piece || !piece.hotspots || !piece.hotspots.length || activeAngleIndex !== 0) return;
    const len = piece.hotspots.length;
    activeHotspotIndex = (activeHotspotIndex + delta + len) % len;
    showHotspot(piece.hotspots[activeHotspotIndex], true);
  }

  if (hotspotPrev) hotspotPrev.addEventListener('click', () => stepHotspot(-1));
  if (hotspotNext) hotspotNext.addEventListener('click', () => stepHotspot(1));

  function syncGalleryVideoSound() {
    if (!galleryVideo) return;
    const isMuted = galleryVideo.muted;
    if (galleryVideoSoundIcon) galleryVideoSoundIcon.textContent = isMuted ? '🔇' : '🔊';
    if (galleryVideoSoundBtn) galleryVideoSoundBtn.setAttribute('aria-pressed', String(!isMuted));
  }

  function stopGalleryVideo() {
    if (galleryVideo && !galleryVideo.paused) {
      galleryVideo.pause();
    }
    if (galleryVideoStage) {
      galleryVideoStage.classList.add('is-hidden');
      galleryVideoStage.setAttribute('aria-hidden', 'true');
    }
    if (galleryVideoReplay) {
      galleryVideoReplay.classList.add('is-hidden');
    }
  }

  function playGalleryVideo(angle) {
    if (!galleryVideoStage || !galleryVideo) return;
    if (angle && angle.poster && galleryVideoBackdrop) {
      galleryVideoBackdrop.src = angle.poster;
      galleryVideo.poster = angle.poster;
    }
    galleryVideoStage.classList.remove('is-hidden');
    galleryVideoStage.setAttribute('aria-hidden', 'false');
    if (galleryVideoReplay) galleryVideoReplay.classList.add('is-hidden');

    galleryVideo.currentTime = 0;
    galleryVideo.muted = false;
    galleryVideo.play().catch(() => {
      galleryVideo.muted = true;
      galleryVideo.play().catch(() => {});
      syncGalleryVideoSound();
    });
    syncGalleryVideoSound();
  }

  if (galleryVideo) {
    galleryVideo.addEventListener('ended', () => {
      if (galleryVideoReplay) galleryVideoReplay.classList.remove('is-hidden');
    });
    galleryVideo.addEventListener('volumechange', syncGalleryVideoSound);
  }

  if (galleryVideoSoundBtn && galleryVideo) {
    galleryVideoSoundBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      galleryVideo.muted = !galleryVideo.muted;
      if (galleryVideo.paused && !galleryVideo.ended) {
        galleryVideo.play().catch(() => {});
      }
      syncGalleryVideoSound();
    });
  }

  if (galleryVideoReplayBtn && galleryVideo) {
    galleryVideoReplayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      playGalleryVideo();
    });
  }

  if (galleryVideoStage && galleryVideo) {
    galleryVideoStage.addEventListener('click', () => {
      if (galleryVideo.ended) {
        playGalleryVideo();
      } else if (galleryVideo.paused) {
        galleryVideo.play().catch(() => {});
      } else {
        galleryVideo.pause();
      }
    });

    if ('IntersectionObserver' in window) {
      const gVidObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting && !galleryVideo.paused) {
              galleryVideo.pause();
            }
          });
        },
        { threshold: 0.15 }
      );
      gVidObs.observe(galleryVideoStage);
    }
  }

  const gallerySeqObj = { val: 0 };

  const infoCardEl = document.querySelector('#creations .info-card');
  let infoSwitchTimer = null;

  function renderGallery(pieceKey, angleIdx = 0, opts = {}) {
    activePieceKey = pieceKey;
    activeAngleIndex = angleIdx;
    const piece = DIORAMAS[pieceKey];
    if (!piece) return;

    if (opts.pieceChanged && infoCardEl && !prefersReducedMotion) {
      infoCardEl.classList.remove('is-switching');
      void infoCardEl.offsetWidth;
      infoCardEl.classList.add('is-switching');
      clearTimeout(infoSwitchTimer);
      infoSwitchTimer = setTimeout(() => infoCardEl.classList.remove('is-switching'), 420);
    }

    const angle = piece.angles[angleIdx] || piece.angles[0];
    const isVideoAngle = angle.type === 'video';

    setLoupeMode(false);
    if (galleryLoupeToggle) {
      galleryLoupeToggle.classList.toggle('is-hidden', isVideoAngle);
    }

    if (isVideoAngle) {
      if (angleBadge) angleBadge.classList.add('is-hidden');
      if (gallerySpotlight) gallerySpotlight.classList.remove('is-active');
      if (crossfadeImg) crossfadeImg.classList.remove('is-active');
      if (galleryStage) galleryStage.classList.remove('is-transitioning');
      if (mainImg) mainImg.style.opacity = '0';
      if (!opts.preserveVideo) {
        playGalleryVideo(angle);
      }
    } else {
      stopGalleryVideo();
      const altLabel = angle.label || angle.labelEn || angle.labelVi || '';
      const nextAlt = altLabel ? `${piece.name} — ${altLabel}` : piece.name;

      if (angleBadge) {
        angleBadge.textContent = `${String(angleIdx + 1).padStart(2, '0')} / ${String(piece.angles.length).padStart(2, '0')}`;
        angleBadge.classList.remove('is-hidden');
      }

      crossfadeDualImage({
        mainImgEl: mainImg,
        bufferImgEl: crossfadeImg,
        stageEl: galleryStage,
        nextSrc: angle.src,
        nextAlt,
        seqObj: gallerySeqObj,
        fallbackSrc: './assets/shrine-main.webp',
      });
    }

    // Update info (localized if dictionary loaded, or CMS bilingual fields)
    const d = getDict();
    const isVi = currentLang === 'vi';
    const locPiece = !piece._fromCms && d && d.creations && d.creations.pieces[pieceKey];
    pieceEdition.textContent = piece._fromCms
      ? (isVi ? (piece.editionVi || piece.editionEn || 'ĐỘC BẢN 1 / 1') : (piece.editionEn || piece.editionVi || 'EDITION 1 OF 1'))
      : (locPiece ? locPiece.edition : piece.edition);
    pieceName.textContent = piece._fromCms
      ? (isVi ? (piece.nameVi || piece.nameEn) : (piece.nameEn || piece.nameVi))
      : (locPiece ? locPiece.name : piece.name);
    pieceStory.textContent = piece._fromCms
      ? (isVi ? (piece.storyVi || piece.storyEn) : (piece.storyEn || piece.storyVi))
      : (locPiece ? locPiece.story : piece.story);
    pieceEtsyBtn.href = safeUrl(piece.etsyUrl, 'https://www.etsy.com/shop/PeachyByGiang');

    const pieceLeadTime = document.getElementById('piece-lead-time');
    if (pieceLeadTime) {
      const defaultLead = (d && d.creations && d.creations.defaultLeadTime) || 'READY TO SHIP IN 3–5 DAYS · HANDMADE 1 OF 1';
      const customLead = piece._fromCms
        ? (isVi ? (piece.leadTimeVi || piece.leadTimeEn) : (piece.leadTimeEn || piece.leadTimeVi))
        : '';
      pieceLeadTime.textContent = (customLead || defaultLead).toUpperCase();
    }

    const statusBadge = document.querySelector('#creations .status-badge');
    if (statusBadge) {
      const isAdopted = piece.status === 'adopted';
      statusBadge.classList.toggle('is-adopted', isAdopted);
      const badgeText = isAdopted
        ? (isVi ? 'ĐÃ CÓ CHỦ · 1 OF 1' : 'ADOPTED · SOLD')
        : (d && d.creations ? d.creations.available : 'AVAILABLE ON ETSY');
      statusBadge.innerHTML = `<span class="pulse-dot"></span> ${escHtml(badgeText)}`;
    }

    const specsList = piece._fromCms
      ? (piece.specs || []).map((s) => ({
          label: isVi ? (s.labelVi || s.labelEn || s.label || '') : (s.labelEn || s.labelVi || s.label || ''),
          value: isVi ? (s.valueVi || s.valueEn || s.value || '') : (s.valueEn || s.valueVi || s.value || ''),
        }))
      : (locPiece ? locPiece.specs : piece.specs);
    pieceSpecs.innerHTML = specsList
      .map((s) => `<li><small>${escHtml(s.label)}</small><strong>${escHtml(s.value)}</strong></li>`)
      .join('');

    // Render thumbnails (balanced 2-4 columns per row regardless of count)
    thumbStrip.innerHTML = '';
    const thumbCols = Math.min(4, Math.max(2, piece.angles.length));
    thumbStrip.style.gridTemplateColumns = `repeat(${thumbCols}, 1fr)`;
    piece.angles.forEach((ang, idx) => {
      const angLabel = piece._fromCms
        ? (isVi ? (ang.labelVi || ang.labelEn || ang.label || '') : (ang.labelEn || ang.labelVi || ang.label || ''))
        : (locPiece && locPiece.angles[idx] ? locPiece.angles[idx] : ang.label);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `thumb-btn${idx === angleIdx ? ' is-active' : ''}`;
      const safeSrc = safeUrl(ang.src, './assets/shrine-main.webp');
      const safePoster = safeUrl(ang.poster, '');
      const safeLbl = escHtml(angLabel);
      if (ang.type === 'video') {
        const posterHtml = safePoster
          ? `<img src="${escHtml(safePoster)}" alt="${safeLbl}" class="is-portrait-thumb" loading="lazy" />`
          : `<video src="${escHtml(safeSrc)}#t=0.2" muted playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;"></video>`;
        btn.innerHTML = `${posterHtml}<em class="thumb-play-badge" aria-hidden="true">▶</em><span class="mono">${safeLbl}</span>`;
      } else {
        btn.innerHTML = `<img src="${escHtml(safeSrc)}" alt="${safeLbl}" loading="lazy" /><span class="mono">${safeLbl}</span>`;
      }
      btn.addEventListener('click', () => renderGallery(pieceKey, idx));
      thumbStrip.appendChild(btn);
    });

    // Render hotspots only on primary overview photo angle (idx === 0 and not video)
    hotspotsLayer.innerHTML = '';
    if (angleIdx === 0 && !isVideoAngle && piece.hotspots && piece.hotspots.length) {
      piece.hotspots.forEach((spot, i) => {
        const pin = document.createElement('button');
        pin.type = 'button';
        pin.className = `hotspot-pin${i === 0 ? ' is-active' : ''}`;
        pin.dataset.id = spot.id;
        pin.style.left = `${spot.x}%`;
        pin.style.top = `${spot.y}%`;
        const spotTitle = piece._fromCms ? (isVi ? (spot.titleVi || spot.titleEn) : (spot.titleEn || spot.titleVi)) : spot.title;
        pin.setAttribute('aria-label', `Inspect ${spotTitle}`);
        pin.textContent = spot.id;
        pin.addEventListener('click', () => showHotspot(spot));
        hotspotsLayer.appendChild(pin);
      });
      showHotspot(piece.hotspots[0], true);
    } else {
      hotspotCard.classList.add('is-hidden');
      if (gallerySpotlight) gallerySpotlight.classList.remove('is-active');
      if (mainImg) {
        mainImg.style.transform = 'scale(1)';
        mainImg.style.transformOrigin = 'center center';
      }
    }
  }

  document.querySelectorAll('.piece-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.piece-tab').forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      renderGallery(tab.dataset.piece, 0, { pieceChanged: true });
    });
  });

  if (hotspotClose) {
    hotspotClose.addEventListener('click', () => {
      hotspotCard.classList.add('is-hidden');
      if (gallerySpotlight) gallerySpotlight.classList.remove('is-active');
      hotspotsLayer.querySelectorAll('.hotspot-pin').forEach((p) => p.classList.remove('is-active'));
      if (mainImg) {
        mainImg.style.transform = 'scale(1)';
        mainImg.style.transformOrigin = 'center center';
      }
    });
  }

  renderGallery('shrine', 0);

  /* ------------------------------------------------------------------------
     5B. Behind the Scenes Horizontal Carousel + Professional Detail Popup
     ------------------------------------------------------------------------ */
  const CRAFT_STEPS = [
    {
      num: '01',
      phase: 'CONCEPT & SKETCH',
      title: 'Daydreaming on paper first.',
      desc: 'Every diorama starts as a quiet pencil sketch—mapping the meeting between a character, ancient pillars, and the glow of floating lanterns under the stars. Before touching any clay, Giang plans every millimeter of depth, light placement, and storytelling balance.',
      img: './assets/step-01-sketch.webp',
      alt: 'Pencil concept sketch of a girl meeting a white dragon under lanterns',
      chips: ['Original Storyboard', 'Scale Planning', 'Hand-Drawn'],
    },
    {
      num: '02',
      phase: 'MICRO-SCULPTING',
      title: 'Shaped millimeter by millimeter.',
      desc: 'Using fine tweezers and miniature sculpting tools, every tiny horn, dragon scale, whisker, and pastry is shaped and placed individually by hand from soft clay. Zero molds are used—giving each creature its own gentle expression and soul.',
      img: './assets/step-02-dragon.webp',
      alt: 'Hand-sculpted white clay dragon head beside pink sculpting tools',
      chips: ['Soft Sculpting Clay', 'Zero Molds', 'Fine Tweezer Detail'],
    },
    {
      num: '03',
      phase: 'PAINTING & ILLUMINATION',
      title: 'Hand-painted skies & hidden warm LEDs.',
      desc: 'Backdrops are painted in layered acrylic strokes to capture starry midnight skies and drifting lanterns, then wired with delicate warm fairy lights and a discreet switch so your diorama transforms the moment night falls.',
      img: './assets/step-03-lanterns.webp',
      alt: 'Hand-painted miniature blue night sky with floating lanterns and boat',
      chips: ['Acrylic Night Skies', 'Warm Built-in LED', 'Hidden Wiring'],
    },
    {
      num: '04',
      phase: 'ARCHITECTURE & WORLDWIDE DELIVERY',
      title: 'Carved archways, safely delivered to your door.',
      desc: 'Hand-carved columns and gilded frames are sealed with a protective matte finish for lasting durability, then cradled in custom multi-layer shock-absorbing packaging for safe, tracked international shipping from Vietnam.',
      img: './assets/step-04-arch.webp',
      alt: 'Hand-carved white miniature stone pillar and archway frame in progress',
      chips: ['Hand-Carved Arch', 'Protective Double-Box', 'Global Tracking'],
    },
  ];

  const craftCarousel = document.getElementById('craft-carousel');
  const craftPrevBtn = document.getElementById('craft-scroll-prev');
  const craftNextBtn = document.getElementById('craft-scroll-next');
  const craftDots = document.querySelectorAll('.craft-dot');
  const craftProgressFill = document.getElementById('craft-progress-fill');
  const craftSlides = document.querySelectorAll('.craft-slide');

  const craftModal = document.getElementById('craft-modal');
  const closeCraftModalBtn = document.getElementById('close-craft-modal');
  const craftModalImg = document.getElementById('craft-modal-img');
  const craftModalStep = document.getElementById('craft-modal-step');
  const craftModalTitle = document.getElementById('craft-modal-title');
  const craftModalDesc = document.getElementById('craft-modal-desc');
  const craftModalChips = document.getElementById('craft-modal-chips');
  const craftModalCounter = document.getElementById('craft-modal-counter');
  const craftModalPrev = document.getElementById('craft-modal-prev');
  const craftModalNext = document.getElementById('craft-modal-next');

  let activeCraftIndex = 0;
  let craftDragged = false;

  function updateCraftDots(idx) {
    craftDots.forEach((dot, i) => dot.classList.toggle('is-active', i === idx));
    if (craftProgressFill && craftCarousel) {
      const maxScroll = Math.max(1, craftCarousel.scrollWidth - craftCarousel.clientWidth);
      const ratio = craftCarousel.scrollLeft > 2
        ? Math.min(1, Math.max(0.25, 0.25 + 0.75 * (craftCarousel.scrollLeft / maxScroll)))
        : (idx + 1) / CRAFT_STEPS.length;
      craftProgressFill.style.transform = `scaleX(${ratio.toFixed(3)})`;
    }
  }

  function scrollCraftTo(idx) {
    if (!craftCarousel || !craftSlides[idx]) return;
    const targetSlide = craftSlides[idx];
    craftCarousel.scrollTo({
      left: targetSlide.offsetLeft - craftCarousel.offsetLeft,
      behavior: 'smooth',
    });
    updateCraftDots(idx);
  }

  if (craftCarousel) {
    craftCarousel.addEventListener(
      'scroll',
      () => {
        if (!craftSlides.length) return;
        const slideWidth = craftSlides[0].offsetWidth + 16;
        const idx = Math.min(
          CRAFT_STEPS.length - 1,
          Math.max(0, Math.round(craftCarousel.scrollLeft / slideWidth))
        );
        updateCraftDots(idx);
      },
      { passive: true }
    );

    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let dragDown = false;
      let dragStartX = 0;
      let dragScrollStart = 0;
      craftCarousel.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return;
        dragDown = true;
        craftDragged = false;
        dragStartX = e.pageX;
        dragScrollStart = craftCarousel.scrollLeft;
        craftCarousel.classList.add('is-dragging');
      });
      window.addEventListener('mousemove', (e) => {
        if (!dragDown) return;
        const dx = e.pageX - dragStartX;
        if (Math.abs(dx) > 7) craftDragged = true;
        craftCarousel.scrollLeft = dragScrollStart - dx;
      });
      window.addEventListener('mouseup', () => {
        if (!dragDown) return;
        dragDown = false;
        craftCarousel.classList.remove('is-dragging');
        setTimeout(() => { craftDragged = false; }, 60);
      });
    }
  }

  if (craftPrevBtn) {
    craftPrevBtn.addEventListener('click', () => {
      const current = Array.from(craftDots).findIndex((d) => d.classList.contains('is-active'));
      scrollCraftTo(Math.max(0, current - 1));
    });
  }

  if (craftNextBtn) {
    craftNextBtn.addEventListener('click', () => {
      const current = Array.from(craftDots).findIndex((d) => d.classList.contains('is-active'));
      scrollCraftTo(Math.min(CRAFT_STEPS.length - 1, current + 1));
    });
  }

  craftDots.forEach((dot) => {
    dot.addEventListener('click', () => scrollCraftTo(Number(dot.dataset.dot)));
  });

  function renderCraftModal(idx) {
    activeCraftIndex = (idx + CRAFT_STEPS.length) % CRAFT_STEPS.length;
    const baseStep = CRAFT_STEPS[activeCraftIndex];
    const d = getDict();
    const step = (d && d.craft && d.craft.steps[activeCraftIndex]) || baseStep;
    if (!baseStep || !step) return;

    const prefix = d && d.craft ? d.craft.stepPrefix : 'STEP';
    const ofWord = d && d.craft ? d.craft.ofWord : 'OF';
    craftModalImg.src = baseStep.img;
    craftModalImg.alt = baseStep.alt;
    craftModalStep.textContent = `${prefix} ${step.num} ${ofWord} 0${CRAFT_STEPS.length} · ${step.phase}`;
    craftModalTitle.textContent = step.title;
    craftModalDesc.textContent = step.desc;
    craftModalCounter.textContent = `${step.num} / 0${CRAFT_STEPS.length}`;
    craftModalChips.innerHTML = step.chips.map((c) => `<span>${c}</span>`).join('');

    if (!prefersReducedMotion && typeof window.gsap !== 'undefined') {
      gsap.fromTo(
        [craftModalImg, craftModalTitle, craftModalDesc],
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.35, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }
  }

  function openCraftModal(idx) {
    if (!craftModal) return;
    renderCraftModal(idx);
    craftModal.classList.add('is-open');
    craftModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCraftModal() {
    if (!craftModal) return;
    craftModal.classList.remove('is-open');
    craftModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  craftSlides.forEach((slide) => {
    const idx = Number(slide.dataset.step);
    slide.addEventListener('click', () => {
      if (craftDragged) return;
      openCraftModal(idx);
    });
    slide.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCraftModal(idx);
      }
    });
  });

  if (closeCraftModalBtn && craftModal) {
    closeCraftModalBtn.addEventListener('click', closeCraftModal);
    craftModal.addEventListener('click', (e) => {
      if (e.target === craftModal) closeCraftModal();
    });
    attachSwipeDismiss(craftModal, craftModal.querySelector('.craft-modal-card'), closeCraftModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && craftModal.classList.contains('is-open')) {
        closeCraftModal();
      }
    });
  }

  if (craftModalPrev) craftModalPrev.addEventListener('click', () => renderCraftModal(activeCraftIndex - 1));
  if (craftModalNext) craftModalNext.addEventListener('click', () => renderCraftModal(activeCraftIndex + 1));

  /* ------------------------------------------------------------------------
     6. Live Golden Plaque Studio (Name, Presets, Finish Swatches) + Modal
     ------------------------------------------------------------------------ */
  const customNameInput = document.getElementById('custom-name-input');
  const plaqueLiveText = document.getElementById('plaque-live-text');
  const plaqueCharCount = document.getElementById('plaque-char-count');
  const plaqueArchMock = document.getElementById('plaque-arch-mock');
  const plaqueChipThumb = document.getElementById('plaque-chip-thumb');
  const plaqueChipLabel = document.getElementById('plaque-chip-label');
  const plaqueArchSub = document.querySelector('.plaque-arch-sub');
  const pickerPills = document.querySelectorAll('.picker-pill');
  const presetChips = document.querySelectorAll('.preset-chip');
  const swatchBtns = document.querySelectorAll('.swatch-btn');
  const customModal = document.getElementById('custom-modal');
  const openModalBtn = document.getElementById('open-custom-modal');
  const closeModalBtn = document.getElementById('close-custom-modal');
  const inqPlaque = document.getElementById('inq-plaque');
  const inqIdea = document.getElementById('inq-idea');

  const CUSTOM_PIECES_META = {
    shrine: { thumb: './assets/shrine-main.webp', finish: 'cream' },
    cottage: { thumb: './assets/cottage-full.webp', finish: 'oak' },
    dragon: { thumb: './assets/step-02-dragon.webp', finish: 'midnight' },
  };
  let activeCustomPiece = 'shrine';

  function selectCustomPiece(key, syncFinish = true) {
    if (!CUSTOM_PIECES_META[key]) return;
    activeCustomPiece = key;
    const meta = CUSTOM_PIECES_META[key];
    const d = getDict();
    const loc = d && d.custom && d.custom.pieces && d.custom.pieces[key];
    const forPrefix = d && d.custom && d.custom.forPrefix ? d.custom.forPrefix : 'FOR:';

    pickerPills.forEach((pill) => {
      const active = pill.dataset.customPiece === key;
      pill.classList.toggle('is-active', active);
      pill.setAttribute('aria-checked', String(active));
    });

    if (plaqueChipThumb) plaqueChipThumb.src = meta.thumb;
    if (plaqueChipLabel) {
      const labelName = loc ? loc.name : key;
      plaqueChipLabel.textContent = `${forPrefix} ${labelName.toUpperCase()}`;
    }
    if (plaqueArchSub && loc) {
      plaqueArchSub.textContent = loc.sub;
    }

    if (syncFinish && plaqueArchMock) {
      plaqueArchMock.setAttribute('data-finish', meta.finish);
      swatchBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.finish === meta.finish));
    }
  }

  pickerPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      selectCustomPiece(pill.dataset.customPiece, true);
      sparklePlaque();
    });
  });

  let plaqueSweepTimer = null;
  function sweepPlaque() {
    if (!plaqueArchMock || prefersReducedMotion) return;
    plaqueArchMock.classList.remove('is-sweeping');
    void plaqueArchMock.offsetWidth;
    plaqueArchMock.classList.add('is-sweeping');
  }

  function updatePlaquePreview(rawValue) {
    const val = rawValue.trim();
    if (plaqueLiveText) plaqueLiveText.textContent = val || 'Your Name';
    if (plaqueCharCount) plaqueCharCount.textContent = `${rawValue.length} / 22`;
    presetChips.forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.preset === val);
    });
  }

  if (customNameInput) {
    customNameInput.addEventListener('input', (e) => {
      updatePlaquePreview(e.target.value);
      clearTimeout(plaqueSweepTimer);
      plaqueSweepTimer = setTimeout(sweepPlaque, 150);
    });
    updatePlaquePreview(customNameInput.value);
  }

  const plaqueStar = document.querySelector('.plaque-star');
  function sparklePlaque() {
    if (prefersReducedMotion) return;
    if (plaqueStar) {
      plaqueStar.classList.remove('is-sparkling');
      void plaqueStar.offsetWidth;
      plaqueStar.classList.add('is-sparkling');
    }
    sweepPlaque();
  }

  presetChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const name = chip.dataset.preset || '';
      if (customNameInput) customNameInput.value = name;
      updatePlaquePreview(name);
      sparklePlaque();
    });
  });

  swatchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const finish = btn.dataset.finish || 'cream';
      swatchBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      if (plaqueArchMock) plaqueArchMock.setAttribute('data-finish', finish);
      sweepPlaque();
    });
  });

  // P0-6: Hand-Gilded Gold Plaque Angle Specular Reflection (Desktop Fine Pointer)
  if (plaqueArchMock && !prefersReducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    plaqueArchMock.addEventListener(
      'mousemove',
      (e) => {
        const rect = plaqueArchMock.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = (e.clientY - rect.top) / rect.height;
        plaqueArchMock.classList.add('is-tilting');
        plaqueArchMock.style.setProperty('--shine-x', `${(nx * 100).toFixed(1)}%`);
        plaqueArchMock.style.setProperty('--shine-y', `${(ny * 100).toFixed(1)}%`);
        plaqueArchMock.style.setProperty('--plaque-rx', `${((0.5 - ny) * 7).toFixed(2)}deg`);
        plaqueArchMock.style.setProperty('--plaque-ry', `${((nx - 0.5) * 7).toFixed(2)}deg`);
      },
      { passive: true }
    );
    plaqueArchMock.addEventListener('mouseleave', () => {
      plaqueArchMock.classList.remove('is-tilting');
      plaqueArchMock.style.setProperty('--plaque-rx', '0deg');
      plaqueArchMock.style.setProperty('--plaque-ry', '0deg');
    });
  }

  if (openModalBtn && customModal) {
    openModalBtn.addEventListener('click', () => {
      if (inqPlaque && customNameInput) {
        inqPlaque.value = customNameInput.value.trim();
      }
      customModal.showModal();
    });
  }

  if (closeModalBtn && customModal) {
    closeModalBtn.addEventListener('click', () => customModal.close());
    customModal.addEventListener('click', (e) => {
      if (e.target === customModal) customModal.close();
    });
  }

  const copyBriefBtn = document.getElementById('copy-custom-brief');
  const copyBriefFeedback = document.getElementById('copy-brief-feedback');
  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', async () => {
      const d = getDict();
      const isVi = currentLang === 'vi';
      const pieceInfo = (d && d.custom && d.custom.pieces && d.custom.pieces[activeCustomPiece]) || {};
      const pieceTitle = pieceInfo.name || activeCustomPiece;
      const activeSwatch = document.querySelector('.swatch-btn.is-active');
      const finishKey = (activeSwatch && activeSwatch.dataset.finish) || 'cream';
      const finishLabels = isVi
        ? { cream: 'Gỗ kem ấm', midnight: 'Xanh đêm', oak: 'Gỗ sồi ấm' }
        : { cream: 'Warm Cream Wood', midnight: 'Midnight Blue', oak: 'Cottage Oak' };
      const finishText = finishLabels[finishKey] || finishKey;
      const plaqueText = (customNameInput && customNameInput.value.trim()) || (isVi ? '(chưa nhập)' : '(none)');

      const briefText = isVi
        ? `Chào Giang, mình muốn đặt làm riêng tại Peachy By Giang:\n- Tác phẩm: ${pieceTitle}\n- Màu nền bảng gỗ: ${finishText}\n- Tên khắc ánh vàng: ${plaqueText}`
        : `Hi Giang, I'd love to request a personalized piece from Peachy By Giang:\n- Piece: ${pieceTitle}\n- Backplate finish: ${finishText}\n- Engraved gold name: ${plaqueText}`;

      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(briefText);
          copied = true;
        }
      } catch (_) {}

      if (!copied) {
        try {
          const ta = document.createElement('textarea');
          ta.value = briefText;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          copied = true;
        } catch (_) {}
      }

      if (copyBriefFeedback) {
        copyBriefFeedback.textContent = (d && d.custom && d.custom.copyBriefSuccess)
          || (isVi
            ? 'Đã sao chép! Dán trực tiếp vào tin nhắn Etsy hoặc Instagram cho Giang nhé.'
            : 'Copied! Paste into Etsy or Instagram DM for Giang.');
        clearTimeout(copyBriefBtn._fbTimer);
        copyBriefBtn._fbTimer = setTimeout(() => {
          copyBriefFeedback.textContent = '';
        }, 4200);
      }
    });
  }

  async function submitStudioInquiry(payload) {
    const record = {
      id: `inq_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      source: payload.source === 'custom' ? 'custom' : 'contact',
      name: String(payload.name || '').trim(),
      email: String(payload.email || '').trim(),
      topic: String(payload.topic || '').trim(),
      piece: String(payload.piece || '').trim(),
      finish: String(payload.finish || '').trim(),
      plaqueName: String(payload.plaqueName || '').trim(),
      message: String(payload.message || '').trim(),
      replied: false,
      createdAt: new Date().toISOString(),
    };

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
      });
      const json = await res.json().catch(() => null);
      if (res.ok) return { ok: true, emailed: Boolean(json && json.emailed) };
      if (res.status >= 400 && res.status < 500) {
        return { ok: false, error: (json && json.error) || 'Vui lòng kiểm tra lại thông tin.' };
      }
    } catch (_) {}

    // Local preview fallback (when /api/inquiries is not running on static localhost)
    try {
      const raw = localStorage.getItem('peachy-local-inquiries');
      const list = raw ? JSON.parse(raw) : [];
      const next = Array.isArray(list) ? list : [];
      next.unshift(record);
      localStorage.setItem('peachy-local-inquiries', JSON.stringify(next.slice(0, 200)));
    } catch (_) {}
    return { ok: true, localFallback: true };
  }

  const inquirySuccessModal = document.getElementById('inquiry-success-modal');
  const closeInquiryModalBtn = document.getElementById('close-inquiry-modal');
  const inquirySuccessOkBtn = document.getElementById('inquiry-success-ok');
  const inquirySuccessKicker = document.getElementById('inquiry-success-kicker');
  const inquirySuccessTitle = document.getElementById('inquiry-success-title');
  const inquirySuccessBody = document.getElementById('inquiry-success-body');
  const inquiryReceiptEmailLabel = document.getElementById('inquiry-receipt-email-label');
  const inquiryReceiptEmail = document.getElementById('inquiry-receipt-email');
  const inquiryReceiptSummaryRow = document.getElementById('inquiry-receipt-summary-row');
  const inquiryReceiptSummaryLabel = document.getElementById('inquiry-receipt-summary-label');
  const inquiryReceiptSummary = document.getElementById('inquiry-receipt-summary');
  const inquiryReceiptEtaLabel = document.getElementById('inquiry-receipt-eta-label');
  const inquiryReceiptEta = document.getElementById('inquiry-receipt-eta');
  const inquirySuccessOkLabel = document.getElementById('inquiry-success-ok-label');
  let inquiryLastFocusEl = null;

  function openInquirySuccessModal({ source, name, email, summary }) {
    if (!inquirySuccessModal) return;
    const d = getDict();
    const sm = d && d.contact && d.contact.successModal;
    const isCustom = source === 'custom';
    const cleanName = (name || '').trim();
    const cleanEmail = (email || '').trim();
    const cleanSummary = (summary || '').trim();

    if (inquirySuccessKicker) {
      inquirySuccessKicker.textContent = sm
        ? (isCustom ? sm.kickerCustom : sm.kickerContact)
        : (isCustom ? 'COMMISSION RECEIVED · PEACHY STUDIO' : 'MESSAGE DELIVERED · PEACHY STUDIO');
    }
    if (inquirySuccessTitle) {
      inquirySuccessTitle.textContent = sm && typeof sm.title === 'function'
        ? sm.title(cleanName)
        : (cleanName ? `Thank you, ${cleanName}!` : 'Thank you!');
    }
    if (inquirySuccessBody) {
      inquirySuccessBody.textContent = sm
        ? (isCustom ? sm.bodyCustom : sm.bodyContact)
        : 'Your message has been safely delivered to Giang’s studio inbox. Every note is read personally.';
    }
    if (inquiryReceiptEmailLabel) {
      inquiryReceiptEmailLabel.textContent = sm ? sm.labelEmail : 'REPLY TO';
    }
    if (inquiryReceiptEmail) {
      inquiryReceiptEmail.textContent = cleanEmail || '—';
    }
    if (inquiryReceiptSummaryLabel) {
      inquiryReceiptSummaryLabel.textContent = sm ? sm.labelSummary : 'DETAILS';
    }
    if (inquiryReceiptSummary && inquiryReceiptSummaryRow) {
      inquiryReceiptSummary.textContent = cleanSummary;
      inquiryReceiptSummaryRow.classList.toggle('is-hidden', !cleanSummary);
    }
    if (inquiryReceiptEtaLabel) {
      inquiryReceiptEtaLabel.textContent = sm ? sm.labelEta : 'EXPECTED REPLY';
    }
    if (inquiryReceiptEta) {
      inquiryReceiptEta.textContent = sm
        ? (isCustom ? sm.etaCustom : sm.etaContact)
        : (isCustom ? 'Within 24–48 hours' : 'Within 24 hours');
    }
    if (inquirySuccessOkLabel) {
      inquirySuccessOkLabel.textContent = sm ? sm.okBtn : 'Got it, Back to Studio';
    }

    inquiryLastFocusEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    inquirySuccessModal.classList.add('is-open');
    inquirySuccessModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (inquirySuccessOkBtn) {
      setTimeout(() => inquirySuccessOkBtn.focus(), 60);
    }
  }

  function closeInquirySuccessModal() {
    if (!inquirySuccessModal || !inquirySuccessModal.classList.contains('is-open')) return;
    inquirySuccessModal.classList.remove('is-open');
    inquirySuccessModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (inquiryLastFocusEl && typeof inquiryLastFocusEl.focus === 'function') {
      inquiryLastFocusEl.focus();
    }
    inquiryLastFocusEl = null;
  }

  if (closeInquiryModalBtn) closeInquiryModalBtn.addEventListener('click', closeInquirySuccessModal);
  if (inquirySuccessOkBtn) inquirySuccessOkBtn.addEventListener('click', closeInquirySuccessModal);
  if (inquirySuccessModal) {
    inquirySuccessModal.addEventListener('click', (e) => {
      if (e.target === inquirySuccessModal) closeInquirySuccessModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && inquirySuccessModal.classList.contains('is-open')) {
        closeInquirySuccessModal();
      }
    });
  }

  const customInquiryForm = document.getElementById('custom-inquiry-form');
  const customFeedback = document.getElementById('custom-feedback');
  if (customInquiryForm) {
    customInquiryForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const d = getDict();
      const activeSwatch = document.querySelector('.swatch-btn.is-active');
      const finishKey = (activeSwatch && activeSwatch.dataset.finish) || 'cream';
      const inqNameEl = document.getElementById('inq-name');
      const inqEmailEl = document.getElementById('inq-email');
      const inqIdeaEl = document.getElementById('inq-idea');
      const submitBtn = document.getElementById('custom-submit-btn') || customInquiryForm.querySelector('button[type="submit"]');
      const submitLabel = document.getElementById('custom-submit-label');
      const senderName = (inqNameEl && inqNameEl.value.trim()) || '';
      const senderEmail = (inqEmailEl && inqEmailEl.value.trim()) || '';
      const plaqueVal = (inqPlaque && inqPlaque.value.trim()) || '';
      const defaultSubmitText = (d && d.custom && d.custom.submitBtn) || 'Send Inquiry to Studio ✦';

      if (customFeedback) {
        customFeedback.textContent = '';
        customFeedback.classList.remove('is-error');
      }
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.classList.add('is-sending');
        submitBtn.setAttribute('aria-busy', 'true');
      }
      if (submitLabel && d && d.custom && d.custom.sendingBtn) {
        submitLabel.textContent = d.custom.sendingBtn;
      }
      customInquiryForm.classList.add('is-submitting');

      let submitRes = null;
      try {
        submitRes = await submitStudioInquiry({
          source: 'custom',
          name: senderName,
          email: senderEmail,
          piece: activeCustomPiece,
          finish: finishKey,
          plaqueName: plaqueVal,
          message: inqIdeaEl ? inqIdeaEl.value : '',
        });
      } finally {
        customInquiryForm.classList.remove('is-submitting');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.classList.remove('is-sending');
          submitBtn.removeAttribute('aria-busy');
        }
        if (submitLabel) {
          submitLabel.textContent = defaultSubmitText;
        }
      }

      if (!submitRes || !submitRes.ok) {
        if (customFeedback) {
          customFeedback.classList.add('is-error');
          customFeedback.textContent = (submitRes && submitRes.error) || 'Could not send request. Please check your email and try again.';
        }
        return;
      }

      const pieceObj = d && d.custom && d.custom.pieces && d.custom.pieces[activeCustomPiece];
      const pieceLabel = (pieceObj && (pieceObj.name || pieceObj.short)) || activeCustomPiece || '';
      const summaryParts = [];
      if (pieceLabel) summaryParts.push(pieceLabel);
      if (plaqueVal) summaryParts.push(`“${plaqueVal}”`);

      customInquiryForm.reset();
      if (customModal && customModal.open) customModal.close();
      openInquirySuccessModal({
        source: 'custom',
        name: senderName,
        email: senderEmail,
        summary: summaryParts.join(' · '),
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Upcoming Story Video (Full 9:16, Play Once on Scroll with Sound, Tap to Replay)
     ------------------------------------------------------------------------ */
  const dragonVideoBox = document.getElementById('dragon-video-box');
  const dragonVideo = document.getElementById('dragon-video');
  const dragonSoundBtn = document.getElementById('dragon-sound-btn');
  const dragonSoundIcon = document.getElementById('dragon-sound-icon');
  const dragonSoundPrompt = document.getElementById('dragon-sound-prompt');
  const dragonReplayOverlay = document.getElementById('dragon-replay-overlay');
  const dragonReplayBtn = document.getElementById('dragon-replay-btn');

  if (dragonVideo && dragonVideoBox) {
    let hasFinishedOnce = false;
    let isCurrentlyVisible = false;

    function syncSoundUI() {
      const isMuted = dragonVideo.muted;
      if (dragonSoundIcon) dragonSoundIcon.textContent = isMuted ? '🔇' : '🔊';
      if (dragonSoundBtn) dragonSoundBtn.setAttribute('aria-pressed', String(!isMuted));
      if (dragonSoundPrompt) {
        const showPrompt = isMuted && !dragonVideo.paused && !hasFinishedOnce;
        dragonSoundPrompt.classList.toggle('is-hidden', !showPrompt);
      }
    }

    async function playWithSoundPreferred() {
      if (dragonReplayOverlay) dragonReplayOverlay.classList.add('is-hidden');
      try {
        dragonVideo.muted = false;
        await dragonVideo.play();
      } catch (_) {
        // Browser blocked unmuted autoplay because user hasn't interacted yet -> play muted + show tap-for-sound pill
        try {
          dragonVideo.muted = true;
          await dragonVideo.play();
        } catch (_) {}
      }
      syncSoundUI();
    }

    function replayFromStart() {
      hasFinishedOnce = false;
      dragonVideo.currentTime = 0;
      dragonVideo.muted = false;
      if (dragonReplayOverlay) dragonReplayOverlay.classList.add('is-hidden');
      dragonVideo.play().catch(() => {});
      syncSoundUI();
    }

    dragonVideo.addEventListener('ended', () => {
      hasFinishedOnce = true;
      if (dragonSoundPrompt) dragonSoundPrompt.classList.add('is-hidden');
      if (dragonReplayOverlay) dragonReplayOverlay.classList.remove('is-hidden');
    });

    dragonVideo.addEventListener('volumechange', syncSoundUI);

    if (dragonSoundBtn) {
      dragonSoundBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dragonVideo.muted = !dragonVideo.muted;
        if (dragonVideo.paused && !hasFinishedOnce) {
          dragonVideo.play().catch(() => {});
        }
        syncSoundUI();
      });
    }

    if (dragonSoundPrompt) {
      dragonSoundPrompt.addEventListener('click', (e) => {
        e.stopPropagation();
        dragonVideo.muted = false;
        if (dragonVideo.paused) dragonVideo.play().catch(() => {});
        syncSoundUI();
      });
    }

    if (dragonReplayBtn) {
      dragonReplayBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        replayFromStart();
      });
    }

    dragonVideoBox.addEventListener('click', () => {
      if (hasFinishedOnce || dragonVideo.ended) {
        replayFromStart();
      } else if (dragonVideo.muted) {
        dragonVideo.muted = false;
        if (dragonVideo.paused) dragonVideo.play().catch(() => {});
        syncSoundUI();
      } else if (dragonVideo.paused) {
        dragonVideo.play().catch(() => {});
      } else {
        dragonVideo.pause();
      }
    });

    if ('IntersectionObserver' in window) {
      const vidObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isCurrentlyVisible = entry.isIntersecting;
            if (isCurrentlyVisible) {
              if (!hasFinishedOnce && dragonVideo.paused) {
                playWithSoundPreferred();
              }
            } else if (!dragonVideo.paused) {
              dragonVideo.pause();
            }
          });
        },
        { threshold: 0.45 }
      );
      vidObserver.observe(dragonVideoBox);
    }
  }

  const contactForm = document.getElementById('contact-form');
  const contactName = document.getElementById('contact-name');
  const contactEmail = document.getElementById('contact-email');
  const contactTopic = document.getElementById('contact-topic');
  const contactMessage = document.getElementById('contact-message');
  const contactFeedback = document.getElementById('contact-feedback');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const d = getDict();
      const sender = (contactName && contactName.value.trim()) || '';
      const senderEmail = (contactEmail && contactEmail.value.trim()) || '';
      const topicVal = contactTopic ? contactTopic.value : '';
      const topicOption = contactTopic && contactTopic.options && contactTopic.selectedIndex >= 0
        ? contactTopic.options[contactTopic.selectedIndex]
        : null;
      const topicText = (topicOption && topicOption.textContent && topicOption.textContent.trim()) || topicVal;
      const submitBtn = document.getElementById('contact-submit-btn') || contactForm.querySelector('button[type="submit"]');
      const submitLabel = document.getElementById('contact-submit-label');
      const defaultSubmitText = (d && d.contact && d.contact.submitBtn) || 'Send Message';

      if (contactFeedback) {
        contactFeedback.textContent = '';
        contactFeedback.classList.remove('is-error');
      }
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.classList.add('is-sending');
        submitBtn.setAttribute('aria-busy', 'true');
      }
      if (submitLabel && d && d.contact && d.contact.sendingBtn) {
        submitLabel.textContent = d.contact.sendingBtn;
      }
      contactForm.classList.add('is-submitting');

      let submitRes = null;
      try {
        submitRes = await submitStudioInquiry({
          source: 'contact',
          name: sender || 'friend',
          email: senderEmail,
          topic: topicVal,
          message: contactMessage ? contactMessage.value : '',
        });
      } finally {
        contactForm.classList.remove('is-submitting');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.classList.remove('is-sending');
          submitBtn.removeAttribute('aria-busy');
        }
        if (submitLabel) {
          submitLabel.textContent = defaultSubmitText;
        }
      }

      if (!submitRes || !submitRes.ok) {
        if (contactFeedback) {
          contactFeedback.classList.add('is-error');
          contactFeedback.textContent = (submitRes && submitRes.error) || 'Could not send message. Please check your email and try again.';
        }
        return;
      }

      contactForm.reset();
      openInquirySuccessModal({
        source: 'contact',
        name: sender,
        email: senderEmail,
        summary: topicText,
      });
    });
  }

  /* ------------------------------------------------------------------------
     7B. Tiny Studio Corner 3-Photo Slideshow (Arrows, Thumbs & Touch Swipe)
     ------------------------------------------------------------------------ */
  const STUDIO_PHOTOS = [
    {
      src: './assets/studio-02.webp',
      alt: 'Sunlit window corner of Peachy Tiny Studio with paint jars and graduation bear',
      caption: 'The sunlit window corner — paint jars, daydreams, and morning skies.',
    },
    {
      src: './assets/studio-03.webp',
      alt: 'Golden hour sunlight across Giang’s clay crafting desk with tiny sunflowers and books',
      caption: 'Golden hour on the crafting desk — tiny clay sunflowers, books, and quiet focus.',
    },
    {
      src: './assets/studio-01.webp',
      alt: 'Blue sky and clouds seen from Peachy Tiny Studio desk window',
      caption: 'Looking up between sculpting hours — a calm breath under blue clouds.',
    },
  ];

  const studioStage = document.getElementById('studio-stage');
  const studioImg = document.getElementById('studio-slide-img');
  const studioCrossfadeImg = document.getElementById('studio-crossfade-img');
  const studioCounter = document.getElementById('studio-counter');
  const studioCaptionText = document.getElementById('studio-caption-text');
  const studioPrevBtn = document.getElementById('studio-prev');
  const studioNextBtn = document.getElementById('studio-next');
  const studioThumbs = document.querySelectorAll('.studio-thumb');
  let activeStudioIndex = 0;
  const studioSeqObj = { val: 0 };

  function showStudioPhoto(idx) {
    activeStudioIndex = (idx + STUDIO_PHOTOS.length) % STUDIO_PHOTOS.length;
    const item = STUDIO_PHOTOS[activeStudioIndex];
    if (!item || !studioImg) return;

    crossfadeDualImage({
      mainImgEl: studioImg,
      bufferImgEl: studioCrossfadeImg,
      stageEl: studioStage,
      nextSrc: item.src,
      nextAlt: item.alt || 'Peachy Tiny Studio corner',
      seqObj: studioSeqObj,
      fallbackSrc: './assets/studio-02.webp',
    });

    const d = getDict();
    const isVi = currentLang === 'vi';
    const cmsCaption = item._fromCms ? (isVi ? (item.captionVi || item.captionEn) : (item.captionEn || item.captionVi)) : '';
    const locCaption = cmsCaption || (d && d.studio && d.studio.photos[activeStudioIndex] ? d.studio.photos[activeStudioIndex].caption : item.caption);
    if (studioCounter) studioCounter.textContent = `0${activeStudioIndex + 1} / 0${STUDIO_PHOTOS.length}`;
    if (studioCaptionText) studioCaptionText.textContent = locCaption;

    studioThumbs.forEach((btn, i) => {
      const active = i === activeStudioIndex;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  if (studioPrevBtn) studioPrevBtn.addEventListener('click', () => showStudioPhoto(activeStudioIndex - 1));
  if (studioNextBtn) studioNextBtn.addEventListener('click', () => showStudioPhoto(activeStudioIndex + 1));
  studioThumbs.forEach((btn) => {
    btn.addEventListener('click', () => showStudioPhoto(Number(btn.dataset.studio)));
  });

  // Touch swipe support on mobile
  if (studioStage) {
    let touchStartX = 0;
    studioStage.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    studioStage.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) {
        showStudioPhoto(activeStudioIndex + (dx < 0 ? 1 : -1));
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     8. Bilingual EN ↔ VI Engine
     ------------------------------------------------------------------------ */
  let manifestoTrigger = null;

  function refreshManifestoScrollReveal() {
    if (manifestoTrigger) {
      manifestoTrigger.kill();
      manifestoTrigger = null;
    }
    const manifestoWords = document.querySelectorAll('#manifesto-text .manifesto-word');
    const previewReduced = root.getAttribute('data-preview-reduced-motion') === '1';
    if (prefersReducedMotion || previewReduced || typeof window.gsap === 'undefined') {
      manifestoWords.forEach((el) => { el.style.opacity = '1'; });
      return;
    }
    if (manifestoWords.length) {
      const tween = gsap.to(manifestoWords, {
        opacity: 1,
        stagger: Math.min(0.08, 2.2 / Math.max(1, manifestoWords.length)),
        ease: 'none',
        scrollTrigger: {
          trigger: '.manifesto-section',
          start: 'top 80%',
          end: 'center 36%',
          scrub: 0.6,
        },
      });
      manifestoTrigger = tween.scrollTrigger;
    }
  }

  window.__refreshManifestoScrollReveal = refreshManifestoScrollReveal;

  function setupManifestoReveal() {
    const manifestoEl = document.getElementById('manifesto-text');
    if (!manifestoEl) return;
    if (!manifestoEl.querySelector('.manifesto-word')) {
      const raw = manifestoEl.textContent.trim();
      const words = raw.split(/\s+/).filter(Boolean);
      manifestoEl.textContent = '';
      const frag = document.createDocumentFragment();
      words.forEach((w, idx) => {
        if (idx > 0) frag.appendChild(document.createTextNode(' '));
        const sp = document.createElement('span');
        sp.className = 'manifesto-word';
        sp.textContent = w;
        frag.appendChild(sp);
      });
      manifestoEl.appendChild(frag);
    }
    refreshManifestoScrollReveal();
  }

  function setText(sel, text) {
    const el = document.querySelector(sel);
    if (el && typeof text === 'string') el.textContent = text;
  }

  function setHtml(sel, html) {
    const el = document.querySelector(sel);
    if (el && typeof html === 'string') el.innerHTML = html;
  }

  function applyLanguage(lang, persist = true) {
    currentLang = lang === 'vi' ? 'vi' : 'en';
    const d = getDict();
    if (!d) return;

    root.setAttribute('lang', currentLang);
    document.title = d.pageTitle;
    if (persist) {
      try {
        localStorage.setItem('peachy-lang', currentLang);
      } catch (_) {}
    }

    // Language toggle buttons state
    document.querySelectorAll('[data-lang-opt]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.langOpt === currentLang);
    });
    const mobileLangBtn = document.getElementById('mobile-lang-toggle');
    if (mobileLangBtn) {
      mobileLangBtn.textContent = currentLang === 'en' ? 'VI' : 'EN';
    }

    // Header & Drawer Nav
    const navLinks = document.querySelectorAll('.pill-nav .nav-link');
    const navKeys = ['creations', 'craft', 'custom', 'story', 'journal'];
    navLinks.forEach((el, i) => {
      if (d.nav[navKeys[i]]) el.textContent = d.nav[navKeys[i]];
    });
    const headerEtsySpan = document.querySelector('#header-etsy-btn span:first-child');
    if (headerEtsySpan) headerEtsySpan.textContent = d.nav.visitEtsy;

    const drawerLinks = document.querySelectorAll('#mobile-drawer .drawer-link');
    const drawerKeys = ['creations', 'craft', 'drawerCustom', 'drawerDragon', 'drawerGiang', 'drawerJournal'];
    drawerLinks.forEach((el, i) => {
      if (d.nav[drawerKeys[i]]) el.textContent = d.nav[drawerKeys[i]];
    });

    // Sync theme labels to new language
    applyTheme(root.getAttribute('data-theme') || 'day', persist);

    // Hero, Manifesto + Marquee (managed by PeachyContentStudio when loaded so custom overrides are never clobbered)
    const scrollCueSpan = document.querySelector('.scroll-cue span:first-child');
    if (scrollCueSpan) scrollCueSpan.textContent = d.hero.scrollCue;

    if (!window.PeachyContentStudio) {
      const heroEyebrowText = document.querySelector('.hero-eyebrow span:last-child');
      if (heroEyebrowText) heroEyebrowText.textContent = d.hero.eyebrow;
      setHtml('.hero-title', d.hero.titleHtml);
      setText('.hero-subtitle', d.hero.subtitle);
      const heroExploreSpan = document.querySelector('.hero-cta-row a span:first-child');
      if (heroExploreSpan) heroExploreSpan.textContent = d.hero.ctaExplore;

      setText('#manifesto .section-kicker', d.manifesto.kicker);
      setText('#manifesto-text', d.manifesto.text);
      setupManifestoReveal();
      document.querySelectorAll('.marquee-group').forEach((group) => {
        group.innerHTML = d.manifesto.marquee.map((item) => `<span>${item}</span>`).join('');
      });
    }

    // Creations
    setText('#creations .section-kicker', d.creations.kicker);
    setHtml('#creations .section-title', d.creations.titleHtml);
    const tabShrine = document.querySelector('.piece-tab[data-piece="shrine"]');
    if (tabShrine) tabShrine.innerHTML = `<span class="mono">01</span> <span class="piece-tab-label">${d.creations.tabShrine}</span>`;
    const tabCottage = document.querySelector('.piece-tab[data-piece="cottage"]');
    if (tabCottage) tabCottage.innerHTML = `<span class="mono">02</span> <span class="piece-tab-label">${d.creations.tabCottage}</span>`;
    const statusBadge = document.querySelector('#creations .status-badge');
    if (statusBadge) statusBadge.innerHTML = `<span class="pulse-dot"></span> ${d.creations.available}`;
    const adoptSpan = document.querySelector('#piece-etsy-btn span:first-child');
    if (adoptSpan) adoptSpan.textContent = d.creations.adoptBtn;
    const customCtaSpan = document.querySelector('.info-cta-stack .btn-outline span');
    if (customCtaSpan) customCtaSpan.textContent = d.creations.customBtn;
    setText('#creations .shipping-note', d.creations.shippingNote);
    if (d.creations.videoBadge) setText('#gallery-video-badge', d.creations.videoBadge);
    if (d.creations.videoReplay) setText('#gallery-video-replay-text', d.creations.videoReplay);
    renderGallery(activePieceKey, activeAngleIndex, { preserveVideo: true });

    // Craft Carousel & Popup
    setText('#craft .section-kicker', d.craft.kicker);
    setHtml('#craft .section-title', d.craft.titleHtml);
    setText('#craft .section-lead', d.craft.lead);
    setText('.craft-swipe-hint', d.craft.swipeHint);
    setText('#craft-modal-prev', d.craft.modalPrev);
    setText('#craft-modal-next', d.craft.modalNext);
    craftSlides.forEach((slide, i) => {
      const st = d.craft.steps[i];
      if (!st) return;
      const badge = slide.querySelector('.slide-step-badge');
      const zoom = slide.querySelector('.slide-zoom-pill');
      const title = slide.querySelector('.craft-slide-title');
      const teaser = slide.querySelector('.craft-slide-teaser');
      const chipsWrap = slide.querySelector('.craft-chips');
      if (badge) badge.textContent = st.badge;
      if (zoom) zoom.textContent = d.craft.viewDetail;
      if (title) title.textContent = st.title;
      if (teaser) teaser.textContent = st.teaser;
      if (chipsWrap) chipsWrap.innerHTML = st.chips.slice(0, 2).map((c) => `<span>${c}</span>`).join('');
    });
    if (craftModal && craftModal.classList.contains('is-open')) {
      renderCraftModal(activeCraftIndex);
    }

    // Custom Plaque Studio & Modal
    setText('#custom .section-kicker', d.custom.kicker);
    setText('.custom-free-tag', d.custom.editionTag);
    setHtml('#custom .section-title', d.custom.titleHtml);
    setText('.custom-desc', d.custom.desc);
    setText('.plaque-pill', d.custom.realPill);
    const liveInd = document.querySelector('.live-indicator');
    if (liveInd) liveInd.innerHTML = `<span class="pulse-dot"></span> ${d.custom.livePreview}`;
    setText('.plaque-arch-sub', d.custom.backplateSub);
    setText('#custom-picker-label', d.custom.pickerLabel);
    if (d.custom.pieces) {
      document.querySelectorAll('[data-picker-text]').forEach((el) => {
        const k = el.dataset.pickerText;
        if (k && d.custom.pieces[k]) el.textContent = d.custom.pieces[k].short || d.custom.pieces[k].name;
      });
    }
    selectCustomPiece(activeCustomPiece, false);
    setText('.input-label-row label', d.custom.inputLabel);
    if (customNameInput) {
      customNameInput.placeholder = d.custom.inputPlaceholder;
      if (!customNameInput.value.trim() && plaqueLiveText) {
        plaqueLiveText.textContent = d.custom.fallbackName;
      }
    }
    const reqSpan = document.querySelector('#open-custom-modal span:first-child');
    if (reqSpan) reqSpan.textContent = d.custom.ctaRequest;
    const copyBriefSpan = document.getElementById('copy-custom-brief-text');
    if (copyBriefSpan && d.custom.copyBriefBtn) copyBriefSpan.textContent = d.custom.copyBriefBtn;
    const msgEtsySpan = document.querySelector('.custom-cta-row a.btn-outline span:first-child');
    if (msgEtsySpan) msgEtsySpan.textContent = d.custom.ctaEtsy;
    const perksWrap = document.querySelector('.custom-perks');
    if (perksWrap) perksWrap.innerHTML = d.custom.perks.map((p) => `<span>${p}</span>`).join('');

    setText('#custom-modal .section-kicker', d.custom.modalKicker);
    setHtml('#modal-title', d.custom.modalTitleHtml);
    setText('label[for="inq-name"]', d.custom.labelName);
    const inqName = document.getElementById('inq-name');
    if (inqName) inqName.placeholder = d.custom.placeholderName;
    setText('label[for="inq-email"]', d.custom.labelEmail);
    setText('label[for="inq-plaque"]', d.custom.labelPlaque);
    setText('label[for="inq-idea"]', d.custom.labelIdea);
    const inqIdea = document.getElementById('inq-idea');
    if (inqIdea) inqIdea.placeholder = d.custom.placeholderIdea;
    setText('#custom-submit-label', d.custom.submitBtn);

    // Meet Giang
    setText('#story .section-kicker', d.maker.kicker);
    setText('.maker-tag', d.maker.tag);
    setHtml('#story .section-title', d.maker.titleHtml);
    setText('.maker-quote', d.maker.quote);
    setText('.maker-sign', d.maker.sign);

    // Tiny Studio Corner (text managed by PeachyContentStudio when loaded; photos always synced here)
    if (!window.PeachyContentStudio) {
      setText('#studio .section-kicker', d.studio.kicker);
      setHtml('#studio .section-title', d.studio.titleHtml);
      setText('.studio-tagline', d.studio.tagline);
      setText('.studio-origin', d.studio.origin);
      const storyCopy = document.querySelector('.studio-story-copy');
      if (storyCopy) {
        storyCopy.innerHTML = d.studio.paragraphs.map((p) => `<p>${p}</p>`).join('');
      }
    }
    studioThumbs.forEach((btn, i) => {
      const span = btn.querySelector('span');
      if (span && d.studio.photos[i]) span.textContent = d.studio.photos[i].thumb;
    });
    if (studioCaptionText && d.studio.photos[activeStudioIndex]) {
      studioCaptionText.textContent = d.studio.photos[activeStudioIndex].caption;
    }

    // Waitlist / Upcoming Story
    setText('#waitlist .section-kicker', d.waitlist.kicker);
    setText('#waitlist .media-badge-inline', d.waitlist.badge);
    setHtml('#waitlist .section-title', d.waitlist.titleHtml);
    setText('.waitlist-desc', d.waitlist.desc);
    setText('#waitlist-follow-label', d.waitlist.followBtn);
    if (d.waitlist.replayBtn) setText('#dragon-replay-label', d.waitlist.replayBtn);
    if (d.waitlist.tapSound) setText('#dragon-sound-prompt-text', d.waitlist.tapSound);

    // FAQ
    setText('#faq .section-kicker', d.faq.kicker);
    setHtml('.faq-heading', d.faq.titleHtml);
    const faqItems = document.querySelectorAll('#faq-list .faq-item');
    faqItems.forEach((item, i) => {
      const qa = d.faq.items[i];
      if (!qa) return;
      const qSpan = item.querySelector('summary span:first-child');
      const aEl = item.querySelector('p');
      if (qSpan) qSpan.textContent = qa.q;
      if (aEl) aEl.textContent = qa.a;
    });

    // Contact Studio
    if (d.contact) {
      setText('#contact-kicker', d.contact.kicker);
      setHtml('#contact-title', d.contact.titleHtml);
      setText('#contact-lead', d.contact.lead);
      setText('#contact-meta-loc', d.contact.metaLoc);
      setText('#contact-meta-reply', d.contact.metaReply);
      if (d.contact.metaEmailPrefix) setText('#contact-meta-email-prefix', d.contact.metaEmailPrefix);
      setText('#contact-label-name', d.contact.labelName);
      if (contactName) contactName.placeholder = d.contact.placeholderName;
      setText('#contact-label-email', d.contact.labelEmail);
      setText('#contact-label-topic', d.contact.labelTopic);
      setText('#opt-custom', d.contact.topics.custom);
      setText('#opt-shipping', d.contact.topics.shipping);
      setText('#opt-gift', d.contact.topics.gift);
      setText('#opt-other', d.contact.topics.other);
      setText('#contact-label-msg', d.contact.labelMsg);
      const contactMsg = document.getElementById('contact-message');
      if (contactMsg) contactMsg.placeholder = d.contact.placeholderMsg;
      setText('#contact-submit-label', d.contact.submitBtn);
    }

    // Floating Quick-Chat Labels
    if (d.fab) {
      setText('#fab-opt-etsy', d.fab.etsy);
      setText('#fab-opt-ig', d.fab.ig);
      if (d.fab.email) setText('#fab-opt-email', d.fab.email);
      setText('#fab-opt-contact', d.fab.contact);
      if (fabTopBtn) fabTopBtn.title = d.fab.backTop;
    }

    if (typeof window.__updateMusicI18n === 'function') {
      window.__updateMusicI18n();
    }

    // Footer
    setText('.footer-note', d.footer.note);

    // Studio Journal
    if (d.journal) {
      setText('#journal-kicker', d.journal.kicker);
      setHtml('#journal-title', d.journal.titleHtml);
      setText('#jf-all', d.journal.filterAll);
      setText('#jf-image', d.journal.filterImage);
      setText('#jf-video', d.journal.filterVideo);
      setText('#journal-more-btn', d.journal.loadMore);
      if (typeof window.__renderJournalGrid === 'function') {
        window.__renderJournalGrid();
      }
    }

    if (typeof window.__applyCmsContent === 'function') {
      window.__applyCmsContent(false);
    }

    if (window.PeachyChristmas && window.PeachyChristmas.mounted) {
      window.PeachyChristmas.applyChristmasCopy({ lightingOnly: true });
    }
    if (window.PeachyTet && window.PeachyTet.mounted) {
      window.PeachyTet.applyTetCopy({ lightingOnly: true });
    }
    if (window.PeachySummer && window.PeachySummer.mounted) {
      window.PeachySummer.applySummerCopy({ lightingOnly: true });
    }
    if (window.PeachyAutumn && window.PeachyAutumn.mounted) {
      window.PeachyAutumn.applyAutumnCopy({ lightingOnly: true });
    }
    if (window.PeachyContentStudio && typeof window.PeachyContentStudio.applyToDocument === 'function') {
      window.PeachyContentStudio.applyToDocument();
    }

    if (typeof window.ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh();
    }
  }

  window.__setPeachyLang = (lang, persist = false) => applyLanguage(lang, persist);

  function toggleLanguage() {
    applyLanguage(currentLang === 'en' ? 'vi' : 'en');
  }

  const headerLangToggle = document.getElementById('header-lang-toggle');
  const mobileLangToggle = document.getElementById('mobile-lang-toggle');
  if (headerLangToggle) headerLangToggle.addEventListener('click', toggleLanguage);
  if (mobileLangToggle) mobileLangToggle.addEventListener('click', toggleLanguage);

  /* ------------------------------------------------------------------------
     9. Chapter Scroll Choreography (Clip-Mask Headings, Iris Curtains & Cards)
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const groups = [
      { sel: '#creations .section-title, #craft .section-title, #custom .section-title, #story .section-title, #studio .section-title, #waitlist .section-title, #faq .section-title, #contact .section-title, #journal .section-title', cls: 'reveal-mask', step: 0 },
      { sel: '#creations .gallery-stage-wrap, #custom .plaque-real, #studio .studio-stage-wrap, #waitlist .waitlist-media', cls: 'reveal-curtain', step: 80 },
      { sel: '#creations .section-kicker, #creations .piece-tabs, #creations .gallery-info-col', cls: 'reveal-item', step: 90 },
      { sel: '#craft .craft-intro .section-kicker, #craft .craft-intro .section-lead, #craft .craft-nav-arrows', cls: 'reveal-item', step: 80 },
      { sel: '#craft-carousel .craft-slide', cls: 'reveal-item', step: 85 },
      { sel: '#custom .plaque-live-wrap, #custom .custom-form-col', cls: 'reveal-item', step: 110 },
      { sel: '#story .maker-portrait-wrap, #story .maker-copy > *:not(.section-title)', cls: 'reveal-item', step: 85 },
      { sel: '#studio .studio-info-col > *:not(.section-title)', cls: 'reveal-item', step: 85 },
      { sel: '#waitlist .waitlist-content > *:not(.section-title)', cls: 'reveal-item', step: 85 },
      { sel: '#faq .faq-header > *:not(.section-title), #faq .faq-item', cls: 'reveal-item', step: 75 },
      { sel: '#contact .contact-info-col > *:not(.section-title), #contact .contact-form', cls: 'reveal-item', step: 85 },
    ];

    const allTargets = [];
    groups.forEach(({ sel, cls, step }) => {
      const nodes = document.querySelectorAll(sel);
      nodes.forEach((node, idx) => {
        if (node.classList.contains('reveal-item') || node.classList.contains('reveal-mask') || node.classList.contains('reveal-curtain')) {
          return;
        }
        node.classList.add(cls);
        if (step > 0) {
          node.style.setProperty('--reveal-delay', `${idx * step}ms`);
        }
        allTargets.push(node);
      });
    });

    const settleTarget = (el) => {
      const delayMs = parseFloat(el.style.getPropertyValue('--reveal-delay')) || 0;
      setTimeout(() => el.classList.add('is-settled'), delayMs + 980);
    };

    if (!('IntersectionObserver' in window)) {
      allTargets.forEach((el) => {
        el.classList.add('is-revealed', 'is-settled');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            settleTarget(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -54px 0px',
      }
    );

    allTargets.forEach((el) => observer.observe(el));

    // Arch Portal Curtain Bloom (kept separate from .reveal-item vertical slide)
    const archPortrait = document.querySelector('#story .arch-portrait');
    if (archPortrait) {
      observer.observe(archPortrait);
    }
  }

  /* ------------------------------------------------------------------------
     9B. Extra Micro-Animations:
         - Active Nav Scroll-Spy
         - Subtle Hero Parallax
         - Craft Slide 3D Hover Tilt (Desktop)
         - Soft Candlelight Cursor Glow (Desktop Night Glow)
     ------------------------------------------------------------------------ */
  function initMicroAnimations() {
    // 1. Active Nav Pill Scroll-Spy
    const navMap = [
      { id: 'creations', href: '#creations' },
      { id: 'craft', href: '#craft' },
      { id: 'custom', href: '#custom' },
      { id: 'story', href: '#story' },
      { id: 'studio', href: '#story' },
      { id: 'journal', href: '#journal' },
    ];
    const navLinks = document.querySelectorAll('.pill-nav .nav-link');
    if ('IntersectionObserver' in window && navLinks.length) {
      const spyObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const match = navMap.find((m) => m.id === entry.target.id);
            if (!match) return;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === match.href);
            });
          });
        },
        { rootMargin: '-35% 0px -50% 0px' }
      );
      navMap.forEach(({ id }) => {
        const sec = document.getElementById(id);
        if (sec) spyObs.observe(sec);
      });
    }

    if (prefersReducedMotion) return;

    // 2. Hero Scroll Parallax + Interactive Diorama Depth & Lantern Halo (Desktop)
    const heroStage = document.querySelector('.hero-stage');
    const heroMedia = document.querySelector('.hero-media-frame');
    const heroLanternAura = document.querySelector('.hero-lantern-aura');
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let heroScrollY = 0;
    let heroTargetDx = 0;
    let heroTargetDy = 0;
    let heroCurrDx = 0;
    let heroCurrDy = 0;

    function renderHeroTransform() {
      if (!heroMedia) return;
      heroMedia.style.transform = `translate3d(${heroCurrDx.toFixed(1)}px, ${(heroScrollY + heroCurrDy).toFixed(1)}px, 0)`;
    }

    if (heroMedia) {
      let heroParallaxRaf = false;
      window.addEventListener(
        'scroll',
        () => {
          if (heroParallaxRaf) return;
          heroParallaxRaf = true;
          requestAnimationFrame(() => {
            heroParallaxRaf = false;
            const y = window.scrollY;
            if (y < window.innerHeight * 1.15) {
              heroScrollY = y * 0.12;
              renderHeroTransform();
            }
          });
        },
        { passive: true }
      );
    }

    // 2B. Reset horizontal scroll on .hero-stage & Pause Offscreen Continuous Loops (All Viewports)
    if (heroStage) {
      heroStage.scrollLeft = 0;
      window.addEventListener('resize', () => {
        heroStage.scrollLeft = 0;
      }, { passive: true });
    }
    if ('IntersectionObserver' in window) {
      const offscreenTargets = [
        document.getElementById('studio-stage'),
        document.getElementById('custom'),
        document.getElementById('waitlist'),
      ].filter(Boolean);
      if (offscreenTargets.length) {
        const pauseObs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              entry.target.classList.toggle('is-offscreen', !entry.isIntersecting);
            });
          },
          { rootMargin: '120px 0px' }
        );
        offscreenTargets.forEach((el) => pauseObs.observe(el));
      }
    }

    // 2C. Tactile Smooth FAQ <details> Expand/Collapse (All Viewports)
    document.querySelectorAll('#faq .faq-item').forEach((details) => {
      const summary = details.querySelector('summary');
      const answer = details.querySelector('p');
      if (!summary || !answer || typeof answer.animate !== 'function') return;
      summary.addEventListener('click', () => {
        if (prefersReducedMotion || motionTier === 'lite') return;
        if (!details.open) {
          requestAnimationFrame(() => {
            answer.animate(
              [
                { opacity: 0, transform: 'translate3d(0, -6px, 0)' },
                { opacity: 1, transform: 'translate3d(0, 0, 0)' },
              ],
              { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
            );
          });
        }
      });
    });

    if (!isFinePointer || motionTier === 'lite') return;

    if (heroStage && heroMedia) {
      let heroDepthRaf = null;
      function tickHeroDepth() {
        heroCurrDx += (heroTargetDx - heroCurrDx) * 0.1;
        heroCurrDy += (heroTargetDy - heroCurrDy) * 0.1;
        renderHeroTransform();
        if (Math.abs(heroTargetDx - heroCurrDx) > 0.1 || Math.abs(heroTargetDy - heroCurrDy) > 0.1) {
          heroDepthRaf = requestAnimationFrame(tickHeroDepth);
        } else {
          heroDepthRaf = null;
        }
      }
      heroStage.addEventListener(
        'mousemove',
        (e) => {
          const rect = heroStage.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          heroTargetDx = -nx * 14;
          heroTargetDy = -ny * 10;
          if (heroLanternAura) {
            heroLanternAura.style.setProperty('--hero-lx', `${(56 + nx * 18).toFixed(1)}%`);
            heroLanternAura.style.setProperty('--hero-ly', `${(50 + ny * 14).toFixed(1)}%`);
            heroLanternAura.style.setProperty('--hero-aura-x', `${(-nx * 20).toFixed(1)}px`);
            heroLanternAura.style.setProperty('--hero-aura-y', `${(-ny * 14).toFixed(1)}px`);
          }
          if (!heroDepthRaf) heroDepthRaf = requestAnimationFrame(tickHeroDepth);
        },
        { passive: true }
      );
      heroStage.addEventListener('mouseleave', () => {
        heroTargetDx = 0;
        heroTargetDy = 0;
        if (heroLanternAura) {
          heroLanternAura.style.setProperty('--hero-lx', '56%');
          heroLanternAura.style.setProperty('--hero-ly', '50%');
          heroLanternAura.style.setProperty('--hero-aura-x', '0px');
          heroLanternAura.style.setProperty('--hero-aura-y', '0px');
        }
        if (!heroDepthRaf) heroDepthRaf = requestAnimationFrame(tickHeroDepth);
      });
    }

    // 3. Craft Carousel Cards subtle 3D tilt on hover (composed via CSS custom vars)
    craftSlides.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        if (!card.classList.contains('is-revealed')) return;
        const rect = card.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--tilt-rx', `${(-ny * 4.5).toFixed(2)}deg`);
        card.style.setProperty('--tilt-ry', `${(nx * 4.5).toFixed(2)}deg`);
      });
      card.addEventListener('mouseleave', () => {
        card.style.setProperty('--tilt-rx', '0deg');
        card.style.setProperty('--tilt-ry', '0deg');
      });
    });

    // 3B. Subtle Magnetic CTA Pull on Primary Buttons (composed cleanly with CSS hover)
    document.querySelectorAll('.btn-primary').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 7;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 5;
        btn.style.setProperty('--mag-x', `${dx.toFixed(1)}px`);
        btn.style.setProperty('--mag-y', `${dy.toFixed(1)}px`);
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.setProperty('--mag-x', '0px');
        btn.style.setProperty('--mag-y', '0px');
      });
    });

    // 4. Soft Candlelight Cursor Glow (smooth lerp that sleeps when idle)
    const cursorGlow = document.getElementById('cursor-glow');
    if (cursorGlow) {
      let tx = -500;
      let ty = -500;
      let cx = -500;
      let cy = -500;
      let glowRaf = null;
      function tickGlow() {
        cx += (tx - cx) * 0.14;
        cy += (ty - cy) * 0.14;
        cursorGlow.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
        if (Math.abs(tx - cx) > 0.35 || Math.abs(ty - cy) > 0.35) {
          glowRaf = requestAnimationFrame(tickGlow);
        } else {
          glowRaf = null;
        }
      }
      window.addEventListener(
        'mousemove',
        (e) => {
          tx = e.clientX - 180;
          ty = e.clientY - 180;
          cursorGlow.classList.add('is-visible');
          if (!glowRaf) glowRaf = requestAnimationFrame(tickGlow);
        },
        { passive: true }
      );
      document.addEventListener('mouseleave', () => cursorGlow.classList.remove('is-visible'));
    }
  }

  function playHeroEntrance() {
    if (prefersReducedMotion || typeof window.gsap === 'undefined') return;
    gsap.from('.hero-eyebrow, .hero-title, .hero-subtitle, .hero-cta-row', {
      y: 28,
      opacity: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }

  function buildSeasonalIntroGateSvg(season, side) {
    const flip = side === 'right' ? 'transform="translate(260,0) scale(-1,1)"' : '';
    if (season === 'christmas') {
      return `
        <svg viewBox="0 0 260 520" aria-hidden="true">
          <g ${flip}>
            <path d="M0,40 C78,86 132,162 152,258 C130,356 76,432 0,480" fill="none" stroke="#D8B778" stroke-width="1.6" opacity="0.62" />
            <path d="M0,84 C58,108 106,154 134,210 C82,190 42,168 0,152 Z" fill="#234638" />
            <path d="M0,174 C66,192 114,228 144,274 C88,266 44,248 0,236 Z" fill="#345B46" />
            <path d="M0,296 C62,316 106,356 132,404 C82,390 42,370 0,356 Z" fill="#234638" />
            <path d="M0,248 C56,232 98,242 128,268" fill="none" stroke="#B83A40" stroke-width="10" stroke-linecap="round" opacity="0.9" />
            <circle cx="92" cy="186" r="11" fill="#A62F3C" stroke="#D8B778" stroke-width="1.4" />
            <circle cx="118" cy="286" r="13" fill="#D8B778" stroke="#FFF2C7" stroke-width="1.2" />
            <circle cx="84" cy="366" r="9.5" fill="#B83A40" stroke="#D8B778" stroke-width="1.2" />
            <circle cx="62" cy="128" r="4" fill="#F5C878" /><circle cx="136" cy="242" r="4.2" fill="#FFF2C7" />
            <circle cx="102" cy="332" r="3.8" fill="#F5C878" />
          </g>
        </svg>
      `;
    }
    if (season === 'tet') {
      return `
        <svg viewBox="0 0 260 520" aria-hidden="true">
          <g ${flip}>
            <path d="M0,30 L132,30 C132,120 148,180 148,260 C148,340 132,400 132,490 L0,490" fill="none" stroke="#D7B36A" stroke-width="1.5" opacity="0.56" />
            <path d="M0,118 C62,132 112,172 146,232" fill="none" stroke="#6B4229" stroke-width="4.5" stroke-linecap="round" />
            <path d="M0,382 C58,360 104,322 136,272" fill="none" stroke="#6B4229" stroke-width="3.8" stroke-linecap="round" />
            <!-- Golden Hoa Mai & Pink Hoa Đào Blossoms -->
            <g transform="translate(88,162)">
              <circle cx="0" cy="-9" r="6.5" fill="#F3C64E" /><circle cx="8.6" cy="-2.8" r="6.5" fill="#F3C64E" />
              <circle cx="5.4" cy="7.4" r="6.5" fill="#F3C64E" /><circle cx="-5.4" cy="7.4" r="6.5" fill="#F3C64E" />
              <circle cx="-8.6" cy="-2.8" r="6.5" fill="#F3C64E" /><circle cx="0" cy="0" r="3.6" fill="#C44D18" />
            </g>
            <g transform="translate(128,224) scale(0.84)">
              <circle cx="0" cy="-9" r="6.5" fill="#F3C64E" /><circle cx="8.6" cy="-2.8" r="6.5" fill="#F3C64E" />
              <circle cx="5.4" cy="7.4" r="6.5" fill="#F3C64E" /><circle cx="-5.4" cy="7.4" r="6.5" fill="#F3C64E" />
              <circle cx="-8.6" cy="-2.8" r="6.5" fill="#F3C64E" /><circle cx="0" cy="0" r="3.6" fill="#C44D18" />
            </g>
            <g transform="translate(86,336) scale(0.86)">
              <circle cx="0" cy="-8" r="6" fill="#E8A4AF" /><circle cx="7.6" cy="-2.4" r="6" fill="#E8A4AF" />
              <circle cx="4.8" cy="6.6" r="6" fill="#E8A4AF" /><circle cx="-4.8" cy="6.6" r="6" fill="#E8A4AF" />
              <circle cx="-7.6" cy="-2.4" r="6" fill="#E8A4AF" /><circle cx="0" cy="0" r="3.2" fill="#A62632" />
            </g>
            <!-- Hanging Hội An Crimson Silk Lantern -->
            <g transform="translate(62, 232)">
              <line x1="0" y1="-26" x2="0" y2="0" stroke="#D7B36A" stroke-width="1.4" />
              <ellipse cx="0" cy="22" rx="18" ry="22" fill="#B82936" stroke="#F3C64E" stroke-width="1.4" />
              <rect x="-8" y="-2" width="16" height="5" rx="1.5" fill="#D7B36A" />
              <rect x="-8" y="42" width="16" height="5" rx="1.5" fill="#D7B36A" />
              <line x1="0" y1="47" x2="0" y2="68" stroke="#F3C64E" stroke-width="1.8" />
            </g>
          </g>
        </svg>
      `;
    }
    if (season === 'summer') {
      return `
        <svg viewBox="0 0 260 520" aria-hidden="true">
          <g ${flip}>
            <!-- Sweeping Coconut Palm Fronds & Tropical Flora -->
            <path d="M0,104 C68,78 134,94 176,144 C124,126 70,124 0,148 Z" fill="#24543C" />
            <path d="M0,168 C78,150 144,174 188,228 C132,206 72,202 0,218 Z" fill="#62994D" />
            <path d="M0,320 C68,298 128,318 164,368 C114,348 64,344 0,362 Z" fill="#24543C" />
            <path d="M0,256 C52,240 104,250 142,282 C96,276 48,278 0,292 Z" fill="#A7C67B" opacity="0.88" />
            <!-- Creamy Plumeria & Coral Hibiscus -->
            <g transform="translate(96,214)">
              <ellipse cx="0" cy="-10" rx="5.6" ry="9.5" fill="#FFFDF7" /><ellipse cx="9.5" cy="-3" rx="5.6" ry="9.5" transform="rotate(72 9.5 -3)" fill="#FFFDF7" />
              <ellipse cx="6" cy="8.2" rx="5.6" ry="9.5" transform="rotate(144 6 8.2)" fill="#FFFDF7" /><ellipse cx="-6" cy="8.2" rx="5.6" ry="9.5" transform="rotate(-144 -6 8.2)" fill="#FFFDF7" />
              <ellipse cx="-9.5" cy="-3" rx="5.6" ry="9.5" transform="rotate(-72 -9.5 -3)" fill="#FFFDF7" /><circle cx="0" cy="0" r="5.2" fill="#F3C65B" />
            </g>
            <g transform="translate(76,348) scale(0.88)">
              <circle cx="0" cy="-8" r="6.8" fill="#EF947D" /><circle cx="7.8" cy="-2.5" r="6.8" fill="#EF947D" />
              <circle cx="4.8" cy="6.8" r="6.8" fill="#EF947D" /><circle cx="-4.8" cy="6.8" r="6.8" fill="#EF947D" />
              <circle cx="-7.8" cy="-2.5" r="6.8" fill="#EF947D" /><circle cx="0" cy="0" r="3.4" fill="#FFFDF7" />
            </g>
            <circle cx="136" cy="272" r="5" fill="#7ADBD0" opacity="0.85" />
            <circle cx="116" cy="148" r="4" fill="#F5D991" opacity="0.88" />
          </g>
        </svg>
      `;
    }
    if (season === 'autumn') {
      return `
        <svg viewBox="0 0 260 520" aria-hidden="true">
          <g ${flip}>
            <path d="M0,96 C66,128 118,176 146,244" fill="none" stroke="#6A4D3E" stroke-width="5" stroke-linecap="round" />
            <path d="M0,396 C62,366 112,324 140,268" fill="none" stroke="#6A4D3E" stroke-width="4.2" stroke-linecap="round" />
            <!-- Crimson Maple & Golden Ginkgo Canopy Clusters -->
            <circle cx="62" cy="146" r="38" fill="#963B35" opacity="0.92" />
            <circle cx="106" cy="182" r="30" fill="#B85D36" opacity="0.9" />
            <circle cx="132" cy="226" r="24" fill="#E2B65F" opacity="0.92" />
            <circle cx="72" cy="356" r="34" fill="#B85D36" opacity="0.9" />
            <circle cx="112" cy="316" r="26" fill="#E2B65F" opacity="0.92" />
            <!-- Hanging Antique Bronze Lantern -->
            <g transform="translate(88, 224)">
              <line x1="0" y1="-20" x2="0" y2="0" stroke="#5A3A28" stroke-width="1.4" />
              <path d="M-9,0 L9,0 L7,24 L-7,24 Z" fill="#F5D596" stroke="#5A3A28" stroke-width="1.4" />
              <path d="M-12,0 L0,-8 L12,0 Z" fill="#5A3A28" />
              <rect x="-8" y="24" width="16" height="4" rx="1.2" fill="#5A3A28" />
            </g>
          </g>
        </svg>
      `;
    }
    // Default — "The Little Peachy World"
    return `
      <svg viewBox="0 0 260 520" aria-hidden="true">
        <g ${flip}>
          <path d="M0,56 C74,102 126,174 146,260 C126,346 74,418 0,464" fill="none" stroke="#F4B95A" stroke-width="1.4" opacity="0.54" />
          <path d="M0,126 C58,154 102,196 132,250" fill="none" stroke="#7A8A68" stroke-width="2.6" stroke-linecap="round" opacity="0.82" />
          <path d="M0,394 C58,366 102,324 132,270" fill="none" stroke="#7A8A68" stroke-width="2.4" stroke-linecap="round" opacity="0.82" />
          <ellipse cx="64" cy="166" rx="18" ry="7" transform="rotate(24 64 166)" fill="#8B9E74" opacity="0.86" />
          <ellipse cx="96" cy="206" rx="16" ry="6.5" transform="rotate(34 96 206)" fill="#6C7F58" opacity="0.84" />
          <ellipse cx="64" cy="354" rx="18" ry="7" transform="rotate(-24 64 354)" fill="#8B9E74" opacity="0.86" />
          <!-- Warm Peach Blossoms & Golden Sparkles -->
          <g transform="translate(114,234)">
            <circle cx="0" cy="-7" r="5.5" fill="#F3B29E" /><circle cx="6.8" cy="-2.2" r="5.5" fill="#F3B29E" />
            <circle cx="4.2" cy="5.8" r="5.5" fill="#F3B29E" /><circle cx="-4.2" cy="5.8" r="5.5" fill="#F3B29E" />
            <circle cx="-6.8" cy="-2.2" r="5.5" fill="#F3B29E" /><circle cx="0" cy="0" r="3.2" fill="#F4B95A" />
          </g>
          <g transform="translate(86,322) scale(0.84)">
            <circle cx="0" cy="-7" r="5.5" fill="#FFF3E4" /><circle cx="6.8" cy="-2.2" r="5.5" fill="#FFF3E4" />
            <circle cx="4.2" cy="5.8" r="5.5" fill="#FFF3E4" /><circle cx="-4.2" cy="5.8" r="5.5" fill="#FFF3E4" />
            <circle cx="-6.8" cy="-2.2" r="5.5" fill="#FFF3E4" /><circle cx="0" cy="0" r="3.2" fill="#F4B95A" />
          </g>
          <circle cx="136" cy="260" r="3.6" fill="#F4B95A" opacity="0.9" />
          <circle cx="82" cy="128" r="3" fill="#FFE6B3" opacity="0.85" />
          <circle cx="104" cy="378" r="3" fill="#FFE6B3" opacity="0.85" />
        </g>
      </svg>
    `;
  }

  function runIntroPreloader() {
    const preloader = document.getElementById('intro-preloader');
    const gateLeft = document.getElementById('intro-gate-left');
    const gateRight = document.getElementById('intro-gate-right');
    const whisperEl = document.getElementById('intro-season-whisper');
    const taglineEl = document.getElementById('intro-tagline');
    const skipBtn = document.getElementById('intro-skip-btn');
    const skipLabel = document.getElementById('intro-skip-label');

    const params = new URLSearchParams(window.location.search);
    const forceReplay = params.get('replay_intro') === '1';
    const isContentPreview = Boolean(window.PeachyContentStudio && window.PeachyContentStudio.isPreviewMode());
    const seasonCfg = (window.__PEACHY_SEASON__ && typeof window.__PEACHY_SEASON__ === 'object')
      ? window.__PEACHY_SEASON__
      : {};
    const isIntroDisabled = !forceReplay && seasonCfg.introEnabled === false;
    const hasDirectAnchor = !forceReplay && Boolean(window.location.hash && window.location.hash !== '#top' && window.location.hash !== '#');
    const freq = seasonCfg.introFrequency || 'session';

    const alreadyPlayed = (() => {
      if (forceReplay || freq === 'always') return false;
      try {
        if (freq === 'first') return localStorage.getItem('peachy-intro-seen-v4') === '1';
        return sessionStorage.getItem('peachy-intro-seen-v4') === '1';
      } catch (_) {
        return false;
      }
    })();

    if (!preloader || prefersReducedMotion || isContentPreview || isIntroDisabled || hasDirectAnchor || alreadyPlayed) {
      document.body.classList.remove('is-intro-active');
      if (preloader) preloader.classList.add('is-done');
      if (!isContentPreview) playHeroEntrance();
      return;
    }

    const activeSeason = root.getAttribute('data-season') || seasonCfg.activeTheme || 'default';
    const isVi = currentLang === 'vi';
    const WHISPERS = {
      default: { en: 'A Little World Made with Love', vi: 'Thế Giới Nhỏ Nặn Bằng Yêu Thương' },
      christmas: { en: 'The Christmas Magic Awakens', vi: 'Phép Màu Giáng Sinh Thức Giấc' },
      tet: { en: 'A Little Spring Awakening', vi: 'Xuân Về Trong Thế Giới Nhỏ' },
      summer: { en: 'A Little Tropical Paradise', vi: 'Thiên Đường Nhỏ Bên Biển Xanh' },
      autumn: { en: 'The First Golden Leaf', vi: 'Chiếc Lá Thu Vàng Đầu Tiên' },
    };
    const wObj = WHISPERS[activeSeason] || WHISPERS.default;
    if (whisperEl) whisperEl.textContent = isVi ? wObj.vi : wObj.en;
    if (taglineEl) taglineEl.textContent = isVi ? 'Những Điều Nhỏ Bé, Cảm Xúc Dịu Dàng.' : 'Little Things, Lovely Feelings.';
    if (skipLabel) skipLabel.textContent = isVi ? 'Bỏ qua' : 'Skip';

    if (gateLeft) gateLeft.innerHTML = buildSeasonalIntroGateSvg(activeSeason, 'left');
    if (gateRight) gateRight.innerHTML = buildSeasonalIntroGateSvg(activeSeason, 'right');

    const rawSec = Number(seasonCfg.introDuration);
    const validSec = [0.8, 1.2, 1.5, 1.8].includes(rawSec) ? rawSec : 1.5;
    const isMobileVp = window.innerWidth <= 768;
    const totalMs = Math.round((isMobileVp ? Math.min(validSec, 1.1) : validSec) * 1000);

    let dismissed = false;
    const timers = [];

    function markPlayed() {
      try {
        sessionStorage.setItem('peachy-intro-seen-v4', '1');
        localStorage.setItem('peachy-intro-seen-v4', '1');
      } catch (_) {}
    }

    function cleanupListeners() {
      document.removeEventListener('keydown', onIntroKey);
      window.removeEventListener('wheel', onEarlyInteract);
      window.removeEventListener('touchmove', onEarlyInteract);
    }

    function finishIntro(immediate = false) {
      if (dismissed) return;
      dismissed = true;
      while (timers.length) clearTimeout(timers.pop());
      cleanupListeners();
      markPlayed();

      document.body.classList.remove('is-intro-active');
      preloader.classList.add('is-leaving');
      if (typeof window.ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
      }
      playHeroEntrance();
      setTimeout(() => {
        preloader.classList.add('is-done');
        if (gateLeft) gateLeft.innerHTML = '';
        if (gateRight) gateRight.innerHTML = '';
      }, immediate ? 160 : 580);
    }

    function onIntroKey(e) {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        finishIntro(true);
      }
    }

    function onEarlyInteract() {
      finishIntro(true);
    }

    // Instant skip on click, button, Escape, scroll wheel, or touch swipe
    preloader.addEventListener('click', () => finishIntro(true), { once: true });
    if (skipBtn) {
      skipBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        finishIntro(true);
      }, { once: true });
    }
    document.addEventListener('keydown', onIntroKey);
    window.addEventListener('wheel', onEarlyInteract, { passive: true, once: true });
    window.addEventListener('touchmove', onEarlyInteract, { passive: true, once: true });

    // Pure CSS Phase Choreography (Zero RAF loop · Zero artificial waiting)
    requestAnimationFrame(() => {
      if (dismissed) return;
      preloader.classList.add('is-awake');
      timers.push(setTimeout(() => {
        if (!dismissed) preloader.classList.add('is-lit');
      }, Math.round(totalMs * 0.14)));
      timers.push(setTimeout(() => {
        if (!dismissed) preloader.classList.add('is-signed');
      }, Math.round(totalMs * 0.34)));
      timers.push(setTimeout(() => {
        finishIntro(false);
      }, totalMs));
    });

    // Hard fail-open guard so the intro can never stay stuck
    timers.push(setTimeout(() => finishIntro(true), Math.max(2400, totalMs + 900)));
  }

  /* ------------------------------------------------------------------------
     9C. Studio Journal Mini-Blog (Vercel Blob API + Local Preview Fallback)
     ------------------------------------------------------------------------ */
  function initStudioJournal() {
    const grid = document.getElementById('journal-grid');
    if (!grid) return;

    const filterBtns = Array.from(document.querySelectorAll('.journal-filter-btn'));
    const moreWrap = document.getElementById('journal-more-wrap');
    const moreBtn = document.getElementById('journal-more-btn');
    const modal = document.getElementById('journal-modal');
    const modalMedia = document.getElementById('journal-modal-media');
    const modalTag = document.getElementById('journal-modal-tag');
    const modalDate = document.getElementById('journal-modal-date');
    const modalCaption = document.getElementById('journal-modal-caption');
    const closeModalBtn = document.getElementById('close-journal-modal');

    const SEED_POSTS = [
      {
        id: 'seed_cat_clip',
        mediaType: 'video',
        mediaUrl: './assets/tiny-cat-clip.mp4',
        posterUrl: './assets/tiny-cat-poster.webp',
        tag: 'Meet the Cat',
        date: '2026-11-26',
        captionVi: 'Chú mèo đen tí hon nằm gọn trên đầu ngón tay — đôi mắt vàng và chiếc vòng cổ trăng khuyết đều được vẽ từng nét một trong ánh đèn tối ở góc bàn nhỏ.',
        captionEn: 'Our tiny midnight clay cat sitting right on my fingertips—golden eyes and crescent moon collar hand-painted brushstroke by brushstroke at my desk.',
      },
      {
        id: 'seed_dragon_wip',
        mediaType: 'image',
        mediaUrl: './assets/step-02-dragon.webp',
        tag: 'Behind the Clay',
        date: '2026-11-22',
        captionVi: 'Từng chiếc sừng nhỏ xíu của chú rồng trắng đang thành hình. Làm chậm lại một chút để mỗi đường nặn đều giữ được nét dịu dàng riêng.',
        captionEn: 'Shaping each tiny horn on the upcoming white dragon. Slowing down so every curve holds a gentle handmade warmth.',
      },
      {
        id: 'seed_studio_corner',
        mediaType: 'image',
        mediaUrl: './assets/studio-02.webp',
        tag: 'Studio Note',
        date: '2026-11-18',
        captionVi: 'Một buổi chiều nắng nghiêng qua khung cửa sổ nhỏ — nơi mấy hũ màu acrylic, đất sét mềm và chú gấu tốt nghiệp cùng nhau tạo nên những góc nhỏ phát sáng.',
        captionEn: 'A sunlit afternoon by the window—acrylic jars, soft clay, and quiet daydreams slowly becoming glowing miniature worlds.',
      },
    ];

    let allPosts = [...SEED_POSTS];
    let activeFilter = 'all';
    let visibleLimit = 6;

    function getLocalDemoPosts() {
      try {
        const raw = localStorage.getItem('peachy-local-journal');
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (_) {
        return [];
      }
    }

    function escapeHtml(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function openJournalModal(post, sourceEl = null) {
      if (!modal || !modalMedia || !post) return;
      const caption = currentLang === 'vi' ? (post.captionVi || post.captionEn) : (post.captionEn || post.captionVi);
      if (modalTag) modalTag.textContent = (post.tag || 'STUDIO NOTE').toUpperCase();
      if (modalDate) modalDate.textContent = post.date || '';
      if (modalCaption) modalCaption.textContent = caption || '';

      if (post.mediaType === 'video') {
        modalMedia.innerHTML = `<video src="${escapeHtml(post.mediaUrl)}" ${post.posterUrl ? `poster="${escapeHtml(post.posterUrl)}"` : ''} controls autoplay playsinline></video>`;
        const modalVid = modalMedia.querySelector('video');
        if (modalVid && typeof window.__syncAmbientAudioDucking === 'function') {
          ['play', 'pause', 'ended', 'volumechange'].forEach((evt) => {
            modalVid.addEventListener(evt, () => window.__syncAmbientAudioDucking());
          });
          window.__syncAmbientAudioDucking();
        }
      } else {
        modalMedia.innerHTML = `<img src="${escapeHtml(post.mediaUrl)}" alt="${escapeHtml(post.tag || 'Studio journal photo')}" />`;
      }

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (sourceEl) {
        requestAnimationFrame(() => runSharedExpand(modal.querySelector('.journal-modal-card'), sourceEl));
      }
    }

    function closeJournalModal() {
      if (!modal) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      if (modalMedia) modalMedia.innerHTML = '';
      document.body.style.overflow = '';
      if (typeof window.__syncAmbientAudioDucking === 'function') {
        window.__syncAmbientAudioDucking();
      }
    }

    if (closeModalBtn) closeModalBtn.addEventListener('click', closeJournalModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeJournalModal();
      });
      attachSwipeDismiss(modal, modal.querySelector('.journal-modal-card'), closeJournalModal);
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) closeJournalModal();
      });
    }

    function renderGrid(shouldAnimate = false) {
      const d = getDict();
      const visiblePosts = allPosts
        .filter((p) => !p.hidden)
        .sort((a, b) => ((b.pinned ? 1 : 0) - (a.pinned ? 1 : 0)) || String(b.date || '').localeCompare(String(a.date || '')));
      const filtered = visiblePosts.filter((p) => activeFilter === 'all' || p.mediaType === activeFilter);
      const slice = filtered.slice(0, visibleLimit);

      if (!slice.length) {
        const emptyMsg = d && d.journal ? d.journal.empty : 'No journal notes yet.';
        grid.innerHTML = `<p class="journal-empty">${escapeHtml(emptyMsg)}</p>`;
        if (moreWrap) moreWrap.classList.add('is-hidden');
        return;
      }

      const canFlip = shouldAnimate && !prefersReducedMotion && motionTier !== 'lite' && window.innerWidth > 640;
      const oldRects = new Map();
      if (canFlip) {
        grid.querySelectorAll('.journal-card[data-post-id]').forEach((el) => {
          oldRects.set(el.dataset.postId, el.getBoundingClientRect());
        });
      }

      grid.innerHTML = '';
      const newCards = [];
      slice.forEach((post, idx) => {
        const card = document.createElement('article');
        card.className = 'journal-card';
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        const pid = String(post.id || `post_${idx}`);
        card.dataset.postId = pid;

        const caption = currentLang === 'vi' ? (post.captionVi || post.captionEn) : (post.captionEn || post.captionVi);
        const mediaHtml = post.mediaType === 'video'
          ? (post.posterUrl
              ? `<img src="${escapeHtml(post.posterUrl)}" alt="${escapeHtml(post.tag || 'Video post')}" loading="lazy" /><span class="journal-play-pill" aria-hidden="true">▶</span>`
              : `<video src="${escapeHtml(post.mediaUrl)}#t=0.2" muted playsinline preload="metadata"></video><span class="journal-play-pill" aria-hidden="true">▶</span>`)
          : `<img src="${escapeHtml(post.mediaUrl)}" alt="${escapeHtml(post.tag || 'Studio photo')}" loading="lazy" />`;

        const pinPrefix = post.pinned ? (currentLang === 'vi' ? '[GHIM] ' : '[PINNED] ') : '';
        card.innerHTML = `
          <div class="journal-card-media">${mediaHtml}</div>
          <div class="journal-card-body">
            <div class="journal-card-meta mono">
              <span class="journal-tag-pill">${pinPrefix}${escapeHtml(post.tag || 'STUDIO NOTE')}</span>
              <span>${escapeHtml(post.date || '')}</span>
            </div>
            <p class="journal-card-caption">${escapeHtml(caption)}</p>
          </div>
        `;

        card.addEventListener('click', () => openJournalModal(post, card));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openJournalModal(post, card);
          }
        });
        grid.appendChild(card);
        newCards.push({ card, pid, idx });
      });

      if (canFlip) {
        newCards.forEach(({ card, pid, idx }) => {
          if (typeof card.animate !== 'function') return;
          const prev = oldRects.get(pid);
          if (prev) {
            const next = card.getBoundingClientRect();
            const dx = prev.left - next.left;
            const dy = prev.top - next.top;
            if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
              card.animate(
                [
                  { transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)` },
                  { transform: 'translate3d(0, 0, 0)' },
                ],
                { duration: 300, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
              );
            }
          } else {
            card.animate(
              [
                { opacity: 0, transform: 'translate3d(0, 14px, 0)' },
                { opacity: 1, transform: 'translate3d(0, 0, 0)' },
              ],
              { duration: 320, delay: Math.min(200, idx * 35), easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' }
            );
          }
        });
      }

      if (moreWrap) {
        moreWrap.classList.toggle('is-hidden', filtered.length <= visibleLimit);
      }
    }

    window.__renderJournalGrid = () => renderGrid(false);

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter || 'all';
        filterBtns.forEach((b) => {
          const isAct = b === btn;
          b.classList.toggle('is-active', isAct);
          b.setAttribute('aria-selected', String(isAct));
        });
        renderGrid(true);
      });
    });

    if (moreBtn) {
      moreBtn.addEventListener('click', () => {
        visibleLimit += 6;
        renderGrid(true);
      });
    }

    // Immediate render with local demo posts (or seeds if never initialized), then hydrate from /api/journal on Vercel
    const hasLocalInit = (() => {
      try { return localStorage.getItem('peachy-local-journal') !== null; } catch (_) { return false; }
    })();
    const localPosts = getLocalDemoPosts();
    allPosts = hasLocalInit ? localPosts : [...SEED_POSTS];
    renderGrid();

    window.addEventListener('storage', (e) => {
      if (e.key === 'peachy-local-journal') {
        allPosts = getLocalDemoPosts();
        renderGrid();
      }
    });

    fetch('/api/journal', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.ok && Array.isArray(data.posts) && (data.posts.length > 0 || data.initialized)) {
          allPosts = data.posts;
          renderGrid();
        }
      })
      .catch(() => {});
  }

  /* ------------------------------------------------------------------------
     9D. Live CMS Content Hydration (Creations 02, Next Story 07, FAQ 08, Maker 05)
     ------------------------------------------------------------------------ */
  function initCmsContent() {
    let cmsData = {};

    function readLocalCms() {
      try {
        const raw = localStorage.getItem('peachy-local-cms');
        const parsed = raw ? JSON.parse(raw) : {};
        return parsed && typeof parsed === 'object' ? parsed : {};
      } catch (_) {
        return {};
      }
    }

    function escapeHtml(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function applyCmsContent(syncSeason = true) {
      const isVi = currentLang === 'vi';

      // 1. Creations (02 / Available for Adoption)
      if (Array.isArray(cmsData.creations) && cmsData.creations.length > 0) {
        const tablist = document.querySelector('#creations .piece-tabs');
        const keys = [];
        Object.keys(DIORAMAS).forEach((k) => delete DIORAMAS[k]);

        cmsData.creations.forEach((item, idx) => {
          const key = item.id || `piece_${idx + 1}`;
          keys.push(key);
          DIORAMAS[key] = {
            _fromCms: true,
            id: key,
            status: item.status === 'adopted' ? 'adopted' : 'available',
            nameEn: item.nameEn || item.nameVi || 'Untitled Piece',
            nameVi: item.nameVi || item.nameEn || 'Tác phẩm thủ công',
            name: item.nameEn || item.nameVi || 'Untitled Piece',
            editionEn: item.editionEn || 'EDITION 1 OF 1',
            editionVi: item.editionVi || 'ĐỘC BẢN 1 / 1',
            leadTimeEn: item.leadTimeEn || '',
            leadTimeVi: item.leadTimeVi || '',
            storyEn: item.storyEn || item.storyVi || '',
            storyVi: item.storyVi || item.storyEn || '',
            etsyUrl: safeUrl(item.etsyUrl, 'https://www.etsy.com/shop/PeachyByGiang'),
            specs: Array.isArray(item.specs) ? item.specs : [],
            angles: Array.isArray(item.angles) && item.angles.length
              ? item.angles
              : [{ src: './assets/shrine-main.webp', labelEn: 'Main View', labelVi: 'Góc Chính' }],
            hotspots: Array.isArray(item.hotspots)
              ? item.hotspots.map((h, hi) => ({
                  id: String(hi + 1).padStart(2, '0'),
                  x: Number(h.x) || 50,
                  y: Number(h.y) || 50,
                  titleEn: h.titleEn || h.titleVi || '',
                  titleVi: h.titleVi || h.titleEn || '',
                  descEn: h.descEn || h.descVi || '',
                  descVi: h.descVi || h.descEn || '',
                  title: isVi ? (h.titleVi || h.titleEn || '') : (h.titleEn || h.titleVi || ''),
                  desc: isVi ? (h.descVi || h.descEn || '') : (h.descEn || h.descVi || ''),
                }))
              : [],
          };
        });

        if (!DIORAMAS[activePieceKey]) {
          activePieceKey = keys[0];
          activeAngleIndex = 0;
        }

        if (tablist) {
          tablist.innerHTML = '';
          keys.forEach((key, idx) => {
            const p = DIORAMAS[key];
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `piece-tab${key === activePieceKey ? ' is-active' : ''}`;
            btn.setAttribute('role', 'tab');
            btn.setAttribute('aria-selected', String(key === activePieceKey));
            btn.dataset.piece = key;
            const label = isVi ? p.nameVi : p.nameEn;
            btn.innerHTML = `<span class="mono">${String(idx + 1).padStart(2, '0')}</span> <span class="piece-tab-label">${escapeHtml(label)}</span>`;
            btn.addEventListener('click', () => {
              tablist.querySelectorAll('.piece-tab').forEach((t) => {
                t.classList.remove('is-active');
                t.setAttribute('aria-selected', 'false');
              });
              btn.classList.add('is-active');
              btn.setAttribute('aria-selected', 'true');
              renderGallery(key, 0);
            });
            tablist.appendChild(btn);
          });
        }

        renderGallery(activePieceKey, activeAngleIndex, { preserveVideo: true });
      } else {
        Object.keys(DIORAMAS).forEach((k) => delete DIORAMAS[k]);
        Object.assign(DIORAMAS, structuredClone(DEFAULT_DIORAMAS_SNAPSHOT));
        if (!DIORAMAS[activePieceKey]) {
          activePieceKey = 'shrine';
          activeAngleIndex = 0;
        }
        renderGallery(activePieceKey, activeAngleIndex, { preserveVideo: true });
      }

      // 2. Next Story Coming Soon (07 / #waitlist)
      const waitlistSec = document.getElementById('waitlist');
      if (cmsData.nextStory && typeof cmsData.nextStory === 'object') {
        const ns = cmsData.nextStory;
        if (waitlistSec) {
          const shouldHide = ns.visible === false;
          waitlistSec.classList.toggle('is-hidden', shouldHide);
          if (shouldHide && dragonVideo && !dragonVideo.paused) {
            dragonVideo.pause();
          }
        }
        if (ns.videoUrl && dragonVideo && dragonVideo.getAttribute('src') !== ns.videoUrl) {
          dragonVideo.setAttribute('src', safeUrl(ns.videoUrl, './assets/dragon-teaser.mp4'));
          dragonVideo.load();
        }
        const badge = isVi ? (ns.badgeVi || ns.badgeEn) : (ns.badgeEn || ns.badgeVi);
        if (badge) setText('#waitlist .media-badge-inline', badge);
        const title = isVi ? (ns.titleVi || ns.titleEn) : (ns.titleEn || ns.titleVi);
        if (title) setText('#waitlist .section-title', title);
        const desc = isVi ? (ns.descVi || ns.descEn) : (ns.descEn || ns.descVi);
        if (desc) setText('.waitlist-desc', desc);
        const ctaText = isVi ? (ns.ctaLabelVi || ns.ctaLabelEn) : (ns.ctaLabelEn || ns.ctaLabelVi);
        if (ctaText) setText('#waitlist-follow-label', ctaText);
        if (ns.ctaUrl) {
          const ctaLink = document.querySelector('#waitlist a.btn-primary');
          if (ctaLink) ctaLink.href = safeUrl(ns.ctaUrl, 'https://www.instagram.com/peachy.tinystudio');
        }
      } else if (waitlistSec) {
        waitlistSec.classList.remove('is-hidden');
      }

      // 3. Collector FAQ (08 / #faq-list)
      if (Array.isArray(cmsData.faq) && cmsData.faq.length > 0) {
        const faqList = document.getElementById('faq-list');
        if (faqList) {
          faqList.innerHTML = cmsData.faq
            .map((item, idx) => {
              const q = isVi ? (item.qVi || item.qEn) : (item.qEn || item.qVi);
              const a = isVi ? (item.aVi || item.aEn) : (item.aEn || item.aVi);
              return `
                <details class="faq-item"${idx === 0 ? ' open' : ''}>
                  <summary>
                    <span>${escapeHtml(q)}</span>
                    <span class="faq-plus" aria-hidden="true">+</span>
                  </summary>
                  <p>${escapeHtml(a)}</p>
                </details>
              `;
            })
            .join('');
        }
      }

      // 4. Meet the Maker & Contact Email (05 / #story + 09 / #contact + FAB)
      const studioEmail = safeEmail(cmsData.maker && cmsData.maker.email, 'giangpeachy@gmail.com');
      const mailHref = `mailto:${studioEmail}`;
      const contactEmailLink = document.getElementById('contact-email-link');
      if (contactEmailLink) {
        contactEmailLink.textContent = studioEmail;
        contactEmailLink.href = mailHref;
      }
      ['contact-pill-email', 'story-pill-email', 'fab-opt-email-link'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.href = mailHref;
      });

      if (cmsData.maker && typeof cmsData.maker === 'object') {
        const mk = cmsData.maker;
        if (mk.photoUrl) {
          const portraitImg = document.querySelector('#story .arch-portrait img');
          if (portraitImg) portraitImg.src = safeUrl(mk.photoUrl, './assets/artist-giang.webp');
        }
        const tag = isVi ? (mk.tagVi || mk.tagEn) : (mk.tagEn || mk.tagVi);
        if (tag) setText('.maker-tag', tag);
        const title = isVi ? (mk.titleVi || mk.titleEn) : (mk.titleEn || mk.titleVi);
        if (title) setText('#story .section-title', title);
        const quote = isVi ? (mk.quoteVi || mk.quoteEn) : (mk.quoteEn || mk.quoteVi);
        if (quote) setText('.maker-quote', quote);
        const sign = isVi ? (mk.signVi || mk.signEn) : (mk.signEn || mk.signVi);
        if (sign) setText('.maker-sign', sign);
        const pills = document.querySelectorAll('#story .social-pills a');
        if (pills[0] && mk.etsyUrl) pills[0].href = safeUrl(mk.etsyUrl, 'https://www.etsy.com/shop/PeachyByGiang');
        if (pills[1] && mk.igUrl) pills[1].href = safeUrl(mk.igUrl, 'https://www.instagram.com/peachy.tinystudio');
        if (pills[2] && mk.threadsUrl) pills[2].href = safeUrl(mk.threadsUrl, 'https://www.threads.net/@peachy.tinystudio');
      }

      // 5. Tiny Studio Corner (06 / #studio)
      if (cmsData.studio && typeof cmsData.studio === 'object' && Array.isArray(cmsData.studio.photos) && cmsData.studio.photos.length) {
        cmsData.studio.photos.slice(0, STUDIO_PHOTOS.length).forEach((ph, idx) => {
          if (!ph) return;
          STUDIO_PHOTOS[idx] = {
            _fromCms: true,
            src: safeUrl(ph.src, STUDIO_PHOTOS[idx].src),
            alt: ph.thumbEn || ph.thumbVi || STUDIO_PHOTOS[idx].alt,
            captionEn: ph.captionEn || ph.captionVi || STUDIO_PHOTOS[idx].caption,
            captionVi: ph.captionVi || ph.captionEn || STUDIO_PHOTOS[idx].caption,
            thumbEn: ph.thumbEn || ph.thumbVi || '',
            thumbVi: ph.thumbVi || ph.thumbEn || '',
          };
          const thumbBtn = studioThumbs[idx];
          if (thumbBtn) {
            const img = thumbBtn.querySelector('img');
            const span = thumbBtn.querySelector('span');
            if (img && ph.src) img.src = ph.src;
            if (span) {
              const tLabel = isVi ? (ph.thumbVi || ph.thumbEn) : (ph.thumbEn || ph.thumbVi);
              if (tLabel) span.textContent = tLabel;
            }
          }
        });
        showStudioPhoto(activeStudioIndex);
      }

      // 6. Ambient Background Music Library
      if (typeof window.__applyMusicConfig === 'function') {
        window.__applyMusicConfig(cmsData.music || null);
      }

      // 6B. Peachy Content Studio (Global + Seasonal Overrides + VI/EN)
      if (window.PeachyContentStudio && typeof window.PeachyContentStudio.setData === 'function') {
        if (!window.PeachyContentStudio.isPreviewMode()) {
          window.PeachyContentStudio.setData(cmsData.contentStudio || null);
        }
      }

      // 6C. Browser Tab Title & Favicon Branding (Admin-configured)
      if (cmsData.branding && typeof cmsData.branding === 'object') {
        const br = cmsData.branding;
        const customTitle = isVi ? (br.titleVi || br.titleEn) : (br.titleEn || br.titleVi);
        if (customTitle && customTitle.trim()) {
          document.title = customTitle.trim();
        }
        const favHref = safeUrl(br.faviconUrl, '');
        if (favHref) {
          const iconLink = document.querySelector('link[rel="icon"]');
          const appleLink = document.querySelector('link[rel="apple-touch-icon"]');
          if (iconLink) {
            iconLink.href = favHref;
            iconLink.removeAttribute('type');
          }
          if (appleLink) appleLink.href = favHref;
        }
      }

      // 7. Seasonal Theme Synchronization (only on CMS hydration/storage sync, never on language toggle)
      if (syncSeason && typeof window.__syncSeasonalTheme === 'function') {
        window.__syncSeasonalTheme(cmsData.theme || null);
      }
    }

    window.__applyCmsContent = applyCmsContent;

    cmsData = readLocalCms();
    if (Object.keys(cmsData).length > 0) {
      applyCmsContent();
    }

    window.addEventListener('storage', (e) => {
      if (e.key === 'peachy-local-cms') {
        cmsData = readLocalCms();
        applyCmsContent();
      }
    });

    fetch('/api/content', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.ok && data.content && Object.keys(data.content).length > 0) {
          cmsData = data.content;
          applyCmsContent();
        }
      })
      .catch(() => {});
  }

  /* ------------------------------------------------------------------------
     P2-1 Prototype: Lightweight Lazy WebGL 2.5D Optical Depth Shader (Desktop Level A)
     ------------------------------------------------------------------------ */
  function initHeroDepthShader() {
    const curSeason = root.getAttribute('data-season');
    if (
      curSeason === 'christmas' ||
      curSeason === 'tet' ||
      motionTier !== 'enhanced' ||
      prefersReducedMotion ||
      window.innerWidth <= 900 ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    const mediaFrame = document.querySelector('.hero-media-frame');
    const heroStage = document.querySelector('.hero-stage');
    const dayImg = document.querySelector('.hero-img-day');
    const nightImg = document.querySelector('.hero-img-night');
    if (!mediaFrame || !heroStage || !dayImg || !nightImg) return;

    const bench = (window.__peachyDepthBenchmark = {
      supported: false,
      active: false,
      dpr: 1,
      frames: 0,
      avgFrameMs: 0,
      maxFrameMs: 0,
      fallbackReason: null,
    });

    const glCanvas = document.createElement('canvas');
    glCanvas.className = 'hero-webgl-canvas';
    glCanvas.setAttribute('aria-hidden', 'true');
    const gl = glCanvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'default' });
    if (!gl) {
      bench.fallbackReason = 'no-webgl';
      return;
    }
    bench.supported = true;

    const vsSrc = `
      attribute vec2 aPos;
      varying vec2 vUv;
      void main() {
        vUv = aPos * 0.5 + 0.5;
        gl_Position = vec4(aPos, 0.0, 1.0);
      }
    `;
    const fsSrc = `
      precision mediump float;
      varying vec2 vUv;
      uniform sampler2D uDayTex;
      uniform sampler2D uNightTex;
      uniform vec2 uScale;
      uniform vec2 uMouse;
      uniform float uNightMix;

      vec2 coverUv(vec2 uv) {
        vec2 centered = (uv - vec2(0.5, 0.58)) * uScale + vec2(0.5, 0.58);
        return clamp(centered, 0.002, 0.998);
      }

      float opticalDepth(vec2 uv) {
        float lantern = exp(-dot((uv - vec2(0.56, 0.50)) * vec2(1.4, 1.0), (uv - vec2(0.56, 0.50)) * vec2(1.4, 1.0)) * 7.5);
        float edges = smoothstep(0.18, 0.95, abs(uv.x - 0.5) * 1.4) * 0.45 + smoothstep(0.65, 0.05, uv.y) * 0.42;
        return clamp(lantern * 0.72 + edges * 0.42, 0.0, 1.0);
      }

      void main() {
        vec2 cuv = coverUv(vUv);
        float d = opticalDepth(cuv);
        vec2 shift = uMouse * (d - 0.35) * 0.011;
        vec2 sampleUv = clamp(cuv + shift, 0.002, 0.998);
        vec4 dayCol = texture2D(uDayTex, sampleUv);
        vec4 nightCol = texture2D(uNightTex, sampleUv);
        float radialMix = clamp(uNightMix * 1.35 - length((cuv - vec2(0.56, 0.50)) * vec2(1.0, 1.25)) * 0.42 * (1.0 - abs(uNightMix * 2.0 - 1.0)), 0.0, 1.0);
        gl_FragColor = mix(dayCol, nightCol, uNightMix > 0.999 ? 1.0 : (uNightMix < 0.001 ? 0.0 : radialMix));
      }
    `;

    function compile(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
      return s;
    }

    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) {
      bench.fallbackReason = 'shader-compile';
      return;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      bench.fallbackReason = 'program-link';
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uDayTex = gl.getUniformLocation(prog, 'uDayTex');
    const uNightTex = gl.getUniformLocation(prog, 'uNightTex');
    const uScale = gl.getUniformLocation(prog, 'uScale');
    const uMouse = gl.getUniformLocation(prog, 'uMouse');
    const uNightMix = gl.getUniformLocation(prog, 'uNightMix');

    function loadTex(unit, imgEl) {
      return new Promise((resolve) => {
        const ready = (img) => {
          const tex = gl.createTexture();
          gl.activeTexture(gl.TEXTURE0 + unit);
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
          resolve({ tex, w: img.naturalWidth || 1600, h: img.naturalHeight || 900 });
        };
        if (imgEl.complete && imgEl.naturalWidth > 0) {
          ready(imgEl);
        } else {
          const tmp = new Image();
          tmp.onload = () => ready(tmp);
          tmp.onerror = () => resolve(null);
          tmp.src = imgEl.currentSrc || imgEl.src;
        }
      });
    }

    Promise.all([loadTex(0, dayImg), loadTex(1, nightImg)]).then(([dayInfo, nightInfo]) => {
      if (!dayInfo || !nightInfo) {
        bench.fallbackReason = 'texture-load';
        return;
      }

      gl.uniform1i(uDayTex, 0);
      gl.uniform1i(uNightTex, 1);

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      bench.dpr = dpr;
      let cw = 1;
      let ch = 1;
      let sx = 1;
      let sy = 1;

      function syncSize() {
        const rect = mediaFrame.getBoundingClientRect();
        cw = Math.max(1, Math.round(rect.width * dpr));
        ch = Math.max(1, Math.round(rect.height * dpr));
        glCanvas.width = cw;
        glCanvas.height = ch;
        gl.viewport(0, 0, cw, ch);
        const canvasAspect = cw / ch;
        const imgAspect = (nightInfo.w || 1600) / (nightInfo.h || 900);
        if (canvasAspect > imgAspect) {
          sx = 1;
          sy = imgAspect / canvasAspect;
        } else {
          sx = canvasAspect / imgAspect;
          sy = 1;
        }
        gl.uniform2f(uScale, sx, sy);
      }

      mediaFrame.insertBefore(glCanvas, nightImg.nextSibling);
      syncSize();
      window.addEventListener('resize', () => {
        if (window.innerWidth <= 900) {
          glCanvas.classList.remove('is-ready');
          bench.active = false;
          bench.fallbackReason = 'mobile-viewport';
          return;
        }
        syncSize();
        scheduleDraw();
      }, { passive: true });

      let mx = 0;
      let my = 0;
      let tmx = 0;
      let tmy = 0;
      let mix = root.getAttribute('data-theme') === 'night' ? 1 : 0;
      let targetMix = mix;
      let rafId = null;
      let slowFrames = 0;
      let lastTs = 0;
      let totalMs = 0;

      function teardown(reason) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
        bench.active = false;
        bench.fallbackReason = reason;
        glCanvas.classList.remove('is-ready');
      }

      function draw(ts) {
        if (document.hidden || window.scrollY > window.innerHeight * 1.18) {
          rafId = null;
          lastTs = 0;
          return;
        }

        if (lastTs) {
          const dt = ts - lastTs;
          if (dt > 0 && dt < 250) {
            bench.frames += 1;
            totalMs += dt;
            bench.avgFrameMs = Number((totalMs / bench.frames).toFixed(2));
            if (dt > bench.maxFrameMs) bench.maxFrameMs = Number(dt.toFixed(2));
            slowFrames = dt > 24 ? slowFrames + 1 : 0;
            if (slowFrames >= 8) {
              teardown('fps-watchdog');
              return;
            }
          }
        }
        lastTs = ts;

        mx += (tmx - mx) * 0.1;
        my += (tmy - my) * 0.1;
        mix += (targetMix - mix) * 0.085;
        if (Math.abs(targetMix - mix) < 0.002) mix = targetMix;

        gl.uniform2f(uMouse, mx, my);
        gl.uniform1f(uNightMix, mix);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        const moving = Math.abs(tmx - mx) > 0.001 || Math.abs(tmy - my) > 0.001 || mix !== targetMix;
        if (moving) {
          rafId = requestAnimationFrame(draw);
        } else {
          rafId = null;
          lastTs = 0;
        }
      }

      function scheduleDraw() {
        if (!bench.active || document.hidden) return;
        if (!rafId) rafId = requestAnimationFrame(draw);
      }

      heroStage.addEventListener('mousemove', (e) => {
        const rect = heroStage.getBoundingClientRect();
        tmx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        tmy = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
        scheduleDraw();
      }, { passive: true });

      heroStage.addEventListener('mouseleave', () => {
        tmx = 0;
        tmy = 0;
        scheduleDraw();
      }, { passive: true });

      const themeObs = new MutationObserver(() => {
        targetMix = root.getAttribute('data-theme') === 'night' ? 1 : 0;
        scheduleDraw();
      });
      themeObs.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

      glCanvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        teardown('context-lost');
      });

      bench.active = true;
      gl.uniform2f(uMouse, 0, 0);
      gl.uniform1f(uNightMix, mix);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      glCanvas.classList.add('is-ready');
    });
  }

  /* ------------------------------------------------------------------------
     11. Ambient Studio Music Player (Playlist, Soft Fade, Smart Video Ducking)
     ------------------------------------------------------------------------ */
  function initAmbientMusic() {
    const dock = document.getElementById('music-dock');
    const popover = document.getElementById('music-popover');
    const toggleBtn = document.getElementById('music-toggle-btn');
    const menuBtn = document.getElementById('music-menu-btn');
    const pillLabel = document.getElementById('music-pill-label');
    const popTitle = document.getElementById('music-pop-title');
    const popSub = document.getElementById('music-pop-sub');
    const popClose = document.getElementById('music-pop-close');
    const popPlayBtn = document.getElementById('music-pop-play');
    const popPlayIcon = document.getElementById('music-pop-play-icon');
    const popPlayLabel = document.getElementById('music-pop-play-label');
    const prevBtn = document.getElementById('music-prev-btn');
    const nextBtn = document.getElementById('music-next-btn');
    const volSlider = document.getElementById('music-vol-slider');
    const volPct = document.getElementById('music-vol-pct');
    const volLabel = document.getElementById('music-vol-label');
    const duckNote = document.getElementById('music-duck-note');
    const playlistSec = document.getElementById('music-playlist-section');
    const playlistKicker = document.getElementById('music-playlist-kicker');
    const playlistList = document.getElementById('music-playlist-list');
    const audioEl = document.getElementById('ambient-audio');

    if (!dock || !audioEl) return;

    let config = {
      enabled: false,
      autoplayMode: 'first-touch',
      playMode: 'playlist',
      defaultVolume: 25,
      activeTrackId: '',
      tracks: [],
    };
    let currentIdx = 0;
    let isPlaying = false;
    let wantPlay = false;
    let isDucked = false;
    let pausedByTab = false;
    let firstTouchArmed = false;
    let fadeRaf = null;
    let userVolume = (() => {
      try {
        const saved = localStorage.getItem('peachy-music-vol');
        if (saved !== null) {
          const n = Number(saved);
          if (Number.isFinite(n) && n >= 0 && n <= 1) return n;
        }
      } catch (_) {}
      return 0.25;
    })();

    function getMusicLabels() {
      const d = getDict();
      if (d && d.music) return d.music;
      return currentLang === 'vi'
        ? {
            pillOff: 'Nhạc nền',
            pillOn: 'Đang phát',
            togglePlay: 'Phát nhạc nền studio',
            togglePause: 'Tạm dừng nhạc nền',
            menuLabel: 'Mở trình điều khiển nhạc nền',
            duckingNote: 'Tự hạ nhỏ khi đang bật tiếng video',
            volumeLabel: 'Âm lượng',
            playlistLabel: 'DANH SÁCH NHẠC',
            prevTrack: 'Bài trước',
            nextTrack: 'Bài tiếp theo',
          }
        : {
            pillOff: 'Music',
            pillOn: 'Playing',
            togglePlay: 'Play studio background music',
            togglePause: 'Pause studio background music',
            menuLabel: 'Open music player controls',
            duckingNote: 'Softened while video sound is playing',
            volumeLabel: 'Volume',
            playlistLabel: 'STUDIO PLAYLIST',
            prevTrack: 'Previous track',
            nextTrack: 'Next track',
          };
    }

    function cancelFade() {
      if (fadeRaf) {
        cancelAnimationFrame(fadeRaf);
        fadeRaf = null;
      }
    }

    function getTargetVolume() {
      if (userVolume <= 0) return 0;
      return isDucked ? Math.min(userVolume * 0.14, 0.045) : userVolume;
    }

    function rampVolumeTo(target, durationMs = 650, onDone = null) {
      cancelFade();
      const clampedTarget = Math.max(0, Math.min(1, target));
      const startVol = Number.isFinite(audioEl.volume) ? audioEl.volume : 0;
      if (durationMs <= 0 || Math.abs(clampedTarget - startVol) < 0.004 || prefersReducedMotion) {
        audioEl.volume = clampedTarget;
        if (typeof onDone === 'function') onDone();
        return;
      }
      const startTime = performance.now();
      function step(now) {
        const t = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - t, 2);
        audioEl.volume = Math.max(0, Math.min(1, startVol + (clampedTarget - startVol) * eased));
        if (t < 1) {
          fadeRaf = requestAnimationFrame(step);
        } else {
          fadeRaf = null;
          if (typeof onDone === 'function') onDone();
        }
      }
      fadeRaf = requestAnimationFrame(step);
    }

    function isAnyPageVideoWithSoundPlaying() {
      const vids = [
        document.getElementById('gallery-video'),
        document.getElementById('dragon-video'),
        document.querySelector('#journal-modal-media video'),
      ];
      return vids.some((v) => v && !v.paused && !v.ended && !v.muted && v.volume > 0);
    }

    function syncDucking() {
      const nextDuck = isAnyPageVideoWithSoundPlaying();
      if (nextDuck === isDucked) return;
      isDucked = nextDuck;
      dock.classList.toggle('is-ducked', isDucked);
      if (duckNote) duckNote.classList.toggle('is-hidden', !isDucked);
      if (isPlaying && !audioEl.paused) {
        rampVolumeTo(getTargetVolume(), isDucked ? 380 : 720);
      }
    }

    window.__syncAmbientAudioDucking = syncDucking;

    [document.getElementById('gallery-video'), document.getElementById('dragon-video')].forEach((vid) => {
      if (!vid) return;
      ['play', 'pause', 'ended', 'volumechange'].forEach((evt) => {
        vid.addEventListener(evt, syncDucking);
      });
    });

    function syncPlayerUI() {
      const L = getMusicLabels();
      const trk = config.tracks[currentIdx] || null;
      const playing = Boolean(isPlaying && !audioEl.paused);

      dock.classList.toggle('is-playing', playing);
      dock.classList.toggle('is-ready-hint', config.tracks.length > 0 && !playing);

      if (toggleBtn) {
        toggleBtn.setAttribute('aria-pressed', String(playing));
        toggleBtn.setAttribute('aria-label', playing ? L.togglePause : L.togglePlay);
        toggleBtn.title = playing ? L.togglePause : L.togglePlay;
      }
      if (menuBtn) {
        menuBtn.setAttribute('aria-label', L.menuLabel);
      }
      if (pillLabel) {
        pillLabel.textContent = playing && trk ? trk.title : L.pillOff;
      }
      if (popTitle) popTitle.textContent = trk ? trk.title : 'Peachy Studio';
      if (popSub) {
        popSub.textContent = trk && trk.subtitle ? trk.subtitle : '';
        popSub.classList.toggle('is-hidden', !(trk && trk.subtitle));
      }
      if (popPlayIcon) popPlayIcon.textContent = playing ? '⏸' : '▶';
      if (popPlayLabel) popPlayLabel.textContent = playing ? (currentLang === 'vi' ? 'Tạm dừng' : 'Pause') : (currentLang === 'vi' ? 'Phát nhạc' : 'Play');
      if (popPlayBtn) popPlayBtn.setAttribute('aria-label', playing ? L.togglePause : L.togglePlay);
      if (duckNote) duckNote.textContent = L.duckingNote;
      if (volLabel) volLabel.textContent = L.volumeLabel;
      if (playlistKicker) playlistKicker.textContent = L.playlistLabel;
      if (prevBtn) {
        prevBtn.title = L.prevTrack;
        prevBtn.setAttribute('aria-label', L.prevTrack);
      }
      if (nextBtn) {
        nextBtn.title = L.nextTrack;
        nextBtn.setAttribute('aria-label', L.nextTrack);
      }

      const pct = Math.round(userVolume * 100);
      if (volSlider) volSlider.value = String(pct);
      if (volPct) volPct.textContent = `${pct}%`;

      const multi = config.tracks.length > 1;
      if (prevBtn) prevBtn.classList.toggle('is-hidden', !multi);
      if (nextBtn) nextBtn.classList.toggle('is-hidden', !multi);
      if (playlistSec) playlistSec.classList.toggle('is-hidden', !multi);

      if (playlistList) {
        playlistList.querySelectorAll('.music-track-item').forEach((btn, idx) => {
          btn.classList.toggle('is-active', idx === currentIdx);
        });
      }
    }

    window.__updateMusicI18n = syncPlayerUI;

    function renderPlaylist() {
      if (!playlistList) return;
      playlistList.innerHTML = '';
      config.tracks.forEach((trk, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `music-track-item${idx === currentIdx ? ' is-active' : ''}`;
        btn.innerHTML = `<span class="mono" style="opacity:0.65;font-size:0.65rem;">${String(idx + 1).padStart(2, '0')}</span><span>${escHtml(trk.title)}</span>`;
        btn.addEventListener('click', () => {
          selectTrack(idx, true);
        });
        playlistList.appendChild(btn);
      });
    }

    function selectTrack(idx, autoPlay = false) {
      if (!config.tracks.length) return;
      const len = config.tracks.length;
      currentIdx = ((idx % len) + len) % len;
      const trk = config.tracks[currentIdx];
      const nextSrc = safeAudioUrl(trk.url, '');
      if (!nextSrc) return;
      if (audioEl.getAttribute('src') !== nextSrc) {
        audioEl.setAttribute('src', nextSrc);
        audioEl.load();
      }
      renderPlaylist();
      syncPlayerUI();
      if (autoPlay) {
        playMusic();
      }
    }

    function playMusic() {
      const trk = config.tracks[currentIdx];
      if (!trk) return;
      const src = safeAudioUrl(trk.url, '');
      if (!src) return;
      if (audioEl.getAttribute('src') !== src) {
        audioEl.setAttribute('src', src);
      }
      wantPlay = true;
      pausedByTab = false;
      try { sessionStorage.setItem('peachy-music-pref', 'on'); } catch (_) {}

      syncDucking();
      audioEl.volume = 0;
      const p = audioEl.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          isPlaying = true;
          syncPlayerUI();
          rampVolumeTo(getTargetVolume(), 950);
        }).catch(() => {
          isPlaying = false;
          syncPlayerUI();
        });
      } else {
        isPlaying = true;
        syncPlayerUI();
        rampVolumeTo(getTargetVolume(), 950);
      }
    }

    function pauseMusic(saveUserPref = true) {
      wantPlay = false;
      isPlaying = false;
      if (saveUserPref) {
        try { sessionStorage.setItem('peachy-music-pref', 'off'); } catch (_) {}
      }
      syncPlayerUI();
      rampVolumeTo(0, 360, () => {
        if (!wantPlay) audioEl.pause();
      });
    }

    function togglePlay() {
      if (isPlaying && !audioEl.paused) {
        pauseMusic(true);
      } else {
        playMusic();
      }
    }

    function setPopoverOpen(open) {
      if (!popover || !menuBtn) return;
      popover.classList.toggle('is-open', open);
      popover.setAttribute('aria-hidden', String(!open));
      menuBtn.setAttribute('aria-expanded', String(open));
    }

    if (toggleBtn) toggleBtn.addEventListener('click', togglePlay);
    if (popPlayBtn) popPlayBtn.addEventListener('click', togglePlay);
    if (menuBtn && popover) {
      menuBtn.addEventListener('click', () => {
        setPopoverOpen(!popover.classList.contains('is-open'));
      });
    }
    if (popClose) popClose.addEventListener('click', () => setPopoverOpen(false));
    if (prevBtn) prevBtn.addEventListener('click', () => selectTrack(currentIdx - 1, true));
    if (nextBtn) nextBtn.addEventListener('click', () => selectTrack(currentIdx + 1, true));

    if (volSlider) {
      volSlider.addEventListener('input', (e) => {
        const val = Math.max(0, Math.min(100, Number(e.target.value) || 0));
        userVolume = val / 100;
        if (volPct) volPct.textContent = `${val}%`;
        try { localStorage.setItem('peachy-music-vol', String(userVolume)); } catch (_) {}
        cancelFade();
        if (isPlaying && !audioEl.paused) {
          audioEl.volume = getTargetVolume();
        }
      });
    }

    audioEl.addEventListener('ended', () => {
      if (!config.tracks.length) return;
      if (config.playMode === 'playlist' && config.tracks.length > 1) {
        selectTrack(currentIdx + 1, true);
      } else {
        audioEl.currentTime = 0;
        audioEl.play().catch(() => {});
      }
    });

    audioEl.addEventListener('play', () => {
      isPlaying = true;
      syncPlayerUI();
    });
    audioEl.addEventListener('pause', () => {
      if (!pausedByTab) {
        isPlaying = false;
        syncPlayerUI();
      }
    });

    document.addEventListener('click', (e) => {
      if (popover && popover.classList.contains('is-open') && !dock.contains(e.target)) {
        setPopoverOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && popover && popover.classList.contains('is-open')) {
        setPopoverOpen(false);
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (!config.enabled || !config.tracks.length) return;
      if (document.hidden) {
        if (!audioEl.paused) {
          pausedByTab = true;
          cancelFade();
          audioEl.pause();
        }
      } else if (pausedByTab && wantPlay) {
        pausedByTab = false;
        playMusic();
      }
    });

    function onFirstGesture(e) {
      firstTouchArmed = false;
      window.removeEventListener('pointerdown', onFirstGesture, true);
      window.removeEventListener('keydown', onFirstGesture, true);
      if (!config.enabled || !config.tracks.length) return;
      if (e.target && dock.contains(e.target)) return;
      let pref = '';
      try { pref = sessionStorage.getItem('peachy-music-pref') || ''; } catch (_) {}
      if (pref === 'off' || isPlaying || wantPlay) return;
      playMusic();
    }

    function armFirstTouchIfNeeded() {
      let pref = '';
      try { pref = sessionStorage.getItem('peachy-music-pref') || ''; } catch (_) {}
      if (config.enabled && config.tracks.length && config.autoplayMode === 'first-touch' && pref !== 'off' && !isPlaying && !firstTouchArmed) {
        firstTouchArmed = true;
        window.addEventListener('pointerdown', onFirstGesture, { capture: true, passive: true });
        window.addEventListener('keydown', onFirstGesture, { capture: true, passive: true });
      }
    }

    window.__applyMusicConfig = function applyMusicConfig(raw) {
      const next = raw && typeof raw === 'object' ? raw : null;
      const validTracks = next && Array.isArray(next.tracks)
        ? next.tracks
            .map((t, i) => ({
              id: String((t && t.id) || `trk_${i + 1}`),
              title: String((t && t.title) || `Track ${i + 1}`).trim(),
              subtitle: String((t && t.subtitle) || '').trim(),
              url: safeAudioUrl(t && t.url, ''),
            }))
            .filter((t) => Boolean(t.url))
        : [];

      const hadCustomVol = (() => {
        try { return localStorage.getItem('peachy-music-vol') !== null; } catch (_) { return false; }
      })();

      config = {
        enabled: Boolean(next && next.enabled !== false && validTracks.length > 0),
        autoplayMode: next && next.autoplayMode === 'manual' ? 'manual' : 'first-touch',
        playMode: next && next.playMode === 'single' ? 'single' : 'playlist',
        defaultVolume: next && Number.isFinite(Number(next.defaultVolume)) ? Math.min(80, Math.max(5, Number(next.defaultVolume))) : 25,
        activeTrackId: next && next.activeTrackId ? String(next.activeTrackId) : (validTracks[0] ? validTracks[0].id : ''),
        tracks: validTracks,
      };

      if (!hadCustomVol) {
        userVolume = config.defaultVolume / 100;
      }

      if (!config.enabled || !config.tracks.length) {
        dock.classList.add('is-hidden');
        setPopoverOpen(false);
        pauseMusic(false);
        audioEl.removeAttribute('src');
        return;
      }

      dock.classList.remove('is-hidden');
      const activeIdx = config.tracks.findIndex((t) => t.id === config.activeTrackId);
      const nextIdx = activeIdx >= 0 ? activeIdx : 0;
      const currentUrl = audioEl.getAttribute('src') || '';
      const stillExists = config.tracks.findIndex((t) => t.url === currentUrl);
      const keepCurrent = isPlaying && stillExists >= 0 && config.tracks[nextIdx].url === currentUrl;
      if (!keepCurrent) {
        selectTrack(nextIdx, isPlaying);
      } else {
        currentIdx = stillExists;
        renderPlaylist();
        syncPlayerUI();
      }
      armFirstTouchIfNeeded();
    };
  }

  /* ------------------------------------------------------------------------
     12. Peachy Seasonal Universe Coordinator (Registry-Driven Zero-Bloat Loader)
         Active Themes: default | christmas | tet
         Future Extension Points: spring | summer | autumn (Coming Soon)
     ------------------------------------------------------------------------ */
  function initSeasonalThemeManager() {
    const SEASON_REGISTRY = {
      christmas: {
        id: 'christmas',
        available: true,
        cssId: 'peachy-christmas-css',
        cssHref: './christmas.css?v=10',
        jsId: 'peachy-christmas-js',
        jsHref: './christmas.js?v=10',
        globalKey: 'PeachyChristmas',
      },
      tet: {
        id: 'tet',
        available: true,
        cssId: 'peachy-tet-css',
        cssHref: './tet.css?v=3',
        jsId: 'peachy-tet-js',
        jsHref: './tet.js?v=3',
        globalKey: 'PeachyTet',
      },
      spring: { id: 'spring', available: false },
      summer: {
        id: 'summer',
        available: true,
        cssId: 'peachy-summer-css',
        cssHref: './summer.css?v=2',
        jsId: 'peachy-summer-js',
        jsHref: './summer.js?v=2',
        globalKey: 'PeachySummer',
      },
      autumn: {
        id: 'autumn',
        available: true,
        cssId: 'peachy-autumn-css',
        cssHref: './autumn.css?v=1',
        jsId: 'peachy-autumn-js',
        jsHref: './autumn.js?v=1',
        globalKey: 'PeachyAutumn',
      },
    };

    window.__PEACHY_SEASON_REGISTRY__ = SEASON_REGISTRY;

    let activeKey = '';
    let isTransitioning = false;
    let isLockedPreview = Boolean(window.__PEACHY_SEASON__ && window.__PEACHY_SEASON__.isPreview);

    function normalizeSeason(raw) {
      const src = raw && typeof raw === 'object' ? raw : {};
      let active = String(src.activeTheme || '').trim().toLowerCase();
      if (!active && src.christmasEnabled === true) active = 'christmas';
      const entry = SEASON_REGISTRY[active];
      const validId = entry && entry.available ? active : 'default';
      const rawDur = String(src.introDuration ?? '1.5').trim();
      const rawFreq = String(src.introFrequency || 'session').trim().toLowerCase();
      return {
        activeTheme: validId,
        effectsEnabled: src.effectsEnabled !== false,
        snowfallEnabled: src.snowfallEnabled !== false,
        introEnabled: src.introEnabled !== false,
        introDuration: ['0.8', '1.2', '1.5', '1.8'].includes(rawDur) ? rawDur : '1.5',
        introFrequency: ['session', 'first', 'always'].includes(rawFreq) ? rawFreq : 'session',
        announcementEnabled: src.announcementEnabled !== false,
        isPreview: Boolean(src.isPreview),
      };
    }

    function ensureSeasonCss(meta) {
      if (document.getElementById(meta.cssId)) return;
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = meta.cssHref;
      link.id = meta.cssId;
      document.head.appendChild(link);
    }

    function ensureSeasonJs(meta, onReady) {
      if (window[meta.globalKey]) {
        onReady();
        return;
      }
      const existing = document.getElementById(meta.jsId);
      if (existing) {
        existing.addEventListener('load', onReady, { once: true });
        return;
      }
      const script = document.createElement('script');
      script.src = meta.jsHref;
      script.id = meta.jsId;
      script.defer = true;
      script.addEventListener('load', onReady, { once: true });
      document.body.appendChild(script);
    }

    function deactivateOtherSeasons(keepId = '') {
      let deactivatedAny = false;
      Object.values(SEASON_REGISTRY).forEach((meta) => {
        if (!meta.available || meta.id === keepId) return;
        const engine = window[meta.globalKey];
        const cssEl = document.getElementById(meta.cssId);
        const wasMounted = Boolean((engine && engine.mounted) || cssEl || root.getAttribute('data-season') === meta.id);
        if (engine && typeof engine.destroy === 'function') {
          engine.destroy();
        }
        if (cssEl) cssEl.remove();
        if (wasMounted) deactivatedAny = true;
      });
      return deactivatedAny;
    }

    function applySeason(rawCfg) {
      if (isTransitioning) return;
      const cfg = normalizeSeason(rawCfg);
      const nextKey = JSON.stringify(cfg);
      if (nextKey === activeKey) return;
      activeKey = nextKey;
      isTransitioning = true;

      try {
        const meta = SEASON_REGISTRY[cfg.activeTheme];
        if (meta && meta.available) {
          const switchedFromOther = deactivateOtherSeasons(cfg.activeTheme);
          if (switchedFromOther) {
            applyLanguage(currentLang);
          }
          window.__PEACHY_SEASON__ = cfg;
          root.setAttribute('data-season', cfg.activeTheme);
          ensureSeasonCss(meta);
          ensureSeasonJs(meta, () => {
            const engine = window[meta.globalKey];
            if (engine && window.__PEACHY_SEASON__ && window.__PEACHY_SEASON__.activeTheme === cfg.activeTheme) {
              engine.mount(window.__PEACHY_SEASON__);
              if (window.PeachyContentStudio && typeof window.PeachyContentStudio.applyToDocument === 'function') {
                window.PeachyContentStudio.applyToDocument();
              }
            }
          });
        } else {
          const wasSeasonal = deactivateOtherSeasons('');
          root.setAttribute('data-season', 'default');
          window.__PEACHY_SEASON__ = { activeTheme: 'default', isPreview: false };
          if (wasSeasonal) {
            applyLanguage(currentLang, false);
            applyTheme(root.getAttribute('data-theme') || 'night', false);
          } else if (window.PeachyContentStudio && typeof window.PeachyContentStudio.applyToDocument === 'function') {
            window.PeachyContentStudio.applyToDocument();
          }
        }
      } finally {
        isTransitioning = false;
      }
    }

    window.__syncSeasonalTheme = function syncSeasonalTheme(rawCfg) {
      if (isLockedPreview) return;
      const cfg = normalizeSeason(rawCfg);
      if (cfg.introEnabled === false) {
        const preloader = document.getElementById('intro-preloader');
        document.body.classList.remove('is-intro-active');
        if (preloader) preloader.classList.add('is-done');
      }
      applySeason(rawCfg);
    };

    window.__applyPreviewSeason = function applyPreviewSeason(seasonId) {
      if (!window.PeachyContentStudio || !window.PeachyContentStudio.isPreviewMode()) return;
      isLockedPreview = true;
      applySeason({
        activeTheme: seasonId,
        effectsEnabled: true,
        snowfallEnabled: true,
        introEnabled: false,
        announcementEnabled: true,
        isPreview: true,
      });
    };

    // 1. Honor SSR-injected config from VPS server.js first
    if (window.__PEACHY_SEASON__ && typeof window.__PEACHY_SEASON__ === 'object') {
      const bootCfg = normalizeSeason(window.__PEACHY_SEASON__);
      if (bootCfg.isPreview) isLockedPreview = true;
      if (bootCfg.activeTheme !== 'default') {
        applySeason(bootCfg);
      } else {
        root.setAttribute('data-season', 'default');
      }
      return;
    }

    // 2. Fallback for static / Vercel hosting: check signed preview token or local demo preview
    const params = new URLSearchParams(window.location.search);
    const previewToken = params.get('season_preview');
    if (previewToken) {
      fetch(`/api/theme-preview?token=${encodeURIComponent(previewToken)}`, { cache: 'no-store' })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && data.ok && data.valid && data.config) {
            isLockedPreview = true;
            applySeason({ ...data.config, isPreview: true });
          }
        })
        .catch(() => {});
      return;
    }

    if (params.get('local_season_preview') === '1') {
      try {
        const raw = sessionStorage.getItem('peachy-local-season-preview');
        if (raw) {
          isLockedPreview = true;
          applySeason({ ...JSON.parse(raw), isPreview: true });
        }
      } catch (_) {}
    }
  }

  function initMotion() {
    if (typeof window.gsap !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    applyLanguage(currentLang);
    initSeasonalThemeManager();
    initAmbientMusic();
    initStudioJournal();
    initCmsContent();
    initScrollReveals();
    initMicroAnimations();
    runIntroPreloader();

    // Lazy mount optional P2 WebGL depth shader after initial paint settles (0 LCP impact)
    window.addEventListener('load', () => {
      setTimeout(initHeroDepthShader, 450);
    }, { once: true });
  }

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', initMotion);
  } else {
    initMotion();
  }
})();
