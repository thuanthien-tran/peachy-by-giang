/* ==========================================================================
   PEACHY BY GIANG — SEASONAL UNIVERSE V3.3
   AUTUMN WHISPER: "THE GOLDEN WOODLAND — A LITTLE WORLD WRAPPED IN AUTUMN"
   - Isolated Seasonal Engine (window.PeachyAutumn) with zero-leak destroy()
   - Tall Red Maple & Golden Ginkgo Trees, Reflection Lake, Woodland Village, Mushrooms, Lanterns
   - Dedicated #custom Woodland Lake & Cottage Sanctuary + 5 Luxury Autumn Dividers
   - Panoramic "The Last Golden Light" Footer (4 Trees, Clay Cottage, Wooden Bridge, Lake, Lanterns)
   - Single Shared Pre-Baked Canvas Engine: "Autumn Leaf Ballet" (Tumbling Maple & Ginkgo Leaves)
   - Adaptive Quality (high | balanced | low | static) + Offscreen Visibility Pause
   ========================================================================== */

(function () {
  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const AUTUMN_COPY = {
    en: {
      heroRibbon: 'Where Autumn Whispers Little Dreams.',
      heroEyebrow: 'AUTUMN WHISPER · HAND-SCULPTED IN VIETNAM',
      heroTitleHtml: 'Little worlds, wrapped in <em>autumn</em> warmth.',
      heroSubtitle:
        'Follow the falling leaves into a tiny woodland, where golden afternoons, glowing cottages and handmade wonders capture the quiet magic of autumn.',
      heroCta: 'Explore Little Worlds',
      heroLightToDay: 'Switch to Daylight',
      heroLightToNight: 'Discover Night Glow',
      heroCaptionNight: 'VIEWING: THE LANTERN WOODLAND (NIGHT GLOW)',
      heroCaptionDay: 'VIEWING: THE GOLDEN AUTUMN VALLEY (DAYLIGHT)',
      breezeBtnDay: 'Scatter Autumn Leaves',
      breezeBtnNight: 'Warm the Lanterns',
      keepsakeTag: '✦ HANDCRAFTED AUTUMN KEEPSAKE · 1 OF 1',
      contactStamp: '✦ A HANDWRITTEN AUTUMN LETTER · PEACHY STUDIO',
      footerScript: 'Where Autumn Whispers Little Dreams',
      footerWish: 'May your desk always glow with golden afternoon calm, warm lantern light, and quiet handmade wonder.',
      previewTag: 'PRIVATE PREVIEW · AUTUMN',
      previewText: 'Public visitors still see the published theme.',
      previewExit: 'Exit',
    },
    vi: {
      heroRibbon: 'Nơi mùa thu thì thầm những giấc mơ.',
      heroEyebrow: 'LỜI THÌ THẦM MÙA THU · THỦ CÔNG TẠI VIỆT NAM',
      heroTitleHtml: 'Những thế giới nhỏ, ôm trọn hơi ấm <em>mùa thu</em>.',
      heroSubtitle:
        'Theo những chiếc lá rơi vào khu rừng nhỏ, nơi chiều thu vàng, những ngôi nhà phát sáng và tác phẩm thủ công lưu giữ vẻ đẹp dịu dàng của mùa thu.',
      heroCta: 'Khám phá thế giới nhỏ',
      heroLightToDay: 'Nắng Thu · Ban Ngày',
      heroLightToNight: 'Khám phá ánh đêm',
      heroCaptionNight: 'ĐANG XEM: KHU RỪNG ĐÈN LỒNG MÙA THU (NIGHT GLOW)',
      heroCaptionDay: 'ĐANG XEM: THUNG LŨNG RỪNG PHONG NẮNG VÀNG (DAYLIGHT)',
      breezeBtnDay: 'Tung Lá Phong Thu',
      breezeBtnNight: 'Thắp Đèn Lồng Thu',
      keepsakeTag: '✦ TÁC PHẨM THỦ CÔNG MÙA THU · ĐỘC BẢN 1/1',
      contactStamp: '✦ THƯ TAY MÙA THU · XƯỞNG PEACHY',
      footerScript: 'Nơi Mùa Thu Thì Thầm Những Giấc Mơ',
      footerWish: 'Chúc góc nhỏ của bạn luôn đong đầy nắng chiều thu vàng, ánh đèn lồng ấm áp và niềm vui thủ công bình yên.',
      previewTag: 'XEM TRƯỚC · MÙA THU',
      previewText: 'Khách công khai vẫn đang xem giao diện đã xuất bản.',
      previewExit: 'Thoát',
    },
  };

  /* ------------------------------------------------------------------------
     1. Single Global Shared SVG Gradient Defs (Injected ONCE)
     ------------------------------------------------------------------------ */
  function createAutumnSharedDefsSvg() {
    return `
      <svg id="aut-shared-defs" data-autumn-node="1" aria-hidden="true" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;">
        <defs>
          <linearGradient id="agBark" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#4A2F24" />
            <stop offset="50%" stop-color="#764F3B" />
            <stop offset="100%" stop-color="#3E261C" />
          </linearGradient>
          <linearGradient id="agMapleRed" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#C8523B" />
            <stop offset="55%" stop-color="#963B35" />
            <stop offset="100%" stop-color="#622223" />
          </linearGradient>
          <linearGradient id="agMapleOrange" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#EA9B52" />
            <stop offset="58%" stop-color="#B85D36" />
            <stop offset="100%" stop-color="#873C23" />
          </linearGradient>
          <linearGradient id="agGinkgoGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#F7DC8C" />
            <stop offset="52%" stop-color="#E2B65F" />
            <stop offset="100%" stop-color="#B57B32" />
          </linearGradient>
          <linearGradient id="agOlive" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#9AA06B" />
            <stop offset="100%" stop-color="#58613B" />
          </linearGradient>
          <linearGradient id="agLakeDay" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#E8C28B" stop-opacity="0.86" />
            <stop offset="52%" stop-color="#C49A72" stop-opacity="0.9" />
            <stop offset="100%" stop-color="#8F6E57" stop-opacity="0.94" />
          </linearGradient>
          <linearGradient id="agLakeNight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#3A2835" stop-opacity="0.9" />
            <stop offset="55%" stop-color="#271D29" stop-opacity="0.94" />
            <stop offset="100%" stop-color="#19131D" stop-opacity="0.98" />
          </linearGradient>
          <linearGradient id="agGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFF0C4" />
            <stop offset="50%" stop-color="#E2B65F" />
            <stop offset="100%" stop-color="#A8722B" />
          </linearGradient>
          <linearGradient id="agPumpkinAmber" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#F0A85B" />
            <stop offset="60%" stop-color="#C77034" />
            <stop offset="100%" stop-color="#8B421D" />
          </linearGradient>
          <linearGradient id="agPumpkinCream" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFF9EE" />
            <stop offset="65%" stop-color="#EAD8BC" />
            <stop offset="100%" stop-color="#C4AB87" />
          </linearGradient>
          <radialGradient id="agGlowLantern" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFF9DF" stop-opacity="0.96" />
            <stop offset="40%" stop-color="#E6AD62" stop-opacity="0.54" />
            <stop offset="100%" stop-color="#E6AD62" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="agGlowMoon" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFFDF8" stop-opacity="0.92" />
            <stop offset="45%" stop-color="#D8CED8" stop-opacity="0.38" />
            <stop offset="100%" stop-color="#D8CED8" stop-opacity="0" />
          </radialGradient>
        </defs>
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     2. Handcrafted Autumn Trees (Tall Red Maple & Tall Golden Ginkgo)
        + Lush Woodland Floor Clusters (Mushrooms, Mini Pumpkins, Leaves, Acorns)
     ------------------------------------------------------------------------ */
  function createAutumnTreeSvg(className, kind = 'maple', side = 'left') {
    const isRight = side === 'right';
    const flip = isRight ? 'transform="translate(260,0) scale(-1,1)"' : '';
    const altCls = isRight ? ' aut-canopy-sway--alt' : '';
    const isGinkgo = kind === 'ginkgo';
    const c1 = isGinkgo ? 'url(#agGinkgoGold)' : 'url(#agMapleRed)';
    const c2 = isGinkgo ? '#D69B3E' : 'url(#agMapleOrange)';
    const c3 = isGinkgo ? '#F7DC8C' : '#E2B65F';

    return `
      <svg class="${className}" data-autumn-node="1" data-aut-anim="1" viewBox="0 0 260 390" aria-hidden="true">
        <g ${flip}>
          <!-- Natural Curved Woodland Trunk & Branches -->
          <path d="M22,390 C36,310 52,238 82,164 L98,168 C74,240 62,310 52,390 Z" fill="url(#agBark)" />
          <path d="M78,196 C108,168 142,150 184,132" fill="none" stroke="url(#agBark)" stroke-width="9" stroke-linecap="round" />
          <path d="M68,218 C44,188 26,164 10,136" fill="none" stroke="url(#agBark)" stroke-width="7.5" stroke-linecap="round" />
          <path d="M90,174 C106,136 124,104 146,72" fill="none" stroke="url(#agBark)" stroke-width="7" stroke-linecap="round" />
          <!-- Hanging Antique Bronze Lantern from Branch -->
          <g transform="translate(154, 146)">
            <g class="aut-lantern-swing">
              <line x1="0" y1="0" x2="0" y2="14" stroke="#5A3A28" stroke-width="1.3" />
              <circle cx="0" cy="24" r="22" fill="url(#agGlowLantern)" class="aut-candle-glow" />
              <path d="M-7,15 L7,15 L5,31 L-5,31 Z" fill="#F5D596" stroke="#5A3A28" stroke-width="1.3" />
              <path d="M-9,15 L0,9 L9,15 Z" fill="#5A3A28" />
              <rect x="-6" y="31" width="12" height="3" rx="1" fill="#5A3A28" />
            </g>
          </g>
          <!-- Multi-Layered Autumn Canopy (Single Swaying Group = 60 FPS) -->
          <g class="aut-canopy-sway${altCls}">
            <circle cx="62" cy="118" r="52" fill="${c1}" />
            <circle cx="128" cy="86" r="56" fill="${c2}" />
            <circle cx="186" cy="118" r="48" fill="${c1}" />
            <circle cx="32" cy="152" r="40" fill="${c2}" />
            <circle cx="96" cy="134" r="46" fill="${c3}" opacity="0.88" />
            <circle cx="158" cy="136" r="38" fill="${c3}" opacity="0.82" />
            <circle cx="118" cy="54" r="34" fill="${c1}" />
            <!-- Handcrafted Leaf Accent Highlights -->
            <ellipse cx="86" cy="96" rx="14" ry="8" transform="rotate(-24 86 96)" fill="#FFF0C4" opacity="0.28" />
            <ellipse cx="144" cy="78" rx="15" ry="8" transform="rotate(18 144 78)" fill="#FFF0C4" opacity="0.28" />
            <ellipse cx="176" cy="114" rx="12" ry="7" transform="rotate(-14 176 114)" fill="#F7DC8C" opacity="0.34" />
          </g>
        </g>
      </svg>
    `;
  }

  function createWoodlandFloorSvg(className, side = 'left', variant = 'full') {
    const isRight = side === 'right';
    const flip = isRight ? 'transform="translate(260,0) scale(-1,1)"' : '';
    return `
      <svg class="${className}" data-autumn-node="1" viewBox="0 0 260 190" aria-hidden="true">
        <g ${flip}>
          <!-- Leaf-Carpeted Moss Mound -->
          <path d="M-8,190 Q66,144 150,164 Q205,176 248,190 Z" fill="url(#agOlive)" opacity="0.88" />
          <path d="M12,190 Q88,158 176,174 Q215,182 246,190 Z" fill="#8C6547" opacity="0.52" />
          <!-- Golden Wheat / Dried Grasses -->
          <path d="M36,166 C44,126 60,92 84,56" fill="none" stroke="#C78842" stroke-width="2" stroke-linecap="round" />
          <path d="M52,172 C68,136 92,108 124,84" fill="none" stroke="#E2B65F" stroke-width="1.8" stroke-linecap="round" />
          <ellipse cx="76" cy="68" rx="6" ry="3" transform="rotate(-48 76 68)" fill="#E2B65F" />
          <ellipse cx="66" cy="84" rx="6" ry="3" transform="rotate(-44 66 84)" fill="#E2B65F" />
          <ellipse cx="114" cy="92" rx="6" ry="3" transform="rotate(-30 114 92)" fill="#F7DC8C" />
          <!-- Handcrafted Red-Capped Clay Mushrooms -->
          <g transform="translate(68, 152)">
            <rect x="-4.5" y="4" width="9" height="18" rx="4" fill="#FAF0DF" stroke="#C4AB87" stroke-width="0.8" />
            <path d="M-16,7 C-16,-10 16,-10 16,7 Z" fill="url(#agMapleRed)" />
            <circle cx="-6" cy="-1" r="2.2" fill="#FFF9EE" />
            <circle cx="5" cy="-3" r="2.6" fill="#FFF9EE" />
            <circle cx="9" cy="3" r="1.6" fill="#FFF9EE" />
          </g>
          <g transform="translate(94, 162) scale(0.72)">
            <rect x="-4.5" y="4" width="9" height="16" rx="4" fill="#FAF0DF" />
            <path d="M-15,6 C-15,-9 15,-9 15,6 Z" fill="url(#agMapleOrange)" />
            <circle cx="-4" cy="-1" r="2" fill="#FFF9EE" />
            <circle cx="5" cy="1" r="1.8" fill="#FFF9EE" />
          </g>
          ${variant === 'full' ? `
          <!-- Cozy Heirloom Mini Pumpkins (Amber & Cream — Artisan Autumn, Zero Halloween) -->
          <g transform="translate(142, 162)">
            <path d="M0,-14 Q2,-20 6,-21" fill="none" stroke="#58613B" stroke-width="2.4" stroke-linecap="round" />
            <ellipse cx="-10" cy="0" rx="11" ry="14" fill="url(#agPumpkinAmber)" />
            <ellipse cx="10" cy="0" rx="11" ry="14" fill="url(#agPumpkinAmber)" />
            <ellipse cx="0" cy="1" rx="10.5" ry="15" fill="#DF8542" stroke="#A65322" stroke-width="0.8" />
          </g>
          <g transform="translate(178, 170) scale(0.76)">
            <path d="M0,-14 Q-2,-20 -5,-21" fill="none" stroke="#6A4D3E" stroke-width="2.4" stroke-linecap="round" />
            <ellipse cx="-9" cy="0" rx="10" ry="13" fill="url(#agPumpkinCream)" />
            <ellipse cx="9" cy="0" rx="10" ry="13" fill="url(#agPumpkinCream)" />
            <ellipse cx="0" cy="1" rx="9.5" ry="14" fill="#FFF9EE" stroke="#C4AB87" stroke-width="0.9" />
          </g>
          ` : ''}
          <!-- Fallen Maple & Ginkgo Leaves + Acorn -->
          <path d="M114,178 L120,170 L124,176 L132,174 L126,181 L128,187 L120,183 L112,186 Z" fill="#963B35" />
          <path d="M204,178 C208,168 220,168 224,178 C218,182 210,182 204,178 Z" fill="#E2B65F" />
          <g transform="translate(42, 178)">
            <ellipse cx="0" cy="3" rx="5.5" ry="6.5" fill="#8C6547" />
            <path d="M-6,0 C-6,-5 6,-5 6,0 Z" fill="#4A2F24" />
          </g>
        </g>
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     3. Header Maple & Ginkgo Sprig + Warm Amber Garland
     ------------------------------------------------------------------------ */
  function createBrandSprigSvg() {
    return `
      <svg class="aut-brand-sprig" data-autumn-node="1" viewBox="0 0 42 34" aria-hidden="true">
        <path d="M4,26 C12,18 22,12 36,6" fill="none" stroke="#6A4D3E" stroke-width="1.8" stroke-linecap="round" />
        <!-- Mini Maple Leaf -->
        <path d="M14,16 L18,7 L21,13 L28,11 L23,17 L26,22 L19,19 L14,23 L15,18 Z" fill="url(#agMapleRed)" />
        <!-- Mini Golden Ginkgo Fan -->
        <path d="M26,12 C26,4 36,4 38,12 C34,15 30,15 26,12 Z" fill="url(#agGinkgoGold)" />
        <circle cx="11" cy="22" r="2.4" fill="#E2B65F" />
      </svg>
    `;
  }

  function createNavGarlandSvg() {
    return `
      <svg class="aut-nav-garland" data-autumn-node="1" data-aut-anim="1" viewBox="0 0 420 18" preserveAspectRatio="none" aria-hidden="true">
        <path d="M 8,6 Q 110,15 210,6 Q 310,15 412,6" fill="none" stroke="#C78842" stroke-opacity="0.54" stroke-width="1.2" />
        <g class="aut-lphase-0">
          <circle cx="78" cy="10" r="6.2" fill="url(#agGlowLantern)" />
          <circle cx="342" cy="10" r="6.2" fill="url(#agGlowLantern)" />
        </g>
        <g class="aut-lphase-1">
          <circle cx="210" cy="6" r="6.8" fill="url(#agGlowLantern)" />
        </g>
        <circle cx="78" cy="10" r="2.2" fill="#E6AD62" />
        <circle cx="210" cy="6" r="2.6" fill="#963B35" />
        <circle cx="342" cy="10" r="2.2" fill="#E6AD62" />
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     4. Hero — Autumn Reflection Lake, Misty Valley & Wooden Footbridge
     ------------------------------------------------------------------------ */
  function createHeroHorizonSvg() {
    return `
      <div class="aut-hero-atmosphere" data-autumn-node="1" data-aut-anim="1" aria-hidden="true">
        <div class="aut-hero-sunlight"></div>
      </div>
      <div class="aut-hero-horizon" data-autumn-node="1" data-aut-anim="1" aria-hidden="true">
        <svg viewBox="0 0 1440 165" preserveAspectRatio="none">
          <!-- Distant Golden / Moonlit Autumn Hills -->
          <path class="aut-day-only" d="M0,96 Q240,54 520,88 Q820,48 1140,84 Q1300,66 1440,82 L1440,168 L0,168 Z" fill="#C78842" opacity="0.34" />
          <path class="aut-night-only" d="M0,96 Q240,54 520,88 Q820,48 1140,84 Q1300,66 1440,82 L1440,168 L0,168 Z" fill="#382722" opacity="0.65" />
          <!-- Peaceful Autumn Reflection Lake -->
          <path class="aut-day-only" d="M-20,104 C300,90 660,114 1020,96 C1220,86 1360,102 1460,96 L1460,168 L-20,168 Z" fill="url(#agLakeDay)" />
          <path class="aut-night-only" d="M-20,104 C300,90 660,114 1020,96 C1220,86 1360,102 1460,96 L1460,168 L-20,168 Z" fill="url(#agLakeNight)" />
          <!-- Lake Sunset / Moonlight Reflection Shimmers -->
          <g class="aut-lake-shimmer">
            <ellipse cx="720" cy="126" rx="90" ry="3.5" fill="#F5D596" opacity="0.38" />
            <ellipse cx="720" cy="140" rx="62" ry="2.8" fill="#E6AD62" opacity="0.32" />
            <ellipse cx="1080" cy="132" rx="48" ry="2.6" fill="#F5D596" opacity="0.28" />
          </g>
          <!-- Gentle Drifting Woodland Mist -->
          <path class="aut-mist-band" d="M-40,114 C280,98 600,126 960,108 C1180,98 1340,116 1480,106" fill="none" stroke="#FAF0DF" stroke-width="6" stroke-linecap="round" opacity="0.28" />
          <!-- Leaf-Strewn Bank Edge -->
          <path class="aut-day-only" d="M-20,148 C340,136 720,158 1100,142 C1280,134 1390,148 1460,142 L1460,168 L-20,168 Z" fill="#8C6547" opacity="0.72" />
          <path class="aut-night-only" d="M-20,148 C340,136 720,158 1100,142 C1280,134 1390,148 1460,142 L1460,168 L-20,168 Z" fill="#281D20" opacity="0.88" />
        </svg>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     5. PRIORITY #custom — Autumn Reflection Lake & Woodland Village Sanctuary
     ------------------------------------------------------------------------ */
  function createCustomAutumnEnvHtml() {
    return `
      <div class="aut-custom-backdrop" data-autumn-node="1" data-aut-anim="1" aria-hidden="true">
        <div class="aut-custom-lake-band">
          <svg viewBox="0 0 1440 280" preserveAspectRatio="none">
            <!-- Distant Miniature Woodland Cottage -->
            <g transform="translate(152, 56)" opacity="0.86">
              <rect x="0" y="16" width="38" height="24" rx="2.5" fill="#FAF0DF" stroke="#8C6547" stroke-width="0.9" />
              <path d="M-6,18 L19,0 L44,18 Z" fill="#963B35" />
              <rect x="14" y="26" width="9" height="14" rx="4.5" fill="#6A4D3E" />
              <circle cx="8" cy="27" r="3.6" fill="#F5D596" />
              <circle cx="30" cy="27" r="3.6" fill="#F5D596" />
            </g>
            <!-- Miniature Arched Wooden Footbridge on Right -->
            <g transform="translate(1150, 72)" opacity="0.88">
              <path d="M0,34 Q48,8 96,34" fill="none" stroke="#764F3B" stroke-width="4" stroke-linecap="round" />
              <path d="M8,26 Q48,4 88,26" fill="none" stroke="#8C6547" stroke-width="2" stroke-linecap="round" />
              <line x1="24" y1="18" x2="24" y2="27" stroke="#764F3B" stroke-width="2" />
              <line x1="48" y1="12" x2="48" y2="22" stroke="#764F3B" stroke-width="2" />
              <line x1="72" y1="18" x2="72" y2="27" stroke="#764F3B" stroke-width="2" />
            </g>
            <!-- Autumn Reflection Lake -->
            <path class="aut-day-only" d="M-40,100 C280,78 600,120 920,92 C1160,72 1340,108 1490,90 L1490,285 L-40,285 Z" fill="url(#agLakeDay)" />
            <path class="aut-night-only" d="M-40,100 C280,78 600,120 920,92 C1160,72 1340,108 1490,90 L1490,285 L-40,285 Z" fill="url(#agLakeNight)" />
            <g class="aut-lake-shimmer">
              <ellipse cx="720" cy="148" rx="110" ry="4" fill="#F5D596" opacity="0.36" />
              <ellipse cx="720" cy="166" rx="74" ry="3" fill="#E6AD62" opacity="0.28" />
            </g>
            <!-- Leaf-Carpeted Woodland Bank -->
            <path class="aut-day-only" d="M-40,194 C320,170 720,214 1100,184 C1280,170 1400,188 1490,180 L1490,285 L-40,285 Z" fill="#C9A276" />
            <path class="aut-night-only" d="M-40,194 C320,170 720,214 1100,184 C1280,170 1400,188 1490,180 L1490,285 L-40,285 Z" fill="#2A1F23" />
            <!-- Scattered Fallen Maple & Ginkgo Leaves on Path -->
            <circle cx="520" cy="242" r="4.5" fill="#963B35" opacity="0.82" />
            <circle cx="585" cy="250" r="4" fill="#E2B65F" opacity="0.86" />
            <circle cx="885" cy="244" r="4.5" fill="#B85D36" opacity="0.82" />
            <circle cx="945" cy="252" r="4" fill="#E2B65F" opacity="0.86" />
          </svg>
        </div>
      </div>
      ${createAutumnTreeSvg('aut-custom-tree aut-custom-tree--left', 'maple', 'left')}
      ${createAutumnTreeSvg('aut-custom-tree aut-custom-tree--right', 'ginkgo', 'right')}
      ${createWoodlandFloorSvg('aut-custom-floor aut-custom-floor--left', 'left', 'full')}
      ${createWoodlandFloorSvg('aut-custom-floor aut-custom-floor--right', 'right', 'full')}
    `;
  }

  /* ------------------------------------------------------------------------
     6. 5 Luxury Autumn Dividers (Artisanal Layered SVG)
     ------------------------------------------------------------------------ */
  function createDividerHtml(variant) {
    if (variant === 'royal-maple') {
      return `
        <div class="aut-divider" data-autumn-node="1" data-aut-anim="1" data-aut-reveal="1" aria-hidden="true">
          <svg viewBox="0 0 960 90">
            <path d="M36,46 C180,46 280,26 404,46" fill="none" stroke="url(#agGold)" stroke-width="1.4" opacity="0.82" />
            <path d="M924,46 C780,46 680,26 556,46" fill="none" stroke="url(#agGold)" stroke-width="1.4" opacity="0.82" />
            <path d="M120,52 C240,56 320,62 412,50" fill="none" stroke="#963B35" stroke-width="1" opacity="0.54" />
            <path d="M840,52 C720,56 640,62 548,50" fill="none" stroke="#963B35" stroke-width="1" opacity="0.54" />
            <!-- Flanking Burnt-Orange Leaves & Acorns -->
            <ellipse cx="416" cy="40" rx="18" ry="6.5" transform="rotate(-22 416 40)" fill="url(#agMapleOrange)" />
            <ellipse cx="544" cy="40" rx="18" ry="6.5" transform="rotate(22 544 40)" fill="url(#agMapleOrange)" />
            <ellipse cx="378" cy="48" rx="14" ry="5" transform="rotate(14 378 48)" fill="url(#agOlive)" />
            <ellipse cx="582" cy="48" rx="14" ry="5" transform="rotate(-14 582 48)" fill="url(#agOlive)" />
            <g transform="translate(336,45)">
              <ellipse cx="0" cy="3" rx="4.5" ry="5.5" fill="#8C6547" /><path d="M-5,0 C-5,-4 5,-4 5,0 Z" fill="#4A2F24" />
            </g>
            <g transform="translate(624,45)">
              <ellipse cx="0" cy="3" rx="4.5" ry="5.5" fill="#8C6547" /><path d="M-5,0 C-5,-4 5,-4 5,0 Z" fill="#4A2F24" />
            </g>
            <!-- Centerpiece Crimson Maple Leaf + Gold Halo -->
            <g transform="translate(480,46)">
              <circle cx="0" cy="0" r="24" fill="url(#agGlowLantern)" opacity="0.6" />
              <path d="M0,-24 L6,-10 L18,-14 L12,-2 L24,2 L12,10 L14,18 L3,14 L0,24 L-3,14 L-14,18 L-12,10 L-24,2 L-12,-2 L-18,-14 L-6,-10 Z" fill="url(#agMapleRed)" stroke="url(#agGold)" stroke-width="1" stroke-linejoin="round" />
              <path d="M0,-18 L0,16 M0,2 L12,-4 M0,2 L-12,-4" stroke="#F5D596" stroke-width="0.9" opacity="0.72" />
            </g>
          </svg>
        </div>
      `;
    }

    if (variant === 'ginkgo-jewels') {
      return `
        <div class="aut-divider" data-autumn-node="1" data-aut-anim="1" data-aut-reveal="1" aria-hidden="true">
          <svg viewBox="0 0 960 90">
            <path d="M44,46 C200,28 320,62 426,46" fill="none" stroke="url(#agGold)" stroke-width="1.35" opacity="0.82" />
            <path d="M916,46 C760,28 640,62 534,46" fill="none" stroke="url(#agGold)" stroke-width="1.35" opacity="0.82" />
            <!-- Layered Fan-Shaped Golden Ginkgo Leaves -->
            <g transform="translate(430,44) rotate(-28)">
              <path d="M0,12 C-16,4 -18,-14 -4,-16 L0,-8 L4,-16 C18,-14 16,4 0,12 Z" fill="url(#agGinkgoGold)" stroke="#A8722B" stroke-width="0.75" />
            </g>
            <g transform="translate(530,44) rotate(28)">
              <path d="M0,12 C-16,4 -18,-14 -4,-16 L0,-8 L4,-16 C18,-14 16,4 0,12 Z" fill="url(#agGinkgoGold)" stroke="#A8722B" stroke-width="0.75" />
            </g>
            <circle cx="366" cy="46" r="3.4" fill="#E2B65F" />
            <circle cx="594" cy="46" r="3.4" fill="#E2B65F" />
            <circle cx="312" cy="44" r="2.2" fill="#B85D36" />
            <circle cx="648" cy="44" r="2.2" fill="#B85D36" />
            <!-- Centerpiece Double Ginkgo Jewel Medallion -->
            <g transform="translate(480,46)">
              <circle cx="0" cy="0" r="20" fill="url(#agGinkgoGold)" opacity="0.22" stroke="url(#agGold)" stroke-width="1.15" />
              <path d="M0,16 C-22,6 -24,-18 -5,-20 L0,-9 L5,-20 C24,-18 22,6 0,16 Z" fill="url(#agGinkgoGold)" stroke="#A8722B" stroke-width="0.9" />
              <circle cx="0" cy="4" r="3.6" fill="#FFF0C4" />
            </g>
          </svg>
        </div>
      `;
    }

    if (variant === 'harvest-crown') {
      return `
        <div class="aut-divider" data-autumn-node="1" data-aut-anim="1" data-aut-reveal="1" aria-hidden="true">
          <svg viewBox="0 0 960 90">
            <path d="M44,48 Q250,32 414,48" fill="none" stroke="url(#agGold)" stroke-width="1.3" opacity="0.78" />
            <path d="M916,48 Q710,32 546,48" fill="none" stroke="url(#agGold)" stroke-width="1.3" opacity="0.78" />
            <!-- Wheat Sprays & Dried Chrysanthemums -->
            <ellipse cx="412" cy="46" rx="18" ry="6" transform="rotate(-14 412 46)" fill="url(#agOlive)" />
            <ellipse cx="548" cy="46" rx="18" ry="6" transform="rotate(14 548 46)" fill="url(#agOlive)" />
            <g transform="translate(426,44)">
              <circle cx="0" cy="-5" r="4" fill="#E2B65F" /><circle cx="4.8" cy="-1.4" r="4" fill="#E2B65F" />
              <circle cx="3" cy="4.2" r="4" fill="#E2B65F" /><circle cx="-3" cy="4.2" r="4" fill="#E2B65F" />
              <circle cx="-4.8" cy="-1.4" r="4" fill="#E2B65F" /><circle cx="0" cy="0" r="2.6" fill="#963B35" />
            </g>
            <g transform="translate(534,44)">
              <circle cx="0" cy="-5" r="4" fill="#E2B65F" /><circle cx="4.8" cy="-1.4" r="4" fill="#E2B65F" />
              <circle cx="3" cy="4.2" r="4" fill="#E2B65F" /><circle cx="-3" cy="4.2" r="4" fill="#E2B65F" />
              <circle cx="-4.8" cy="-1.4" r="4" fill="#E2B65F" /><circle cx="0" cy="0" r="2.6" fill="#963B35" />
            </g>
            <!-- Centerpiece Heirloom Miniature Pumpkin + Autumn Berries -->
            <g transform="translate(480,48)">
              <path d="M0,-14 Q2,-20 6,-21" fill="none" stroke="#58613B" stroke-width="2.4" stroke-linecap="round" />
              <ellipse cx="-11" cy="0" rx="11" ry="14" fill="url(#agPumpkinAmber)" />
              <ellipse cx="11" cy="0" rx="11" ry="14" fill="url(#agPumpkinAmber)" />
              <ellipse cx="0" cy="1" rx="10.5" ry="15" fill="#E59249" stroke="#A65322" stroke-width="0.9" />
              <circle cx="-22" cy="8" r="3" fill="#963B35" />
              <circle cx="22" cy="8" r="3" fill="#963B35" />
            </g>
          </svg>
        </div>
      `;
    }

    if (variant === 'woodland-village') {
      return `
        <div class="aut-divider aut-divider--diorama" data-autumn-node="1" data-aut-anim="1" data-aut-reveal="1" aria-hidden="true">
          <svg viewBox="0 0 960 112">
            <line x1="36" y1="84" x2="255" y2="84" stroke="url(#agGold)" stroke-width="1.2" opacity="0.62" />
            <line x1="705" y1="84" x2="924" y2="84" stroke="url(#agGold)" stroke-width="1.2" opacity="0.62" />
            <!-- Handcrafted Miniature Autumn Woodland Village Diorama -->
            <g transform="translate(255, 0)">
              <path d="M8,84 Q225,70 442,84 Q330,104 225,98 Q120,104 8,84 Z" fill="url(#agLakeDay)" opacity="0.82" />
              <path d="M32,84 Q150,66 266,84 Q156,94 32,84 Z" fill="url(#agOlive)" />
              <!-- Mini Red Maple Tree -->
              <g transform="translate(48, 18)">
                <rect x="16" y="34" width="6" height="30" rx="2" fill="url(#agBark)" />
                <circle cx="19" cy="24" r="18" fill="url(#agMapleRed)" />
                <circle cx="10" cy="30" r="12" fill="url(#agMapleOrange)" />
              </g>
              <!-- Miniature Clay Woodland Cottage -->
              <g transform="translate(106, 34)">
                <rect x="0" y="18" width="44" height="28" rx="3" fill="#FAF0DF" stroke="#8C6547" stroke-width="1.1" />
                <path d="M-6,20 L22,0 L50,20 Z" fill="#963B35" stroke="#622223" stroke-width="1" />
                <rect x="30" y="4" width="6" height="11" rx="1" fill="#764F3B" />
                <rect x="17" y="29" width="10" height="17" rx="5" fill="#6A4D3E" />
                <circle cx="9" cy="30" r="4" fill="#F5D596" />
                <circle cx="35" cy="30" r="4" fill="#F5D596" />
              </g>
              <!-- Arched Wooden Footbridge -->
              <g transform="translate(258, 56)">
                <path d="M0,28 Q42,6 84,28" fill="none" stroke="#764F3B" stroke-width="3.6" stroke-linecap="round" />
                <path d="M8,21 Q42,2 76,21" fill="none" stroke="#8C6547" stroke-width="1.8" />
              </g>
              <!-- Mini Golden Ginkgo Tree on Right -->
              <g transform="translate(362, 18)">
                <rect x="16" y="34" width="6" height="30" rx="2" fill="url(#agBark)" />
                <circle cx="19" cy="24" r="18" fill="url(#agGinkgoGold)" />
                <circle cx="28" cy="30" r="11" fill="#C78842" />
              </g>
            </g>
          </svg>
        </div>
      `;
    }

    // Variant 5: The Amber Lantern Garland
    return `
      <div class="aut-divider" data-autumn-node="1" data-aut-anim="1" data-aut-reveal="1" aria-hidden="true">
        <svg viewBox="0 0 960 90">
          <path d="M54,44 C210,52 320,30 424,44" fill="none" stroke="url(#agGold)" stroke-width="1.25" opacity="0.78" />
          <path d="M906,44 C750,52 640,30 536,44" fill="none" stroke="url(#agGold)" stroke-width="1.25" opacity="0.78" />
          <ellipse cx="426" cy="40" rx="15" ry="5.5" transform="rotate(-18 426 40)" fill="url(#agMapleRed)" />
          <ellipse cx="534" cy="40" rx="15" ry="5.5" transform="rotate(18 534 40)" fill="url(#agMapleRed)" />
          <circle cx="366" cy="44" r="3" fill="#E6AD62" />
          <circle cx="594" cy="44" r="3" fill="#E6AD62" />
          <!-- Centerpiece Antique Hanging Amber Lantern -->
          <g transform="translate(480, 20)">
            <g class="aut-lantern-swing">
              <circle cx="0" cy="26" r="26" fill="url(#agGlowLantern)" class="aut-candle-glow" />
              <path d="M-9,14 L9,14 L7,36 L-7,36 Z" fill="#F5D596" stroke="#5A3A28" stroke-width="1.4" />
              <path d="M-12,14 L0,5 L12,14 Z" fill="#5A3A28" />
              <rect x="-8" y="36" width="16" height="4" rx="1.5" fill="#5A3A28" />
              <circle cx="0" cy="25" r="3.5" fill="#FFFDF7" />
            </g>
          </g>
        </svg>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     7. Contact "A Handwritten Autumn Letter" Wax Seal & Maple Emblem SVG
     ------------------------------------------------------------------------ */
  function createAutumnSealSvg() {
    return `
      <svg class="aut-contact-seal" data-autumn-node="1" viewBox="0 0 68 68" aria-hidden="true">
        <g transform="rotate(-10 34 34)">
          <circle cx="34" cy="34" r="24" fill="url(#agMapleRed)" stroke="#E2B65F" stroke-width="1.4" />
          <circle cx="34" cy="34" r="18" fill="none" stroke="#F5D596" stroke-width="0.9" stroke-dasharray="2 2" opacity="0.78" />
          <path d="M34,20 L37,28 L44,26 L40,33 L47,36 L39,40 L40,45 L35,43 L34,48 L33,43 L28,45 L29,40 L21,36 L28,33 L24,26 L31,28 Z" fill="#F5D596" />
        </g>
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     8. Footer — "The Last Golden Light" (4 Trees, Cottage, Wooden Bridge, Lake, Lanterns)
     ------------------------------------------------------------------------ */
  function createFooterHorizonHtml(copy) {
    return `
      <section class="aut-footer-horizon" data-autumn-node="1" data-aut-anim="1" aria-label="Golden autumn woodland miniature horizon">
        <div class="aut-footer-wish-wrap">
          <p class="aut-footer-script" id="aut-footer-script">${copy.footerScript}</p>
          <p class="aut-footer-wish" id="aut-footer-wish">${copy.footerWish}</p>
        </div>
        <div class="aut-footer-scene">
          <svg viewBox="0 0 1440 270" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <!-- Daylight Golden Sunset Sun · Night Glow Crescent Moon & Stars -->
            <g class="aut-day-only">
              <circle cx="1020" cy="64" r="56" fill="url(#agGlowLantern)" />
              <circle cx="1020" cy="64" r="22" fill="#FFF2C7" />
              <g stroke="#8C6547" stroke-width="1.4" fill="none" stroke-linecap="round" opacity="0.56">
                <path d="M510,54 Q516,48 522,54 Q528,48 534,54" />
                <path d="M558,66 Q563,61 568,66 Q573,61 578,66" />
              </g>
            </g>
            <g class="aut-night-only">
              <circle cx="1020" cy="58" r="50" fill="url(#agGlowMoon)" />
              <path d="M1025,40 A18,18 0 1,0 1025,76 A13,13 0 1,1 1025,40 Z" fill="#FFF9EE" />
              <g fill="#F5D596" opacity="0.72">
                <circle cx="420" cy="36" r="1.4" /><circle cx="580" cy="24" r="1.8" />
                <circle cx="760" cy="44" r="1.4" /><circle cx="910" cy="28" r="1.6" />
                <circle cx="1220" cy="34" r="1.5" /><circle cx="1340" cy="56" r="1.2" />
              </g>
            </g>

            <!-- Distant Autumn Hills -->
            <path class="aut-day-only" d="M0,174 Q220,122 480,164 Q760,132 1060,164 Q1280,136 1440,162 L1440,270 L0,270 Z" fill="#C78842" opacity="0.38" />
            <path class="aut-night-only" d="M0,174 Q220,122 480,164 Q760,132 1060,164 Q1280,136 1440,162 L1440,270 L0,270 Z" fill="#382722" opacity="0.7" />

            <!-- Autumn Reflection Lake -->
            <path class="aut-day-only" d="M-40,166 C240,152 520,180 840,164 C1120,150 1320,174 1490,162 L1490,272 L-40,272 Z" fill="url(#agLakeDay)" />
            <path class="aut-night-only" d="M-40,166 C240,152 520,180 840,164 C1120,150 1320,174 1490,162 L1490,272 L-40,272 Z" fill="url(#agLakeNight)" />

            <!-- Lake Reflections -->
            <g class="aut-lake-shimmer">
              <ellipse cx="1020" cy="190" rx="58" ry="4" fill="#F5D596" opacity="0.42" />
              <ellipse cx="1020" cy="206" rx="40" ry="3" fill="#E6AD62" opacity="0.32" />
              <ellipse cx="760" cy="200" rx="44" ry="3" fill="#F5D596" opacity="0.24" />
            </g>

            <!-- Arched Miniature Wooden Bridge Across the Lake -->
            <g transform="translate(650, 148)">
              <path d="M0,56 Q82,12 164,56" fill="none" stroke="#6A4D3E" stroke-width="6.5" stroke-linecap="round" />
              <path d="M10,44 Q82,4 154,44" fill="none" stroke="#8C6547" stroke-width="3" stroke-linecap="round" />
              <line x1="36" y1="30" x2="36" y2="44" stroke="#6A4D3E" stroke-width="2.6" />
              <line x1="82" y1="20" x2="82" y2="35" stroke="#6A4D3E" stroke-width="2.6" />
              <line x1="128" y1="30" x2="128" y2="44" stroke="#6A4D3E" stroke-width="2.6" />
              <!-- Bridge Lantern Glow -->
              <circle cx="82" cy="18" r="14" fill="url(#agGlowLantern)" class="aut-candle-glow" />
              <circle cx="82" cy="18" r="3" fill="#FFF9DF" />
            </g>

            <!-- Left Woodland Bank: Red Maple #1, Clay Cottage with Chimney Smoke, Golden Ginkgo #2, Fence & Pumpkins -->
            <path d="M-10,192 Q180,160 365,204 Q460,226 565,272 L-10,272 Z" fill="#58613B" />
            <path d="M250,218 Q365,212 505,272 L210,272 Z" fill="#C9A276" />
            <!-- Wooden Garden Fence -->
            <g stroke="#764F3B" stroke-width="3" stroke-linecap="round">
              <line x1="286" y1="216" x2="372" y2="226" />
              <line x1="286" y1="226" x2="372" y2="236" />
              <line x1="296" y1="208" x2="296" y2="234" />
              <line x1="322" y1="211" x2="322" y2="237" />
              <line x1="348" y1="214" x2="348" y2="240" />
            </g>
            <!-- Autumn Tree #1 (Tall Red Maple Left of Cottage) -->
            <g transform="translate(36, 42)">
              <rect x="44" y="88" width="12" height="72" rx="4" fill="url(#agBark)" />
              <g class="aut-canopy-sway">
                <circle cx="50" cy="64" r="38" fill="url(#agMapleRed)" />
                <circle cx="24" cy="78" r="26" fill="url(#agMapleOrange)" />
                <circle cx="76" cy="76" r="28" fill="#E2B65F" opacity="0.92" />
                <circle cx="50" cy="40" r="24" fill="url(#agMapleRed)" />
              </g>
            </g>
            <!-- Autumn Tree #2 (Golden Ginkgo Right of Cottage) -->
            <g transform="translate(226, 62)">
              <rect x="34" y="76" width="10" height="68" rx="3.5" fill="url(#agBark)" />
              <g class="aut-canopy-sway aut-canopy-sway--alt">
                <circle cx="40" cy="56" r="32" fill="url(#agGinkgoGold)" />
                <circle cx="18" cy="68" r="22" fill="#C78842" />
                <circle cx="62" cy="68" r="22" fill="#F7DC8C" />
              </g>
            </g>
            <!-- Miniature Woodland Clay Cottage + Chimney Smoke -->
            <g transform="translate(136, 120)">
              <circle cx="57" cy="2" r="5" fill="#FAF0DF" class="aut-chimney-smoke" />
              <rect x="0" y="28" width="76" height="48" rx="4" fill="#FAF0DF" stroke="#8C6547" stroke-width="1.3" />
              <path d="M-10,32 L38,2 L86,32 Z" fill="#963B35" stroke="#622223" stroke-width="1.3" />
              <rect x="52" y="8" width="10" height="18" rx="1.5" fill="#764F3B" />
              <rect x="29" y="45" width="18" height="31" rx="9" fill="#6A4D3E" />
              <circle cx="15" cy="48" r="7" fill="#F5D596" />
              <circle cx="61" cy="48" r="7" fill="#F5D596" />
              <circle cx="15" cy="48" r="16" fill="url(#agGlowLantern)" class="aut-night-only aut-candle-glow" />
              <circle cx="61" cy="48" r="16" fill="url(#agGlowLantern)" class="aut-night-only aut-candle-glow" />
            </g>
            <!-- Cottage Pumpkins & Mushrooms -->
            <ellipse cx="118" cy="196" rx="9" ry="7" fill="url(#agPumpkinAmber)" />
            <ellipse cx="132" cy="199" rx="7" ry="6" fill="url(#agPumpkinCream)" />
            <circle cx="232" cy="194" r="6" fill="url(#agMapleRed)" />

            <!-- Right Woodland Bank: Red Maple #3, Golden Ginkgo #4 & Antique Post Lantern -->
            <path d="M1110,272 Q1235,178 1450,168 L1450,272 Z" fill="#464E31" />
            <path d="M1160,272 Q1270,202 1450,192 L1450,272 Z" fill="#63533C" />
            <!-- Autumn Tree #3 (Tall Red Maple Right) -->
            <g transform="translate(1266, 48)">
              <rect x="44" y="88" width="12" height="72" rx="4" fill="url(#agBark)" />
              <g class="aut-canopy-sway aut-canopy-sway--alt">
                <circle cx="50" cy="64" r="36" fill="url(#agMapleRed)" />
                <circle cx="24" cy="76" r="24" fill="url(#agMapleOrange)" />
                <circle cx="76" cy="76" r="26" fill="url(#agGinkgoGold)" />
              </g>
            </g>
            <!-- Autumn Tree #4 (Golden Ginkgo Far Right) -->
            <g transform="translate(1352, 74) scale(0.82)">
              <rect x="34" y="76" width="10" height="68" rx="3.5" fill="url(#agBark)" />
              <g class="aut-canopy-sway">
                <circle cx="40" cy="56" r="30" fill="url(#agGinkgoGold)" />
                <circle cx="18" cy="68" r="20" fill="#B85D36" />
              </g>
            </g>
            <!-- Antique Woodland Post Lantern -->
            <g transform="translate(1214, 140)">
              <rect x="8" y="20" width="4" height="58" fill="#4A2F24" />
              <circle cx="10" cy="16" r="22" fill="url(#agGlowLantern)" class="aut-candle-glow" />
              <path d="M3,10 L17,10 L15,24 L5,24 Z" fill="#F5D596" stroke="#4A2F24" stroke-width="1.2" />
              <path d="M1,10 L10,3 L19,10 Z" fill="#4A2F24" />
            </g>
          </svg>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     9. Pre-Baked Offscreen Sprites for "Autumn Leaf Ballet" Canvas
     ------------------------------------------------------------------------ */
  function buildAutumnSprites() {
    function makeSprite(size, drawFn) {
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      const g = c.getContext('2d');
      if (g) drawFn(g, size);
      return c;
    }

    function drawMaple(g, s, color) {
      const cx = s / 2;
      const cy = s / 2;
      g.fillStyle = color;
      g.beginPath();
      g.moveTo(cx, cy - 13);
      g.lineTo(cx + 3.5, cy - 5);
      g.lineTo(cx + 11, cy - 7);
      g.lineTo(cx + 7, cy);
      g.lineTo(cx + 13, cy + 3);
      g.lineTo(cx + 5, cy + 6);
      g.lineTo(cx + 6, cy + 11);
      g.lineTo(cx, cy + 8);
      g.lineTo(cx - 6, cy + 11);
      g.lineTo(cx - 5, cy + 6);
      g.lineTo(cx - 13, cy + 3);
      g.lineTo(cx - 7, cy);
      g.lineTo(cx - 11, cy - 7);
      g.lineTo(cx - 3.5, cy - 5);
      g.closePath();
      g.fill();
    }

    const mapleRed = makeSprite(32, (g, s) => drawMaple(g, s, 'rgba(168, 58, 48, 0.92)'));
    const mapleOrange = makeSprite(32, (g, s) => drawMaple(g, s, 'rgba(204, 108, 52, 0.92)'));

    const ginkgoGold = makeSprite(30, (g, s) => {
      const cx = s / 2;
      const cy = s / 2;
      g.fillStyle = 'rgba(232, 186, 88, 0.94)';
      g.beginPath();
      g.moveTo(cx, cy + 9);
      g.bezierCurveTo(cx - 12, cy + 2, cx - 13, cy - 10, cx - 3, cy - 11);
      g.lineTo(cx, cy - 5);
      g.lineTo(cx + 3, cy - 11);
      g.bezierCurveTo(cx + 13, cy - 10, cx + 12, cy + 2, cx, cy + 9);
      g.closePath();
      g.fill();
    });

    const goldenDust = makeSprite(24, (g, s) => {
      const r = s / 2;
      const grad = g.createRadialGradient(r, r, 1, r, r, r);
      grad.addColorStop(0, 'rgba(255, 248, 214, 0.98)');
      grad.addColorStop(0.38, 'rgba(230, 173, 98, 0.65)');
      grad.addColorStop(1, 'rgba(230, 173, 98, 0)');
      g.fillStyle = grad;
      g.beginPath();
      g.arc(r, r, r, 0, Math.PI * 2);
      g.fill();
    });

    return { mapleRed, mapleOrange, ginkgoGold, goldenDust };
  }

  /* ------------------------------------------------------------------------
     10. Isolated Seasonal Engine (window.PeachyAutumn)
     ------------------------------------------------------------------------ */
  const PeachyAutumn = {
    mounted: false,
    config: null,
    quality: 'high',
    ambientRaf: null,
    animObserver: null,
    attrObserver: null,
    cleanups: [],
    burstFn: null,

    getLang() {
      return root.getAttribute('lang') === 'vi' ? 'vi' : 'en';
    },

    getCopy() {
      return AUTUMN_COPY[this.getLang()] || AUTUMN_COPY.en;
    },

    setQuality(tier) {
      this.quality = tier;
      root.setAttribute('data-aut-quality', tier);
    },

    mount(rawCfg) {
      if (this.mounted) this.destroy();

      const cfg = {
        effectsEnabled: !rawCfg || rawCfg.effectsEnabled !== false,
        snowfallEnabled: !rawCfg || rawCfg.snowfallEnabled !== false,
        introEnabled: !rawCfg || rawCfg.introEnabled !== false,
        announcementEnabled: !rawCfg || rawCfg.announcementEnabled !== false,
        isPreview: Boolean(rawCfg && rawCfg.isPreview),
      };
      this.config = cfg;
      this.mounted = true;

      const isNarrow = window.innerWidth <= 768;
      const lowCores = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4;
      const previewReduced = root.getAttribute('data-preview-reduced-motion') === '1';
      const initialQuality = prefersReducedMotion || previewReduced
        ? 'static'
        : (isNarrow || lowCores ? 'balanced' : 'high');
      this.setQuality(initialQuality);
      root.setAttribute('data-aut-effects', cfg.effectsEnabled ? '1' : '0');

      const copy = this.getCopy();

      // 1. Shared SVG defs
      document.body.insertAdjacentHTML('afterbegin', createAutumnSharedDefsSvg());

      // 2. Header accents
      const brandMark = document.querySelector('.brand-mark');
      if (brandMark) brandMark.insertAdjacentHTML('beforeend', createBrandSprigSvg());
      const pillNav = document.querySelector('.pill-nav');
      if (pillNav) pillNav.insertAdjacentHTML('beforeend', createNavGarlandSvg());

      // 3. Hero — Autumn Lake Horizon + Tall Red Maple (L) & Golden Ginkgo (R) + Woodland Floor
      const heroStage = document.querySelector('.hero-stage');
      if (heroStage) {
        heroStage.insertAdjacentHTML('beforeend', createHeroHorizonSvg());
        heroStage.insertAdjacentHTML('beforeend', createAutumnTreeSvg('aut-hero-tree aut-hero-tree--left', 'maple', 'left'));
        heroStage.insertAdjacentHTML('beforeend', createAutumnTreeSvg('aut-hero-tree aut-hero-tree--right', 'ginkgo', 'right'));
        heroStage.insertAdjacentHTML('beforeend', createWoodlandFloorSvg('aut-hero-floor aut-hero-floor--left', 'left', 'full'));
        heroStage.insertAdjacentHTML('beforeend', createWoodlandFloorSvg('aut-hero-floor aut-hero-floor--right', 'right', 'full'));
      }

      // 4. Hero Seasonal Script Ribbon
      const heroContent = document.querySelector('.hero-content');
      if (heroContent) {
        const ribbon = document.createElement('span');
        ribbon.className = 'aut-hero-ribbon';
        ribbon.id = 'aut-hero-ribbon';
        ribbon.setAttribute('data-autumn-node', '1');
        ribbon.textContent = copy.heroRibbon;
        heroContent.insertBefore(ribbon, heroContent.firstChild);
      }

      // 5. Interactive Leaf Gust / Lantern Burst Button in Hero Bottom Bar
      const heroBottom = document.querySelector('.hero-bottom-bar');
      if (heroBottom && cfg.effectsEnabled && cfg.snowfallEnabled && this.quality !== 'static') {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'aut-breeze-btn mono';
        btn.id = 'aut-breeze-btn';
        btn.setAttribute('data-autumn-node', '1');
        btn.innerHTML = `<span aria-hidden="true">✦</span><span id="aut-breeze-label">${copy.breezeBtnNight}</span>`;
        btn.addEventListener('click', () => {
          if (typeof this.burstFn === 'function') this.burstFn();
        });
        heroBottom.appendChild(btn);
      }

      // 6. Section Environmental Framing + PRIORITY #custom Autumn Lake & Village Sanctuary
      const manifestoSec = document.getElementById('manifesto');
      if (manifestoSec) {
        manifestoSec.insertAdjacentHTML('beforeend', createWoodlandFloorSvg('aut-env-corner aut-env-corner--bl', 'left', 'mini'));
        manifestoSec.insertAdjacentHTML('beforeend', createWoodlandFloorSvg('aut-env-corner aut-env-corner--br', 'right', 'mini'));
      }

      const creationsSec = document.getElementById('creations');
      if (creationsSec) {
        creationsSec.insertAdjacentHTML('beforeend', createWoodlandFloorSvg('aut-env-corner aut-env-corner--bl', 'left', 'mini'));
      }

      const craftSec = document.getElementById('craft');
      if (craftSec) {
        craftSec.insertAdjacentHTML('beforeend', createWoodlandFloorSvg('aut-env-corner aut-env-corner--br', 'right', 'full'));
      }

      const customSec = document.getElementById('custom');
      if (customSec) {
        customSec.insertAdjacentHTML('afterbegin', createCustomAutumnEnvHtml());
      }

      const storySec = document.getElementById('story');
      if (storySec) {
        storySec.insertAdjacentHTML('beforeend', createWoodlandFloorSvg('aut-env-corner aut-env-corner--br', 'right', 'mini'));
      }

      const studioSec = document.getElementById('studio');
      if (studioSec) {
        studioSec.insertAdjacentHTML('beforeend', createWoodlandFloorSvg('aut-env-corner aut-env-corner--bl', 'left', 'full'));
      }

      // 7. 5 Luxury Autumn Dividers
      const dividerTargets = [
        { sel: '#creations', variant: 'royal-maple' },
        { sel: '#craft', variant: 'ginkgo-jewels' },
        { sel: '#custom', variant: 'harvest-crown' },
        { sel: '#story', variant: 'woodland-village' },
        { sel: '#contact', variant: 'amber-lantern' },
      ];
      dividerTargets.forEach(({ sel, variant }) => {
        const el = document.querySelector(sel);
        if (el && el.parentNode) {
          el.insertAdjacentHTML('beforebegin', createDividerHtml(variant));
        }
      });

      // 8. Creations keepsake tag & Contact "Handwritten Autumn Letter" stamp + wax seal
      const creationsInfo = document.querySelector('#creations .gallery-info-col');
      if (creationsInfo) {
        const tag = document.createElement('span');
        tag.className = 'aut-keepsake-tag mono';
        tag.id = 'aut-keepsake-tag';
        tag.setAttribute('data-autumn-node', '1');
        tag.textContent = copy.keepsakeTag;
        creationsInfo.insertBefore(tag, creationsInfo.firstChild);
      }

      const contactShell = document.querySelector('#contact .contact-shell');
      if (contactShell) {
        contactShell.insertAdjacentHTML('beforeend', createAutumnSealSvg());
      }
      const contactInfo = document.querySelector('#contact .contact-info-col');
      if (contactInfo) {
        const stamp = document.createElement('span');
        stamp.className = 'aut-contact-stamp mono';
        stamp.id = 'aut-contact-stamp';
        stamp.setAttribute('data-autumn-node', '1');
        stamp.textContent = copy.contactStamp;
        contactInfo.insertBefore(stamp, contactInfo.firstChild);
      }

      // 9. Footer "The Last Golden Light" panoramic landscape
      const siteFooter = document.querySelector('.site-footer');
      if (siteFooter && siteFooter.parentNode) {
        siteFooter.insertAdjacentHTML('beforebegin', createFooterHorizonHtml(copy));
      }

      // 10. Private Preview Banner (Admin Theme Preview Only)
      if (cfg.isPreview && !window.PeachyContentStudio?.isPreviewMode?.()) {
        const banner = document.createElement('div');
        banner.className = 'aut-preview-banner';
        banner.setAttribute('data-autumn-node', '1');
        banner.innerHTML = `
          <span class="aut-preview-tag mono" id="aut-prev-tag">${copy.previewTag}</span>
          <span class="aut-preview-text" id="aut-prev-text">${copy.previewText}</span>
          <button type="button" class="aut-preview-exit mono" id="aut-prev-exit">${copy.previewExit}</button>
        `;
        document.body.appendChild(banner);
        const exitBtn = banner.querySelector('#aut-prev-exit');
        if (exitBtn) {
          exitBtn.addEventListener('click', () => {
            window.location.href = window.location.pathname;
          });
        }
      }

      // 11. Start single shared "Autumn Leaf Ballet" canvas, visibility gating, copy sync & micro-interactions
      if (cfg.effectsEnabled && cfg.snowfallEnabled && this.quality !== 'static') {
        this.startAmbientCanvas();
      }
      this.setupVisibilityGating();
      this.applyAutumnCopy();
      this.bindMicroInteractions();
    },

    startAmbientCanvas() {
      const canvas = document.createElement('canvas');
      canvas.id = 'autumn-ambient-canvas';
      canvas.setAttribute('data-autumn-node', '1');
      canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(canvas);

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const sprites = buildAutumnSprites();
      let width = window.innerWidth;
      let height = window.innerHeight;
      let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      const resize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, width <= 768 ? 1.25 : 1.5);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();

      let resizeTimer = null;
      const onResize = () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resize, 160);
      };
      window.addEventListener('resize', onResize, { passive: true });

      // Fixed pre-allocated Leaf Ballet pool (0 per-frame GC allocation)
      const MAX_POOL = 28;
      const pool = new Array(MAX_POOL);
      const resetLeaf = (p, randomY) => {
        p.x = Math.random() * width;
        p.y = randomY ? Math.random() * height : -24 - Math.random() * 45;
        p.vx = 10 + Math.random() * 18;
        p.vy = 20 + Math.random() * 24;
        p.phase = Math.random() * Math.PI * 2;
        p.freq = 1.0 + Math.random() * 1.4;
        p.amp = 18 + Math.random() * 22;
        p.rot = Math.random() * Math.PI * 2;
        p.rotSpd = (Math.random() - 0.5) * 1.8;
        p.tumble = Math.random() * Math.PI * 2;
        p.tumbleSpd = 1.4 + Math.random() * 1.8;
        p.size = 13 + Math.random() * 11;
        p.alpha = 0.56 + Math.random() * 0.36;
        const r = Math.random();
        p.kind = r < 0.32 ? 0 : (r < 0.62 ? 1 : (r < 0.84 ? 2 : 3));
      };
      for (let i = 0; i < MAX_POOL; i++) {
        pool[i] = {};
        resetLeaf(pool[i], true);
      }

      const getActiveCount = () => {
        if (this.quality === 'static') return 0;
        if (this.quality === 'low') return 10;
        if (this.quality === 'balanced') return 18;
        return width <= 768 ? 16 : 26;
      };

      const getTargetIntervalMs = () => {
        if (this.quality === 'low') return 42;
        if (this.quality === 'balanced') return 26;
        return 16;
      };

      let gustBoost = 0;
      this.burstFn = () => {
        gustBoost = 1.8;
        const count = Math.min(12, MAX_POOL);
        for (let i = 0; i < count; i++) {
          const p = pool[i];
          p.x = width * (0.12 + Math.random() * 0.76);
          p.y = height * (0.1 + Math.random() * 0.45);
          p.vx = 30 + Math.random() * 48;
          p.vy = 18 + Math.random() * 28;
        }
      };

      const frameWin = new Float32Array(26);
      let winIdx = 0;
      let winCount = 0;
      let lastTierChange = performance.now();
      let lastRafTs = 0;
      let lastDrawTs = 0;
      let simTime = 0;

      const tick = (now) => {
        if (!this.mounted || this.quality === 'static' || document.hidden) {
          this.ambientRaf = null;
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
          this.ambientRaf = requestAnimationFrame(tick);
          return;
        }

        const dt = lastDrawTs > 0 ? Math.min(0.06, (now - lastDrawTs) / 1000) : 0.016;
        lastDrawTs = now;
        simTime += dt;
        if (gustBoost > 0) gustBoost = Math.max(0, gustBoost - dt * 0.65);

        ctx.clearRect(0, 0, width, height);
        const isNight = root.getAttribute('data-theme') !== 'day';
        const activeCount = getActiveCount();

        for (let i = 0; i < activeCount; i++) {
          const p = pool[i];
          const sway = Math.sin(simTime * p.freq + p.phase) * p.amp * dt;
          p.x += (p.vx + gustBoost * 24) * dt + sway;
          p.y += (p.kind === 3 ? -p.vy * 0.45 : p.vy * (0.85 + 0.15 * Math.cos(simTime * p.freq))) * dt;
          p.rot += p.rotSpd * dt;
          p.tumble += p.tumbleSpd * dt;

          if (p.kind !== 3 && p.y > height + 26) {
            resetLeaf(p, false);
          } else if (p.kind === 3 && p.y < -20) {
            p.y = height + 18;
            p.x = Math.random() * width;
          } else if (p.x > width + 28) {
            p.x = -22;
          } else if (p.x < -28) {
            p.x = width + 22;
          }

          if (p.kind === 3) {
            const twinkle = 0.5 + 0.5 * Math.sin(simTime * 2.2 + p.phase);
            const sz = p.size * 0.82;
            ctx.globalAlpha = p.alpha * twinkle * (isNight ? 0.92 : 0.52);
            ctx.drawImage(sprites.goldenDust, p.x - sz * 0.5, p.y - sz * 0.5, sz, sz);
          } else {
            const sp = p.kind === 0 ? sprites.mapleRed : (p.kind === 1 ? sprites.mapleOrange : sprites.ginkgoGold);
            const flipY = 0.42 + 0.58 * Math.abs(Math.cos(p.tumble));
            const half = p.size * 0.5;
            ctx.save();
            ctx.globalAlpha = p.alpha * (isNight ? 0.78 : 0.88);
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.scale(1, flipY);
            ctx.drawImage(sp, -half, -half, p.size, p.size);
            ctx.restore();
          }
        }

        ctx.globalAlpha = 1;
        this.ambientRaf = requestAnimationFrame(tick);
      };

      const onVisChange = () => {
        if (!this.mounted || this.quality === 'static') return;
        if (!document.hidden && !this.ambientRaf) {
          lastRafTs = 0;
          lastDrawTs = 0;
          this.ambientRaf = requestAnimationFrame(tick);
        }
      };
      document.addEventListener('visibilitychange', onVisChange);

      this.cleanups.push(() => {
        clearTimeout(resizeTimer);
        window.removeEventListener('resize', onResize);
        document.removeEventListener('visibilitychange', onVisChange);
      });

      this.ambientRaf = requestAnimationFrame(tick);
      requestAnimationFrame(() => canvas.classList.add('is-ready'));
    },

    setupVisibilityGating() {
      const targets = document.querySelectorAll('[data-aut-anim="1"]');
      const revealTargets = document.querySelectorAll('[data-aut-reveal="1"]');
      if (prefersReducedMotion || this.quality === 'static' || !('IntersectionObserver' in window)) {
        revealTargets.forEach((el) => el.classList.add('is-revealed'));
      }
      if (!('IntersectionObserver' in window) || !targets.length) return;

      this.animObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            entry.target.classList.toggle('is-offscreen', !entry.isIntersecting);
            if (entry.isIntersecting && entry.target.hasAttribute('data-aut-reveal')) {
              entry.target.classList.add('is-revealed');
            }
          });
        },
        { rootMargin: '110px 0px' }
      );
      targets.forEach((el) => this.animObserver.observe(el));
    },

    applyAutumnCopy(opts = {}) {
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
        if (this.config && this.config.announcementEnabled) {
          setTxt('.hero-eyebrow span:last-child', copy.heroEyebrow);
          setTxt('#aut-hero-ribbon', copy.heroRibbon);
        }
        setHtml('.hero-title', copy.heroTitleHtml);
        setTxt('.hero-subtitle', copy.heroSubtitle);
        setTxt('.hero-cta-row a.btn-primary span:first-child', copy.heroCta);
        setTxt('#hero-light-label', isNight ? copy.heroLightToDay : copy.heroLightToNight);
        setTxt('#hero-mode-caption', isNight ? copy.heroCaptionNight : copy.heroCaptionDay);
      }

      setTxt('#aut-breeze-label', isNight ? copy.breezeBtnNight : copy.breezeBtnDay);
      setTxt('#aut-keepsake-tag', copy.keepsakeTag);
      setTxt('#aut-contact-stamp', copy.contactStamp);
      setTxt('#aut-footer-script', copy.footerScript);
      setTxt('#aut-footer-wish', copy.footerWish);
      setTxt('#aut-prev-tag', copy.previewTag);
      setTxt('#aut-prev-text', copy.previewText);
      setTxt('#aut-prev-exit', copy.previewExit);
    },

    bindMicroInteractions() {
      const nameInput = document.getElementById('custom-name-input');
      const plaqueMock = document.getElementById('plaque-arch-mock');
      if (nameInput && plaqueMock) {
        let timer = null;
        const onInput = () => {
          plaqueMock.classList.add('is-aut-shimmer');
          clearTimeout(timer);
          timer = setTimeout(() => plaqueMock.classList.remove('is-aut-shimmer'), 420);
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
            this.applyAutumnCopy({ lightingOnly });
          });
        }
      });
      obs.observe(root, { attributes: true, attributeFilter: ['data-theme', 'lang'] });
      this.attrObserver = obs;
    },

    destroy() {
      if (this.ambientRaf) {
        cancelAnimationFrame(this.ambientRaf);
        this.ambientRaf = null;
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
      document.querySelectorAll('[data-autumn-node="1"]').forEach((el) => el.remove());
      root.removeAttribute('data-aut-effects');
      root.removeAttribute('data-aut-quality');
      this.burstFn = null;
      this.mounted = false;
      this.config = null;
    },
  };

  window.PeachyAutumn = PeachyAutumn;

  if (window.__PEACHY_SEASON__ && window.__PEACHY_SEASON__.activeTheme === 'autumn') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => PeachyAutumn.mount(window.__PEACHY_SEASON__), { once: true });
    } else {
      PeachyAutumn.mount(window.__PEACHY_SEASON__);
    }
  }
})();
