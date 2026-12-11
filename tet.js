/* ==========================================================================
   PEACHY BY GIANG — SEASONAL UNIVERSE V3.0
   VIETNAMESE LUNAR NEW YEAR: "A LITTLE TẾT WONDERLAND"
   - Isolated Seasonal Engine (window.PeachyTet) with zero-leak destroy()
   - Hybrid Standalone Artisan SVGs + Pixel-Aligned 3-Phase Opacity Lighting
   - Pre-Baked Offscreen Canvas Petal Sprites (Hoa Mai + Hoa Đào) + Fixed Pool
   - Optional brief Night Glow Midnight Firework Shimmer on button click (1 RAF)
   - Adaptive Quality (high | balanced | low | static) + Visibility Gating
   ========================================================================== */

(function () {
  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TET_ASSET_VER = '1';

  const TET_COPY = {
    en: {
      heroRibbon: 'A Little World Blooming with Spring',
      heroEyebrow: 'VIETNAMESE LUNAR NEW YEAR · HAND-SCULPTED IN VIETNAM',
      heroTitleHtml: 'A little <em>Tết</em> magic,<br />handcrafted with love.',
      heroSubtitle:
        'Step into a nostalgic miniature Vietnamese courtyard of glowing silk lanterns, golden mai blossoms, and clay keepsakes shaped by hand.',
      heroCta: 'Explore Spring Creations',
      heroLightToDay: 'Daylight · Sun',
      heroLightToNight: 'Night Glow · Lanterns',
      heroCaptionNight: 'VIEWING: TẾT LANTERN COURTYARD (NIGHT GLOW)',
      heroCaptionDay: 'VIEWING: SUNLIT MAI BLOSSOM ATELIER (DAYLIGHT)',
      introScript: 'Spring Blooms in a Tiny World',
      blossomBtn: 'Scatter Spring Petals',
      keepsakeTag: '✿ HANDCRAFTED SPRING KEEPSAKE · 1 OF 1',
      contactStamp: '✿ SPRING LETTER FROM PEACHY · VIETNAM',
      footerScript: 'Happy Vietnamese Lunar New Year',
      footerWish: 'May your home glow with warmth, gentle peace, and handmade joy all year long.',
      previewTag: 'PRIVATE PREVIEW · TẾT',
      previewText: 'Public visitors still see the published theme.',
      previewExit: 'Exit',
    },
    vi: {
      heroRibbon: 'Một Mùa Xuân Trong Thế Giới Nhỏ',
      heroEyebrow: 'PHIÊN BẢN TẾT VIỆT · NẶN THỦ CÔNG TẠI VIỆT NAM',
      heroTitleHtml: 'Một mùa <em>Tết</em> an yên,<br />nặn bằng cả yêu thương.',
      heroSubtitle:
        'Bước vào hiên nhà Việt thu nhỏ ngập sắc mai vàng, hoa đào, đèn lồng lụa ấm áp và những tiểu cảnh đất sét được nặn tỉ mỉ từng milimet.',
      heroCta: 'Khám Phá Tác Phẩm Xuân',
      heroLightToDay: 'Nắng Xuân · Ban Ngày',
      heroLightToNight: 'Thắp Đèn Lồng · Đêm Giao Thừa',
      heroCaptionNight: 'ĐANG XEM: HIÊN NHÀ ĐÈN LỒNG TẾT (NIGHT GLOW)',
      heroCaptionDay: 'ĐANG XEM: XƯỞNG HOA MAI NẮNG XUÂN (DAYLIGHT)',
      introScript: 'Xuân Về Trong Thế Giới Nhỏ',
      blossomBtn: 'Tung Cánh Hoa Xuân',
      keepsakeTag: '✿ TÁC PHẨM THỦ CÔNG ĐÓN XUÂN · ĐỘC BẢN 1/1',
      contactStamp: '✿ THƯ XUÂN TỪ XƯỞNG PEACHY · VIỆT NAM',
      footerScript: 'Chúc Mừng Năm Mới · An Khang & Bình Yên',
      footerWish: 'Chúc góc nhỏ của bạn luôn đầy nắng xuân, ấm ánh đèn và trọn niềm vui đoàn viên.',
      previewTag: 'XEM TRƯỚC · TẾT VIỆT',
      previewText: 'Khách công khai vẫn đang xem giao diện đã xuất bản.',
      previewExit: 'Thoát',
    },
  };

  /* ------------------------------------------------------------------------
     1. Single Global Shared Gradient Defs (Injected ONCE for Light Overlays)
     ------------------------------------------------------------------------ */
  function createTetSharedDefsSvg() {
    return `
      <svg id="tet-shared-defs" data-tet-node="1" aria-hidden="true" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;">
        <defs>
          <radialGradient id="tgGlowGold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFFBE4" stop-opacity="0.96" />
            <stop offset="38%" stop-color="#F6CA5B" stop-opacity="0.54" />
            <stop offset="100%" stop-color="#F6CA5B" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="tgGlowRed" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFD4BD" stop-opacity="0.92" />
            <stop offset="40%" stop-color="#D43B3F" stop-opacity="0.48" />
            <stop offset="100%" stop-color="#D43B3F" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="tgGlowBlush" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFF5F7" stop-opacity="0.92" />
            <stop offset="42%" stop-color="#EE9FB0" stop-opacity="0.45" />
            <stop offset="100%" stop-color="#EE9FB0" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="tgSilkRed" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#D64146" />
            <stop offset="55%" stop-color="#A62632" />
            <stop offset="100%" stop-color="#6B1420" />
          </linearGradient>
          <linearGradient id="tgGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFF2C7" />
            <stop offset="52%" stop-color="#E5BF6E" />
            <stop offset="100%" stop-color="#B08134" />
          </linearGradient>
        </defs>
      </svg>
    `;
  }

  function sparkStar(x, y, sz = 7) {
    const m = (sz * 0.22).toFixed(1);
    return `<path d="M${x},${y - sz} L${x + Number(m)},${y - Number(m)} L${x + sz},${y} L${x + Number(m)},${y + Number(m)} L${x},${y + sz} L${x - Number(m)},${y + Number(m)} L${x - sz},${y} L${x - Number(m)},${y - Number(m)} Z" fill="#FFF8DC" opacity="0.9" />`;
  }

  /* ------------------------------------------------------------------------
     2. Header Accents & Hanging Hero Hội An Silk Lanterns
     ------------------------------------------------------------------------ */
  function createBrandMaiSvg() {
    return `
      <svg class="tet-brand-mai" data-tet-node="1" viewBox="0 0 36 30" aria-hidden="true">
        <path d="M4,22 Q16,16 30,8" fill="none" stroke="#6B4229" stroke-width="2" stroke-linecap="round" />
        <ellipse cx="9" cy="19" rx="5.5" ry="2.4" transform="rotate(-24 9 19)" fill="#366B4B" />
        <g transform="translate(21,13)">
          <circle cx="0" cy="-5" r="3.6" fill="#F8D264" stroke="#A66D14" stroke-width="0.5" />
          <circle cx="4.8" cy="-1.5" r="3.6" fill="#F8D264" stroke="#A66D14" stroke-width="0.5" />
          <circle cx="3" cy="4" r="3.6" fill="#F8D264" stroke="#A66D14" stroke-width="0.5" />
          <circle cx="-3" cy="4" r="3.6" fill="#F8D264" stroke="#A66D14" stroke-width="0.5" />
          <circle cx="-4.8" cy="-1.5" r="3.6" fill="#F8D264" stroke="#A66D14" stroke-width="0.5" />
          <circle cx="0" cy="0" r="2.1" fill="#C44D18" />
        </g>
        <circle cx="30" cy="8" r="2.2" fill="#E8A4AF" />
      </svg>
    `;
  }

  function createNavAccentSvg() {
    return `
      <svg class="tet-nav-accent" data-tet-node="1" data-tet-anim="1" viewBox="0 0 420 18" preserveAspectRatio="none" aria-hidden="true">
        <path d="M 6,6 Q 108,14 210,6 Q 312,14 414,6" fill="none" stroke="#DFB96E" stroke-opacity="0.52" stroke-width="1.15" />
        <g class="tet-lphase-0">
          <circle cx="72" cy="10" r="6" fill="url(#tgGlowGold)" />
          <circle cx="348" cy="10" r="6" fill="url(#tgGlowGold)" />
        </g>
        <g class="tet-lphase-1">
          <circle cx="210" cy="6" r="6.5" fill="url(#tgGlowRed)" />
        </g>
        <circle cx="72" cy="10" r="2.2" fill="#FFE08A" />
        <circle cx="210" cy="6" r="2.6" fill="#D63A3F" />
        <circle cx="348" cy="10" r="2.2" fill="#FFE08A" />
      </svg>
    `;
  }

  function createHeroLanternClusterHtml(side) {
    const isLeft = side === 'left';
    const isRedMain = isLeft;
    return `
      <div class="tet-lantern-wrap tet-lantern-wrap--${side}" data-tet-node="1" data-tet-anim="1" aria-hidden="true">
        <svg viewBox="0 0 92 210">
          <line x1="46" y1="0" x2="46" y2="54" stroke="#E2BD6B" stroke-width="1.5" />
          <g class="${isLeft ? 'tet-lphase-0' : 'tet-lphase-1'}">
            <circle cx="46" cy="96" r="42" fill="url(#${isRedMain ? 'tgGlowRed' : 'tgGlowGold'})" opacity="0.72" />
          </g>
          <!-- Ribbed Hội An Silk Lantern -->
          <rect x="34" y="52" width="24" height="6" rx="2" fill="url(#tgGold)" stroke="#684516" stroke-width="0.6" />
          <ellipse cx="46" cy="96" rx="30" ry="38" fill="${isRedMain ? 'url(#tgSilkRed)' : 'url(#tgGold)'}" stroke="${isRedMain ? '#5A0E18' : '#7D5112'}" stroke-width="0.9" />
          <ellipse cx="46" cy="96" rx="18" ry="37.5" fill="none" stroke="#F8DE9C" stroke-opacity="0.5" stroke-width="0.9" />
          <ellipse cx="46" cy="96" rx="7" ry="38" fill="none" stroke="#F8DE9C" stroke-opacity="0.45" stroke-width="0.8" />
          <path d="M 32,74 Q 26,96 32,118" fill="none" stroke="#FFF9E4" stroke-opacity="0.38" stroke-width="2.6" stroke-linecap="round" />
          <circle cx="46" cy="96" r="10" fill="none" stroke="#FFE6A3" stroke-opacity="0.68" stroke-width="1" />
          <path d="M 46,88 L 48.2,93.8 L 54,96 L 48.2,98.2 L 46,104 L 43.8,98.2 L 38,96 L 43.8,93.8 Z" fill="#FFF4D0" opacity="0.82" />
          <rect x="36" y="132" width="20" height="5.5" rx="2" fill="url(#tgGold)" stroke="#684516" stroke-width="0.6" />
          <!-- Crimson Silk Knot & Flowing Golden Tassel -->
          <circle cx="46" cy="142" r="4.8" fill="url(#tgSilkRed)" stroke="#F6D88C" stroke-width="0.8" />
          <path d="M 46,147 L 40,182 M 46,147 L 43,186 M 46,147 L 46,188 M 46,147 L 49,186 M 46,147 L 52,182" stroke="#E6C170" stroke-width="1.4" stroke-linecap="round" />
          <path d="M 44,148 L 41.5,180 M 48,148 L 50.5,180" stroke="#C5323B" stroke-opacity="0.72" stroke-width="1" stroke-linecap="round" />
        </svg>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     3. Six Luxury Vietnamese Tết Section Dividers (Hybrid Artwork + Glow)
     ------------------------------------------------------------------------ */
  function createTetDividerHtml(kind) {
    const specs = {
      mai: {
        h: 144,
        overlay: `
          <g class="tet-lphase-0">
            <circle cx="600" cy="65" r="30" fill="url(#tgGlowGold)" opacity="0.78" />
            <circle cx="422" cy="59" r="16" fill="url(#tgGlowGold)" opacity="0.58" />
            <circle cx="784" cy="51" r="16" fill="url(#tgGlowGold)" opacity="0.58" />
            ${sparkStar(600, 65, 9)}
          </g>
          <g class="tet-lphase-1">
            <circle cx="562" cy="51" r="18" fill="url(#tgGlowGold)" opacity="0.62" />
            <circle cx="638" cy="55" r="18" fill="url(#tgGlowGold)" opacity="0.62" />
            ${sparkStar(474, 77, 6)}
            ${sparkStar(728, 53, 6)}
          </g>
          <g class="tet-lphase-2">
            <circle cx="526" cy="73" r="15" fill="url(#tgGlowGold)" opacity="0.52" />
            <circle cx="678" cy="73" r="15" fill="url(#tgGlowGold)" opacity="0.52" />
            ${sparkStar(356, 71, 5.5)}
            ${sparkStar(850, 73, 5.5)}
          </g>
        `,
      },
      lanterns: {
        h: 146,
        overlay: `
          <g class="tet-lphase-0">
            <circle cx="600" cy="78" r="36" fill="url(#tgGlowRed)" opacity="0.82" />
            <circle cx="175" cy="60" r="16" fill="url(#tgGlowRed)" opacity="0.65" />
            <circle cx="1025" cy="60" r="16" fill="url(#tgGlowRed)" opacity="0.65" />
            ${sparkStar(600, 78, 8)}
          </g>
          <g class="tet-lphase-1">
            <circle cx="435" cy="84" r="28" fill="url(#tgGlowGold)" opacity="0.78" />
            <circle cx="765" cy="84" r="28" fill="url(#tgGlowGold)" opacity="0.78" />
            ${sparkStar(435, 84, 6.5)}
            ${sparkStar(765, 84, 6.5)}
          </g>
          <g class="tet-lphase-2">
            <circle cx="290" cy="80" r="22" fill="url(#tgGlowBlush)" opacity="0.7" />
            <circle cx="910" cy="80" r="22" fill="url(#tgGlowGold)" opacity="0.6" />
            ${sparkStar(600, 26, 6)}
          </g>
        `,
      },
      letter: {
        h: 144,
        overlay: `
          <g class="tet-lphase-0">
            <circle cx="600" cy="68" r="28" fill="url(#tgGlowGold)" opacity="0.62" />
            ${sparkStar(600, 52, 7.5)}
            ${sparkStar(371, 69, 6)}
            ${sparkStar(829, 69, 6)}
          </g>
          <g class="tet-lphase-1">
            <circle cx="544" cy="57" r="16" fill="url(#tgGlowGold)" opacity="0.6" />
            <circle cx="656" cy="57" r="16" fill="url(#tgGlowGold)" opacity="0.6" />
          </g>
          <g class="tet-lphase-2">
            <circle cx="522" cy="81" r="15" fill="url(#tgGlowBlush)" opacity="0.58" />
            <circle cx="678" cy="81" r="15" fill="url(#tgGlowBlush)" opacity="0.58" />
          </g>
        `,
      },
      banhchung: {
        h: 144,
        overlay: `
          <g class="tet-lphase-0">
            <circle cx="600" cy="52" r="26" fill="url(#tgGlowGold)" opacity="0.62" />
            ${sparkStar(588, 44, 6.5)}
            ${sparkStar(611, 41, 6)}
          </g>
          <g class="tet-lphase-1">
            <circle cx="476" cy="90" r="16" fill="url(#tgGlowGold)" opacity="0.62" />
            <circle cx="724" cy="90" r="16" fill="url(#tgGlowGold)" opacity="0.62" />
          </g>
          <g class="tet-lphase-2">
            ${sparkStar(536, 86, 5.5)}
            ${sparkStar(666, 92, 5.5)}
          </g>
        `,
      },
      dao: {
        h: 134,
        overlay: `
          <g class="tet-lphase-0">
            <circle cx="600" cy="60" r="26" fill="url(#tgGlowBlush)" opacity="0.72" />
            <circle cx="600" cy="93" r="16" fill="url(#tgGlowGold)" opacity="0.68" />
            ${sparkStar(600, 93, 6.5)}
          </g>
          <g class="tet-lphase-1">
            <circle cx="552" cy="52" r="16" fill="url(#tgGlowBlush)" opacity="0.6" />
            <circle cx="648" cy="52" r="16" fill="url(#tgGlowBlush)" opacity="0.6" />
            ${sparkStar(428, 54, 5.5)}
            ${sparkStar(774, 64, 5.5)}
          </g>
          <g class="tet-lphase-2">
            <circle cx="492" cy="58" r="14" fill="url(#tgGlowBlush)" opacity="0.5" />
            <circle cx="708" cy="58" r="14" fill="url(#tgGlowBlush)" opacity="0.5" />
          </g>
        `,
      },
      courtyard: {
        h: 146,
        overlay: `
          <g class="tet-lphase-0">
            <circle cx="600" cy="92" r="36" fill="url(#tgGlowGold)" opacity="0.82" />
            <circle cx="236" cy="76" r="19" fill="url(#tgGlowRed)" opacity="0.74" />
            <circle cx="964" cy="76" r="19" fill="url(#tgGlowRed)" opacity="0.74" />
            ${sparkStar(600, 86, 7)}
          </g>
          <g class="tet-lphase-1">
            <circle cx="382" cy="84" r="18" fill="url(#tgGlowGold)" opacity="0.74" />
            <circle cx="818" cy="84" r="18" fill="url(#tgGlowGold)" opacity="0.74" />
            <circle cx="462" cy="64" r="22" fill="url(#tgGlowGold)" opacity="0.46" />
          </g>
          <g class="tet-lphase-2">
            <circle cx="542" cy="84" r="12" fill="url(#tgGlowRed)" opacity="0.65" />
            <circle cx="658" cy="84" r="12" fill="url(#tgGlowRed)" opacity="0.65" />
            ${sparkStar(462, 54, 6)}
            ${sparkStar(740, 62, 6)}
          </g>
        `,
      },
    };

    const key = specs[kind] ? kind : 'mai';
    const { h, overlay } = specs[key];
    return `
      <div class="tet-divider tet-divider--${key}" data-tet-node="1" data-tet-anim="1" data-tet-reveal="1" aria-hidden="true">
        <div class="tet-divider-stage">
          <img class="tet-divider-art" src="./assets/tet/divider-${key}.svg?v=${TET_ASSET_VER}" alt="" width="1200" height="${h}" loading="lazy" decoding="async" />
          <svg class="tet-divider-lights" viewBox="0 0 1200 ${h}" aria-hidden="true">${overlay}</svg>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     4. Section-Specific Vietnamese Tết Handcrafted Props
     ------------------------------------------------------------------------ */
  function miniMaiFlower(cx, cy, sc = 1) {
    return `<g transform="translate(${cx},${cy}) scale(${sc})">
      <circle cx="0" cy="-5.2" r="3.8" fill="#F8D264" stroke="#9E6810" stroke-width="0.55" />
      <circle cx="5" cy="-1.6" r="3.8" fill="#F8D264" stroke="#9E6810" stroke-width="0.55" />
      <circle cx="3.1" cy="4.2" r="3.8" fill="#F8D264" stroke="#9E6810" stroke-width="0.55" />
      <circle cx="-3.1" cy="4.2" r="3.8" fill="#F8D264" stroke="#9E6810" stroke-width="0.55" />
      <circle cx="-5" cy="-1.6" r="3.8" fill="#F8D264" stroke="#9E6810" stroke-width="0.55" />
      <circle cx="0" cy="0" r="2.2" fill="#C44D18" />
    </g>`;
  }

  function miniDaoFlower(cx, cy, sc = 1) {
    return `<g transform="translate(${cx},${cy}) scale(${sc})">
      <circle cx="0" cy="-5" r="3.7" fill="#F3B0BE" stroke="#9A3B54" stroke-width="0.55" />
      <circle cx="4.8" cy="-1.5" r="3.7" fill="#F3B0BE" stroke="#9A3B54" stroke-width="0.55" />
      <circle cx="3" cy="4" r="3.7" fill="#F3B0BE" stroke="#9A3B54" stroke-width="0.55" />
      <circle cx="-3" cy="4" r="3.7" fill="#F3B0BE" stroke="#9A3B54" stroke-width="0.55" />
      <circle cx="-4.8" cy="-1.5" r="3.7" fill="#F3B0BE" stroke="#9A3B54" stroke-width="0.55" />
      <circle cx="0" cy="0" r="2" fill="#A6263C" />
    </g>`;
  }

  function createGalleryMaiCornerSvg() {
    return `
      <svg class="tet-gallery-corner-tl" data-tet-node="1" viewBox="0 0 130 112" aria-hidden="true">
        <path d="M 6,16 C 36,12 72,18 112,26 M 18,18 C 16,48 16,76 22,102 M 44,18 Q 62,36 74,48" fill="none" stroke="#5D3A24" stroke-width="3.6" stroke-linecap="round" />
        <ellipse cx="42" cy="12" rx="10" ry="4" transform="rotate(-18 42 12)" fill="#35684A" />
        <ellipse cx="26" cy="54" rx="9" ry="3.8" transform="rotate(64 26 54)" fill="#35684A" />
        ${miniMaiFlower(22, 22, 1.35)}
        ${miniMaiFlower(58, 22, 1.15)}
        ${miniMaiFlower(96, 26, 0.92)}
        ${miniMaiFlower(20, 74, 1.02)}
        ${miniDaoFlower(70, 46, 0.92)}
      </svg>
    `;
  }

  function createGalleryLiXiCornerSvg() {
    return `
      <svg class="tet-gallery-corner-br" data-tet-node="1" viewBox="0 0 112 78" aria-hidden="true">
        <g transform="translate(38,44) rotate(-14)">
          <rect x="-18" y="-24" width="36" height="48" rx="4" fill="url(#tgSilkRed)" stroke="#5E0E18" stroke-width="0.8" />
          <rect x="-14" y="-20" width="28" height="40" rx="2.5" fill="none" stroke="url(#tgGold)" stroke-width="1" />
          <circle cx="0" cy="-2" r="8.5" fill="#8A1C28" stroke="#F4D484" stroke-width="1" />
          ${miniMaiFlower(0, -2, 0.56)}
        </g>
        <g transform="translate(74,48) rotate(8)">
          <rect x="-16" y="-14" width="32" height="28" rx="3.5" fill="#326346" stroke="#183A26" stroke-width="0.85" />
          <rect x="-6" y="-14.4" width="2.2" height="28.8" fill="#EBD39D" />
          <rect x="3.8" y="-14.4" width="2.2" height="28.8" fill="#EBD39D" />
          <rect x="-16.4" y="-5" width="32.8" height="2.2" fill="#EBD39D" />
          <rect x="-16.4" y="3.5" width="32.8" height="2.2" fill="#EBD39D" />
        </g>
        ${miniMaiFlower(94, 58, 0.72)}
      </svg>
    `;
  }

  function createMiniKumquatAccentSvg(extraClass) {
    return `
      <svg class="${extraClass}" data-tet-node="1" viewBox="0 0 88 108" aria-hidden="true">
        <ellipse cx="44" cy="100" rx="26" ry="5" fill="#120B07" opacity="0.28" />
        <path d="M 26,72 L 62,72 L 56,98 Q 44,102 32,98 Z" fill="#F2E9DB" stroke="#6B7F94" stroke-width="1" />
        <rect x="23" y="67" width="42" height="6" rx="2" fill="#F6EFE2" stroke="#6B7F94" stroke-width="0.9" />
        <path d="M 30,82 Q 44,86 58,82" fill="none" stroke="#3F658A" stroke-width="1.4" />
        <line x1="44" y1="68" x2="44" y2="46" stroke="#633D26" stroke-width="4.5" stroke-linecap="round" />
        <ellipse cx="44" cy="40" rx="28" ry="26" fill="#234F39" />
        <ellipse cx="38" cy="36" rx="20" ry="18" fill="#336B4E" />
        <ellipse cx="50" cy="44" rx="18" ry="16" fill="#417C5C" />
        <circle cx="30" cy="36" r="5" fill="#F49A28" stroke="#9B410C" stroke-width="0.6" />
        <circle cx="56" cy="32" r="5.2" fill="#F49A28" stroke="#9B410C" stroke-width="0.6" />
        <circle cx="44" cy="22" r="4.8" fill="#F7AE3B" stroke="#9B410C" stroke-width="0.6" />
        <circle cx="42" cy="46" r="5.4" fill="#F49A28" stroke="#9B410C" stroke-width="0.6" />
        <circle cx="28" cy="52" r="4.5" fill="#EA8820" stroke="#9B410C" stroke-width="0.6" />
        <circle cx="58" cy="50" r="4.8" fill="#F49A28" stroke="#9B410C" stroke-width="0.6" />
      </svg>
    `;
  }

  function createSilkKnotSvg(extraClass) {
    return `
      <svg class="${extraClass}" data-tet-node="1" viewBox="0 0 80 46" aria-hidden="true">
        <g transform="translate(40, 16)">
          <path d="M -3,4 L -18,28 L -8,22 L -2,29 Z M 3,4 L 18,28 L 8,22 L 2,29 Z" fill="#8A1C28" />
          <path d="M 0,0 C -20,-15 -34,-3 -27,10 C -20,17 -6,9 0,3 Z" fill="url(#tgSilkRed)" stroke="#E5BF6E" stroke-width="1" />
          <path d="M 0,0 C 20,-15 34,-3 27,10 C 20,17 6,9 0,3 Z" fill="url(#tgSilkRed)" stroke="#E5BF6E" stroke-width="1" />
          <circle cx="0" cy="2" r="5.5" fill="#C5323B" stroke="#F6D88C" stroke-width="1" />
        </g>
      </svg>
    `;
  }

  function createTetLacquerSealSvg() {
    return `
      <svg class="tet-lacquer-seal" data-tet-node="1" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <radialGradient id="tgSealRed" cx="34%" cy="30%" r="72%">
            <stop offset="0%" stop-color="#DA4349" />
            <stop offset="56%" stop-color="#A1222E" />
            <stop offset="100%" stop-color="#5E101B" />
          </radialGradient>
        </defs>
        <path d="M32 3 C40 2 48 6 54 12 C60 19 62 28 60 36 C59 45 53 54 44 58 C36 62 25 61 17 56 C9 52 4 43 4 33 C3 23 8 13 16 8 C21 4 26 3 32 3 Z" fill="url(#tgSealRed)" />
        <circle cx="32" cy="32" r="21" fill="none" stroke="#F4D484" stroke-opacity="0.86" stroke-width="1.5" />
        <circle cx="32" cy="32" r="17.5" fill="none" stroke="#F4D484" stroke-opacity="0.4" stroke-width="0.9" stroke-dasharray="2 2.5" />
        <text x="32" y="37" text-anchor="middle" fill="#FFE6A1" font-family="'Playfair Display', 'Cormorant Garamond', 'Times New Roman', serif" font-size="16" font-weight="600">Tết</text>
      </svg>
    `;
  }

  function createPortraitBlossomCrownSvg() {
    return `
      <svg class="tet-portrait-crown" data-tet-node="1" viewBox="0 0 280 56" aria-hidden="true">
        <path d="M 22,42 Q 140,8 258,42" fill="none" stroke="#684027" stroke-width="3" stroke-linecap="round" />
        <path d="M 36,38 Q 140,14 244,38" fill="none" stroke="#E2BD6B" stroke-opacity="0.65" stroke-width="1.2" />
        <ellipse cx="96" cy="24" rx="11" ry="4" transform="rotate(-18 96 24)" fill="#35684A" />
        <ellipse cx="184" cy="24" rx="11" ry="4" transform="rotate(18 184 24)" fill="#35684A" />
        ${miniMaiFlower(140, 22, 1.38)}
        ${miniDaoFlower(106, 26, 1.05)}
        ${miniDaoFlower(174, 26, 1.05)}
        ${miniMaiFlower(72, 32, 0.92)}
        ${miniMaiFlower(208, 32, 0.92)}
        ${miniDaoFlower(42, 39, 0.72)}
        ${miniDaoFlower(238, 39, 0.72)}
      </svg>
    `;
  }

  function createContactMaiSprigSvg() {
    return `
      <svg class="tet-contact-mai" data-tet-node="1" viewBox="0 0 116 58" aria-hidden="true">
        <path d="M 8,36 Q 52,18 106,24" fill="none" stroke="#633C24" stroke-width="3.2" stroke-linecap="round" />
        <ellipse cx="32" cy="28" rx="10" ry="3.8" transform="rotate(-20 32 28)" fill="#35684A" />
        <ellipse cx="78" cy="26" rx="9" ry="3.5" transform="rotate(14 78 26)" fill="#35684A" />
        ${miniMaiFlower(46, 26, 1.24)}
        ${miniDaoFlower(74, 24, 0.96)}
        ${miniMaiFlower(22, 34, 0.88)}
        ${miniMaiFlower(96, 24, 0.78)}
      </svg>
    `;
  }

  function createFooterLanternsStringSvg() {
    const pts = [
      { x: 96, y: 22, c: 'red', ph: 0 },
      { x: 245, y: 38, c: 'gold', ph: 1 },
      { x: 405, y: 30, c: 'red', ph: 2 },
      { x: 560, y: 22, c: 'gold', ph: 0 },
      { x: 680, y: 34, c: 'red', ph: 1 },
      { x: 800, y: 22, c: 'gold', ph: 2 },
      { x: 955, y: 30, c: 'red', ph: 0 },
      { x: 1115, y: 38, c: 'gold', ph: 1 },
      { x: 1264, y: 22, c: 'red', ph: 2 },
    ];
    const groups = [0, 1, 2].map((ph) => {
      const circles = pts
        .filter((p) => p.ph === ph)
        .map((p) => `<circle cx="${p.x}" cy="${p.y + 12}" r="18" fill="url(#${p.c === 'red' ? 'tgGlowRed' : 'tgGlowGold'})" opacity="0.72" />`)
        .join('');
      return `<g class="tet-lphase-${ph}">${circles}</g>`;
    }).join('');

    const lanterns = pts.map((p) => `
      <line x1="${p.x}" y1="${p.y}" x2="${p.x}" y2="${p.y + 6}" stroke="#E2BD6B" stroke-width="1.1" />
      <ellipse cx="${p.x}" cy="${p.y + 13}" rx="6.5" ry="8.2" fill="${p.c === 'red' ? 'url(#tgSilkRed)' : 'url(#tgGold)'}" stroke="#683816" stroke-width="0.6" />
      <line x1="${p.x}" y1="${p.y + 21}" x2="${p.x}" y2="${p.y + 28}" stroke="#E6C170" stroke-width="1.1" />
    `).join('');

    return `
      <svg class="tet-footer-lanterns" data-tet-node="1" data-tet-anim="1" viewBox="0 0 1360 68" preserveAspectRatio="none" aria-hidden="true">
        <path d="M 0,8 Q 225,54 460,20 Q 680,52 900,20 Q 1135,54 1360,8" fill="none" stroke="#DFB96E" stroke-opacity="0.58" stroke-width="1.6" />
        ${groups}
        ${lanterns}
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     5. Pre-Baked Offscreen Blossom Sprites (Allocated ONCE — Zero GC/Frame)
     ------------------------------------------------------------------------ */
  function createBlossomSprites() {
    function makePetal(size, c1, c2, stroke) {
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      const g = c.getContext('2d');
      const h = size / 2;
      g.translate(h, h);
      g.rotate(-0.35);
      const gr = g.createRadialGradient(-1, -1, 1, 0, 0, h * 0.85);
      gr.addColorStop(0, c1);
      gr.addColorStop(1, c2);
      g.fillStyle = gr;
      g.beginPath();
      g.moveTo(0, -h * 0.72);
      g.bezierCurveTo(h * 0.65, -h * 0.3, h * 0.55, h * 0.55, 0, h * 0.72);
      g.bezierCurveTo(-h * 0.55, h * 0.55, -h * 0.65, -h * 0.3, 0, -h * 0.72);
      g.closePath();
      g.fill();
      if (stroke) {
        g.strokeStyle = stroke;
        g.lineWidth = 0.7;
        g.stroke();
      }
      return c;
    }

    function makeMiniMai(size) {
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      const g = c.getContext('2d');
      const h = size / 2;
      const pr = size * 0.19;
      const dist = size * 0.24;
      g.translate(h, h);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
        g.fillStyle = '#FAD45B';
        g.beginPath();
        g.arc(Math.cos(a) * dist, Math.sin(a) * dist, pr, 0, Math.PI * 2);
        g.fill();
      }
      g.fillStyle = '#C54E16';
      g.beginPath();
      g.arc(0, 0, size * 0.11, 0, Math.PI * 2);
      g.fill();
      return c;
    }

    function makeSpark(size, inner, outer) {
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      const g = c.getContext('2d');
      const h = size / 2;
      const gr = g.createRadialGradient(h, h, 0, h, h, h);
      gr.addColorStop(0, inner);
      gr.addColorStop(0.45, outer);
      gr.addColorStop(1, 'rgba(243,198,78,0)');
      g.fillStyle = gr;
      g.fillRect(0, 0, size, size);
      return c;
    }

    return {
      maiPetal: makePetal(22, '#FFF5C2', '#F0BA34', 'rgba(158,104,16,0.35)'),
      daoPetal: makePetal(22, '#FFF0F4', '#E690A4', 'rgba(154,59,84,0.32)'),
      maiBloom: makeMiniMai(24),
      goldDust: makeSpark(18, 'rgba(255,244,196,0.92)', 'rgba(243,198,78,0.36)'),
      fireworkGold: makeSpark(16, 'rgba(255,250,218,0.98)', 'rgba(246,192,72,0.52)'),
      fireworkRose: makeSpark(16, 'rgba(255,232,236,0.96)', 'rgba(232,126,146,0.5)'),
    };
  }

  /* ------------------------------------------------------------------------
     6. Main Controller (window.PeachyTet) — Lifecycle + Adaptive Quality
     ------------------------------------------------------------------------ */
  const PeachyTet = {
    mounted: false,
    config: null,
    quality: 'high',
    heroVisible: true,
    petalsRaf: null,
    burstFn: null,
    animObserver: null,
    attrObserver: null,
    cleanups: [],

    getLang() {
      return root.getAttribute('lang') === 'vi' ? 'vi' : 'en';
    },

    getCopy() {
      return TET_COPY[this.getLang()] || TET_COPY.en;
    },

    detectInitialQuality() {
      if (prefersReducedMotion) return 'static';
      const isNarrow = window.innerWidth <= 900;
      const cores = navigator.hardwareConcurrency || 4;
      const mem = navigator.deviceMemory || 4;
      if (cores <= 2 || mem <= 2) return 'low';
      if (isNarrow || cores <= 4) return 'balanced';
      return 'high';
    },

    setQuality(nextLevel) {
      if (this.quality === nextLevel) return;
      this.quality = nextLevel;
      root.setAttribute('data-tet-quality', nextLevel);
      if (nextLevel === 'static' && this.petalsRaf) {
        cancelAnimationFrame(this.petalsRaf);
        this.petalsRaf = null;
      }
    },

    mount(cfg = {}) {
      const normalized = {
        activeTheme: 'tet',
        effectsEnabled: cfg.effectsEnabled !== false,
        snowfallEnabled: cfg.snowfallEnabled !== false,
        introEnabled: cfg.introEnabled !== false,
        announcementEnabled: cfg.announcementEnabled !== false,
        isPreview: Boolean(cfg.isPreview),
      };
      if (this.mounted && this.config && JSON.stringify(this.config) === JSON.stringify(normalized)) {
        this.applyTetCopy();
        return;
      }

      this.destroy();
      this.config = normalized;
      this.quality = this.detectInitialQuality();
      root.setAttribute('data-season', 'tet');
      root.setAttribute('data-tet-effects', this.config.effectsEnabled ? 'on' : 'off');
      root.setAttribute('data-tet-quality', this.quality);
      this.mounted = true;

      if (!document.getElementById('tet-shared-defs')) {
        document.body.insertAdjacentHTML('afterbegin', createTetSharedDefsSvg());
      }

      this.enhanceIntro();
      this.mountHeaderDecor();
      this.mountHeroCourtyard();
      this.mountSectionDividers();
      this.mountSectionProps();
      this.mountFooterCourtyard();

      if (this.config.isPreview) {
        this.mountPreviewBanner();
      }
      if (this.config.snowfallEnabled && this.quality !== 'static') {
        this.mountPetalDriftCanvas();
      }

      this.applyTetCopy();
      this.bindMicroInteractions();
      this.setupVisibilityGating();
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
      if (stage && !stage.querySelector('.tet-intro-ring')) {
        const ring = document.createElement('span');
        ring.className = 'tet-intro-ring';
        ring.setAttribute('data-tet-node', '1');
        ring.setAttribute('aria-hidden', 'true');
        stage.appendChild(ring);
      }
      const center = preloader.querySelector('.intro-center');
      if (center && !center.querySelector('.tet-intro-script')) {
        const scriptEl = document.createElement('p');
        scriptEl.className = 'tet-intro-script';
        scriptEl.id = 'tet-intro-script';
        scriptEl.setAttribute('data-tet-node', '1');
        scriptEl.textContent = this.getCopy().introScript;
        center.appendChild(scriptEl);
      }
    },

    mountHeaderDecor() {
      if (!this.config.effectsEnabled) return;
      const brandPill = document.querySelector('.site-header .brand-pill');
      if (brandPill && !brandPill.querySelector('.tet-brand-mai')) {
        brandPill.insertAdjacentHTML('beforeend', createBrandMaiSvg());
      }
      const pillNav = document.querySelector('.site-header .pill-nav');
      if (pillNav && !pillNav.querySelector('.tet-nav-accent')) {
        pillNav.insertAdjacentHTML('beforeend', createNavAccentSvg());
      }
    },

    mountHeroCourtyard() {
      const heroStage = document.querySelector('#hero .hero-stage');
      const heroContent = document.querySelector('#hero .hero-content');
      if (!heroStage) return;

      if (this.config.effectsEnabled) {
        const rim = document.createElement('div');
        rim.className = 'tet-hero-rim';
        rim.setAttribute('data-tet-node', '1');
        rim.setAttribute('aria-hidden', 'true');
        heroStage.appendChild(rim);

        heroStage.insertAdjacentHTML(
          'beforeend',
          `<div class="tet-hero-canopy" data-tet-node="1" aria-hidden="true"><img src="./assets/tet/hero-mai-canopy.svg?v=${TET_ASSET_VER}" alt="" width="1200" height="180" decoding="async" /></div>`
        );
        heroStage.insertAdjacentHTML('beforeend', createHeroLanternClusterHtml('left'));
        heroStage.insertAdjacentHTML('beforeend', createHeroLanternClusterHtml('right'));
        heroStage.insertAdjacentHTML(
          'beforeend',
          `<div class="tet-hero-corner-left" data-tet-node="1" aria-hidden="true"><img src="./assets/tet/hero-corner-left.svg?v=${TET_ASSET_VER}" alt="" width="240" height="264" loading="lazy" decoding="async" /></div>`
        );
        heroStage.insertAdjacentHTML(
          'beforeend',
          `<div class="tet-hero-corner-right" data-tet-node="1" aria-hidden="true"><img src="./assets/tet/hero-corner-right.svg?v=${TET_ASSET_VER}" alt="" width="232" height="258" loading="lazy" decoding="async" /></div>`
        );

        // Cached-rect rAF-throttled subtle lantern pointer sway (Desktop High Quality only)
        if (this.quality === 'high' && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          const lanterns = heroStage.querySelectorAll('.tet-lantern-wrap');
          let heroRect = heroStage.getBoundingClientRect();
          let pendingNx = 0;
          let swayScheduled = false;

          const updateRect = () => { heroRect = heroStage.getBoundingClientRect(); };
          const onMove = (e) => {
            if (!this.heroVisible || this.quality !== 'high') return;
            pendingNx = (e.clientX - heroRect.left) / Math.max(1, heroRect.width) - 0.5;
            if (swayScheduled) return;
            swayScheduled = true;
            requestAnimationFrame(() => {
              swayScheduled = false;
              lanterns.forEach((el, idx) => {
                const factor = idx === 0 ? 9 : -9;
                el.style.setProperty('--lan-x', `${(pendingNx * factor).toFixed(1)}px`);
              });
            });
          };
          const onLeave = () => {
            lanterns.forEach((el) => el.style.setProperty('--lan-x', '0px'));
          };
          window.addEventListener('resize', updateRect, { passive: true });
          heroStage.addEventListener('mousemove', onMove, { passive: true });
          heroStage.addEventListener('mouseleave', onLeave, { passive: true });
          this.cleanups.push(() => {
            window.removeEventListener('resize', updateRect);
            heroStage.removeEventListener('mousemove', onMove);
            heroStage.removeEventListener('mouseleave', onLeave);
          });
        }
      }

      if (heroContent) {
        const ribbon = document.createElement('div');
        ribbon.className = 'tet-hero-ribbon';
        ribbon.id = 'tet-hero-ribbon';
        ribbon.setAttribute('data-tet-node', '1');
        ribbon.textContent = this.getCopy().heroRibbon;
        if (!this.config.announcementEnabled) ribbon.classList.add('is-hidden');
        heroContent.insertBefore(ribbon, heroContent.firstChild);
      }

      if (this.config.snowfallEnabled && !prefersReducedMotion) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tet-blossom-btn';
        btn.id = 'tet-blossom-btn';
        btn.setAttribute('data-tet-node', '1');
        btn.innerHTML = `<span class="tet-blossom-icon" aria-hidden="true">✿</span><span id="tet-blossom-label">${this.getCopy().blossomBtn}</span>`;
        const onClick = () => {
          btn.classList.remove('is-blooming');
          requestAnimationFrame(() => btn.classList.add('is-blooming'));
          if (typeof this.burstFn === 'function') this.burstFn();
        };
        btn.addEventListener('click', onClick);
        this.cleanups.push(() => btn.removeEventListener('click', onClick));
        heroStage.appendChild(btn);
      }
    },

    mountSectionDividers() {
      if (!this.config.effectsEnabled) return;
      const placements = [
        { target: '#manifesto', kind: 'mai' },
        { target: '#creations', kind: 'lanterns' },
        { target: '#craft', kind: 'letter' },
        { target: '#custom', kind: 'banhchung' },
        { target: '#story', kind: 'dao' },
        { target: '#contact', kind: 'courtyard' },
      ];
      placements.forEach(({ target, kind }) => {
        const sec = document.querySelector(target);
        if (!sec || !sec.parentNode) return;
        sec.insertAdjacentHTML('beforebegin', createTetDividerHtml(kind));
      });
    },

    mountSectionProps() {
      const infoCard = document.querySelector('#creations .gallery-info-col .info-card');
      if (infoCard && !infoCard.querySelector('.tet-keepsake-tag')) {
        const tag = document.createElement('div');
        tag.className = 'tet-keepsake-tag';
        tag.id = 'tet-keepsake-tag';
        tag.setAttribute('data-tet-node', '1');
        tag.textContent = this.getCopy().keepsakeTag;
        infoCard.insertBefore(tag, infoCard.firstChild);
      }

      if (!this.config.effectsEnabled) return;

      const galleryStageWrap = document.querySelector('#creations .gallery-stage-wrap');
      if (galleryStageWrap) {
        galleryStageWrap.insertAdjacentHTML('beforeend', createGalleryMaiCornerSvg());
        galleryStageWrap.insertAdjacentHTML('beforeend', createGalleryLiXiCornerSvg());
      }

      const craftHeader = document.querySelector('#craft .craft-header-row');
      const craftArrows = document.querySelector('#craft .craft-nav-arrows');
      if (craftHeader && !craftHeader.querySelector('.tet-craft-kumquat')) {
        if (craftArrows) {
          craftArrows.insertAdjacentHTML('beforebegin', createMiniKumquatAccentSvg('tet-craft-kumquat'));
        } else {
          craftHeader.insertAdjacentHTML('beforeend', createMiniKumquatAccentSvg('tet-craft-kumquat'));
        }
      }

      const plaqueMock = document.getElementById('plaque-arch-mock');
      if (plaqueMock && !plaqueMock.querySelector('.tet-plaque-knot')) {
        plaqueMock.insertAdjacentHTML('beforeend', createSilkKnotSvg('tet-plaque-knot'));
      }

      const customPanel = document.querySelector('#custom .custom-panel');
      if (customPanel && !customPanel.querySelector('.tet-lacquer-seal')) {
        customPanel.insertAdjacentHTML('beforeend', createTetLacquerSealSvg());
      }

      const portraitWrap = document.querySelector('#story .maker-portrait-wrap');
      if (portraitWrap && !portraitWrap.querySelector('.tet-portrait-crown')) {
        portraitWrap.insertAdjacentHTML('beforeend', createPortraitBlossomCrownSvg());
      }

      const waitlistCard = document.querySelector('#waitlist .waitlist-card');
      if (waitlistCard && !waitlistCard.querySelector('.tet-waitlist-mai')) {
        waitlistCard.insertAdjacentHTML(
          'beforeend',
          `<img class="tet-waitlist-mai" data-tet-node="1" src="./assets/tet/hero-corner-left.svg?v=${TET_ASSET_VER}" alt="" width="240" height="264" loading="lazy" decoding="async" aria-hidden="true" />`
        );
      }

      const contactPanel = document.querySelector('#contact .contact-panel');
      if (contactPanel) {
        if (!contactPanel.querySelector('.tet-lacquer-seal')) {
          contactPanel.insertAdjacentHTML('beforeend', createTetLacquerSealSvg());
        }
        if (!contactPanel.querySelector('.tet-contact-mai')) {
          contactPanel.insertAdjacentHTML('beforeend', createContactMaiSprigSvg());
        }
      }

      const contactInfo = document.querySelector('#contact .contact-info-col');
      if (contactInfo && !contactInfo.querySelector('.tet-postage-stamp')) {
        const stamp = document.createElement('div');
        stamp.className = 'tet-postage-stamp';
        stamp.id = 'tet-contact-stamp';
        stamp.setAttribute('data-tet-node', '1');
        stamp.textContent = this.getCopy().contactStamp;
        contactInfo.insertBefore(stamp, contactInfo.firstChild);
      }
    },

    mountFooterCourtyard() {
      const footer = document.querySelector('.site-footer');
      const footerInner = document.querySelector('.site-footer .footer-inner');
      if (!footer || !footerInner) return;

      if (this.config.effectsEnabled && !footer.querySelector('.tet-footer-lanterns')) {
        footer.insertAdjacentHTML('afterbegin', createFooterLanternsStringSvg());
      }

      if (!footerInner.querySelector('.tet-footer-courtyard-wrap')) {
        const copy = this.getCopy();
        const wrap = document.createElement('div');
        wrap.className = 'tet-footer-courtyard-wrap';
        wrap.setAttribute('data-tet-node', '1');
        wrap.innerHTML = `
          <img class="tet-footer-courtyard-art" src="./assets/tet/footer-tet-courtyard.svg?v=${TET_ASSET_VER}" alt="" width="760" height="176" loading="lazy" decoding="async" aria-hidden="true" />
          <div class="tet-footer-script" id="tet-footer-script">${copy.footerScript}</div>
          <p class="tet-footer-wish" id="tet-footer-wish">${copy.footerWish}</p>
        `;
        footerInner.insertBefore(wrap, footerInner.firstChild);
      }
    },

    mountPreviewBanner() {
      if (document.getElementById('tet-preview-banner')) return;
      const copy = this.getCopy();
      const bar = document.createElement('div');
      bar.className = 'tet-preview-banner';
      bar.id = 'tet-preview-banner';
      bar.setAttribute('data-tet-node', '1');
      bar.setAttribute('role', 'status');
      bar.innerHTML = `
        <span class="tet-preview-badge" id="tet-prev-tag">${copy.previewTag}</span>
        <span class="tet-preview-text" id="tet-prev-text">${copy.previewText}</span>
        <button type="button" class="tet-preview-btn" id="tet-prev-day">Day</button>
        <button type="button" class="tet-preview-btn" id="tet-prev-night">Night</button>
        <button type="button" class="tet-preview-btn is-exit" id="tet-prev-exit">${copy.previewExit}</button>
      `;
      document.body.appendChild(bar);

      const onDay = () => {
        if (typeof window.__setPeachyLighting === 'function') window.__setPeachyLighting('day', false);
      };
      const onNight = () => {
        if (typeof window.__setPeachyLighting === 'function') window.__setPeachyLighting('night', false);
      };
      const onExit = () => {
        try { sessionStorage.removeItem('peachy-local-season-preview'); } catch (_) {}
        window.location.href = './';
      };
      bar.querySelector('#tet-prev-day').addEventListener('click', onDay);
      bar.querySelector('#tet-prev-night').addEventListener('click', onNight);
      bar.querySelector('#tet-prev-exit').addEventListener('click', onExit);
      this.cleanups.push(() => {
        const dBtn = document.getElementById('tet-prev-day');
        const nBtn = document.getElementById('tet-prev-night');
        const eBtn = document.getElementById('tet-prev-exit');
        if (dBtn) dBtn.removeEventListener('click', onDay);
        if (nBtn) nBtn.removeEventListener('click', onNight);
        if (eBtn) eBtn.removeEventListener('click', onExit);
      });
    },

    /* ----------------------------------------------------------------------
       7. High-Performance Mai & Đào Petal Drift + Optional Night Firework Burst
          (Single Canvas · Pre-Baked Sprites · Fixed Pool · Adaptive Cadence)
       ---------------------------------------------------------------------- */
    mountPetalDriftCanvas() {
      const canvas = document.createElement('canvas');
      canvas.className = 'tet-petals-canvas';
      canvas.id = 'tet-petals-canvas';
      canvas.setAttribute('data-tet-node', '1');
      canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(canvas);

      const ctx = canvas.getContext('2d', { alpha: true });
      if (!ctx) return;

      const sprites = createBlossomSprites();
      let width = window.innerWidth;
      let height = window.innerHeight;
      let breezeX = 0;
      let swirlBoost = 0;
      let resizeTimer = null;

      const MAX_POOL = 54;
      const pool = new Array(MAX_POOL);
      const SPARK_POOL = 36;
      const sparks = new Array(SPARK_POOL);

      function resetPetal(p, initial) {
        const layer = Math.random() < 0.42 ? 0 : Math.random() < 0.8 ? 1 : 2;
        p.layer = layer;
        p.x = Math.random() * width;
        p.y = initial ? Math.random() * height : -14 - Math.random() * 48;
        p.size = layer === 0 ? 7 + Math.random() * 4 : layer === 1 ? 11 + Math.random() * 5 : 15 + Math.random() * 6;
        p.vy = layer === 0 ? 15 + Math.random() * 10 : layer === 1 ? 24 + Math.random() * 14 : 34 + Math.random() * 16;
        p.vx = (Math.random() - 0.35) * (layer === 0 ? 8 : 16);
        p.amp = 10 + Math.random() * 20;
        p.freq = 0.55 + Math.random() * 0.85;
        p.phase = Math.random() * Math.PI * 2;
        p.alpha = layer === 0 ? 0.45 : layer === 1 ? 0.72 : 0.88;
        // 0 = maiPetal, 1 = daoPetal, 2 = full 5-petal maiBloom, 3 = goldDust
        const rnd = Math.random();
        p.kind = rnd < 0.44 ? 0 : rnd < 0.72 ? 1 : rnd < 0.88 ? 2 : 3;
      }

      for (let i = 0; i < MAX_POOL; i++) {
        pool[i] = {};
        resetPetal(pool[i], true);
      }
      for (let i = 0; i < SPARK_POOL; i++) {
        sparks[i] = { life: 0, maxLife: 1, x: 0, y: 0, vx: 0, vy: 0, rose: false };
      }

      function getActiveCount() {
        const isMobile = width <= 768;
        if (PeachyTet.quality === 'low') return isMobile ? 14 : 22;
        if (PeachyTet.quality === 'balanced') return isMobile ? 22 : 34;
        return isMobile ? 28 : MAX_POOL;
      }

      function getTargetIntervalMs() {
        if (PeachyTet.quality === 'low') return 42;
        if (PeachyTet.quality === 'balanced') return 32;
        return 22;
      }

      function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.max(1, Math.round(width));
        canvas.height = Math.max(1, Math.round(height));
      }
      resize();

      const onResize = () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resize, 160);
      };
      window.addEventListener('resize', onResize, { passive: true });

      const onPointerMove = (e) => {
        if (PeachyTet.quality !== 'high') return;
        breezeX = (e.clientX / Math.max(1, width) - 0.5) * 28;
      };
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        window.addEventListener('pointermove', onPointerMove, { passive: true });
      }

      // Brief, controlled artistic petal burst + subtle Night Glow firework shimmer (0 strobe!)
      this.burstFn = () => {
        swirlBoost = 1;
        const active = getActiveCount();
        for (let i = 0; i < Math.min(18, active); i++) {
          pool[i].vx += (Math.random() - 0.5) * 44;
          pool[i].vy += 12 + Math.random() * 14;
        }
        if (root.getAttribute('data-theme') !== 'day' && PeachyTet.quality !== 'static') {
          const centers = [
            { cx: width * 0.28, cy: height * 0.24, rose: false },
            { cx: width * 0.72, cy: height * 0.22, rose: true },
          ];
          let idx = 0;
          centers.forEach(({ cx, cy, rose }) => {
            const perBurst = Math.floor(SPARK_POOL / centers.length);
            for (let k = 0; k < perBurst && idx < SPARK_POOL; k++, idx++) {
              const a = (k / perBurst) * Math.PI * 2 + (Math.random() - 0.5) * 0.16;
              const spd = 48 + Math.random() * 68;
              const s = sparks[idx];
              s.x = cx;
              s.y = cy;
              s.vx = Math.cos(a) * spd;
              s.vy = Math.sin(a) * spd;
              s.life = 0.01;
              s.maxLife = 1.05 + Math.random() * 0.45;
              s.rose = rose;
            }
          });
        }
      };

      const frameWin = new Float32Array(28);
      let winIdx = 0;
      let winCount = 0;
      let lastTierChange = performance.now();
      let lastRafTs = 0;
      let lastDrawTs = 0;
      let simTime = 0;

      const tick = (now) => {
        if (!this.mounted || this.quality === 'static') {
          this.petalsRaf = null;
          return;
        }
        if (document.hidden) {
          this.petalsRaf = null;
          return;
        }

        if (lastRafTs > 0) {
          const rawDt = now - lastRafTs;
          if (rawDt > 4 && rawDt < 140) {
            frameWin[winIdx] = rawDt;
            winIdx = (winIdx + 1) % frameWin.length;
            if (winCount < frameWin.length) winCount++;
            if (winCount === frameWin.length && now - lastTierChange > 3500) {
              let sum = 0;
              for (let i = 0; i < frameWin.length; i++) sum += frameWin[i];
              const avgMs = sum / frameWin.length;
              if (avgMs > 34 && this.quality === 'high') {
                this.setQuality('balanced');
                lastTierChange = now;
              } else if (avgMs > 46 && this.quality === 'balanced') {
                this.setQuality('low');
                lastTierChange = now;
              }
            }
          }
        }
        lastRafTs = now;

        const minGap = getTargetIntervalMs();
        if (lastDrawTs > 0 && now - lastDrawTs < minGap) {
          this.petalsRaf = requestAnimationFrame(tick);
          return;
        }

        const dt = lastDrawTs > 0 ? Math.min(0.06, (now - lastDrawTs) / 1000) : 0.016;
        lastDrawTs = now;
        simTime += dt;
        if (swirlBoost > 0) swirlBoost = Math.max(0, swirlBoost - dt * 0.72);

        ctx.clearRect(0, 0, width, height);
        const isNight = root.getAttribute('data-theme') !== 'day';
        const activeCount = getActiveCount();
        const alphaScale = isNight ? 0.9 : 0.72;

        for (let i = 0; i < activeCount; i++) {
          const p = pool[i];
          const sway = Math.cos(simTime * p.freq + p.phase) * p.amp * dt;
          p.x += (p.vx + breezeX * (0.28 + p.layer * 0.25)) * dt + sway;
          p.y += p.vy * (1 + swirlBoost * 0.65) * dt;

          if (p.y > height + 20) {
            resetPetal(p, false);
          } else if (p.x < -22) {
            p.x = width + 18;
          } else if (p.x > width + 22) {
            p.x = -18;
          }

          const sp =
            p.kind === 0 ? sprites.maiPetal :
            p.kind === 1 ? sprites.daoPetal :
            p.kind === 2 ? sprites.maiBloom :
            sprites.goldDust;
          const half = p.size * 0.5;
          ctx.globalAlpha = p.alpha * alphaScale;
          ctx.drawImage(sp, p.x - half, p.y - half, p.size, p.size);
        }

        // Render active brief Midnight Celebration sparks if triggered
        for (let i = 0; i < SPARK_POOL; i++) {
          const s = sparks[i];
          if (s.life <= 0) continue;
          s.life += dt;
          if (s.life >= s.maxLife) {
            s.life = 0;
            continue;
          }
          const t = s.life / s.maxLife;
          s.vx *= 0.96;
          s.vy = s.vy * 0.96 + 26 * dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          const sz = (1 - t * 0.55) * 12;
          ctx.globalAlpha = (1 - t) * 0.9;
          ctx.drawImage(s.rose ? sprites.fireworkRose : sprites.fireworkGold, s.x - sz * 0.5, s.y - sz * 0.5, sz, sz);
        }

        ctx.globalAlpha = 1;
        this.petalsRaf = requestAnimationFrame(tick);
      };

      const onVisChange = () => {
        if (!this.mounted || this.quality === 'static') return;
        if (!document.hidden && !this.petalsRaf) {
          lastRafTs = 0;
          lastDrawTs = 0;
          this.petalsRaf = requestAnimationFrame(tick);
        }
      };
      document.addEventListener('visibilitychange', onVisChange);

      this.cleanups.push(() => {
        clearTimeout(resizeTimer);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('visibilitychange', onVisChange);
      });

      this.petalsRaf = requestAnimationFrame(tick);
      requestAnimationFrame(() => canvas.classList.add('is-ready'));
    },

    setupVisibilityGating() {
      const targets = document.querySelectorAll('[data-tet-anim="1"]');
      const revealTargets = document.querySelectorAll('[data-tet-reveal="1"]');
      const heroSec = document.getElementById('hero');
      if (prefersReducedMotion || this.quality === 'static' || !('IntersectionObserver' in window)) {
        revealTargets.forEach((el) => el.classList.add('is-revealed'));
      }
      if (!('IntersectionObserver' in window)) return;
      if (!targets.length && !heroSec) return;
      this.animObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.target === heroSec) {
              this.heroVisible = entry.isIntersecting;
            } else {
              entry.target.classList.toggle('is-offscreen', !entry.isIntersecting);
              if (entry.isIntersecting && entry.target.hasAttribute('data-tet-reveal')) {
                entry.target.classList.add('is-revealed');
              }
            }
          });
        },
        { rootMargin: '110px 0px' }
      );
      targets.forEach((el) => this.animObserver.observe(el));
      if (heroSec) this.animObserver.observe(heroSec);
    },

    applyTetCopy(opts = {}) {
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

      if (window.PeachyContentStudio && typeof window.PeachyContentStudio.applyToDocument === 'function') {
        if (opts && opts.lightingOnly && typeof window.PeachyContentStudio.applyHeroLightingOnly === 'function') {
          window.PeachyContentStudio.applyHeroLightingOnly();
        } else {
          window.PeachyContentStudio.applyToDocument({ onlyHero: true });
        }
      } else {
        if (this.config.announcementEnabled) {
          setTxt('.hero-eyebrow span:last-child', copy.heroEyebrow);
          setTxt('#tet-hero-ribbon', copy.heroRibbon);
        }
        setHtml('.hero-title', copy.heroTitleHtml);
        setTxt('.hero-subtitle', copy.heroSubtitle);
        setTxt('.hero-cta-row a.btn-primary span:first-child', copy.heroCta);
        setTxt('#hero-light-label', isNight ? copy.heroLightToDay : copy.heroLightToNight);
        setTxt('#hero-mode-caption', isNight ? copy.heroCaptionNight : copy.heroCaptionDay);
      }
      setTxt('#tet-intro-script', copy.introScript);
      setTxt('#tet-blossom-label', copy.blossomBtn);
      setTxt('#tet-keepsake-tag', copy.keepsakeTag);
      setTxt('#tet-contact-stamp', copy.contactStamp);
      setTxt('#tet-footer-script', copy.footerScript);
      setTxt('#tet-footer-wish', copy.footerWish);
      setTxt('#tet-prev-tag', copy.previewTag);
      setTxt('#tet-prev-text', copy.previewText);
      setTxt('#tet-prev-exit', copy.previewExit);
    },

    bindMicroInteractions() {
      const nameInput = document.getElementById('custom-name-input');
      const plaqueMock = document.getElementById('plaque-arch-mock');
      if (nameInput && plaqueMock) {
        let timer = null;
        const onInput = () => {
          plaqueMock.classList.add('is-tet-sparkle');
          clearTimeout(timer);
          timer = setTimeout(() => plaqueMock.classList.remove('is-tet-sparkle'), 420);
        };
        nameInput.addEventListener('input', onInput);
        this.cleanups.push(() => {
          nameInput.removeEventListener('input', onInput);
          clearTimeout(timer);
        });
      }

      let lastTheme = root.getAttribute('data-theme');
      let lastLang = root.getAttribute('lang');
      let syncPending = false;
      const obs = new MutationObserver(() => {
        const nextTheme = root.getAttribute('data-theme');
        const nextLang = root.getAttribute('lang');
        if (nextTheme === lastTheme && nextLang === lastLang) return;
        const lightingOnly = nextLang === lastLang;
        lastTheme = nextTheme;
        lastLang = nextLang;
        if (!syncPending) {
          syncPending = true;
          requestAnimationFrame(() => {
            syncPending = false;
            this.applyTetCopy({ lightingOnly });
          });
        }
      });
      obs.observe(root, { attributes: true, attributeFilter: ['data-theme', 'lang'] });
      this.attrObserver = obs;
    },

    destroy() {
      if (this.petalsRaf) {
        cancelAnimationFrame(this.petalsRaf);
        this.petalsRaf = null;
      }
      if (this.animObserver) {
        this.animObserver.disconnect();
        this.animObserver = null;
      }
      if (this.attrObserver) {
        this.attrObserver.disconnect();
        this.attrObserver = null;
      }
      while (this.cleanups.length) {
        const fn = this.cleanups.pop();
        try { fn(); } catch (_) {}
      }
      document.querySelectorAll('[data-tet-node="1"]').forEach((el) => el.remove());
      root.removeAttribute('data-tet-effects');
      root.removeAttribute('data-tet-quality');
      this.burstFn = null;
      this.mounted = false;
      this.config = null;
    },
  };

  window.PeachyTet = PeachyTet;

  if (window.__PEACHY_SEASON__ && window.__PEACHY_SEASON__.activeTheme === 'tet') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => PeachyTet.mount(window.__PEACHY_SEASON__), { once: true });
    } else {
      PeachyTet.mount(window.__PEACHY_SEASON__);
    }
  }
})();
