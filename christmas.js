/* ==========================================================================
   PEACHY BY GIANG — CHRISTMAS WONDERLAND V2.0 ENGINE (christmas.js)
   "The Enchanted Christmas Atelier — A Little World, Filled with Christmas Magic"
   - Handcrafted SVG Decoration System (Trees, Clay Reindeer, Wreaths, Red Bows,
     Wrapped Gifts, Hanging Baubles, Bells, Holly, Wax Seals, Miniature Village).
   - Real Structured Fairy-Light Strings with Brass Sockets & Multi-Tone Glows.
   - Single-RAF 3-Layer Snowfall + Interactive Snow Globe Vortex Swirl.
   - Visibility-gated offscreen animation pause + 100% clean destroy().
   - ZERO changes to core business logic, APIs, products, or Default Theme.
   ========================================================================== */

(() => {
  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const CHRISTMAS_COPY = {
    en: {
      introScript: 'Season’s Greetings',
      heroRibbon: 'The Enchanted Christmas Atelier',
      heroEyebrow: 'CHRISTMAS ATELIER EDITION  ·  HAND-SCULPTED IN VIETNAM  ·  SHIPS WORLDWIDE',
      heroTitleHtml: 'A little <em class="serif-it glow-word">Christmas</em> magic,<br />handcrafted with love.',
      heroSubtitle:
        'Step into a cozy miniature winter atelier of hand-sculpted clay dioramas, glowing lanterns, and heartfelt keepsakes shaped millimeter by millimeter.',
      heroCta: 'Explore Christmas Magic',
      heroLightToDay: 'Daylight · Lights Off',
      heroLightToNight: 'Christmas Lights On',
      heroCaptionDay: 'VIEWING: SNOW-LIT CHRISTMAS ATELIER (DAYLIGHT)',
      heroCaptionNight: 'VIEWING: GLOWING WINTER VILLAGE SANCTUARY (NIGHT GLOW)',
      globeBtn: 'Shake Snow Globe',
      keepsakeTag: '✦ HANDCRAFTED HOLIDAY KEEPSAKE · 1 OF 1',
      contactStamp: '✦ PEACHY ATELIER · WINTER MAIL',
      footerScript: 'Season’s Greetings from Peachy',
      footerWish: 'May the little things bring you the loveliest Christmas.',
      previewTag: 'PREVIEW',
      previewText: 'Christmas V2.0',
      previewExit: 'Exit',
    },
    vi: {
      introScript: 'Giáng sinh an lành',
      heroRibbon: 'Xưởng Nghệ Thuật Giáng Sinh Thu Nhỏ',
      heroEyebrow: 'PHIÊN BẢN GIÁNG SINH  ·  NẶN TAY TẠI VIỆT NAM  ·  GIAO TOÀN CẦU',
      heroTitleHtml: 'Một chút <em class="serif-it glow-word">phép màu</em><br />Giáng sinh, nặn bằng tay.',
      heroSubtitle:
        'Bước vào xưởng thủ công mùa đông thu nhỏ với những mô hình đất sét nặn tay, ánh đèn vàng ấm và những món quà mang trọn cảm xúc dịu dàng.',
      heroCta: 'Khám Phá Phép Màu Giáng Sinh',
      heroLightToDay: 'Tắt Đèn · Ban Ngày',
      heroLightToNight: 'Bật Đèn Giáng Sinh',
      heroCaptionDay: 'ĐANG XEM: XƯỞNG GIÁNG SINH BAN NGÀY (DAYLIGHT)',
      heroCaptionNight: 'ĐANG XEM: NGÔI LÀNG ĐÈN LỒNG ĐÊM GIÁNG SINH (NIGHT GLOW)',
      globeBtn: 'Lắc Quả Cầu Tuyết',
      keepsakeTag: '✦ MÓN QUÀ THỦ CÔNG ĐỘC BẢN · 1 / 1',
      contactStamp: '✦ THƯ GIÁNG SINH · PEACHY ATELIER',
      footerScript: 'Giáng sinh an lành từ Giang',
      footerWish: 'Mong những điều bé nhỏ mang đến cho bạn một mùa Giáng sinh thật dịu dàng.',
      previewTag: 'XEM TRƯỚC',
      previewText: 'Christmas V2.0',
      previewExit: 'Thoát',
    },
  };

  /* ------------------------------------------------------------------------
     Shared Socketed Fairy-Light Bulb Generator (Brass Socket + Teardrop Glass)
     ------------------------------------------------------------------------ */
  function renderSocketedBulb(x, y, tone = 'gold', scale = 1, angle = 0) {
    const coreColor =
      tone === 'ruby' ? '#FF8B90' : tone === 'ivory' ? '#FFF8E6' : '#FFE499';
    const haloGrad =
      tone === 'ruby' ? 'url(#xgBulbRuby)' : tone === 'ivory' ? 'url(#xgBulbIvory)' : 'url(#xgBulbGold)';
    const bulbFill =
      tone === 'ruby' ? '#D6454E' : tone === 'ivory' ? '#FFF2D2' : '#F6C667';
    return `
      <g class="xmas-bulb-item" transform="translate(${x}, ${y}) rotate(${angle}) scale(${scale})">
        <circle class="xmas-bulb-halo" cx="0" cy="13" r="19" fill="${haloGrad}" />
        <rect x="-3" y="-1" width="6" height="6" rx="1.2" fill="#B8934A" stroke="#7A5D24" stroke-width="0.6" />
        <path class="xmas-bulb-core" d="M -3.5,5 C -5.2,9.5 -4.4,16.5 0,18.2 C 4.4,16.5 5.2,9.5 3.5,5 Z" fill="${bulbFill}" />
        <ellipse class="xmas-bulb-core" cx="-0.8" cy="11" rx="1.6" ry="3.4" fill="${coreColor}" opacity="0.92" />
      </g>
    `;
  }

  function sharedBulbDefs() {
    return '';
  }

  function createGlobalSharedDefsSvg() {
    return `
      <svg id="xmas-shared-defs" data-xmas-node="1" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;">
        <defs>
          <radialGradient id="xgBulbGold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFE7A1" stop-opacity="0.95" />
            <stop offset="42%" stop-color="#F5C469" stop-opacity="0.38" />
            <stop offset="100%" stop-color="#F5C469" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="xgBulbRuby" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FF9CA0" stop-opacity="0.9" />
            <stop offset="45%" stop-color="#C9424B" stop-opacity="0.34" />
            <stop offset="100%" stop-color="#C9424B" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="xgBulbIvory" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFFBF0" stop-opacity="0.95" />
            <stop offset="45%" stop-color="#F3DFB4" stop-opacity="0.34" />
            <stop offset="100%" stop-color="#F3DFB4" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="xgVelvetRed" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#D1474F" />
            <stop offset="52%" stop-color="#A62F3C" />
            <stop offset="100%" stop-color="#6B1B28" />
          </linearGradient>
          <linearGradient id="xgChampagne" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFF2CC" />
            <stop offset="50%" stop-color="#DFBA72" />
            <stop offset="100%" stop-color="#9A722F" />
          </linearGradient>
          <linearGradient id="xgPineDark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#35604A" />
            <stop offset="100%" stop-color="#193529" />
          </linearGradient>
        </defs>
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     1. Header Decorations: Brand Holly Sprig + Mini Nav Fairy-Light Wire
     ------------------------------------------------------------------------ */
  function createBrandHollySvg() {
    return `
      <svg class="xmas-brand-holly" data-xmas-node="1" viewBox="0 0 36 28" aria-hidden="true">
        <path d="M 16,15 C 8,8 2,10 2,17 C 7,17 11,20 15,17 Z" fill="#2B5943" stroke="#183628" stroke-width="0.6" />
        <path d="M 18,14 C 24,5 32,6 34,13 C 28,14 25,18 19,16 Z" fill="#3B6E53" stroke="#183628" stroke-width="0.6" />
        <circle cx="17" cy="14" r="3.4" fill="#B83A40" />
        <circle cx="13.5" cy="17.5" r="2.8" fill="#9E2733" />
        <circle cx="20.8" cy="17.2" r="2.8" fill="#C94B50" />
        <circle cx="16.2" cy="13" r="1" fill="#FFD7D9" opacity="0.7" />
      </svg>
    `;
  }

  function createNavLightsSvg() {
    const pts = [
      { x: 24, y: 7, t: 'gold' },
      { x: 76, y: 11, t: 'ruby' },
      { x: 132, y: 8, t: 'ivory' },
      { x: 192, y: 11, t: 'gold' },
      { x: 252, y: 8, t: 'ruby' },
      { x: 306, y: 10, t: 'gold' },
    ];
    const dots = pts
      .map((p) => {
        const fill = p.t === 'ruby' ? '#E45760' : p.t === 'ivory' ? '#FFF4D4' : '#F7CB6E';
        const halo = p.t === 'ruby' ? 'rgba(218,68,78,0.45)' : 'rgba(247,203,110,0.52)';
        return `
          <g class="xmas-bulb-item">
            <circle class="xmas-bulb-halo" cx="${p.x}" cy="${p.y}" r="8" fill="${halo}" />
            <circle class="xmas-bulb-core" cx="${p.x}" cy="${p.y}" r="2.4" fill="${fill}" />
          </g>
        `;
      })
      .join('');
    return `
      <svg class="xmas-nav-lights" data-xmas-node="1" data-xmas-anim="1" viewBox="0 0 330 18" preserveAspectRatio="none" aria-hidden="true">
        <path d="M 4,4 Q 82,14 165,6 Q 248,14 326,4" fill="none" stroke="#D8B778" stroke-opacity="0.45" stroke-width="1" />
        ${dots}
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     2. Hero Garland V2: Lush Pine Boughs + Tied Red Bows + 16 Socketed Bulbs
     ------------------------------------------------------------------------ */
  function createHeroGarlandSvg() {
    const bulbs = [
      { x: 96, y: 38, t: 'gold', a: 12 },
      { x: 174, y: 62, t: 'ruby', a: 9 },
      { x: 262, y: 78, t: 'ivory', a: 5 },
      { x: 356, y: 82, t: 'gold', a: -2 },
      { x: 452, y: 72, t: 'ruby', a: -8 },
      { x: 546, y: 50, t: 'gold', a: -11 },
      { x: 632, y: 34, t: 'ivory', a: -4 },
      { x: 700, y: 29, t: 'gold', a: 0 },
      { x: 768, y: 34, t: 'ivory', a: 4 },
      { x: 854, y: 50, t: 'gold', a: 11 },
      { x: 948, y: 72, t: 'ruby', a: 8 },
      { x: 1044, y: 82, t: 'gold', a: 2 },
      { x: 1138, y: 78, t: 'ivory', a: -5 },
      { x: 1226, y: 62, t: 'ruby', a: -9 },
      { x: 1304, y: 38, t: 'gold', a: -12 },
    ];
    const bulbMarkup = bulbs.map((b) => renderSocketedBulb(b.x, b.y, b.t, 0.94, b.a)).join('');

    const bowSvg = (cx, cy, flip = 1) => `
      <g transform="translate(${cx}, ${cy}) scale(${flip}, 1)">
        <g class="xmas-bow-tails">
          <path d="M -3,4 L -16,32 L -7,27 L 0,34 L 2,6 Z" fill="#8C2130" />
          <path d="M 3,4 L 18,30 L 9,26 L 4,33 L -1,6 Z" fill="#A62F3C" />
        </g>
        <path d="M 0,0 C -18,-14 -30,-4 -24,9 C -18,16 -6,9 0,4 Z" fill="url(#xgVelvetRed)" stroke="#DFBA72" stroke-opacity="0.45" stroke-width="0.9" />
        <path d="M 0,0 C 18,-14 30,-4 24,9 C 18,16 6,9 0,4 Z" fill="url(#xgVelvetRed)" stroke="#DFBA72" stroke-opacity="0.45" stroke-width="0.9" />
        <ellipse cx="0" cy="2" rx="6.2" ry="5.4" fill="#C9454E" stroke="#F5C878" stroke-opacity="0.6" stroke-width="0.8" />
      </g>
    `;

    return `
      <svg class="xmas-hero-garland" id="xmas-hero-garland" data-xmas-node="1" data-xmas-anim="1" viewBox="0 0 1400 148" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          ${sharedBulbDefs()}
          <linearGradient id="xgHeroWire" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#8B6F36" />
            <stop offset="50%" stop-color="#DFBA72" />
            <stop offset="100%" stop-color="#8B6F36" />
          </linearGradient>
        </defs>

        <!-- Dual Catenary Fairy-Light Wires -->
        <path d="M 0,8 Q 280,112 560,46 Q 700,14 840,46 Q 1120,112 1400,8" fill="none" stroke="url(#xgHeroWire)" stroke-width="2.1" />
        <path d="M 0,2 Q 350,82 700,26 Q 1050,82 1400,2" fill="none" stroke="#DFBA72" stroke-opacity="0.34" stroke-width="1.1" />

        <!-- Lush Left Pine Boughs with Snow Tips & Holly Berries -->
        <g>
          <path d="M -12,-6 C 85,2 178,16 266,46 C 194,38 124,32 34,34 C 98,52 152,70 202,94 C 122,74 56,64 -12,58 Z" fill="#1A392D" />
          <path d="M -6,4 C 68,20 132,42 182,78 C 118,58 58,46 -6,38 Z" fill="#2A5542" />
          <path d="M -8,-4 C 54,12 112,26 164,50 C 102,40 46,34 -8,28 Z" fill="#3E6E54" opacity="0.88" />
          <!-- Frosted Snow Accents -->
          <path d="M 28,8 Q 74,16 118,28" fill="none" stroke="#FFF9F1" stroke-opacity="0.52" stroke-width="2.2" stroke-linecap="round" />
          <path d="M 118,38 Q 152,50 176,64" fill="none" stroke="#FFF9F1" stroke-opacity="0.38" stroke-width="1.8" stroke-linecap="round" />
          <!-- Pinecone & Berries -->
          <ellipse cx="142" cy="36" rx="9" ry="6" transform="rotate(24 142 36)" fill="#6E4731" stroke="#A67856" stroke-width="0.8" />
          <circle cx="96" cy="24" r="5" fill="#B83A40" />
          <circle cx="108" cy="30" r="4.2" fill="#C94B50" />
          <circle cx="90" cy="34" r="4" fill="#9A2633" />
        </g>

        <!-- Lush Right Pine Boughs (Mirrored) -->
        <g transform="translate(1400, 0) scale(-1, 1)">
          <path d="M -12,-6 C 85,2 178,16 266,46 C 194,38 124,32 34,34 C 98,52 152,70 202,94 C 122,74 56,64 -12,58 Z" fill="#1A392D" />
          <path d="M -6,4 C 68,20 132,42 182,78 C 118,58 58,46 -6,38 Z" fill="#2A5542" />
          <path d="M -8,-4 C 54,12 112,26 164,50 C 102,40 46,34 -8,28 Z" fill="#3E6E54" opacity="0.88" />
          <path d="M 28,8 Q 74,16 118,28" fill="none" stroke="#FFF9F1" stroke-opacity="0.52" stroke-width="2.2" stroke-linecap="round" />
          <path d="M 118,38 Q 152,50 176,64" fill="none" stroke="#FFF9F1" stroke-opacity="0.38" stroke-width="1.8" stroke-linecap="round" />
          <ellipse cx="142" cy="36" rx="9" ry="6" transform="rotate(24 142 36)" fill="#6E4731" stroke="#A67856" stroke-width="0.8" />
          <circle cx="96" cy="24" r="5" fill="#B83A40" />
          <circle cx="108" cy="30" r="4.2" fill="#C94B50" />
          <circle cx="90" cy="34" r="4" fill="#9A2633" />
        </g>

        <!-- Center Mini Pine & Star Medallion -->
        <g transform="translate(700, 14)">
          <path d="M -42,4 Q -18,-6 0,6 Q 18,-6 42,4 Q 18,12 0,8 Q -18,12 -42,4 Z" fill="#2B5642" />
          <circle cx="-14" cy="6" r="3" fill="#B83A40" />
          <circle cx="14" cy="6" r="3" fill="#B83A40" />
          <path d="M 0,-7 L 2.8,1.8 L 11,4.5 L 2.8,7.2 L 0,16 L -2.8,7.2 L -11,4.5 L -2.8,1.8 Z" fill="url(#xgChampagne)" />
        </g>

        <!-- Velvet Cranberry Bows at Garland Corners -->
        ${bowSvg(68, 22, 1)}
        ${bowSvg(1332, 22, -1)}

        <!-- 15 Structured Socketed Fairy-Light Bulbs -->
        ${bulbMarkup}
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     3. Hero Hanging Ornament Clusters (Bauble + Star Left; Bells + Finial Right)
     ------------------------------------------------------------------------ */
  function createLeftOrnamentClusterHtml() {
    return `
      <div class="xmas-ornament-wrap xmas-ornament-left" data-xmas-node="1" data-xmas-anim="1" aria-hidden="true">
        <svg width="92" height="178" viewBox="0 0 92 178">
          <defs>
            <radialGradient id="xgRedBauble" cx="34%" cy="30%" r="68%">
              <stop offset="0%" stop-color="#E25A63" />
              <stop offset="48%" stop-color="#A62F3C" />
              <stop offset="100%" stop-color="#581421" />
            </radialGradient>
            <linearGradient id="xgStarGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#FFF2C6" />
              <stop offset="50%" stop-color="#DFBA72" />
              <stop offset="100%" stop-color="#9A712C" />
            </linearGradient>
          </defs>
          <!-- Hanging Crimson Glass Bauble -->
          <line x1="28" y1="0" x2="28" y2="86" stroke="#DFBA72" stroke-opacity="0.78" stroke-width="1.3" />
          <rect x="22" y="86" width="12" height="7" rx="2" fill="url(#xgStarGold)" />
          <circle cx="28" cy="116" r="23" fill="url(#xgRedBauble)" stroke="#F5C878" stroke-opacity="0.52" stroke-width="1" />
          <path d="M 8,116 Q 28,104 48,116 Q 28,128 8,116 Z" fill="none" stroke="#FCE0A2" stroke-opacity="0.58" stroke-width="1.1" />
          <path d="M 28,95 L 30.2,112 L 28,137 L 25.8,112 Z" fill="#FCE0A2" opacity="0.2" />
          <ellipse cx="19" cy="106" rx="5.2" ry="8" transform="rotate(-24 19 106)" fill="#FFF9F1" opacity="0.28" />
          <!-- Small Champagne Bethlehem Star -->
          <line x1="68" y1="0" x2="68" y2="124" stroke="#DFBA72" stroke-opacity="0.65" stroke-width="1.1" />
          <path d="M 68,124 L 72.2,140 L 88,144 L 72.2,148 L 68,164 L 63.8,148 L 48,144 L 63.8,140 Z" fill="url(#xgStarGold)" />
          <circle cx="68" cy="144" r="3" fill="#FFF9E8" />
        </svg>
      </div>
    `;
  }

  function createRightOrnamentClusterHtml() {
    return `
      <div class="xmas-ornament-wrap xmas-ornament-right" data-xmas-node="1" data-xmas-anim="1" aria-hidden="true">
        <svg width="96" height="184" viewBox="0 0 96 184">
          <defs>
            <linearGradient id="xgBellMetal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#FFF2C8" />
              <stop offset="48%" stop-color="#DFBA72" />
              <stop offset="100%" stop-color="#8F6726" />
            </linearGradient>
            <radialGradient id="xgGreenBauble" cx="35%" cy="30%" r="68%">
              <stop offset="0%" stop-color="#4B8064" />
              <stop offset="55%" stop-color="#234638" />
              <stop offset="100%" stop-color="#10251D" />
            </radialGradient>
          </defs>
          <!-- Twin Golden Christmas Bells with Red Bow -->
          <line x1="64" y1="0" x2="64" y2="74" stroke="#DFBA72" stroke-opacity="0.78" stroke-width="1.3" />
          <g transform="translate(64, 80)">
            <!-- Left & Right Bells -->
            <g transform="rotate(-18)">
              <path d="M -8,4 C -10,16 -16,24 -18,28 L 8,28 C 6,24 2,16 0,4 Z" fill="url(#xgBellMetal)" stroke="#FFF0C4" stroke-opacity="0.45" stroke-width="0.8" />
              <circle cx="-5" cy="30" r="3.4" fill="#9A722F" />
            </g>
            <g transform="rotate(18)">
              <path d="M 0,4 C -2,16 -6,24 -8,28 L 18,28 C 16,24 10,16 8,4 Z" fill="url(#xgBellMetal)" stroke="#FFF0C4" stroke-opacity="0.45" stroke-width="0.8" />
              <circle cx="5" cy="30" r="3.4" fill="#9A722F" />
            </g>
            <!-- Mini Red Velvet Bow -->
            <path d="M 0,0 C -11,-9 -18,-1 -13,7 C -9,10 -3,6 0,3 Z" fill="#B83A40" />
            <path d="M 0,0 C 11,-9 18,-1 13,7 C 9,10 3,6 0,3 Z" fill="#9E2733" />
            <circle cx="0" cy="2" r="3.6" fill="#D9535B" />
          </g>
          <!-- Hanging Evergreen & Gold Finial -->
          <line x1="24" y1="0" x2="24" y2="118" stroke="#DFBA72" stroke-opacity="0.65" stroke-width="1.1" />
          <rect x="20" y="118" width="8" height="5" rx="1.5" fill="url(#xgBellMetal)" />
          <circle cx="24" cy="138" r="15.5" fill="url(#xgGreenBauble)" stroke="#DFBA72" stroke-opacity="0.58" stroke-width="1" />
          <path d="M 11,138 Q 24,130 37,138" fill="none" stroke="#F5C878" stroke-width="1.1" />
          <circle cx="24" cy="138" r="2.2" fill="#F5C878" />
        </svg>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     4. Hero Miniature Atelier Vignettes:
        Left: Snow-Dusted Clay Christmas Tree + Wrapped Gift Boxes
        Right: Sculpted Miniature Clay Reindeer + Tiny Lit Pine
     ------------------------------------------------------------------------ */
  function createHeroTreeGiftsCornerHtml() {
    return `
      <div class="xmas-hero-corner-left" data-xmas-node="1" data-xmas-anim="1" aria-hidden="true">
        <svg viewBox="0 0 210 215" style="width:100%;height:auto;display:block;">
          <defs>
            <linearGradient id="xgClayTree" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#3E6F55" />
              <stop offset="55%" stop-color="#234638" />
              <stop offset="100%" stop-color="#132B22" />
            </linearGradient>
            <linearGradient id="xgGiftRed" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#C9454E" />
              <stop offset="100%" stop-color="#7E1E2B" />
            </linearGradient>
            <linearGradient id="xgGiftCream" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#FFF8EC" />
              <stop offset="100%" stop-color="#DFCBB2" />
            </linearGradient>
            <radialGradient id="xgTreeHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#FFE69E" stop-opacity="0.95" />
              <stop offset="100%" stop-color="#F5C878" stop-opacity="0" />
            </radialGradient>
          </defs>

          <!-- Soft Ground Contact Shadow -->
          <ellipse cx="96" cy="200" rx="84" ry="10" fill="#060E0B" opacity="0.45" />

          <!-- Sculpted Miniature Clay Christmas Tree -->
          <rect x="64" y="174" width="24" height="22" rx="4" fill="#7D5037" stroke="#533220" stroke-width="1" />
          <path d="M 18,176 C 32,144 46,126 76,120 C 106,126 120,144 134,176 C 110,184 42,184 18,176 Z" fill="url(#xgClayTree)" />
          <path d="M 28,136 C 40,108 52,92 76,86 C 100,92 112,108 124,136 C 104,142 48,142 28,136 Z" fill="url(#xgClayTree)" />
          <path d="M 42,98 C 52,70 62,54 76,40 C 90,54 100,70 110,98 C 94,104 58,104 42,98 Z" fill="#2E5B46" />

          <!-- Snow-Dusted Tier Edges -->
          <path d="M 22,174 Q 48,182 76,177 Q 104,182 130,174" fill="none" stroke="#FFF9F1" stroke-opacity="0.62" stroke-width="2.6" stroke-linecap="round" />
          <path d="M 32,134 Q 54,141 76,136 Q 98,141 120,134" fill="none" stroke="#FFF9F1" stroke-opacity="0.65" stroke-width="2.4" stroke-linecap="round" />
          <path d="M 46,96 Q 60,102 76,97 Q 92,102 106,96" fill="none" stroke="#FFF9F1" stroke-opacity="0.68" stroke-width="2.2" stroke-linecap="round" />

          <!-- Tree Fairy-Light Garland & Twinkling Bulbs -->
          <path d="M 52,82 Q 76,96 98,84 M 38,120 Q 76,138 114,122 M 28,158 Q 76,178 124,160" fill="none" stroke="#DFBA72" stroke-opacity="0.58" stroke-width="1.2" />
          <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="62" cy="86" r="11" fill="url(#xgTreeHalo)" /><circle class="xmas-bulb-core" cx="62" cy="86" r="3" fill="#FFE6A1" /></g>
          <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="90" cy="88" r="10" fill="url(#xgTreeHalo)" /><circle class="xmas-bulb-core" cx="90" cy="88" r="3.4" fill="#D9454E" /></g>
          <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="50" cy="126" r="11" fill="url(#xgTreeHalo)" /><circle class="xmas-bulb-core" cx="50" cy="126" r="3.6" fill="#D9454E" /></g>
          <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="78" cy="130" r="12" fill="url(#xgTreeHalo)" /><circle class="xmas-bulb-core" cx="78" cy="130" r="3.2" fill="#FFE6A1" /></g>
          <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="104" cy="124" r="10" fill="url(#xgTreeHalo)" /><circle class="xmas-bulb-core" cx="104" cy="124" r="3" fill="#FFF7DF" /></g>
          <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="44" cy="162" r="11" fill="url(#xgTreeHalo)" /><circle class="xmas-bulb-core" cx="44" cy="162" r="3.2" fill="#FFE6A1" /></g>
          <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="84" cy="166" r="12" fill="url(#xgTreeHalo)" /><circle class="xmas-bulb-core" cx="84" cy="166" r="3.8" fill="#D9454E" /></g>
          <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="114" cy="160" r="10" fill="url(#xgTreeHalo)" /><circle class="xmas-bulb-core" cx="114" cy="160" r="3" fill="#FFE6A1" /></g>

          <!-- Golden Star Topper -->
          <g class="xmas-bulb-item">
            <circle class="xmas-bulb-halo" cx="76" cy="30" r="19" fill="url(#xgTreeHalo)" />
            <path d="M 76,14 L 80,26 L 92,30 L 80,34 L 76,46 L 72,34 L 60,30 L 72,26 Z" fill="#F7D27E" stroke="#FFF4D0" stroke-width="0.6" />
          </g>

          <!-- Hand-Wrapped Cranberry Gift Box -->
          <g transform="translate(114, 152)">
            <rect x="0" y="8" width="46" height="38" rx="4" fill="url(#xgGiftRed)" stroke="#F5C878" stroke-opacity="0.4" stroke-width="0.9" />
            <rect x="-2" y="4" width="50" height="9" rx="2.5" fill="#B83A40" />
            <rect x="19" y="4" width="8" height="42" fill="#E6C27A" />
            <rect x="0" y="22" width="46" height="6" fill="#E6C27A" opacity="0.9" />
            <path d="M 23,4 C 14,-8 6,-2 11,4 C 15,6 19,5 23,4 Z M 23,4 C 32,-8 40,-2 35,4 C 31,6 27,5 23,4 Z" fill="#F5C878" />
          </g>

          <!-- Small Ivory Gift Box with Crimson Ribbon -->
          <g transform="translate(150, 168)">
            <rect x="0" y="5" width="32" height="26" rx="3.5" fill="url(#xgGiftCream)" stroke="#C8A985" stroke-width="0.8" />
            <rect x="13" y="5" width="6" height="26" fill="#A62F3C" />
            <rect x="0" y="15" width="32" height="5" fill="#A62F3C" />
            <path d="M 16,5 C 10,-3 4,1 8,5 Z M 16,5 C 22,-3 28,1 24,5 Z" fill="#C94B50" />
          </g>
        </svg>
      </div>
    `;
  }

  function createHeroReindeerCornerHtml() {
    return `
      <div class="xmas-hero-corner-right" data-xmas-node="1" data-xmas-anim="1" aria-hidden="true">
        <svg viewBox="0 0 206 200" style="width:100%;height:auto;display:block;">
          <defs>
            <linearGradient id="xgClayDeer" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#B98462" />
              <stop offset="55%" stop-color="#8F5E41" />
              <stop offset="100%" stop-color="#613D29" />
            </linearGradient>
            <linearGradient id="xgMiniPineR" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#3A6950" />
              <stop offset="100%" stop-color="#193529" />
            </linearGradient>
          </defs>

          <!-- Contact Shadow -->
          <ellipse cx="106" cy="186" rx="76" ry="9" fill="#060E0B" opacity="0.44" />

          <!-- Small Snow-Frosted Companion Pine Behind Reindeer -->
          <g transform="translate(116, 48)">
            <rect x="28" y="114" width="12" height="22" rx="3" fill="#6D452F" />
            <path d="M 4,118 C 14,94 22,82 34,76 C 46,82 54,94 64,118 C 48,123 20,123 4,118 Z" fill="url(#xgMiniPineR)" />
            <path d="M 12,86 C 20,64 26,52 34,42 C 42,52 48,64 56,86 C 44,90 24,90 12,86 Z" fill="#2F5B46" />
            <path d="M 8,116 Q 34,122 60,116" fill="none" stroke="#FFF9F1" stroke-opacity="0.55" stroke-width="2" stroke-linecap="round" />
            <g class="xmas-bulb-item"><circle class="xmas-bulb-core" cx="24" cy="76" r="2.6" fill="#FFE6A1" /></g>
            <g class="xmas-bulb-item"><circle class="xmas-bulb-core" cx="44" cy="96" r="2.8" fill="#D9454E" /></g>
            <g class="xmas-bulb-item"><circle class="xmas-bulb-core" cx="22" cy="104" r="2.6" fill="#FFE6A1" /></g>
            <path d="M 34,30 L 36.2,37 L 43,39 L 36.2,41 L 34,48 L 31.8,41 L 25,39 L 31.8,37 Z" fill="#F5C878" />
          </g>

          <!-- Hand-Sculpted Miniature Clay Reindeer -->
          <g transform="translate(18, 42)">
            <!-- Legs -->
            <path d="M 42,102 L 38,140 C 38,143 44,143 45,140 L 49,104 Z" fill="#784C34" />
            <path d="M 55,104 L 56,141 C 56,144 62,144 62,141 L 62,104 Z" fill="#8C5B3E" />
            <path d="M 86,102 L 84,140 C 84,143 90,143 91,140 L 93,102 Z" fill="#784C34" />
            <path d="M 99,100 L 104,141 C 104,144 110,144 110,141 L 106,99 Z" fill="#8C5B3E" />
            <!-- Hooves -->
            <ellipse cx="41.5" cy="142" rx="4" ry="2.2" fill="#3B2418" />
            <ellipse cx="59" cy="143" rx="4" ry="2.2" fill="#3B2418" />
            <ellipse cx="87.5" cy="142" rx="4" ry="2.2" fill="#3B2418" />
            <ellipse cx="107" cy="143" rx="4" ry="2.2" fill="#3B2418" />

            <!-- Cozy Sculpted Clay Body & Cream Tail/Chest -->
            <ellipse cx="74" cy="94" rx="37" ry="20" fill="url(#xgClayDeer)" />
            <ellipse cx="46" cy="92" rx="12" ry="14" fill="#F3E5D5" opacity="0.88" />
            <path d="M 108,82 C 117,76 121,84 114,91 C 110,93 107,89 108,82 Z" fill="#F3E5D5" />

            <!-- Animated Head & Golden Antlers (Gentle Clay Head-Tilt) -->
            <g class="xmas-reindeer-head">
              <!-- Neck -->
              <path d="M 38,88 C 36,68 40,56 48,46 L 62,54 C 57,66 56,78 58,88 Z" fill="url(#xgClayDeer)" />
              <!-- Golden Branched Antlers -->
              <path d="M 46,38 C 40,22 32,14 22,10 M 36,22 L 42,10 M 30,16 L 22,22" fill="none" stroke="#E2BE76" stroke-width="2.6" stroke-linecap="round" />
              <path d="M 56,36 C 60,20 70,12 80,8 M 64,20 L 60,8 M 70,15 L 78,21" fill="none" stroke="#DFBA72" stroke-width="2.6" stroke-linecap="round" />
              <!-- Soft Ears -->
              <ellipse cx="38" cy="44" rx="7.5" ry="4" transform="rotate(-28 38 44)" fill="#8F5E41" />
              <ellipse cx="62" cy="44" rx="7.5" ry="4" transform="rotate(24 62 44)" fill="#8F5E41" />
              <!-- Head -->
              <ellipse cx="46" cy="52" rx="18" ry="14.5" fill="url(#xgClayDeer)" />
              <!-- Snout -->
              <ellipse cx="30" cy="56" rx="9" ry="7" fill="#D5B293" />
              <!-- Glossy Bead Eye & Berry Nose -->
              <circle cx="42" cy="49" r="2.6" fill="#1B1310" />
              <circle cx="41.2" cy="48.2" r="0.9" fill="#FFF9F1" />
              <circle cx="23.5" cy="54.5" r="4" fill="#B83A40" />
              <circle cx="22.4" cy="53.4" r="1.2" fill="#FFD2D5" opacity="0.7" />
            </g>

            <!-- Cranberry Velvet Neck Scarf & Tiny Gold Jingle Bell -->
            <path d="M 37,72 Q 48,80 60,73 L 58,82 Q 47,89 36,80 Z" fill="#A62F3C" stroke="#DFBA72" stroke-opacity="0.55" stroke-width="0.8" />
            <path d="M 38,79 L 31,96 L 40,94 L 44,82 Z" fill="#8C2130" />
            <circle cx="44" cy="84" r="4.5" fill="#F5C878" stroke="#A67932" stroke-width="0.9" />
          </g>
        </svg>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     5. Six Distinct Creative Section Dividers
     ------------------------------------------------------------------------ */
  function createDividerHtml(kind) {
    if (kind === 'lights') {
      const pts = [
        { x: 95, y: 20, t: 'gold' },
        { x: 195, y: 31, t: 'ruby' },
        { x: 300, y: 34, t: 'ivory' },
        { x: 405, y: 27, t: 'gold' },
        { x: 510, y: 18, t: 'ruby' },
        { x: 690, y: 18, t: 'ruby' },
        { x: 795, y: 27, t: 'gold' },
        { x: 900, y: 34, t: 'ivory' },
        { x: 1005, y: 31, t: 'ruby' },
        { x: 1105, y: 20, t: 'gold' },
      ];
      return `
        <div class="xmas-divider xmas-divider--lights" data-xmas-node="1" data-xmas-anim="1" aria-hidden="true">
          <svg viewBox="0 0 1200 66">
            <defs>${sharedBulbDefs()}</defs>
            <path d="M 20,10 Q 300,56 600,14 Q 900,56 1180,10" fill="none" stroke="#D8B778" stroke-opacity="0.58" stroke-width="1.5" />
            ${pts.map((p) => renderSocketedBulb(p.x, p.y, p.t, 0.72, 0)).join('')}
            <g transform="translate(600, 22)">
              <path d="M -36,0 Q -16,-8 0,0 Q 16,-8 36,0 Q 16,8 0,2 Q -16,8 -36,0 Z" fill="#2E5B46" />
              <circle cx="-12" cy="1" r="2.8" fill="#B83A40" />
              <circle cx="12" cy="1" r="2.8" fill="#B83A40" />
              <path d="M 0,-12 L 3.4,-2.4 L 13,0 L 3.4,2.4 L 0,12 L -3.4,2.4 L -13,0 L -3.4,-2.4 Z" fill="url(#xgChampagne)" />
            </g>
          </svg>
        </div>
      `;
    }

    if (kind === 'wreath') {
      return `
        <div class="xmas-divider xmas-divider--wreath" data-xmas-node="1" data-xmas-anim="1" aria-hidden="true">
          <svg viewBox="0 0 1200 84">
            <defs>${sharedBulbDefs()}</defs>
            <line x1="60" y1="42" x2="536" y2="42" stroke="#D8B778" stroke-opacity="0.4" stroke-width="1.2" />
            <line x1="664" y1="42" x2="1140" y2="42" stroke="#D8B778" stroke-opacity="0.4" stroke-width="1.2" />
            <circle cx="536" cy="42" r="2.5" fill="#D8B778" />
            <circle cx="664" cy="42" r="2.5" fill="#D8B778" />
            <!-- Handcrafted Evergreen Wreath -->
            <g transform="translate(600, 42)">
              <circle cx="0" cy="0" r="27" fill="none" stroke="#1E4032" stroke-width="11" />
              <circle cx="0" cy="0" r="27" fill="none" stroke="#36624B" stroke-width="6.5" stroke-dasharray="9 5" />
              <circle cx="0" cy="0" r="27" fill="none" stroke="#DFBA72" stroke-opacity="0.55" stroke-width="1.1" />
              <!-- Red Berries & Warm Mini Lights on Wreath -->
              <circle cx="-24" cy="-10" r="3.2" fill="#B83A40" />
              <circle cx="24" cy="-10" r="3.2" fill="#B83A40" />
              <circle cx="-22" cy="14" r="3" fill="#C94B50" />
              <circle cx="22" cy="14" r="3" fill="#C94B50" />
              <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="-16" cy="-22" r="9" fill="url(#xgBulbGold)" /><circle class="xmas-bulb-core" cx="-16" cy="-22" r="2.6" fill="#FFE6A1" /></g>
              <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="16" cy="-22" r="9" fill="url(#xgBulbGold)" /><circle class="xmas-bulb-core" cx="16" cy="-22" r="2.6" fill="#FFE6A1" /></g>
              <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="0" cy="27" r="9" fill="url(#xgBulbGold)" /><circle class="xmas-bulb-core" cx="0" cy="27" r="2.6" fill="#FFE6A1" /></g>
              <!-- Red Velvet Bow at Top of Wreath -->
              <g transform="translate(0, -25)">
                <path d="M 0,0 C -14,-10 -22,-1 -17,7 C -12,11 -4,6 0,2 Z" fill="url(#xgVelvetRed)" />
                <path d="M 0,0 C 14,-10 22,-1 17,7 C 12,11 4,6 0,2 Z" fill="url(#xgVelvetRed)" />
                <path d="M -3,3 L -11,19 L -5,15 L -1,19 Z M 3,3 L 11,19 L 5,15 L 1,19 Z" fill="#8F2535" />
                <circle cx="0" cy="1.5" r="4.2" fill="#D1474F" stroke="#F5C878" stroke-width="0.7" />
              </g>
            </g>
          </svg>
        </div>
      `;
    }

    if (kind === 'ornaments') {
      return `
        <div class="xmas-divider xmas-divider--ornaments" data-xmas-node="1" data-xmas-anim="1" aria-hidden="true">
          <svg viewBox="0 0 1200 78">
            <defs>${sharedBulbDefs()}</defs>
            <path d="M 80,14 Q 600,14 1120,14" fill="none" stroke="#D8B778" stroke-opacity="0.46" stroke-width="1.2" />
            <!-- Left Mini Pine Sprig -->
            <path d="M 480,14 C 504,4 532,6 554,14 C 532,22 504,22 480,14 Z" fill="#2E5A45" />
            <path d="M 720,14 C 696,4 668,6 646,14 C 668,22 696,22 720,14 Z" fill="#2E5A45" />
            <!-- 3 Hanging Swinging Baubles -->
            <g class="xmas-divider-swing" transform="translate(556, 14)">
              <line x1="0" y1="0" x2="0" y2="24" stroke="#DFBA72" stroke-width="1" />
              <circle cx="0" cy="36" r="12" fill="url(#xgVelvetRed)" stroke="#F5C878" stroke-opacity="0.5" stroke-width="0.9" />
              <ellipse cx="-4" cy="32" rx="2.5" ry="4" transform="rotate(-22 -4 32)" fill="#FFF9F1" opacity="0.28" />
            </g>
            <g class="xmas-divider-swing" transform="translate(600, 14)">
              <line x1="0" y1="0" x2="0" y2="30" stroke="#DFBA72" stroke-width="1.1" />
              <circle cx="0" cy="45" r="15" fill="url(#xgChampagne)" stroke="#FFF4D0" stroke-opacity="0.6" stroke-width="0.9" />
              <path d="M -11,45 Q 0,38 11,45 Q 0,52 -11,45 Z" fill="none" stroke="#A62F3C" stroke-opacity="0.55" stroke-width="1" />
            </g>
            <g class="xmas-divider-swing" transform="translate(644, 14)">
              <line x1="0" y1="0" x2="0" y2="24" stroke="#DFBA72" stroke-width="1" />
              <circle cx="0" cy="36" r="12" fill="#234638" stroke="#DFBA72" stroke-opacity="0.6" stroke-width="0.9" />
              <circle cx="0" cy="36" r="2.2" fill="#F5C878" />
            </g>
          </svg>
        </div>
      `;
    }

    if (kind === 'ribbon') {
      return `
        <div class="xmas-divider xmas-divider--ribbon" data-xmas-node="1" data-xmas-anim="1" aria-hidden="true">
          <svg viewBox="0 0 1200 58">
            <defs>${sharedBulbDefs()}</defs>
            <path d="M 70,29 L 555,29 M 645,29 L 1130,29" stroke="#B83A40" stroke-opacity="0.58" stroke-width="4" stroke-linecap="round" />
            <path d="M 70,29 L 555,29 M 645,29 L 1130,29" stroke="#F5C878" stroke-opacity="0.65" stroke-width="1" stroke-dasharray="6 5" />
            <g transform="translate(600, 26)">
              <g class="xmas-bow-tails">
                <path d="M -3,3 L -22,25 L -10,20 L -2,26 Z" fill="#8C2130" />
                <path d="M 3,3 L 22,25 L 10,20 L 2,26 Z" fill="#A62F3C" />
              </g>
              <path d="M 0,0 C -22,-15 -34,-3 -27,10 C -20,17 -6,9 0,3 Z" fill="url(#xgVelvetRed)" stroke="#DFBA72" stroke-opacity="0.55" stroke-width="0.9" />
              <path d="M 0,0 C 22,-15 34,-3 27,10 C 20,17 6,9 0,3 Z" fill="url(#xgVelvetRed)" stroke="#DFBA72" stroke-opacity="0.55" stroke-width="0.9" />
              <circle cx="0" cy="2" r="6" fill="#C9454E" stroke="#F5C878" stroke-width="1" />
            </g>
          </svg>
        </div>
      `;
    }

    if (kind === 'branches') {
      return `
        <div class="xmas-divider xmas-divider--branches" data-xmas-node="1" data-xmas-anim="1" aria-hidden="true">
          <svg viewBox="0 0 1200 58">
            <defs>${sharedBulbDefs()}</defs>
            <path d="M 120,29 Q 360,29 556,29 M 644,29 Q 840,29 1080,29" stroke="#D8B778" stroke-opacity="0.38" stroke-width="1.1" />
            <!-- Left & Right Snowy Pine Twigs -->
            <g fill="#2E5A45">
              <ellipse cx="520" cy="24" rx="16" ry="4.5" transform="rotate(-14 520 24)" />
              <ellipse cx="542" cy="34" rx="14" ry="4" transform="rotate(14 542 34)" />
              <ellipse cx="680" cy="24" rx="16" ry="4.5" transform="rotate(14 680 24)" />
              <ellipse cx="658" cy="34" rx="14" ry="4" transform="rotate(-14 658 34)" />
            </g>
            <circle cx="556" cy="29" r="3.4" fill="#B83A40" />
            <circle cx="644" cy="29" r="3.4" fill="#B83A40" />
            <!-- Central Crystalline Snowflake -->
            <g transform="translate(600, 29)" stroke="#DFBA72" stroke-width="1.5" stroke-linecap="round">
              <line x1="0" y1="-16" x2="0" y2="16" />
              <line x1="-14" y1="-8" x2="14" y2="8" />
              <line x1="-14" y1="8" x2="14" y2="-8" />
              <circle cx="0" cy="0" r="3.2" fill="#FFF9F1" stroke="none" />
            </g>
          </svg>
        </div>
      `;
    }

    // kind === 'lantern'
    return `
      <div class="xmas-divider xmas-divider--lantern" data-xmas-node="1" data-xmas-anim="1" aria-hidden="true">
        <svg viewBox="0 0 1200 72">
          <defs>${sharedBulbDefs()}</defs>
          <path d="M 90,34 Q 345,16 565,34 M 635,34 Q 855,16 1110,34" fill="none" stroke="#D8B778" stroke-opacity="0.44" stroke-width="1.2" />
          ${renderSocketedBulb(360, 23, 'gold', 0.65, 0)}
          ${renderSocketedBulb(840, 23, 'gold', 0.65, 0)}
          <g transform="translate(600, 36)">
            <circle class="xmas-bulb-halo" cx="0" cy="4" r="24" fill="url(#xgBulbGold)" />
            <path d="M -8,-14 L 8,-14 L 11,-8 L -11,-8 Z" fill="#DFBA72" />
            <rect x="-9" y="-8" width="18" height="22" rx="3" fill="rgba(255, 224, 146, 0.35)" stroke="#DFBA72" stroke-width="1.4" />
            <ellipse class="xmas-bulb-core" cx="0" cy="4" rx="4.2" ry="6.4" fill="#FFE6A1" />
            <rect x="-11" y="14" width="22" height="4" rx="1.5" fill="#B8934A" />
          </g>
        </svg>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     6. Section-Specific Props (Gallery Corners, Workshop Tree, Portrait Arch,
        Plaque Bow, Wax Seal, Gift Cluster, Holly Sprig)
     ------------------------------------------------------------------------ */
  function createGalleryTopLeftCornerSvg() {
    return `
      <svg class="xmas-gallery-corner-tl" data-xmas-node="1" data-xmas-anim="1" viewBox="0 0 130 112" aria-hidden="true">
        <defs>${sharedBulbDefs()}</defs>
        <path d="M 4,14 C 38,4 78,4 114,18 C 82,22 50,24 22,34 C 14,56 12,82 14,104 C 4,76 2,42 4,14 Z" fill="#234638" />
        <path d="M 10,16 C 42,10 74,14 98,28 C 68,26 42,30 22,42 C 18,62 18,78 20,92 C 12,68 10,42 10,16 Z" fill="#37644C" opacity="0.9" />
        <circle cx="52" cy="22" r="4" fill="#B83A40" />
        <circle cx="62" cy="26" r="3.4" fill="#C94B50" />
        <circle cx="24" cy="56" r="3.6" fill="#B83A40" />
        <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="84" cy="22" r="10" fill="url(#xgBulbGold)" /><circle class="xmas-bulb-core" cx="84" cy="22" r="2.8" fill="#FFE6A1" /></g>
        <!-- Corner Red Velvet Bow -->
        <g transform="translate(26, 24) rotate(-28)">
          <path d="M 0,0 C -14,-10 -22,-1 -17,8 C -11,12 -3,6 0,2 Z" fill="url(#xgVelvetRed)" stroke="#DFBA72" stroke-opacity="0.45" stroke-width="0.8" />
          <path d="M 0,0 C 14,-10 22,-1 17,8 C 11,12 3,6 0,2 Z" fill="url(#xgVelvetRed)" stroke="#DFBA72" stroke-opacity="0.45" stroke-width="0.8" />
          <path d="M -2,3 L -9,22 L -3,18 L 0,23 Z M 2,3 L 10,20 L 4,17 L 1,22 Z" fill="#8C2130" />
          <circle cx="0" cy="2" r="4.2" fill="#D1474F" stroke="#F5C878" stroke-width="0.7" />
        </g>
      </svg>
    `;
  }

  function createMiniGiftClusterSvg(extraClass) {
    return `
      <svg class="${extraClass}" data-xmas-node="1" viewBox="0 0 112 72" aria-hidden="true">
        <defs>${sharedBulbDefs()}</defs>
        <path d="M 8,58 C 28,44 58,42 98,58 C 72,64 34,64 8,58 Z" fill="#274E3D" opacity="0.88" />
        <!-- Cranberry Gift -->
        <g transform="translate(18, 22)">
          <rect x="0" y="7" width="42" height="35" rx="3.5" fill="url(#xgVelvetRed)" stroke="#DFBA72" stroke-opacity="0.45" stroke-width="0.8" />
          <rect x="-2" y="3" width="46" height="8" rx="2" fill="#B83A40" />
          <rect x="17" y="3" width="8" height="39" fill="#E6C27A" />
          <path d="M 21,3 C 13,-7 6,-2 11,3 Z M 21,3 C 29,-7 36,-2 31,3 Z" fill="#F5C878" />
        </g>
        <!-- Pine & Cream Gift -->
        <g transform="translate(56, 32)">
          <rect x="0" y="5" width="34" height="27" rx="3" fill="#FFF7EC" stroke="#C8A985" stroke-width="0.8" />
          <rect x="14" y="5" width="6" height="27" fill="#A62F3C" />
          <rect x="0" y="15" width="34" height="5" fill="#A62F3C" />
          <path d="M 17,5 C 11,-3 5,1 9,5 Z M 17,5 C 23,-3 29,1 25,5 Z" fill="#C94B50" />
        </g>
        <circle cx="94" cy="54" r="3.2" fill="#B83A40" />
        <circle cx="14" cy="54" r="3" fill="#C94B50" />
      </svg>
    `;
  }

  function createMiniGlowingTreeSvg(extraClass) {
    return `
      <svg class="${extraClass}" data-xmas-node="1" data-xmas-anim="1" viewBox="0 0 96 124" aria-hidden="true">
        <defs>${sharedBulbDefs()}</defs>
        <rect x="40" y="100" width="16" height="18" rx="3" fill="#7D5037" />
        <path d="M 12,102 C 22,82 32,70 48,66 C 64,70 74,82 84,102 C 66,108 30,108 12,102 Z" fill="#234638" />
        <path d="M 20,76 C 28,56 36,46 48,40 C 60,46 68,56 76,76 C 62,80 34,80 20,76 Z" fill="#2E5A45" />
        <path d="M 30,50 C 36,34 42,26 48,18 C 54,26 60,34 66,50 C 56,54 40,54 30,50 Z" fill="#3B6D53" />
        <path d="M 16,100 Q 48,107 80,100 M 24,74 Q 48,80 72,74" fill="none" stroke="#FFF9F1" stroke-opacity="0.58" stroke-width="2" stroke-linecap="round" />
        <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="38" cy="46" r="8" fill="url(#xgBulbGold)" /><circle class="xmas-bulb-core" cx="38" cy="46" r="2.4" fill="#FFE6A1" /></g>
        <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="58" cy="64" r="8" fill="url(#xgBulbRuby)" /><circle class="xmas-bulb-core" cx="58" cy="64" r="2.8" fill="#D9454E" /></g>
        <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="36" cy="86" r="9" fill="url(#xgBulbGold)" /><circle class="xmas-bulb-core" cx="36" cy="86" r="2.6" fill="#FFE6A1" /></g>
        <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="62" cy="92" r="8" fill="url(#xgBulbGold)" /><circle class="xmas-bulb-core" cx="62" cy="92" r="2.8" fill="#D9454E" /></g>
        <path d="M 48,5 L 50.6,13.4 L 59,16 L 50.6,18.6 L 48,27 L 45.4,18.6 L 37,16 L 45.4,13.4 Z" fill="url(#xgChampagne)" />
      </svg>
    `;
  }

  function createVelvetBowSvg(extraClass) {
    return `
      <svg class="${extraClass}" data-xmas-node="1" data-xmas-anim="1" viewBox="0 0 80 46" aria-hidden="true">
        <defs>${sharedBulbDefs()}</defs>
        <g transform="translate(40, 16)">
          <g class="xmas-bow-tails">
            <path d="M -3,3 L -18,28 L -8,23 L -2,29 Z" fill="#8C2130" />
            <path d="M 3,3 L 18,28 L 8,23 L 2,29 Z" fill="#A62F3C" />
          </g>
          <path d="M 0,0 C -20,-15 -34,-3 -27,10 C -20,17 -6,9 0,3 Z" fill="url(#xgVelvetRed)" stroke="#DFBA72" stroke-opacity="0.55" stroke-width="0.9" />
          <path d="M 0,0 C 20,-15 34,-3 27,10 C 20,17 6,9 0,3 Z" fill="url(#xgVelvetRed)" stroke="#DFBA72" stroke-opacity="0.55" stroke-width="0.9" />
          <circle cx="0" cy="2" r="5.6" fill="#D1474F" stroke="#F5C878" stroke-width="0.9" />
        </g>
      </svg>
    `;
  }

  function createPortraitBotanicalSvg() {
    return `
      <svg class="xmas-portrait-botanical" data-xmas-node="1" data-xmas-anim="1" viewBox="0 0 280 54" aria-hidden="true">
        <defs>${sharedBulbDefs()}</defs>
        <path d="M 24,24 Q 82,42 140,34 Q 198,42 256,24" fill="none" stroke="#DFBA72" stroke-opacity="0.6" stroke-width="1.4" />
        <g fill="#264D3C">
          <ellipse cx="78" cy="30" rx="22" ry="7" transform="rotate(14 78 30)" />
          <ellipse cx="110" cy="34" rx="18" ry="6" transform="rotate(-10 110 34)" />
          <ellipse cx="202" cy="30" rx="22" ry="7" transform="rotate(-14 202 30)" />
          <ellipse cx="170" cy="34" rx="18" ry="6" transform="rotate(10 170 34)" />
        </g>
        <circle cx="94" cy="33" r="4.2" fill="#B83A40" />
        <circle cx="186" cy="33" r="4.2" fill="#B83A40" />
        <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="60" cy="26" r="10" fill="url(#xgBulbGold)" /><circle class="xmas-bulb-core" cx="60" cy="26" r="2.8" fill="#FFE6A1" /></g>
        <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="220" cy="26" r="10" fill="url(#xgBulbGold)" /><circle class="xmas-bulb-core" cx="220" cy="26" r="2.8" fill="#FFE6A1" /></g>
        <!-- Center Red Bow -->
        <g transform="translate(140, 32)">
          <path d="M 0,0 C -15,-11 -24,-2 -18,7 C -12,11 -4,6 0,2 Z" fill="url(#xgVelvetRed)" />
          <path d="M 0,0 C 15,-11 24,-2 18,7 C 12,11 4,6 0,2 Z" fill="url(#xgVelvetRed)" />
          <circle cx="0" cy="2" r="4.4" fill="#D1474F" stroke="#F5C878" stroke-width="0.8" />
        </g>
      </svg>
    `;
  }

  function createContactHollySprigSvg() {
    return `
      <svg class="xmas-contact-holly" data-xmas-node="1" viewBox="0 0 108 58" aria-hidden="true">
        <defs>${sharedBulbDefs()}</defs>
        <path d="M 10,32 C 26,12 52,12 66,24 C 48,28 32,36 16,42 Z" fill="#2A5542" />
        <path d="M 46,24 C 66,8 92,10 102,26 C 84,28 68,36 52,32 Z" fill="#3B6D53" />
        <circle cx="48" cy="28" r="5" fill="#B83A40" />
        <circle cx="58" cy="32" r="4.2" fill="#C94B50" />
        <circle cx="41" cy="35" r="4" fill="#9A2633" />
        <circle cx="46.8" cy="26.5" r="1.4" fill="#FFD5D7" opacity="0.7" />
      </svg>
    `;
  }

  function createWaxSealHtml() {
    return `
      <svg class="xmas-wax-seal" data-xmas-node="1" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <radialGradient id="xgWaxGrad" cx="34%" cy="30%" r="72%">
            <stop offset="0%" stop-color="#D1474F" />
            <stop offset="55%" stop-color="#9A2633" />
            <stop offset="100%" stop-color="#5E1520" />
          </radialGradient>
        </defs>
        <path d="M32 3 C40 2 48 6 54 12 C60 19 62 28 60 36 C59 45 53 54 44 58 C36 62 25 61 17 56 C9 52 4 43 4 33 C3 23 8 13 16 8 C21 4 26 3 32 3 Z" fill="url(#xgWaxGrad)" />
        <circle cx="32" cy="32" r="21" fill="none" stroke="#EBC986" stroke-opacity="0.78" stroke-width="1.4" />
        <circle cx="32" cy="32" r="17.5" fill="none" stroke="#EBC986" stroke-opacity="0.34" stroke-width="0.9" stroke-dasharray="2 2.5" />
        <text x="32" y="38" text-anchor="middle" fill="#F8DE9F" font-family="Playfair Display, Georgia, serif" font-style="italic" font-size="20" font-weight="600">P</text>
        <circle cx="43" cy="21" r="2.1" fill="#F8DE9F" opacity="0.88" />
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     7. Footer Finale: Fairy-Light Curtain + Miniature Christmas Village Panorama
     ------------------------------------------------------------------------ */
  function createFooterLightsCurtainSvg() {
    const bulbs = [
      { x: 80, y: 22, t: 'gold' },
      { x: 175, y: 36, t: 'ruby' },
      { x: 275, y: 40, t: 'ivory' },
      { x: 375, y: 31, t: 'gold' },
      { x: 475, y: 18, t: 'ruby' },
      { x: 580, y: 28, t: 'gold' },
      { x: 680, y: 38, t: 'ivory' },
      { x: 780, y: 28, t: 'ruby' },
      { x: 885, y: 18, t: 'gold' },
      { x: 985, y: 31, t: 'ivory' },
      { x: 1085, y: 40, t: 'ruby' },
      { x: 1185, y: 36, t: 'gold' },
      { x: 1280, y: 22, t: 'ruby' },
    ];
    return `
      <svg class="xmas-footer-lights" data-xmas-node="1" data-xmas-anim="1" viewBox="0 0 1360 72" preserveAspectRatio="none" aria-hidden="true">
        <defs>${sharedBulbDefs()}</defs>
        <path d="M 0,6 Q 235,62 475,18 Q 680,58 885,18 Q 1125,62 1360,6" fill="none" stroke="#D8B778" stroke-opacity="0.52" stroke-width="1.6" />
        ${bulbs.map((b) => renderSocketedBulb(b.x, b.y, b.t, 0.78, 0)).join('')}
      </svg>
    `;
  }

  function createFooterVillageSvg() {
    return `
      <svg class="xmas-footer-village-svg" viewBox="0 0 720 156" aria-hidden="true">
        <defs>
          ${sharedBulbDefs()}
          <linearGradient id="xgSnowHill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#FFF9F1" stop-opacity="0.92" />
            <stop offset="100%" stop-color="#DFD2C2" stop-opacity="0.28" />
          </linearGradient>
          <radialGradient id="xgWinGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFE69D" stop-opacity="0.95" />
            <stop offset="100%" stop-color="#F5C878" stop-opacity="0" />
          </radialGradient>
        </defs>

        <!-- Distant Moon & Twinkling Stars -->
        <circle cx="360" cy="24" r="10" fill="#FFE6A1" opacity="0.88" />
        <circle cx="364" cy="22" r="8.5" fill="#132B23" opacity="0.35" />
        <path d="M 186,28 L 188,34 L 194,36 L 188,38 L 186,44 L 184,38 L 178,36 L 184,34 Z" fill="#F5C878" opacity="0.85" />
        <path d="M 538,24 L 540,30 L 546,32 L 540,34 L 538,40 L 536,34 L 530,32 L 536,30 Z" fill="#F5C878" opacity="0.85" />

        <!-- Far Silhouette Pines -->
        <g fill="#1F4234" opacity="0.72">
          <path d="M 74,126 L 96,76 L 118,126 Z" />
          <path d="M 278,124 L 296,82 L 314,124 Z" />
          <path d="M 414,124 L 434,80 L 454,124 Z" />
          <path d="M 604,126 L 626,74 L 648,126 Z" />
        </g>

        <!-- Left Miniature Christmas Tree (Lit) -->
        <g transform="translate(114, 38)">
          <rect x="26" y="76" width="12" height="14" rx="2" fill="#784C34" />
          <path d="M 4,78 L 32,46 L 60,78 Z" fill="#234638" />
          <path d="M 11,56 L 32,26 L 53,56 Z" fill="#2E5B46" />
          <path d="M 18,36 L 32,12 L 46,36 Z" fill="#3B6E54" />
          <path d="M 8,77 Q 32,82 56,77 M 14,55 Q 32,59 50,55" fill="none" stroke="#FFF9F1" stroke-opacity="0.6" stroke-width="1.8" />
          <g class="xmas-bulb-item"><circle class="xmas-bulb-core" cx="24" cy="48" r="2.4" fill="#FFE6A1" /></g>
          <g class="xmas-bulb-item"><circle class="xmas-bulb-core" cx="40" cy="64" r="2.6" fill="#D9454E" /></g>
          <g class="xmas-bulb-item"><circle class="xmas-bulb-core" cx="22" cy="68" r="2.4" fill="#FFE6A1" /></g>
          <path d="M 32,2 L 34,9 L 41,11 L 34,13 L 32,20 L 30,13 L 23,11 L 30,9 Z" fill="#F5C878" />
        </g>

        <!-- Miniature Glowing Clay Cottage #1 (Left-Center) -->
        <g transform="translate(194, 62)">
          <rect x="44" y="6" width="10" height="20" rx="1.5" fill="#8C5A40" />
          <rect x="8" y="28" width="56" height="40" rx="3" fill="#EBD8C3" stroke="#B7987A" stroke-width="1" />
          <path d="M 0,32 L 36,4 L 72,32 Z" fill="#9E2D3B" />
          <path d="M 0,32 L 36,4 L 72,32" fill="none" stroke="#FFF9F1" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
          <!-- Warm Glowing Arch Door & Window -->
          <circle class="xmas-bulb-halo" cx="26" cy="52" r="18" fill="url(#xgWinGlow)" />
          <path d="M 18,68 L 18,48 A 8,8 0 0 1 34,48 L 34,68 Z" fill="#FFE49C" stroke="#8C5A40" stroke-width="1.2" />
          <rect x="43" y="42" width="13" height="13" rx="2" fill="#FFE49C" stroke="#8C5A40" stroke-width="1.1" />
          <line x1="49.5" y1="42" x2="49.5" y2="55" stroke="#8C5A40" stroke-width="0.9" />
          <line x1="43" y1="48.5" x2="56" y2="48.5" stroke="#8C5A40" stroke-width="0.9" />
        </g>

        <!-- Central Grand Christmas Tree + Wrapped Gifts -->
        <g transform="translate(318, 22)">
          <rect x="36" y="92" width="14" height="16" rx="2" fill="#784C34" />
          <path d="M 6,94 L 43,54 L 80,94 Z" fill="#234638" />
          <path d="M 14,68 L 43,32 L 72,68 Z" fill="#2E5B46" />
          <path d="M 23,44 L 43,14 L 63,44 Z" fill="#3E7056" />
          <path d="M 10,93 Q 43,99 76,93 M 18,67 Q 43,72 68,67 M 26,43 Q 43,47 60,43" fill="none" stroke="#FFF9F1" stroke-opacity="0.65" stroke-width="2" />
          <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="34" cy="38" r="9" fill="url(#xgWinGlow)" /><circle class="xmas-bulb-core" cx="34" cy="38" r="2.6" fill="#FFE6A1" /></g>
          <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="52" cy="56" r="9" fill="url(#xgBulbRuby)" /><circle class="xmas-bulb-core" cx="52" cy="56" r="3" fill="#D9454E" /></g>
          <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="28" cy="78" r="10" fill="url(#xgWinGlow)" /><circle class="xmas-bulb-core" cx="28" cy="78" r="2.8" fill="#FFE6A1" /></g>
          <g class="xmas-bulb-item"><circle class="xmas-bulb-halo" cx="58" cy="84" r="10" fill="url(#xgWinGlow)" /><circle class="xmas-bulb-core" cx="58" cy="84" r="3" fill="#D9454E" /></g>
          <g class="xmas-bulb-item">
            <circle class="xmas-bulb-halo" cx="43" cy="10" r="16" fill="url(#xgWinGlow)" />
            <path d="M 43,-1 L 45.8,7.4 L 54,10 L 45.8,12.6 L 43,21 L 40.2,12.6 L 32,10 L 40.2,7.4 Z" fill="#F7D27E" />
          </g>
          <!-- Mini Wrapped Gifts under Central Tree -->
          <rect x="6" y="92" width="18" height="15" rx="2" fill="#B83A40" />
          <rect x="13" y="92" width="4" height="15" fill="#F5C878" />
          <rect x="62" y="94" width="16" height="13" rx="2" fill="#FFF7EC" />
          <rect x="68" y="94" width="4" height="13" fill="#A62F3C" />
        </g>

        <!-- Miniature Glowing Clay Cottage #2 (Right-Center) -->
        <g transform="translate(454, 66)">
          <rect x="6" y="24" width="54" height="38" rx="3" fill="#E3CEB5" stroke="#AE8D6E" stroke-width="1" />
          <path d="M 0,28 L 33,2 L 66,28 Z" fill="#2B5642" />
          <path d="M 0,28 L 33,2 L 66,28" fill="none" stroke="#FFF9F1" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" />
          <circle class="xmas-bulb-halo" cx="33" cy="44" r="18" fill="url(#xgWinGlow)" />
          <circle cx="33" cy="40" r="7.5" fill="#FFE49C" stroke="#8C5A40" stroke-width="1.2" />
          <path d="M 28,62 L 28,50 A 5,5 0 0 1 38,50 L 38,62 Z" fill="#9E2D3B" />
        </g>

        <!-- Charming Miniature Clay Reindeer on Right Snow Slope -->
        <g transform="translate(534, 72) scale(0.84)">
          <path d="M 18,44 L 16,64 M 26,44 L 26,64 M 44,44 L 43,64 M 51,43 L 54,64" stroke="#7A4D34" stroke-width="3.4" stroke-linecap="round" />
          <ellipse cx="36" cy="40" rx="21" ry="11" fill="#9B6647" />
          <g class="xmas-reindeer-head">
            <path d="M 16,38 L 22,16 L 30,22 L 26,38 Z" fill="#9B6647" />
            <path d="M 20,12 L 10,0 M 14,6 L 18,0 M 26,12 L 36,0 M 31,6 L 28,0" fill="none" stroke="#DFBA72" stroke-width="2" stroke-linecap="round" />
            <ellipse cx="20" cy="18" rx="10" ry="8" fill="#9B6647" />
            <circle cx="11" cy="20" r="2.6" fill="#C9454E" />
            <circle cx="18" cy="16.5" r="1.4" fill="#1B1310" />
          </g>
          <path d="M 15,29 Q 22,34 29,30" fill="none" stroke="#B83A40" stroke-width="4" stroke-linecap="round" />
          <circle cx="20" cy="34" r="2.4" fill="#F5C878" />
        </g>

        <!-- Rolling Snowy Hill Foreground -->
        <path d="M 0,136 Q 180,116 360,128 Q 540,140 720,124 L 720,156 L 0,156 Z" fill="url(#xgSnowHill)" />
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     Main Christmas Wonderland V2.0 Controller
     ------------------------------------------------------------------------ */
  const controller = {
    mounted: false,
    config: null,
    cleanups: [],
    snowRaf: null,
    snowShakeFn: null,
    animObserver: null,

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

      if (!document.getElementById('xmas-shared-defs')) {
        document.body.insertAdjacentHTML('afterbegin', createGlobalSharedDefsSvg());
      }

      this.enhanceIntro();
      this.mountHeaderDecor();
      this.mountHeroAtelier();
      this.mountSectionDividers();
      this.mountSectionProps();
      this.mountFooterVillage();

      if (this.config.isPreview) {
        this.mountPreviewBanner();
      }
      if (this.config.snowfallEnabled && !prefersReducedMotion) {
        this.mountSnowfallCanvas();
      }

      this.applyChristmasCopy();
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
      if (!this.config.effectsEnabled) return;
      const brandPill = document.querySelector('.site-header .brand-pill');
      if (brandPill && !brandPill.querySelector('.xmas-brand-holly')) {
        brandPill.insertAdjacentHTML('beforeend', createBrandHollySvg());
      }
      const pillNav = document.querySelector('.site-header .pill-nav');
      if (pillNav && !pillNav.querySelector('.xmas-nav-lights')) {
        pillNav.insertAdjacentHTML('beforeend', createNavLightsSvg());
      }
    },

    mountHeroAtelier() {
      const heroStage = document.querySelector('#hero .hero-stage');
      const heroContent = document.querySelector('#hero .hero-content');
      if (!heroStage) return;

      if (this.config.effectsEnabled) {
        const rim = document.createElement('div');
        rim.className = 'xmas-hero-rim';
        rim.setAttribute('data-xmas-node', '1');
        rim.setAttribute('aria-hidden', 'true');
        heroStage.appendChild(rim);

        heroStage.insertAdjacentHTML('beforeend', createHeroGarlandSvg());
        heroStage.insertAdjacentHTML('beforeend', createLeftOrnamentClusterHtml());
        heroStage.insertAdjacentHTML('beforeend', createRightOrnamentClusterHtml());
        heroStage.insertAdjacentHTML('beforeend', createHeroTreeGiftsCornerHtml());
        heroStage.insertAdjacentHTML('beforeend', createHeroReindeerCornerHtml());

        // Gentle pointer sway on desktop hanging ornaments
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

    mountSectionDividers() {
      if (!this.config.effectsEnabled) return;
      const placements = [
        { target: '#manifesto', kind: 'lights' },
        { target: '#creations', kind: 'wreath' },
        { target: '#craft', kind: 'ornaments' },
        { target: '#custom', kind: 'ribbon' },
        { target: '#story', kind: 'branches' },
        { target: '#contact', kind: 'lantern' },
      ];
      placements.forEach(({ target, kind }) => {
        const sec = document.querySelector(target);
        if (!sec || !sec.parentNode) return;
        sec.insertAdjacentHTML('beforebegin', createDividerHtml(kind));
      });
    },

    mountSectionProps() {
      // 02 / Creations — Holiday Keepsake Tag inside info-card + Corner Pine Bow & Gifts
      const infoCard = document.querySelector('#creations .gallery-info-col .info-card');
      if (infoCard && !infoCard.querySelector('.xmas-gift-ribbon-tag')) {
        const tag = document.createElement('div');
        tag.className = 'xmas-gift-ribbon-tag';
        tag.id = 'xmas-keepsake-tag';
        tag.setAttribute('data-xmas-node', '1');
        tag.textContent = this.getCopy().keepsakeTag;
        infoCard.insertBefore(tag, infoCard.firstChild);
      }

      if (!this.config.effectsEnabled) return;

      const galleryStageWrap = document.querySelector('#creations .gallery-stage-wrap');
      if (galleryStageWrap) {
        galleryStageWrap.insertAdjacentHTML('beforeend', createGalleryTopLeftCornerSvg());
        galleryStageWrap.insertAdjacentHTML('beforeend', createMiniGiftClusterSvg('xmas-gallery-corner-br'));
      }

      // 03 / The Craft — Miniature Glowing Christmas Workshop Tree in header row
      const craftHeader = document.querySelector('#craft .craft-header-row');
      const craftArrows = document.querySelector('#craft .craft-nav-arrows');
      if (craftHeader && !craftHeader.querySelector('.xmas-craft-tree-accent')) {
        if (craftArrows) {
          craftArrows.insertAdjacentHTML('beforebegin', createMiniGlowingTreeSvg('xmas-craft-tree-accent'));
        } else {
          craftHeader.insertAdjacentHTML('beforeend', createMiniGlowingTreeSvg('xmas-craft-tree-accent'));
        }
      }

      // 04 / Custom Personalization — Velvet Bow on Plaque + Wax Seal + Wrapped Gift Trio
      const plaqueMock = document.getElementById('plaque-arch-mock');
      if (plaqueMock && !plaqueMock.querySelector('.xmas-plaque-bow')) {
        plaqueMock.insertAdjacentHTML('beforeend', createVelvetBowSvg('xmas-plaque-bow'));
      }
      const customPanel = document.querySelector('#custom .custom-panel');
      if (customPanel) {
        if (!customPanel.querySelector('.xmas-wax-seal')) {
          customPanel.insertAdjacentHTML('beforeend', createWaxSealHtml());
        }
        if (!customPanel.querySelector('.xmas-panel-gifts')) {
          customPanel.insertAdjacentHTML('beforeend', createMiniGiftClusterSvg('xmas-panel-gifts'));
        }
      }

      // 05 / Meet Giang — Pine & Velvet Bow Botanical Arch below portrait
      const portraitWrap = document.querySelector('#story .maker-portrait-wrap');
      if (portraitWrap && !portraitWrap.querySelector('.xmas-portrait-botanical')) {
        portraitWrap.insertAdjacentHTML('beforeend', createPortraitBotanicalSvg());
      }

      // 07 / Upcoming Story (Dragon) — Glowing Companion Pine at bottom-right
      const waitlistCard = document.querySelector('#waitlist .waitlist-card');
      if (waitlistCard && !waitlistCard.querySelector('.xmas-waitlist-tree')) {
        waitlistCard.insertAdjacentHTML('beforeend', createMiniGlowingTreeSvg('xmas-waitlist-tree'));
      }

      // 09 / Contact — Holiday Letter Wax Seal, Holly Sprig & Winter Postage Stamp
      const contactPanel = document.querySelector('#contact .contact-panel');
      if (contactPanel) {
        if (!contactPanel.querySelector('.xmas-wax-seal')) {
          contactPanel.insertAdjacentHTML('beforeend', createWaxSealHtml());
        }
        if (!contactPanel.querySelector('.xmas-contact-holly')) {
          contactPanel.insertAdjacentHTML('beforeend', createContactHollySprigSvg());
        }
      }
      const contactInfo = document.querySelector('#contact .contact-info-col');
      if (contactInfo && !contactInfo.querySelector('.xmas-postage-stamp')) {
        const stamp = document.createElement('div');
        stamp.className = 'xmas-postage-stamp';
        stamp.id = 'xmas-contact-stamp';
        stamp.setAttribute('data-xmas-node', '1');
        stamp.textContent = this.getCopy().contactStamp;
        contactInfo.insertBefore(stamp, contactInfo.firstChild);
      }
    },

    mountFooterVillage() {
      const footer = document.querySelector('.site-footer');
      const footerInner = document.querySelector('.site-footer .footer-inner');
      if (!footer || !footerInner) return;

      if (this.config.effectsEnabled && !footer.querySelector('.xmas-footer-lights')) {
        footer.insertAdjacentHTML('afterbegin', createFooterLightsCurtainSvg());
      }

      if (!footerInner.querySelector('.xmas-footer-village-wrap')) {
        const copy = this.getCopy();
        const wrap = document.createElement('div');
        wrap.className = 'xmas-footer-village-wrap';
        wrap.setAttribute('data-xmas-node', '1');
        wrap.setAttribute('data-xmas-anim', '1');
        wrap.innerHTML = `
          ${this.config.effectsEnabled ? createFooterVillageSvg() : ''}
          <p class="xmas-footer-wish-script" id="xmas-footer-script">${copy.footerScript}</p>
          <p class="xmas-footer-wish" id="xmas-footer-wish">${copy.footerWish}</p>
        `;
        footerInner.insertBefore(wrap, footerInner.firstChild);
      }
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

    /* ----------------------------------------------------------------------
       Upgraded 3-Depth Snowfall Canvas (Soft Snow + Crystalline Stars + Bokeh)
       ---------------------------------------------------------------------- */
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
      let pointerWind = 0;

      const getCount = () => {
        if (motionTier === 'lite') return 22;
        if (width <= 640) return 28;
        if (width <= 1024) return 44;
        return 62;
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
        const layer = temporarySparkle ? 2 : roll < 0.44 ? 0 : roll < 0.85 ? 1 : 2;
        const r = layer === 0 ? 1.0 + Math.random() * 0.8 : layer === 1 ? 2.0 + Math.random() * 1.4 : 3.4 + Math.random() * 2.2;
        const vy = layer === 0 ? 0.3 + Math.random() * 0.25 : layer === 1 ? 0.54 + Math.random() * 0.42 : 0.78 + Math.random() * 0.54;
        return {
          x: Math.random() * width,
          y: randomY ? Math.random() * height : -14 - Math.random() * 28,
          r,
          vy,
          vx: (Math.random() - 0.5) * 0.32,
          phase: Math.random() * Math.PI * 2,
          sway: 0.009 + Math.random() * 0.014,
          amp: layer === 0 ? 0.24 : layer === 1 ? 0.48 : 0.74,
          alpha: layer === 0 ? 0.26 + Math.random() * 0.22 : layer === 1 ? 0.5 + Math.random() * 0.28 : 0.38 + Math.random() * 0.28,
          layer,
          crystal: layer === 1 && Math.random() < 0.22,
          warm: temporarySparkle || (layer === 2 && Math.random() < 0.48),
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 0.018,
          life: temporarySparkle ? 1 : -1,
        };
      }

      const flakes = Array.from({ length: getCount() }, () => makeFlake(true, false));

      this.snowShakeFn = () => {
        for (const f of flakes) {
          f.vx += (Math.random() - 0.5) * 4.6;
          f.vy = -1.7 - Math.random() * 2.3;
        }
        for (let i = 0; i < 16; i++) {
          const sp = makeFlake(true, true);
          sp.vx = (Math.random() - 0.5) * 4.2;
          sp.vy = -1.2 - Math.random() * 2.4;
          flakes.push(sp);
        }
      };

      const onResize = () => resize();
      const onPointerMove = (e) => {
        pointerWind = (e.clientX / Math.max(1, width) - 0.5) * 0.55;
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

        for (let i = flakes.length - 1; i >= 0; i--) {
          const f = flakes[i];
          const baseVy = f.layer === 0 ? 0.36 : f.layer === 1 ? 0.68 : 1.02;
          f.vy += (baseVy - f.vy) * 0.032 * dt;
          f.vx *= Math.pow(0.975, dt);
          f.phase += f.sway * dt;
          f.rot += f.vrot * dt;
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
          const color =
            f.warm && isNight
              ? `rgba(248, 214, 140, ${a.toFixed(2)})`
              : isNight
                ? `rgba(255, 249, 240, ${a.toFixed(2)})`
                : f.warm
                  ? `rgba(202, 146, 68, ${(a * 0.72).toFixed(2)})`
                  : `rgba(255, 252, 247, ${(a * 0.88).toFixed(2)})`;

          if (f.layer === 2) {
            const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 2.1);
            grad.addColorStop(0, color);
            grad.addColorStop(1, 'rgba(255, 250, 240, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r * 2.1, 0, Math.PI * 2);
            ctx.fill();
          } else if (f.crystal) {
            ctx.save();
            ctx.translate(f.x, f.y);
            ctx.rotate(f.rot);
            ctx.strokeStyle = color;
            ctx.lineWidth = 0.9;
            const arm = f.r * 1.65;
            ctx.beginPath();
            for (let k = 0; k < 3; k++) {
              const ang = (k * Math.PI) / 3;
              ctx.moveTo(-Math.cos(ang) * arm, -Math.sin(ang) * arm);
              ctx.lineTo(Math.cos(ang) * arm, Math.sin(ang) * arm);
            }
            ctx.stroke();
            ctx.restore();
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

    setupVisibilityGating() {
      if (!('IntersectionObserver' in window)) return;
      const targets = document.querySelectorAll('[data-xmas-anim="1"]');
      if (!targets.length) return;
      this.animObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            entry.target.classList.toggle('is-offscreen', !entry.isIntersecting);
          });
        },
        { rootMargin: '120px 0px' }
      );
      targets.forEach((el) => this.animObserver.observe(el));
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
      setTxt('#xmas-contact-stamp', copy.contactStamp);
      setTxt('#xmas-footer-script', copy.footerScript);
      setTxt('#xmas-footer-wish', copy.footerWish);
      setTxt('#xmas-prev-tag', copy.previewTag);
      setTxt('#xmas-prev-text', copy.previewText);
      setTxt('#xmas-prev-exit', copy.previewExit);
    },

    bindMicroInteractions() {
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

      const obs = new MutationObserver(() => {
        if (this.mounted) this.applyChristmasCopy();
      });
      obs.observe(root, { attributes: true, attributeFilter: ['data-theme', 'lang'] });
      this.cleanups.push(() => obs.disconnect());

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
      if (this.animObserver) {
        this.animObserver.disconnect();
        this.animObserver = null;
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
