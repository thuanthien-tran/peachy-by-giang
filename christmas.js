/* ==========================================================================
   PEACHY BY GIANG — CHRISTMAS WONDERLAND ENGINE (christmas.js)
   Modular seasonal presentation & cinematic motion layer.
   - Loaded ONLY when Christmas Theme is published or securely previewed.
   - Full lifecycle mount() / destroy() with zero lingering listeners or RAFs.
   - Preserves 100% of business logic, products, forms, audio & Day/Night state.
   ========================================================================== */

(() => {
  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const CHRISTMAS_COPY = {
    en: {
      introScript: 'Season’s Greetings',
      heroRibbon: 'A Tiny World of Christmas Magic',
      heroEyebrow: 'WINTER ATELIER EDITION  ·  HAND-SCULPTED IN VIETNAM  ·  SHIPS WORLDWIDE',
      heroTitleHtml: 'A little <em class="serif-it glow-word">Christmas</em> magic,<br />handcrafted with love.',
      heroSubtitle:
        'Step into a tiny winter sanctuary of hand-sculpted clay dioramas and built-in warm lights—crafted millimeter by millimeter to glow on your desk or bedside.',
      heroCta: 'Explore Christmas Magic',
      heroLightToDay: 'Daylight · Lights Off',
      heroLightToNight: 'Christmas Lights On',
      heroCaptionDay: 'VIEWING: SNOW-LIT WOODLAND ATELIER (CHRISTMAS DAYLIGHT)',
      heroCaptionNight: 'VIEWING: GLOWING WINTER LANTERN SANCTUARY (CHRISTMAS NIGHT)',
      globeBtn: 'Shake Snow Globe',
      keepsakeTag: '✦ HANDCRAFTED HOLIDAY KEEPSAKE · 1 OF 1',
      footerScript: 'Season’s Greetings from Giang',
      footerWish: 'May the little things bring you the loveliest Christmas.',
      previewTag: 'PREVIEW',
      previewText: 'Christmas Wonderland',
      previewExit: 'Exit',
    },
    vi: {
      introScript: 'Giáng sinh an lành',
      heroRibbon: 'Thế giới nhỏ, Giáng sinh diệu kỳ',
      heroEyebrow: 'PHIÊN BẢN XƯỞNG GIÁNG SINH  ·  NẶN TAY TẠI VIỆT NAM  ·  GIAO TOÀN CẦU',
      heroTitleHtml: 'Một chút <em class="serif-it glow-word">phép màu</em><br />Giáng sinh, nặn bằng tay.',
      heroSubtitle:
        'Bước vào thế giới mùa đông thu nhỏ với những mô hình đất sét nặn tay gắn đèn vàng ấm — tỉ mỉ từng milimet cho góc bàn và đầu giường của bạn.',
      heroCta: 'Khám Phá Phép Màu Giáng Sinh',
      heroLightToDay: 'Tắt Đèn · Ban Ngày',
      heroLightToNight: 'Bật Đèn Giáng Sinh',
      heroCaptionDay: 'ĐANG XEM: XƯỞNG THỦ CÔNG MÙA ĐÔNG (GIÁNG SINH BAN NGÀY)',
      heroCaptionNight: 'ĐANG XEM: ĐÈN LỒNG ĐÊM GIÁNG SINH (GIÁNG SINH ĐÊM)',
      globeBtn: 'Lắc Quả Cầu Tuyết',
      keepsakeTag: '✦ MÓN QUÀ THỦ CÔNG ĐỘC BẢN · 1 / 1',
      footerScript: 'Giáng sinh an lành từ Giang',
      footerWish: 'Mong những điều bé nhỏ mang đến cho bạn một mùa Giáng sinh thật dịu dàng.',
      previewTag: 'XEM TRƯỚC',
      previewText: 'Christmas Wonderland',
      previewExit: 'Thoát',
    },
  };

  function createGarlandSvg() {
    const bulbs = [
      { x: 110, y: 36 },
      { x: 205, y: 60 },
      { x: 315, y: 74 },
      { x: 430, y: 64 },
      { x: 540, y: 42 },
      { x: 650, y: 28 },
      { x: 750, y: 28 },
      { x: 860, y: 42 },
      { x: 970, y: 64 },
      { x: 1085, y: 74 },
      { x: 1195, y: 60 },
      { x: 1290, y: 36 },
    ];
    const bulbNodes = bulbs
      .map(
        (b, i) => `
        <circle class="xmas-fairy-halo" cx="${b.x}" cy="${b.y}" r="${i % 2 === 0 ? 15 : 12}" fill="url(#xmasBulbGlowGrad)" />
        <circle class="xmas-fairy-bulb" cx="${b.x}" cy="${b.y}" r="${i % 2 === 0 ? 4.2 : 3.4}" />
      `
      )
      .join('');

    return `
      <svg class="xmas-hero-garland" id="xmas-hero-garland" data-xmas-node="1" viewBox="0 0 1400 132" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <radialGradient id="xmasBulbGlowGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFE6A3" stop-opacity="0.95" />
            <stop offset="45%" stop-color="#F5C878" stop-opacity="0.35" />
            <stop offset="100%" stop-color="#F5C878" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="xmasWireGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#D8B778" stop-opacity="0.45" />
            <stop offset="50%" stop-color="#F5C878" stop-opacity="0.72" />
            <stop offset="100%" stop-color="#D8B778" stop-opacity="0.45" />
          </linearGradient>
        </defs>

        <!-- Delicate draped brass fairy-light wire -->
        <path d="M 0,8 Q 270,96 540,42 Q 700,14 860,42 Q 1130,96 1400,8" fill="none" stroke="url(#xmasWireGrad)" stroke-width="1.6" />
        <path d="M 0,2 Q 330,72 700,20 Q 1070,72 1400,2" fill="none" stroke="#D8B778" stroke-opacity="0.28" stroke-width="1" />

        <!-- Left botanical pine bough silhouette -->
        <g fill="#234638" opacity="0.88">
          <path d="M -8,-4 C 58,4 128,16 196,42 C 138,34 86,28 24,30 C 66,44 108,58 144,78 C 88,64 40,56 -8,52 Z" />
          <path d="M -4,8 C 46,24 94,48 128,84 C 78,66 36,54 -4,44 Z" fill="#345B46" opacity="0.78" />
        </g>
        <g fill="#A62F3C" opacity="0.92">
          <circle cx="52" cy="24" r="4.2" />
          <circle cx="64" cy="30" r="3.4" />
          <circle cx="46" cy="34" r="3.2" />
        </g>

        <!-- Right botanical pine bough silhouette -->
        <g fill="#234638" opacity="0.88">
          <path d="M 1408,-4 C 1342,4 1272,16 1204,42 C 1262,34 1314,28 1376,30 C 1334,44 1292,58 1256,78 C 1312,64 1360,56 1408,52 Z" />
          <path d="M 1404,8 C 1354,24 1306,48 1272,84 C 1322,66 1364,54 1404,44 Z" fill="#345B46" opacity="0.78" />
        </g>
        <g fill="#A62F3C" opacity="0.92">
          <circle cx="1348" cy="24" r="4.2" />
          <circle cx="1336" cy="30" r="3.4" />
          <circle cx="1354" cy="34" r="3.2" />
        </g>

        ${bulbNodes}
      </svg>
    `;
  }

  function createLeftOrnamentHtml() {
    return `
      <div class="xmas-ornament-wrap xmas-ornament-left" data-xmas-node="1" aria-hidden="true">
        <svg width="46" height="126" viewBox="0 0 46 126">
          <defs>
            <linearGradient id="xmasGoldOrn" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#FFF0C2" />
              <stop offset="50%" stop-color="#DFBA72" />
              <stop offset="100%" stop-color="#A67932" />
            </linearGradient>
          </defs>
          <line x1="23" y1="0" x2="23" y2="76" stroke="#DFBA72" stroke-opacity="0.72" stroke-width="1.2" />
          <circle cx="23" cy="78" r="3.5" fill="none" stroke="#DFBA72" stroke-width="1.3" />
          <!-- Sculpted 8-point Bethlehem star -->
          <path d="M 23,82 L 26.5,96 L 40,99.5 L 26.5,103 L 23,117 L 19.5,103 L 6,99.5 L 19.5,96 Z" fill="url(#xmasGoldOrn)" />
          <path d="M 23,89 L 25,97.5 L 33.5,99.5 L 25,101.5 L 23,110 L 21,101.5 L 12.5,99.5 L 21,97.5 Z" fill="#FFF9EA" opacity="0.55" />
        </svg>
      </div>
    `;
  }

  function createRightOrnamentHtml() {
    return `
      <div class="xmas-ornament-wrap xmas-ornament-right" data-xmas-node="1" aria-hidden="true">
        <svg width="48" height="142" viewBox="0 0 48 142">
          <defs>
            <radialGradient id="xmasBaubleGrad" cx="35%" cy="32%" r="65%">
              <stop offset="0%" stop-color="#DA5C6A" />
              <stop offset="52%" stop-color="#9E2D3B" />
              <stop offset="100%" stop-color="#581622" />
            </radialGradient>
          </defs>
          <line x1="24" y1="0" x2="24" y2="92" stroke="#DFBA72" stroke-opacity="0.72" stroke-width="1.2" />
          <rect x="19" y="92" width="10" height="6" rx="2" fill="#DFBA72" />
          <circle cx="24" cy="115" r="18" fill="url(#xmasBaubleGrad)" stroke="#DFBA72" stroke-opacity="0.45" stroke-width="1" />
          <path d="M 10,115 Q 24,106 38,115 Q 24,124 10,115 Z" fill="none" stroke="#F5C878" stroke-opacity="0.55" stroke-width="1" />
          <ellipse cx="18" cy="108" rx="4.2" ry="6.2" transform="rotate(-24 18 108)" fill="#FFF9F1" opacity="0.22" />
        </svg>
      </div>
    `;
  }

  function createWaxSealHtml() {
    return `
      <svg class="xmas-wax-seal" data-xmas-node="1" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <radialGradient id="xmasWaxGrad" cx="34%" cy="30%" r="72%">
            <stop offset="0%" stop-color="#C94654" />
            <stop offset="55%" stop-color="#962735" />
            <stop offset="100%" stop-color="#5E1520" />
          </radialGradient>
        </defs>
        <path d="M32 3 C40 2 48 6 54 12 C60 19 62 28 60 36 C59 45 53 54 44 58 C36 62 25 61 17 56 C9 52 4 43 4 33 C3 23 8 13 16 8 C21 4 26 3 32 3 Z" fill="url(#xmasWaxGrad)" />
        <circle cx="32" cy="32" r="21" fill="none" stroke="#EBC986" stroke-opacity="0.72" stroke-width="1.35" />
        <circle cx="32" cy="32" r="17.5" fill="none" stroke="#EBC986" stroke-opacity="0.32" stroke-width="0.9" stroke-dasharray="2 2.5" />
        <text x="32" y="38" text-anchor="middle" fill="#F8DE9F" font-family="Playfair Display, Georgia, serif" font-style="italic" font-size="20" font-weight="600">P</text>
        <circle cx="43" cy="21" r="2" fill="#F8DE9F" opacity="0.85" />
      </svg>
    `;
  }

  function createFooterBotanicalSvg() {
    return `
      <svg class="xmas-footer-botanical" viewBox="0 0 280 42" aria-hidden="true">
        <path d="M 18,22 Q 76,12 124,22" fill="none" stroke="#D8B778" stroke-opacity="0.65" stroke-width="1.2" />
        <path d="M 262,22 Q 204,12 156,22" fill="none" stroke="#D8B778" stroke-opacity="0.65" stroke-width="1.2" />
        <g fill="#345B46" opacity="0.85">
          <ellipse cx="64" cy="17" rx="10" ry="3.4" transform="rotate(-18 64 17)" />
          <ellipse cx="92" cy="17" rx="9" ry="3.2" transform="rotate(14 92 17)" />
          <ellipse cx="216" cy="17" rx="10" ry="3.4" transform="rotate(18 216 17)" />
          <ellipse cx="188" cy="17" rx="9" ry="3.2" transform="rotate(-14 188 17)" />
        </g>
        <circle cx="78" cy="21" r="2.7" fill="#A62F3C" />
        <circle cx="202" cy="21" r="2.7" fill="#A62F3C" />
        <path d="M 140,6 L 143.2,17.2 L 154,20.5 L 143.2,23.8 L 140,35 L 136.8,23.8 L 126,20.5 L 136.8,17.2 Z" fill="#E6C27A" />
      </svg>
    `;
  }

  const controller = {
    mounted: false,
    config: null,
    cleanups: [],
    snowRaf: null,
    snowShakeFn: null,
    revealObs: null,

    getLang() {
      return document.documentElement.getAttribute('lang') === 'vi' ? 'vi' : 'en';
    },

    getCopy() {
      return CHRISTMAS_COPY[this.getLang()] || CHRISTMAS_COPY.en;
    },

    mount(cfg = {}) {
      const normalized = {
        activeTheme: 'christmas',
        effectsEnabled: cfg.effectsEnabled !== false,
        snowfallEnabled: cfg.snowfallEnabled !== false,
        introEnabled: cfg.introEnabled !== false,
        announcementEnabled: cfg.announcementEnabled !== false,
        isPreview: Boolean(cfg.isPreview),
      };
      if (this.mounted && this.config && JSON.stringify(this.config) === JSON.stringify(normalized)) {
        this.applyChristmasCopy();
        return;
      }
      this.destroy();
      this.config = normalized;

      root.setAttribute('data-season', 'christmas');
      root.setAttribute('data-xmas-effects', this.config.effectsEnabled ? 'on' : 'off');
      this.mounted = true;

      this.enhanceIntro();
      this.mountHeaderDecor();
      this.mountHeroWonderland();
      this.mountSectionDecorations();
      this.mountFooterCrest();
      if (this.config.isPreview) {
        this.mountPreviewBanner();
      }
      if (this.config.snowfallEnabled && !prefersReducedMotion) {
        this.mountSnowfallCanvas();
      }
      this.applyChristmasCopy();
      this.bindMicroInteractions();
    },

    enhanceIntro() {
      const preloader = document.getElementById('intro-preloader');
      if (!preloader) return;
      if (!this.config.introEnabled) {
        preloader.style.display = 'none';
        document.body.classList.remove('is-intro-active');
        return;
      }
      const stage = document.getElementById('intro-logo-stage');
      if (stage && !stage.querySelector('.xmas-intro-ring')) {
        const ring = document.createElement('span');
        ring.className = 'xmas-intro-ring';
        ring.setAttribute('data-xmas-node', '1');
        ring.setAttribute('aria-hidden', 'true');
        stage.appendChild(ring);
      }
      const center = preloader.querySelector('.intro-center');
      if (center && !center.querySelector('.xmas-intro-script')) {
        const scriptEl = document.createElement('p');
        scriptEl.className = 'xmas-intro-script';
        scriptEl.id = 'xmas-intro-script';
        scriptEl.setAttribute('data-xmas-node', '1');
        scriptEl.textContent = this.getCopy().introScript;
        center.appendChild(scriptEl);
      }
    },

    mountHeaderDecor() {
      const brandPill = document.querySelector('.site-header .brand-pill');
      if (brandPill && !brandPill.querySelector('.xmas-brand-star')) {
        const star = document.createElement('span');
        star.className = 'xmas-brand-star';
        star.setAttribute('data-xmas-node', '1');
        star.setAttribute('aria-hidden', 'true');
        star.textContent = '✦';
        brandPill.appendChild(star);
      }
    },

    mountHeroWonderland() {
      const heroStage = document.querySelector('#hero .hero-stage');
      const heroContent = document.querySelector('#hero .hero-content');
      const heroBottom = document.querySelector('#hero .hero-bottom-bar');
      if (!heroStage) return;

      if (this.config.effectsEnabled) {
        const rim = document.createElement('div');
        rim.className = 'xmas-hero-rim';
        rim.setAttribute('data-xmas-node', '1');
        rim.setAttribute('aria-hidden', 'true');
        heroStage.appendChild(rim);

        heroStage.insertAdjacentHTML('beforeend', createGarlandSvg());
        heroStage.insertAdjacentHTML('beforeend', createLeftOrnamentHtml());
        heroStage.insertAdjacentHTML('beforeend', createRightOrnamentHtml());

        // Gentle pointer sway on desktop ornaments (lightweight, passive)
        if (!prefersReducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          const ornaments = heroStage.querySelectorAll('.xmas-ornament-wrap');
          const onMove = (e) => {
            const rect = heroStage.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            ornaments.forEach((el, idx) => {
              const factor = idx === 0 ? 11 : -11;
              el.style.setProperty('--orn-x', `${(nx * factor).toFixed(1)}px`);
            });
          };
          const onLeave = () => {
            ornaments.forEach((el) => el.style.setProperty('--orn-x', '0px'));
          };
          heroStage.addEventListener('mousemove', onMove, { passive: true });
          heroStage.addEventListener('mouseleave', onLeave, { passive: true });
          this.cleanups.push(() => {
            heroStage.removeEventListener('mousemove', onMove);
            heroStage.removeEventListener('mouseleave', onLeave);
          });
        }
      }

      if (heroContent && this.config.announcementEnabled) {
        const ribbon = document.createElement('div');
        ribbon.className = 'xmas-hero-ribbon';
        ribbon.id = 'xmas-hero-ribbon';
        ribbon.setAttribute('data-xmas-node', '1');
        ribbon.textContent = this.getCopy().heroRibbon;
        heroContent.insertBefore(ribbon, heroContent.firstChild);
      }

      if (this.config.snowfallEnabled && !prefersReducedMotion) {
        const globeBtn = document.createElement('button');
        globeBtn.type = 'button';
        globeBtn.className = 'xmas-globe-btn';
        globeBtn.id = 'xmas-globe-btn';
        globeBtn.setAttribute('data-xmas-node', '1');
        globeBtn.innerHTML = `<span class="xmas-globe-icon" aria-hidden="true">❄</span><span id="xmas-globe-label">${this.getCopy().globeBtn}</span>`;
        const onGlobeClick = () => {
          globeBtn.classList.remove('is-shaking');
          void globeBtn.offsetWidth;
          globeBtn.classList.add('is-shaking');
          if (typeof this.snowShakeFn === 'function') this.snowShakeFn();
          const garland = document.getElementById('xmas-hero-garland');
          if (garland) {
            garland.classList.add('is-shimmering');
            setTimeout(() => garland.classList.remove('is-shimmering'), 1750);
          }
        };
        globeBtn.addEventListener('click', onGlobeClick);
        this.cleanups.push(() => globeBtn.removeEventListener('click', onGlobeClick));
        heroStage.appendChild(globeBtn);
      }
    },

    mountSectionDecorations() {
      // 02 / Creations keepsake holiday ribbon badge (keeps real product info untouched)
      const infoCard = document.querySelector('#creations .gallery-info-col .info-card');
      if (infoCard && !infoCard.querySelector('.xmas-gift-ribbon-tag')) {
        const tag = document.createElement('div');
        tag.className = 'xmas-gift-ribbon-tag';
        tag.id = 'xmas-keepsake-tag';
        tag.setAttribute('data-xmas-node', '1');
        tag.textContent = this.getCopy().keepsakeTag;
        infoCard.insertBefore(tag, infoCard.firstChild);
      }

      // 04 / Custom Personalization & 09 / Contact — Embossed Peachy Wax Seals
      if (this.config.effectsEnabled) {
        const customPanel = document.querySelector('#custom .custom-panel');
        if (customPanel && !customPanel.querySelector('.xmas-wax-seal')) {
          customPanel.insertAdjacentHTML('beforeend', createWaxSealHtml());
        }
        const contactPanel = document.querySelector('#contact .contact-panel');
        if (contactPanel && !contactPanel.querySelector('.xmas-wax-seal')) {
          contactPanel.insertAdjacentHTML('beforeend', createWaxSealHtml());
        }
      }
    },

    mountFooterCrest() {
      const footerInner = document.querySelector('.site-footer .footer-inner');
      if (!footerInner || footerInner.querySelector('.xmas-footer-crest')) return;
      const crest = document.createElement('div');
      crest.className = 'xmas-footer-crest';
      crest.setAttribute('data-xmas-node', '1');
      const copy = this.getCopy();
      crest.innerHTML = `
        ${createFooterBotanicalSvg()}
        <p class="xmas-footer-wish-script" id="xmas-footer-script">${copy.footerScript}</p>
        <p class="xmas-footer-wish" id="xmas-footer-wish">${copy.footerWish}</p>
      `;
      footerInner.insertBefore(crest, footerInner.firstChild);
    },

    mountPreviewBanner() {
      if (document.getElementById('xmas-preview-banner')) return;
      const copy = this.getCopy();
      const bar = document.createElement('div');
      bar.className = 'xmas-preview-banner';
      bar.id = 'xmas-preview-banner';
      bar.setAttribute('data-xmas-node', '1');
      bar.setAttribute('role', 'status');
      bar.innerHTML = `
        <span class="xmas-preview-pill-tag" id="xmas-prev-tag">${copy.previewTag}</span>
        <span class="xmas-preview-text" id="xmas-prev-text">${copy.previewText}</span>
        <button type="button" class="xmas-preview-btn" id="xmas-prev-day">Day</button>
        <button type="button" class="xmas-preview-btn" id="xmas-prev-night">Night</button>
        <a href="./" class="xmas-preview-btn" id="xmas-prev-exit">${copy.previewExit}</a>
      `;
      document.body.appendChild(bar);

      const onDay = () => {
        if (typeof window.__setPeachyLighting === 'function') window.__setPeachyLighting('day', false);
      };
      const onNight = () => {
        if (typeof window.__setPeachyLighting === 'function') window.__setPeachyLighting('night', false);
      };
      bar.querySelector('#xmas-prev-day').addEventListener('click', onDay);
      bar.querySelector('#xmas-prev-night').addEventListener('click', onNight);
      this.cleanups.push(() => {
        const dBtn = document.getElementById('xmas-prev-day');
        const nBtn = document.getElementById('xmas-prev-night');
        if (dBtn) dBtn.removeEventListener('click', onDay);
        if (nBtn) nBtn.removeEventListener('click', onNight);
      });
    },

    mountSnowfallCanvas() {
      const canvas = document.createElement('canvas');
      canvas.className = 'xmas-snow-canvas';
      canvas.id = 'xmas-snow-canvas';
      canvas.setAttribute('data-xmas-node', '1');
      canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(canvas);

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const motionTier = root.getAttribute('data-motion') || 'enhanced';
      let width = window.innerWidth;
      let height = window.innerHeight;
      let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      let swirlBoost = 0;
      let pointerWind = 0;

      const getCount = () => {
        if (motionTier === 'lite') return 22;
        if (width <= 640) return 26;
        if (width <= 1024) return 42;
        return 60;
      };

      const resize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();

      function makeFlake(randomY = true, temporarySparkle = false) {
        const roll = Math.random();
        const layer = temporarySparkle ? 2 : roll < 0.46 ? 0 : roll < 0.86 ? 1 : 2;
        const r = layer === 0 ? 0.9 + Math.random() * 0.8 : layer === 1 ? 1.8 + Math.random() * 1.2 : 3.1 + Math.random() * 2.2;
        const vy = layer === 0 ? 0.28 + Math.random() * 0.25 : layer === 1 ? 0.52 + Math.random() * 0.42 : 0.78 + Math.random() * 0.55;
        return {
          x: Math.random() * width,
          y: randomY ? Math.random() * height : -12 - Math.random() * 28,
          r,
          vy,
          vx: (Math.random() - 0.5) * 0.32,
          phase: Math.random() * Math.PI * 2,
          sway: 0.008 + Math.random() * 0.014,
          amp: layer === 0 ? 0.22 : layer === 1 ? 0.45 : 0.72,
          alpha: layer === 0 ? 0.24 + Math.random() * 0.22 : layer === 1 ? 0.46 + Math.random() * 0.28 : 0.34 + Math.random() * 0.26,
          layer,
          warm: temporarySparkle || (layer === 2 && Math.random() < 0.42),
          life: temporarySparkle ? 1 : -1,
        };
      }

      const flakes = Array.from({ length: getCount() }, () => makeFlake(true, false));

      this.snowShakeFn = () => {
        swirlBoost = 1;
        for (const f of flakes) {
          f.vx += (Math.random() - 0.5) * 4.4;
          f.vy = -1.6 - Math.random() * 2.2;
        }
        for (let i = 0; i < 14; i++) {
          const sp = makeFlake(true, true);
          sp.vx = (Math.random() - 0.5) * 3.8;
          sp.vy = -1.2 - Math.random() * 2.4;
          flakes.push(sp);
        }
      };

      const onResize = () => resize();
      const onPointerMove = (e) => {
        pointerWind = ((e.clientX / Math.max(1, width)) - 0.5) * 0.55;
      };

      window.addEventListener('resize', onResize, { passive: true });
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      let lastTs = 0;
      const tick = (ts) => {
        if (!this.mounted) return;
        if (document.hidden) {
          this.snowRaf = null;
          return;
        }
        const dt = lastTs ? Math.min(2.2, (ts - lastTs) / 16.67) : 1;
        lastTs = ts;

        ctx.clearRect(0, 0, width, height);
        const isNight = root.getAttribute('data-theme') !== 'day';

        if (swirlBoost > 0) {
          swirlBoost = Math.max(0, swirlBoost - 0.012 * dt);
        }

        for (let i = flakes.length - 1; i >= 0; i--) {
          const f = flakes[i];
          const baseVy = f.layer === 0 ? 0.36 : f.layer === 1 ? 0.68 : 1.02;
          f.vy += (baseVy - f.vy) * 0.032 * dt;
          f.vx *= Math.pow(0.975, dt);
          f.phase += f.sway * dt;
          f.x += (f.vx + Math.sin(f.phase) * f.amp + pointerWind * (f.layer + 1) * 0.42) * dt;
          f.y += f.vy * dt;

          if (f.life > 0) {
            f.life -= 0.006 * dt;
            if (f.life <= 0) {
              flakes.splice(i, 1);
              continue;
            }
          }

          if (f.y > height + 16) {
            if (f.life > 0) {
              flakes.splice(i, 1);
              continue;
            }
            f.y = -12;
            f.x = Math.random() * width;
          }
          if (f.x < -16) f.x = width + 16;
          if (f.x > width + 16) f.x = -16;

          const a = f.life > 0 ? f.alpha * Math.min(1, f.life * 1.4) : f.alpha;
          const color = f.warm && isNight
            ? `rgba(248, 214, 140, ${a.toFixed(2)})`
            : isNight
              ? `rgba(255, 249, 240, ${a.toFixed(2)})`
              : f.warm
                ? `rgba(206, 152, 74, ${(a * 0.72).toFixed(2)})`
                : `rgba(255, 252, 247, ${(a * 0.85).toFixed(2)})`;

          if (f.layer === 2) {
            const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 2.1);
            grad.addColorStop(0, color);
            grad.addColorStop(1, 'rgba(255, 250, 240, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r * 2.1, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        this.snowRaf = requestAnimationFrame(tick);
      };

      const onVisChange = () => {
        if (!this.mounted) return;
        if (!document.hidden && !this.snowRaf) {
          lastTs = 0;
          this.snowRaf = requestAnimationFrame(tick);
        }
      };
      document.addEventListener('visibilitychange', onVisChange);

      this.cleanups.push(() => {
        window.removeEventListener('resize', onResize);
        window.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('visibilitychange', onVisChange);
      });

      this.snowRaf = requestAnimationFrame(tick);
      requestAnimationFrame(() => canvas.classList.add('is-ready'));
    },

    applyChristmasCopy() {
      if (!this.mounted) return;
      const copy = this.getCopy();
      const isNight = root.getAttribute('data-theme') !== 'day';

      const setTxt = (sel, val) => {
        const el = document.querySelector(sel);
        if (el) el.textContent = val;
      };
      const setHtml = (sel, val) => {
        const el = document.querySelector(sel);
        if (el) el.innerHTML = val;
      };

      if (this.config.announcementEnabled) {
        setTxt('.hero-eyebrow span:last-child', copy.heroEyebrow);
        setTxt('#xmas-hero-ribbon', copy.heroRibbon);
      }
      setHtml('.hero-title', copy.heroTitleHtml);
      setTxt('.hero-subtitle', copy.heroSubtitle);
      setTxt('.hero-cta-row a.btn-primary span:first-child', copy.heroCta);
      setTxt('#hero-light-label', isNight ? copy.heroLightToDay : copy.heroLightToNight);
      setTxt('#hero-mode-caption', isNight ? copy.heroCaptionNight : copy.heroCaptionDay);
      setTxt('#xmas-intro-script', copy.introScript);
      setTxt('#xmas-globe-label', copy.globeBtn);
      setTxt('#xmas-keepsake-tag', copy.keepsakeTag);
      setTxt('#xmas-footer-script', copy.footerScript);
      setTxt('#xmas-footer-wish', copy.footerWish);
      setTxt('#xmas-prev-tag', copy.previewTag);
      setTxt('#xmas-prev-text', copy.previewText);
      setTxt('#xmas-prev-exit', copy.previewExit);
    },

    bindMicroInteractions() {
      // Golden shimmer pulse on live plaque preview when typing custom name
      const nameInput = document.getElementById('custom-name-input');
      const plaqueMock = document.getElementById('plaque-arch-mock');
      if (nameInput && plaqueMock) {
        let timer = null;
        const onInput = () => {
          plaqueMock.classList.add('is-xmas-sparkle');
          clearTimeout(timer);
          timer = setTimeout(() => plaqueMock.classList.remove('is-xmas-sparkle'), 420);
        };
        nameInput.addEventListener('input', onInput);
        this.cleanups.push(() => {
          nameInput.removeEventListener('input', onInput);
          clearTimeout(timer);
        });
      }

      // Sync copy whenever lighting (day/night) or language changes
      const obs = new MutationObserver(() => {
        if (this.mounted) this.applyChristmasCopy();
      });
      obs.observe(root, { attributes: true, attributeFilter: ['data-theme', 'lang'] });
      this.cleanups.push(() => obs.disconnect());

      // Shimmer garland gently when lighting turns to Night Glow
      let lastTheme = root.getAttribute('data-theme');
      const lightObs = new MutationObserver(() => {
        const nextTheme = root.getAttribute('data-theme');
        if (nextTheme === 'night' && lastTheme !== 'night') {
          const garland = document.getElementById('xmas-hero-garland');
          if (garland) {
            garland.classList.add('is-shimmering');
            setTimeout(() => garland.classList.remove('is-shimmering'), 1400);
          }
        }
        lastTheme = nextTheme;
      });
      lightObs.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
      this.cleanups.push(() => lightObs.disconnect());
    },

    destroy() {
      this.mounted = false;
      if (this.snowRaf) {
        cancelAnimationFrame(this.snowRaf);
        this.snowRaf = null;
      }
      this.snowShakeFn = null;
      while (this.cleanups.length) {
        const fn = this.cleanups.pop();
        try { fn(); } catch (_) {}
      }
      document.querySelectorAll('[data-xmas-node="1"]').forEach((node) => node.remove());
      root.removeAttribute('data-xmas-effects');
    },
  };

  window.PeachyChristmas = controller;

  const boot = () => {
    const cfg = window.__PEACHY_SEASON__;
    if (cfg && cfg.activeTheme === 'christmas') {
      controller.mount(cfg);
    }
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
