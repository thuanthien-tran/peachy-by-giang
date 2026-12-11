/* ==========================================================================
   PEACHY BY GIANG — SEASONAL UNIVERSE V3.2.1
   SUMMER DAYDREAM: "TROPICAL COASTAL PARADISE — WHERE THE GARDEN MEETS THE SEA"
   - Isolated Seasonal Engine (window.PeachySummer) with zero-leak destroy()
   - Curved Segmented Coconut Palms, Monstera, Banana Leaves, Plumeria, Hibiscus, Bougainvillea
   - Dedicated #custom Tropical Beach & Lagoon Environment + 5 Luxury Tropical Dividers
   - Upgraded Panoramic "Tropical Endless Horizon" Footer with 4 Palms, Cottage, Boat & Lighthouse
   - Single Shared Pre-Baked Canvas Engine (Butterflies/Pollen Day · Fireflies/Bio Night)
   - Adaptive Quality (high | balanced | low | static) + Visibility Gating
   ========================================================================== */

(function () {
  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const SUMMER_COPY = {
    en: {
      heroRibbon: 'Where the Garden Meets the Sea.',
      heroEyebrow: 'SUMMER DAYDREAM · HAND-SCULPTED IN VIETNAM',
      heroTitleHtml: 'A little garden, an endless ocean,<br />a <em>summer</em> dream.',
      heroSubtitle:
        'Follow the golden sunlight from a secret garden to the sea, where little handcrafted worlds hold the warmth and wonder of summer.',
      heroCta: 'Explore Little Worlds',
      heroLightToDay: 'Switch to Daylight',
      heroLightToNight: 'Discover Night Glow',
      heroCaptionNight: 'VIEWING: MOONLIT TROPICAL ISLAND (NIGHT GLOW)',
      heroCaptionDay: 'VIEWING: SUNLIT TROPICAL GARDEN BY THE SEA (DAYLIGHT)',
      breezeBtnDay: 'Release Sea Breeze',
      breezeBtnNight: 'Wake Fireflies',
      keepsakeTag: '✦ HANDCRAFTED SUMMER KEEPSAKE · 1 OF 1',
      contactStamp: '✦ LETTERS FROM PARADISE · PEACHY STUDIO',
      footerScript: 'Where the Garden Meets the Sea',
      footerWish: 'May your desk always hold a breath of tropical breeze, turquoise calm, and quiet handmade wonder.',
      previewTag: 'PRIVATE PREVIEW · SUMMER',
      previewText: 'Public visitors still see the published theme.',
      previewExit: 'Exit',
    },
    vi: {
      heroRibbon: 'Nơi khu vườn gặp biển cả.',
      heroEyebrow: 'GIẤC MƠ MÙA HẠ · THỦ CÔNG TẠI VIỆT NAM',
      heroTitleHtml: 'Một khu vườn nhỏ, một biển trời,<br />một giấc mơ <em>mùa hạ</em>.',
      heroSubtitle:
        'Theo ánh nắng vàng từ khu vườn bí mật đến biển cả, nơi những thế giới nhỏ lưu giữ sự ấm áp và diệu kỳ của mùa hè.',
      heroCta: 'Khám phá thế giới nhỏ',
      heroLightToDay: 'Nắng Biển · Ban Ngày',
      heroLightToNight: 'Khám phá ánh đêm',
      heroCaptionNight: 'ĐANG XEM: HÒN ĐẢO NHIỆT ĐỚI ÁNH TRĂNG (NIGHT GLOW)',
      heroCaptionDay: 'ĐANG XEM: KHU VƯỜN NHIỆT ĐỚI BÊN BIỂN XANH (DAYLIGHT)',
      breezeBtnDay: 'Thả Gió Biển & Bướm',
      breezeBtnNight: 'Thắp Đom Đóm Biển',
      keepsakeTag: '✦ TÁC PHẨM THỦ CÔNG MÙA HẠ · ĐỘC BẢN 1/1',
      contactStamp: '✦ THƯ TỪ MIỀN BIỂN HẠ · XƯỞNG PEACHY',
      footerScript: 'Nơi Khu Vườn Gặp Biển Cả',
      footerWish: 'Chúc góc nhỏ của bạn luôn đầy nắng trong, hàng dừa rì rào gió biển và những niềm vui thủ công bình yên.',
      previewTag: 'XEM TRƯỚC · MÙA HẠ',
      previewText: 'Khách công khai vẫn đang xem giao diện đã xuất bản.',
      previewExit: 'Thoát',
    },
  };

  /* ------------------------------------------------------------------------
     1. Single Global Shared SVG Gradient Defs (Injected ONCE)
     ------------------------------------------------------------------------ */
  function createSummerSharedDefsSvg() {
    return `
      <svg id="sum-shared-defs" data-summer-node="1" aria-hidden="true" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;">
        <defs>
          <linearGradient id="sgOceanDay" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#99DCD6" stop-opacity="0.9" />
            <stop offset="46%" stop-color="#40BFC1" stop-opacity="0.92" />
            <stop offset="100%" stop-color="#167E98" stop-opacity="0.96" />
          </linearGradient>
          <linearGradient id="sgOceanDeepDay" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#40BFC1" stop-opacity="0.72" />
            <stop offset="100%" stop-color="#12687E" stop-opacity="0.94" />
          </linearGradient>
          <linearGradient id="sgOceanNight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#18516A" stop-opacity="0.9" />
            <stop offset="52%" stop-color="#10344E" stop-opacity="0.94" />
            <stop offset="100%" stop-color="#081C2E" stop-opacity="0.98" />
          </linearGradient>
          <linearGradient id="sgSand" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#E4C89A" />
            <stop offset="50%" stop-color="#F3E2C1" />
            <stop offset="100%" stop-color="#DCBC8C" />
          </linearGradient>
          <linearGradient id="sgSandNight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#293E4A" />
            <stop offset="50%" stop-color="#354E5A" />
            <stop offset="100%" stop-color="#233742" />
          </linearGradient>
          <linearGradient id="sgTrunk" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#6B462B" />
            <stop offset="52%" stop-color="#9A6C48" />
            <stop offset="100%" stop-color="#5A3921" />
          </linearGradient>
          <linearGradient id="sgPalmLight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#A7C67B" />
            <stop offset="55%" stop-color="#62994D" />
            <stop offset="100%" stop-color="#24543C" />
          </linearGradient>
          <linearGradient id="sgPalmDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#4A8247" />
            <stop offset="100%" stop-color="#193D2D" />
          </linearGradient>
          <linearGradient id="sgGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFF2C7" />
            <stop offset="50%" stop-color="#F3C65B" />
            <stop offset="100%" stop-color="#BA882F" />
          </linearGradient>
          <linearGradient id="sgPearl" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stop-color="#FFFDF8" />
            <stop offset="52%" stop-color="#F6E9D8" />
            <stop offset="100%" stop-color="#D8CFC4" />
          </linearGradient>
          <linearGradient id="sgSeaGlass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#C1F2EA" />
            <stop offset="55%" stop-color="#7ADBD0" />
            <stop offset="100%" stop-color="#2B8E99" />
          </linearGradient>
          <linearGradient id="sgCoral" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FBCBC0" />
            <stop offset="58%" stop-color="#EF947D" />
            <stop offset="100%" stop-color="#C8634B" />
          </linearGradient>
          <linearGradient id="sgBougain" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#F3A6C0" />
            <stop offset="55%" stop-color="#D9799C" />
            <stop offset="100%" stop-color="#A14369" />
          </linearGradient>
          <linearGradient id="sgBeacon" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stop-color="#FFF6CE" stop-opacity="0.82" />
            <stop offset="45%" stop-color="#F5D991" stop-opacity="0.28" />
            <stop offset="100%" stop-color="#F5D991" stop-opacity="0" />
          </linearGradient>
          <radialGradient id="sgGlowSun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFFBE4" stop-opacity="0.95" />
            <stop offset="42%" stop-color="#F3C65B" stop-opacity="0.46" />
            <stop offset="100%" stop-color="#F3C65B" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="sgGlowBio" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#D9FFF9" stop-opacity="0.95" />
            <stop offset="44%" stop-color="#7ADBD0" stop-opacity="0.48" />
            <stop offset="100%" stop-color="#7ADBD0" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="sgGlowMoon" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95" />
            <stop offset="45%" stop-color="#DCEAF0" stop-opacity="0.42" />
            <stop offset="100%" stop-color="#DCEAF0" stop-opacity="0" />
          </radialGradient>
        </defs>
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     2. Handcrafted Reusable Tropical Artwork Builders
        - Tall Curved Coconut Palm (Segmented Trunk, Coconuts, Layered Fronds)
        - Tropical Flora Corner Cluster (Monstera, Banana Leaf, Plumeria, Hibiscus, Bougainvillea)
     ------------------------------------------------------------------------ */
  function createTallPalmSvg(className, side = 'left') {
    const isRight = side === 'right';
    const flip = isRight ? 'transform="translate(260,0) scale(-1,1)"' : '';
    const altCls = isRight ? ' sum-palm-crown--alt' : '';
    return `
      <svg class="${className}" data-summer-node="1" data-sum-anim="1" viewBox="0 0 260 390" aria-hidden="true">
        <g ${flip}>
          <!-- Natural Curved Segmented Palm Trunk -->
          <path d="M26,390 C44,310 66,232 108,136 L122,140 C86,232 68,310 54,390 Z" fill="url(#sgTrunk)" />
          <!-- Trunk Bark Ring Segments -->
          <g stroke="#50321B" stroke-width="1.35" stroke-linecap="round" opacity="0.58">
            <path d="M34,358 Q46,354 57,360" fill="none" />
            <path d="M42,324 Q54,320 65,326" fill="none" />
            <path d="M51,290 Q63,286 73,292" fill="none" />
            <path d="M62,256 Q73,252 82,258" fill="none" />
            <path d="M74,222 Q84,218 93,224" fill="none" />
            <path d="M87,188 Q96,184 105,190" fill="none" />
            <path d="M99,158 Q108,154 116,160" fill="none" />
          </g>
          <!-- Animated Crown Group (Single Transform Group = Zero Per-Leaf Overhead) -->
          <g class="sum-palm-crown${altCls}">
            <!-- Back Darker Fronds -->
            <path d="M114,132 C84,78 42,60 4,76 C36,84 68,94 94,116 C64,104 34,108 14,126 C44,122 76,126 112,138 Z" fill="url(#sgPalmDark)" />
            <path d="M118,130 C142,62 192,42 246,66 C210,72 178,84 148,110 C180,98 214,104 238,126 C204,118 166,122 122,138 Z" fill="url(#sgPalmDark)" />
            <path d="M114,126 C100,66 118,22 158,8 C144,38 136,68 130,104 C150,74 176,54 206,46 C176,72 146,98 120,132 Z" fill="url(#sgPalmDark)" />
            <!-- Front Sunlit Arching Fronds -->
            <path d="M116,134 C146,94 198,92 252,138 C216,122 184,122 152,136 C188,138 216,154 238,184 C202,162 164,150 118,142 Z" fill="url(#sgPalmLight)" />
            <path d="M114,136 C78,108 38,122 8,172 C38,152 68,144 98,148 C68,162 46,184 32,216 C62,188 88,166 116,144 Z" fill="url(#sgPalmLight)" />
            <path d="M116,128 C96,86 64,44 26,28 C58,48 80,76 98,108 C76,76 58,56 38,44 C66,70 92,98 112,132 Z" fill="url(#sgPalmLight)" />
            <path d="M120,134 C138,144 166,172 178,220 C156,192 138,170 116,148 Z" fill="#62994D" />
            <!-- Clustered Miniature Coconuts -->
            <circle cx="107" cy="144" r="9.5" fill="#7D4C29" stroke="#4F2E16" stroke-width="1" />
            <circle cx="121" cy="146" r="9" fill="#925C34" stroke="#4F2E16" stroke-width="1" />
            <circle cx="114" cy="154" r="8.5" fill="#6B3F20" stroke="#4F2E16" stroke-width="1" />
            <circle cx="104" cy="141" r="2.2" fill="#C48F64" opacity="0.65" />
            <circle cx="118" cy="143" r="2" fill="#C48F64" opacity="0.65" />
          </g>
        </g>
      </svg>
    `;
  }

  function createTropicalClusterSvg(className, side = 'left', variant = 'beach') {
    const isRight = side === 'right';
    const flip = isRight ? 'transform="translate(260,0) scale(-1,1)"' : '';
    const isBougain = variant === 'bougain';
    return `
      <svg class="${className}" data-summer-node="1" data-sum-anim="1" viewBox="0 0 260 220" aria-hidden="true">
        <g ${flip}>
          <!-- Large Arching Banana Leaf -->
          <path d="M8,216 C20,148 56,90 124,42 C104,96 76,154 24,216 Z" fill="url(#sgPalmDark)" />
          <path d="M18,216 C40,158 78,106 146,66 C122,118 90,168 38,216 Z" fill="url(#sgPalmLight)" opacity="0.94" />
          <!-- Split Monstera Leaf -->
          <g transform="translate(86, 152) rotate(14)">
            <path d="M0,48 C-34,40 -48,6 -28,-22 C-12,-42 18,-42 34,-18 C50,8 34,42 0,48 Z" fill="#24543C" />
            <path d="M-28,-2 L-8,4 M-32,16 L-10,16 M26,-4 L8,4 M30,14 L10,16" stroke="#F9F3E6" stroke-width="2.4" stroke-linecap="round" opacity="0.35" />
            <path d="M0,-32 L0,46" stroke="#A7C67B" stroke-width="1.6" opacity="0.7" />
          </g>
          <!-- Tropical Fern Frond -->
          <path d="M22,216 C64,180 112,166 172,168" fill="none" stroke="#62994D" stroke-width="2.6" stroke-linecap="round" />
          <ellipse cx="96" cy="176" rx="14" ry="5" transform="rotate(-18 96 176)" fill="#A7C67B" />
          <ellipse cx="126" cy="170" rx="13" ry="4.6" transform="rotate(-8 126 170)" fill="#62994D" />
          <ellipse cx="152" cy="168" rx="11" ry="4" transform="rotate(4 152 168)" fill="#A7C67B" />
          <!-- Plumeria (Hoa Sứ) Blossom -->
          <g transform="translate(68, 126)">
            <ellipse cx="0" cy="-11" rx="6.2" ry="10.5" fill="#FFFDF7" stroke="#EED8AC" stroke-width="0.6" />
            <ellipse cx="10.5" cy="-3.5" rx="6.2" ry="10.5" transform="rotate(72 10.5 -3.5)" fill="#FFFDF7" stroke="#EED8AC" stroke-width="0.6" />
            <ellipse cx="6.5" cy="9" rx="6.2" ry="10.5" transform="rotate(144 6.5 9)" fill="#FFFDF7" stroke="#EED8AC" stroke-width="0.6" />
            <ellipse cx="-6.5" cy="9" rx="6.2" ry="10.5" transform="rotate(-144 -6.5 9)" fill="#FFFDF7" stroke="#EED8AC" stroke-width="0.6" />
            <ellipse cx="-10.5" cy="-3.5" rx="6.2" ry="10.5" transform="rotate(-72 -10.5 -3.5)" fill="#FFFDF7" stroke="#EED8AC" stroke-width="0.6" />
            <circle cx="0" cy="0" r="6" fill="#F3C65B" />
            <circle cx="0" cy="0" r="2.6" fill="#E69A28" />
          </g>
          <!-- Coral Hibiscus / Bougainvillea Accent Bloom -->
          <g transform="translate(132, 118)">
            <circle cx="0" cy="-9" r="7.5" fill="${isBougain ? 'url(#sgBougain)' : 'url(#sgCoral)'}" />
            <circle cx="8.6" cy="-2.8" r="7.5" fill="${isBougain ? 'url(#sgBougain)' : 'url(#sgCoral)'}" />
            <circle cx="5.4" cy="7.4" r="7.5" fill="${isBougain ? 'url(#sgBougain)' : 'url(#sgCoral)'}" />
            <circle cx="-5.4" cy="7.4" r="7.5" fill="${isBougain ? 'url(#sgBougain)' : 'url(#sgCoral)'}" />
            <circle cx="-8.6" cy="-2.8" r="7.5" fill="${isBougain ? 'url(#sgBougain)' : 'url(#sgCoral)'}" />
            <circle cx="0" cy="0" r="3.4" fill="#FFF8E9" />
            <line x1="0" y1="0" x2="7" y2="-8" stroke="#F3C65B" stroke-width="1.4" stroke-linecap="round" />
            <circle cx="7.5" cy="-8.5" r="2" fill="#F3C65B" />
          </g>
          ${variant === 'beach' ? `
          <!-- Coastal Scallop Shell, Coral Starfish & Sea Glass -->
          <g transform="translate(174, 198)">
            <path d="M0,10 C-16,8 -18,-9 0,-14 C18,-9 16,8 0,10 Z" fill="url(#sgPearl)" stroke="#C89232" stroke-width="0.9" />
            <path d="M0,-14 L0,10 M-8,-10 L-3,10 M8,-10 L3,10 M-13,-3 L-6,9 M13,-3 L6,9" stroke="#D4B58D" stroke-width="0.7" opacity="0.8" />
            <circle cx="0" cy="4" r="3.2" fill="#FFFDF8" />
          </g>
          <g transform="translate(216, 200) rotate(14)">
            <path d="M0,-12 L3,-4 L11,-3.5 L4.6,1.6 L7,10 L0,5 L-7,10 L-4.6,1.6 L-11,-3.5 L-3,-4 Z" fill="url(#sgCoral)" stroke="#B85C46" stroke-width="0.7" />
            <circle cx="0" cy="0" r="2" fill="#FFF8E9" />
          </g>
          <ellipse cx="144" cy="206" rx="9" ry="5" transform="rotate(-12 144 206)" fill="url(#sgSeaGlass)" />
          ` : ''}
        </g>
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     3. Header Tropical Palm Sprig, Plumeria & Coastal Wave Garland
     ------------------------------------------------------------------------ */
  function createBrandSprigSvg() {
    return `
      <svg class="sum-brand-sprig" data-summer-node="1" viewBox="0 0 42 34" aria-hidden="true">
        <path d="M4,26 C12,18 22,12 36,6" fill="none" stroke="#24543C" stroke-width="1.8" stroke-linecap="round" />
        <ellipse cx="12" cy="19" rx="6.5" ry="2.6" transform="rotate(-34 12 19)" fill="#62994D" />
        <ellipse cx="20" cy="13" rx="6" ry="2.4" transform="rotate(-42 20 13)" fill="#A7C67B" />
        <ellipse cx="18" cy="22" rx="5.5" ry="2.2" transform="rotate(14 18 22)" fill="#24543C" />
        <!-- Mini Plumeria -->
        <g transform="translate(29,12)">
          <circle cx="0" cy="-4.2" r="3" fill="#FFFDF7" />
          <circle cx="4" cy="-1.2" r="3" fill="#FFFDF7" />
          <circle cx="2.5" cy="3.4" r="3" fill="#FFFDF7" />
          <circle cx="-2.5" cy="3.4" r="3" fill="#FFFDF7" />
          <circle cx="-4" cy="-1.2" r="3" fill="#FFFDF7" />
          <circle cx="0" cy="0" r="2.2" fill="#F3C65B" />
        </g>
        <circle cx="37" cy="8" r="2.1" fill="url(#sgSeaGlass)" />
      </svg>
    `;
  }

  function createNavGarlandSvg() {
    return `
      <svg class="sum-nav-garland" data-summer-node="1" data-sum-anim="1" viewBox="0 0 420 18" preserveAspectRatio="none" aria-hidden="true">
        <path d="M 8,6 Q 110,15 210,6 Q 310,15 412,6" fill="none" stroke="#40BFC1" stroke-opacity="0.52" stroke-width="1.2" />
        <g class="sum-lphase-0">
          <circle cx="78" cy="10" r="6" fill="url(#sgGlowBio)" />
          <circle cx="342" cy="10" r="6" fill="url(#sgGlowBio)" />
        </g>
        <g class="sum-lphase-1">
          <circle cx="210" cy="6" r="6.8" fill="url(#sgGlowSun)" />
        </g>
        <circle cx="78" cy="10" r="2.2" fill="#7ADBD0" />
        <circle cx="210" cy="6" r="2.6" fill="#F3C65B" />
        <circle cx="342" cy="10" r="2.2" fill="#7ADBD0" />
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     4. Hero — Layered Turquoise Lagoon & Sandy Cove Horizon
     ------------------------------------------------------------------------ */
  function createHeroHorizonSvg() {
    return `
      <div class="sum-hero-atmosphere" data-summer-node="1" data-sum-anim="1" aria-hidden="true">
        <div class="sum-hero-caustics"></div>
      </div>
      <div class="sum-hero-horizon" data-summer-node="1" data-sum-anim="1" aria-hidden="true">
        <svg viewBox="0 0 1440 175" preserveAspectRatio="none">
          <!-- Distant Sailboat Floating -->
          <g transform="translate(1155, 34)">
            <g class="sum-hero-boat">
              <path d="M0,28 L38,28 L32,36 L6,36 Z" fill="#FFF8E9" opacity="0.92" />
              <path d="M18,2 L18,27 L4,27 Z" fill="#FFFDF8" opacity="0.9" />
              <path d="M20,6 L20,27 L34,27 Z" fill="#EF947D" opacity="0.88" />
            </g>
          </g>
          <!-- Daylight Seabirds -->
          <g class="sum-day-only" stroke="#FFFDF7" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.76">
            <path d="M240,34 Q246,28 252,34 Q258,28 264,34" />
            <path d="M282,46 Q286,42 290,46 Q294,42 298,46" />
            <path d="M1040,28 Q1046,22 1052,28 Q1058,22 1064,28" />
          </g>
          <!-- Night Glow Moonlight Water Shimmer -->
          <g class="sum-night-only sum-div-moon">
            <ellipse cx="1115" cy="84" rx="58" ry="5.5" fill="#DCEAF0" opacity="0.3" />
            <ellipse cx="1115" cy="102" rx="40" ry="3.8" fill="#DCEAF0" opacity="0.24" />
            <ellipse cx="1115" cy="118" rx="24" ry="2.8" fill="#7ADBD0" opacity="0.38" />
          </g>
          <!-- Deep Turquoise Ocean Layer -->
          <path class="sum-wave-back sum-day-only" d="M-40,76 C220,44 460,98 740,70 C1020,42 1240,88 1490,64 L1490,180 L-40,180 Z" fill="url(#sgOceanDay)" opacity="0.84" />
          <path class="sum-wave-back sum-night-only" d="M-40,76 C220,44 460,98 740,70 C1020,42 1240,88 1490,64 L1490,180 L-40,180 Z" fill="url(#sgOceanNight)" opacity="0.86" />
          <!-- Shallow Turquoise Lagoon Layer -->
          <path class="sum-wave-mid sum-day-only" d="M-40,104 C260,132 520,78 820,106 C1080,130 1280,86 1490,106 L1490,180 L-40,180 Z" fill="#40BFC1" opacity="0.62" />
          <path class="sum-wave-mid sum-night-only" d="M-40,104 C260,132 520,78 820,106 C1080,130 1280,86 1490,106 L1490,180 L-40,180 Z" fill="#10344E" opacity="0.78" />
          <!-- Golden Sandbar Shoreline Curve -->
          <path class="sum-day-only" d="M-40,148 C300,132 620,162 980,142 C1200,130 1360,148 1490,140 L1490,180 L-40,180 Z" fill="url(#sgSand)" opacity="0.86" />
          <path class="sum-night-only" d="M-40,148 C300,132 620,162 980,142 C1200,130 1360,148 1490,140 L1490,180 L-40,180 Z" fill="url(#sgSandNight)" opacity="0.88" />
          <!-- Rolling White Sea Foam / Bioluminescent Shoreline -->
          <path class="sum-wave-foam sum-day-only" d="M-40,136 C260,118 540,152 840,132 C1120,114 1320,146 1490,130" fill="none" stroke="#FFFDF7" stroke-width="3.2" stroke-linecap="round" opacity="0.84" />
          <path class="sum-wave-foam sum-night-only" d="M-40,136 C260,118 540,152 840,132 C1120,114 1320,146 1490,130" fill="none" stroke="#7ADBD0" stroke-width="2.6" stroke-linecap="round" opacity="0.68" />
          <g class="sum-night-only sum-div-bio">
            <circle cx="310" cy="138" r="2.6" fill="#7ADBD0" />
            <circle cx="620" cy="142" r="2.2" fill="#D9FFF9" />
            <circle cx="940" cy="132" r="2.8" fill="#7ADBD0" />
            <circle cx="1220" cy="138" r="2.4" fill="#D9FFF9" />
          </g>
        </svg>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     5. PRIORITY #custom — Tropical Beach & Turquoise Lagoon Environment
     ------------------------------------------------------------------------ */
  function createCustomParadiseEnvHtml() {
    return `
      <div class="sum-custom-backdrop" data-summer-node="1" data-sum-anim="1" aria-hidden="true">
        <div class="sum-custom-ocean-band">
          <svg viewBox="0 0 1440 280" preserveAspectRatio="none">
            <!-- Distant Sailboat on the Lagoon -->
            <g transform="translate(1220, 42)">
              <g class="sum-hero-boat">
                <path d="M0,26 L36,26 L30,33 L6,33 Z" fill="#FFFDF7" stroke="#B68B5E" stroke-width="0.9" />
                <path d="M17,2 L17,25 L4,25 Z" fill="#FFFDF8" />
                <path d="M19,6 L19,25 L32,25 Z" fill="#EF947D" />
              </g>
            </g>
            <!-- Miniature Beach Cottage Silhouette on Distant Left Spit -->
            <g transform="translate(148, 56)" opacity="0.82">
              <rect x="0" y="16" width="36" height="22" rx="2.5" fill="#F9F3E6" stroke="#B68B5E" stroke-width="0.9" />
              <path d="M-5,18 L18,0 L41,18 Z" fill="#D97A5C" />
              <rect x="13" y="25" width="9" height="13" rx="4.5" fill="#8B5E3C" />
              <circle cx="8" cy="26" r="3.4" fill="#F5D991" />
              <circle cx="28" cy="26" r="3.4" fill="#F5D991" />
            </g>
            <!-- Turquoise Lagoon & Deep Sea Bands -->
            <path class="sum-wave-back sum-day-only" d="M-40,94 C260,64 560,118 860,86 C1120,60 1300,104 1490,82 L1490,285 L-40,285 Z" fill="url(#sgOceanDay)" opacity="0.72" />
            <path class="sum-wave-back sum-night-only" d="M-40,94 C260,64 560,118 860,86 C1120,60 1300,104 1490,82 L1490,285 L-40,285 Z" fill="url(#sgOceanNight)" opacity="0.84" />
            <path class="sum-wave-mid sum-day-only" d="M-40,136 C280,164 580,114 900,140 C1160,160 1340,120 1490,138 L1490,285 L-40,285 Z" fill="#40BFC1" opacity="0.48" />
            <path class="sum-wave-mid sum-night-only" d="M-40,136 C280,164 580,114 900,140 C1160,160 1340,120 1490,138 L1490,285 L-40,285 Z" fill="#10344E" opacity="0.76" />
            <!-- Warm Golden Sandy Beach Curve -->
            <path class="sum-day-only" d="M-40,192 C320,168 720,214 1100,182 C1280,168 1400,186 1490,178 L1490,285 L-40,285 Z" fill="url(#sgSand)" />
            <path class="sum-night-only" d="M-40,192 C320,168 720,214 1100,182 C1280,168 1400,186 1490,178 L1490,285 L-40,285 Z" fill="url(#sgSandNight)" />
            <!-- White Sea Foam Lace / Bioluminescent Edge -->
            <path class="sum-wave-foam sum-day-only" d="M-40,184 C320,160 720,206 1100,174 C1280,160 1400,178 1490,170" fill="none" stroke="#FFFDF7" stroke-width="4" stroke-linecap="round" opacity="0.88" />
            <path class="sum-wave-foam sum-night-only" d="M-40,184 C320,160 720,206 1100,174 C1280,160 1400,178 1490,170" fill="none" stroke="#7ADBD0" stroke-width="3" stroke-linecap="round" opacity="0.72" />
            <!-- Scattered Beach Pebbles, Sea Glass & Starfish on Sand -->
            <circle cx="520" cy="242" r="5" fill="#FFFDF7" opacity="0.72" />
            <ellipse cx="610" cy="252" rx="9" ry="4.5" fill="url(#sgSeaGlass)" opacity="0.82" />
            <ellipse cx="870" cy="246" rx="10" ry="5" fill="#D9B78C" opacity="0.7" />
            <g transform="translate(940, 248) rotate(-14)">
              <path d="M0,-10 L2.6,-3.2 L9.6,-3 L4,1.4 L6,8.4 L0,4.2 L-6,8.4 L-4,1.4 L-9.6,-3 L-2.6,-3.2 Z" fill="url(#sgCoral)" />
            </g>
          </svg>
        </div>
      </div>
      ${createTallPalmSvg('sum-custom-palm sum-custom-palm--left', 'left')}
      ${createTallPalmSvg('sum-custom-palm sum-custom-palm--right', 'right')}
      ${createTropicalClusterSvg('sum-custom-shore-flora sum-custom-shore-flora--left', 'left', 'beach')}
      ${createTropicalClusterSvg('sum-custom-shore-flora sum-custom-shore-flora--right', 'right', 'beach')}
    `;
  }

  /* ------------------------------------------------------------------------
     6. 5 Upgraded Luxury Tropical & Ocean Dividers
     ------------------------------------------------------------------------ */
  function createDividerHtml(variant) {
    if (variant === 'palm-plumeria') {
      return `
        <div class="sum-divider" data-summer-node="1" data-sum-anim="1" data-sum-reveal="1" aria-hidden="true">
          <svg viewBox="0 0 960 90">
            <!-- Tapering Antique Gold Filigree & Tropical Vine -->
            <path d="M36,46 C180,46 280,26 404,46" fill="none" stroke="url(#sgGold)" stroke-width="1.4" opacity="0.82" />
            <path d="M924,46 C780,46 680,26 556,46" fill="none" stroke="url(#sgGold)" stroke-width="1.4" opacity="0.82" />
            <path d="M120,52 C240,56 320,62 412,50" fill="none" stroke="#40BFC1" stroke-width="1" opacity="0.58" />
            <path d="M840,52 C720,56 640,62 548,50" fill="none" stroke="#40BFC1" stroke-width="1" opacity="0.58" />
            <!-- Sweeping Tropical Palm Fronds & Monstera Leaves -->
            <path d="M460,46 C418,22 362,18 308,38 C354,36 398,42 444,52 Z" fill="url(#sgPalmLight)" />
            <path d="M500,46 C542,22 598,18 652,38 C606,36 562,42 516,52 Z" fill="url(#sgPalmLight)" />
            <path d="M454,50 C414,56 376,72 340,66 C378,56 416,48 450,48 Z" fill="url(#sgPalmDark)" />
            <path d="M506,50 C546,56 584,72 620,66 C582,56 544,48 510,48 Z" fill="url(#sgPalmDark)" />
            <!-- Coral Buds & Sea Glass Drops -->
            <circle cx="324" cy="44" r="4.5" fill="url(#sgSeaGlass)" />
            <circle cx="636" cy="44" r="4.5" fill="url(#sgSeaGlass)" />
            <circle cx="256" cy="42" r="3" fill="url(#sgCoral)" />
            <circle cx="704" cy="42" r="3" fill="url(#sgCoral)" />
            <!-- Centerpiece Creamy Plumeria (Hoa Sứ) Blossom -->
            <g transform="translate(480,46)">
              <circle cx="0" cy="0" r="24" fill="url(#sgGlowSun)" opacity="0.65" />
              <ellipse cx="0" cy="-12" rx="7" ry="12" fill="#FFFDF7" stroke="#E5C890" stroke-width="0.8" />
              <ellipse cx="11.4" cy="-3.8" rx="7" ry="12" transform="rotate(72 11.4 -3.8)" fill="#FFFDF7" stroke="#E5C890" stroke-width="0.8" />
              <ellipse cx="7" cy="9.8" rx="7" ry="12" transform="rotate(144 7 9.8)" fill="#FFFDF7" stroke="#E5C890" stroke-width="0.8" />
              <ellipse cx="-7" cy="9.8" rx="7" ry="12" transform="rotate(-144 -7 9.8)" fill="#FFFDF7" stroke="#E5C890" stroke-width="0.8" />
              <ellipse cx="-11.4" cy="-3.8" rx="7" ry="12" transform="rotate(-72 -11.4 -3.8)" fill="#FFFDF7" stroke="#E5C890" stroke-width="0.8" />
              <circle cx="0" cy="0" r="7" fill="#F3C65B" />
              <circle cx="0" cy="0" r="3" fill="#E08F24" />
            </g>
          </svg>
        </div>
      `;
    }

    if (variant === 'ocean-wave-jewels') {
      return `
        <div class="sum-divider" data-summer-node="1" data-sum-anim="1" data-sum-reveal="1" aria-hidden="true">
          <svg viewBox="0 0 960 90">
            <!-- Layered Turquoise Waves & Sea Foam Lace -->
            <g class="sum-div-wave">
              <path d="M50,56 C180,24 310,72 480,44 C650,16 780,66 910,42" fill="none" stroke="#167E98" stroke-width="3" stroke-linecap="round" opacity="0.72" />
              <path d="M96,62 C226,34 356,78 480,52 C604,26 734,70 864,50" fill="none" stroke="#40BFC1" stroke-width="2" stroke-linecap="round" opacity="0.82" />
              <path d="M140,46 C270,22 380,58 480,36 C580,14 690,54 820,38" fill="none" stroke="url(#sgGold)" stroke-width="1.2" stroke-dasharray="3 4" opacity="0.85" />
            </g>
            <!-- Flanking Coral Starfish & Sea Glass -->
            <g transform="translate(384,48) rotate(-15)">
              <path d="M0,-12 L3,-4 L11,-3.6 L4.6,1.6 L7,10 L0,5 L-7,10 L-4.6,1.6 L-11,-3.6 L-3,-4 Z" fill="url(#sgCoral)" stroke="#C8634B" stroke-width="0.7" />
              <circle cx="0" cy="0" r="2" fill="#FFFDF7" />
            </g>
            <g transform="translate(576,42) rotate(18)">
              <path d="M0,-12 L3,-4 L11,-3.6 L4.6,1.6 L7,10 L0,5 L-7,10 L-4.6,1.6 L-11,-3.6 L-3,-4 Z" fill="url(#sgCoral)" stroke="#C8634B" stroke-width="0.7" />
              <circle cx="0" cy="0" r="2" fill="#FFFDF7" />
            </g>
            <ellipse cx="326" cy="48" rx="9" ry="5" transform="rotate(-14 326 48)" fill="url(#sgSeaGlass)" />
            <ellipse cx="634" cy="46" rx="9" ry="5" transform="rotate(14 634 46)" fill="url(#sgSeaGlass)" />
            <!-- Centerpiece Ribbed Scallop Shell + Pearl -->
            <g transform="translate(480,46)">
              <ellipse cx="0" cy="17" rx="28" ry="6" fill="#102E45" opacity="0.18" />
              <path d="M0,18 C-28,15 -31,-14 0,-24 C31,-14 28,15 0,18 Z" fill="url(#sgPearl)" stroke="url(#sgGold)" stroke-width="1.3" />
              <path d="M0,-24 L0,18 M-13,-17 L-5,18 M13,-17 L5,18 M-22,-7 L-9,17 M22,-7 L9,17" stroke="#C8A56B" stroke-width="0.9" opacity="0.78" />
              <circle cx="0" cy="5" r="7" fill="#FFFDF9" stroke="#F3C65B" stroke-width="0.9" />
              <circle cx="-2" cy="3" r="2" fill="#FFFFFF" />
            </g>
          </svg>
        </div>
      `;
    }

    if (variant === 'tropical-island') {
      return `
        <div class="sum-divider sum-divider--diorama" data-summer-node="1" data-sum-anim="1" data-sum-reveal="1" aria-hidden="true">
          <svg viewBox="0 0 960 112">
            <line x1="36" y1="84" x2="255" y2="84" stroke="url(#sgGold)" stroke-width="1.2" opacity="0.62" />
            <line x1="705" y1="84" x2="924" y2="84" stroke="url(#sgGold)" stroke-width="1.2" opacity="0.62" />
            <!-- Handcrafted Miniature Tropical Island Diorama -->
            <g transform="translate(255, 0)">
              <!-- Turquoise Water & Golden Sand Island Base -->
              <path d="M8,84 Q225,70 442,84 Q330,104 225,98 Q120,104 8,84 Z" fill="url(#sgOceanDay)" opacity="0.86" />
              <path d="M46,84 Q155,66 276,84 Q166,94 46,84 Z" fill="url(#sgSand)" />
              <!-- Twin Curved Miniature Coconut Palms on Left -->
              <g transform="translate(56, 12)">
                <path d="M22,68 C18,48 16,32 10,16 L15,16 C21,32 24,48 28,68 Z" fill="url(#sgTrunk)" />
                <g class="sum-palm-crown">
                  <path d="M12,16 C-6,6 -16,14 -20,26 C-8,20 2,18 12,20 Z" fill="#62994D" />
                  <path d="M13,15 C24,0 40,2 48,14 C34,12 24,14 14,19 Z" fill="#A7C67B" />
                  <path d="M12,16 C0,2 -8,0 -18,4 C-6,8 4,12 12,18 Z" fill="#24543C" />
                  <path d="M14,18 C26,18 36,26 40,38 C28,28 20,24 13,20 Z" fill="#24543C" />
                </g>
              </g>
              <!-- Miniature Coastal Clay Cottage -->
              <g transform="translate(114, 34)">
                <rect x="0" y="18" width="42" height="28" rx="3" fill="#FAF5E8" stroke="#B68B5E" stroke-width="1.1" />
                <path d="M-6,20 L21,0 L48,20 Z" fill="#D97A5C" stroke="#9C4F38" stroke-width="1" />
                <rect x="28" y="4" width="6" height="11" rx="1" fill="#C96F58" />
                <rect x="16" y="29" width="10" height="17" rx="5" fill="#8B5E3C" />
                <circle cx="9" cy="30" r="4" fill="#F5D991" />
                <circle cx="33" cy="30" r="4" fill="#F5D991" />
              </g>
              <!-- Tropical Bushes & Hibiscus -->
              <circle cx="168" cy="74" r="10" fill="#24543C" />
              <circle cx="182" cy="77" r="7" fill="#62994D" />
              <circle cx="166" cy="70" r="3" fill="#EF947D" />
              <circle cx="178" cy="73" r="2.8" fill="#D9799C" />
              <!-- Bobbing Sailboat -->
              <g transform="translate(268, 48)">
                <g class="sum-hero-boat">
                  <path d="M0,24 L32,24 L26,31 L6,31 Z" fill="#FFFDF7" stroke="#B68B5E" stroke-width="0.9" />
                  <path d="M15,2 L15,23 L4,23 Z" fill="#FFFDF8" />
                  <path d="M17,6 L17,23 L29,23 Z" fill="#EF947D" />
                </g>
              </g>
              <!-- Tiny Clay Lighthouse + Palm Silhouette on Right -->
              <g transform="translate(362, 24)">
                <path d="M6,56 L10,14 L22,14 L26,56 Z" fill="#FAF5E8" stroke="#9C4F38" stroke-width="1" />
                <path d="M8.5,28 L23.5,28 L24.5,38 L7.5,38 Z" fill="#C96F58" />
                <rect x="10" y="8" width="12" height="7" rx="1" fill="#F5D991" />
                <path d="M7,8 L16,0 L25,8 Z" fill="#167E98" />
                <circle cx="16" cy="11" r="13" fill="url(#sgGlowSun)" class="sum-night-only sum-div-moon" />
              </g>
            </g>
          </svg>
        </div>
      `;
    }

    if (variant === 'floral-crown') {
      return `
        <div class="sum-divider" data-summer-node="1" data-sum-anim="1" data-sum-reveal="1" aria-hidden="true">
          <svg viewBox="0 0 960 90">
            <path d="M44,46 Q250,30 416,46" fill="none" stroke="url(#sgGold)" stroke-width="1.3" opacity="0.78" />
            <path d="M916,46 Q710,30 544,46" fill="none" stroke="url(#sgGold)" stroke-width="1.3" opacity="0.78" />
            <!-- Tropical Foliage Base -->
            <ellipse cx="420" cy="44" rx="22" ry="8" transform="rotate(-16 420 44)" fill="#24543C" />
            <ellipse cx="540" cy="44" rx="22" ry="8" transform="rotate(16 540 44)" fill="#24543C" />
            <ellipse cx="376" cy="46" rx="16" ry="6" transform="rotate(12 376 46)" fill="#62994D" />
            <ellipse cx="584" cy="46" rx="16" ry="6" transform="rotate(-12 584 46)" fill="#62994D" />
            <!-- Bougainvillea Clusters Flanking Center -->
            <g transform="translate(426,42)">
              <circle cx="-6" cy="-4" r="6.5" fill="url(#sgBougain)" />
              <circle cx="6" cy="-5" r="6.5" fill="url(#sgBougain)" />
              <circle cx="0" cy="5" r="6.5" fill="url(#sgBougain)" />
              <circle cx="0" cy="-1" r="2.2" fill="#FFFDF7" />
            </g>
            <g transform="translate(534,42)">
              <circle cx="-6" cy="-5" r="6.5" fill="url(#sgBougain)" />
              <circle cx="6" cy="-4" r="6.5" fill="url(#sgBougain)" />
              <circle cx="0" cy="5" r="6.5" fill="url(#sgBougain)" />
              <circle cx="0" cy="-1" r="2.2" fill="#FFFDF7" />
            </g>
            <!-- Mini Plumerias -->
            <g transform="translate(362,44)">
              <circle cx="0" cy="-4" r="3.4" fill="#FFFDF7" /><circle cx="3.8" cy="-1" r="3.4" fill="#FFFDF7" />
              <circle cx="2.4" cy="3.4" r="3.4" fill="#FFFDF7" /><circle cx="-2.4" cy="3.4" r="3.4" fill="#FFFDF7" />
              <circle cx="-3.8" cy="-1" r="3.4" fill="#FFFDF7" /><circle cx="0" cy="0" r="2.2" fill="#F3C65B" />
            </g>
            <g transform="translate(598,44)">
              <circle cx="0" cy="-4" r="3.4" fill="#FFFDF7" /><circle cx="3.8" cy="-1" r="3.4" fill="#FFFDF7" />
              <circle cx="2.4" cy="3.4" r="3.4" fill="#FFFDF7" /><circle cx="-2.4" cy="3.4" r="3.4" fill="#FFFDF7" />
              <circle cx="-3.8" cy="-1" r="3.4" fill="#FFFDF7" /><circle cx="0" cy="0" r="2.2" fill="#F3C65B" />
            </g>
            <!-- Centerpiece Coral Hibiscus (Hoa Dâm Bụt) -->
            <g transform="translate(480,44)">
              <circle cx="0" cy="-11" r="10.5" fill="url(#sgCoral)" />
              <circle cx="10.5" cy="-3.4" r="10.5" fill="url(#sgCoral)" />
              <circle cx="6.5" cy="9" r="10.5" fill="url(#sgCoral)" />
              <circle cx="-6.5" cy="9" r="10.5" fill="url(#sgCoral)" />
              <circle cx="-10.5" cy="-3.4" r="10.5" fill="url(#sgCoral)" />
              <circle cx="0" cy="0" r="5" fill="#B84B39" />
              <line x1="0" y1="0" x2="10" y2="-11" stroke="#FFFDF7" stroke-width="1.8" stroke-linecap="round" />
              <circle cx="11" cy="-12" r="3" fill="#F3C65B" />
            </g>
          </svg>
        </div>
      `;
    }

    // Variant 5: Moonlit Coastal Palm & Pearl Garland
    return `
      <div class="sum-divider" data-summer-node="1" data-sum-anim="1" data-sum-reveal="1" aria-hidden="true">
        <svg viewBox="0 0 960 84">
          <path d="M54,42 C210,50 320,28 424,42" fill="none" stroke="url(#sgGold)" stroke-width="1.25" opacity="0.76" />
          <path d="M906,42 C750,50 640,28 536,42" fill="none" stroke="url(#sgGold)" stroke-width="1.25" opacity="0.76" />
          <path d="M446,42 C412,26 372,26 336,40 C372,38 408,42 442,48 Z" fill="url(#sgPalmDark)" opacity="0.9" />
          <path d="M514,42 C548,26 588,26 624,40 C588,38 552,42 518,48 Z" fill="url(#sgPalmDark)" opacity="0.9" />
          <g class="sum-div-bio">
            <circle cx="386" cy="39" r="6.5" fill="url(#sgGlowBio)" />
            <circle cx="574" cy="39" r="6.5" fill="url(#sgGlowBio)" />
          </g>
          <circle cx="386" cy="39" r="2.8" fill="#7ADBD0" />
          <circle cx="574" cy="39" r="2.8" fill="#7ADBD0" />
          <circle cx="310" cy="43" r="2.4" fill="#F5D991" />
          <circle cx="650" cy="43" r="2.4" fill="#F5D991" />
          <!-- Crescent Moon & Mother-of-Pearl Centerpiece -->
          <g transform="translate(480,42)">
            <circle cx="0" cy="0" r="22" fill="url(#sgGlowMoon)" class="sum-div-moon" opacity="0.65" />
            <path d="M6,-16 A16,16 0 1,0 6,16 A12,12 0 1,1 6,-16 Z" fill="url(#sgGold)" />
            <circle cx="6" cy="0" r="5.4" fill="url(#sgPearl)" stroke="#F3C65B" stroke-width="0.85" />
            <path d="M-26,0 L-24,-4.5 L-22,0 L-17.5,2 L-22,4 L-24,8.5 L-26,4 L-30.5,2 Z" fill="#F5D991" opacity="0.9" />
            <path d="M24,-6 L25.5,-9.5 L27,-6 L30.5,-4.5 L27,-3 L25.5,0.5 L24,-3 L20.5,-4.5 Z" fill="#7ADBD0" opacity="0.92" />
          </g>
        </svg>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     7. Contact "Letters from Paradise" Miniature Message-in-a-Bottle SVG
     ------------------------------------------------------------------------ */
  function createMessageBottleSvg() {
    return `
      <svg class="sum-contact-bottle" data-summer-node="1" viewBox="0 0 68 68" aria-hidden="true">
        <g transform="rotate(-18 34 34)">
          <rect x="28" y="8" width="12" height="8" rx="2" fill="#B68B5E" />
          <path d="M29,16 L39,16 L40,23 C46,26 48,32 48,39 L48,52 C48,56 44,59 40,59 L28,59 C24,59 20,56 20,52 L20,39 C20,32 22,26 28,23 Z" fill="url(#sgSeaGlass)" fill-opacity="0.46" stroke="#7ADBD0" stroke-width="1.5" />
          <rect x="27" y="31" width="14" height="21" rx="2.5" fill="#FAF5E8" stroke="#D7B98D" stroke-width="0.9" />
          <line x1="27" y1="41" x2="41" y2="41" stroke="#EF947D" stroke-width="2.2" />
          <circle cx="34" cy="41" r="2.4" fill="#C8634B" />
          <circle cx="26" cy="25" r="2.2" fill="#FFFDF8" opacity="0.75" />
        </g>
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     8. Footer — "The Tropical Endless Horizon" (4 Coconut Palms, Cottage, Ocean, Lighthouse)
     ------------------------------------------------------------------------ */
  function createFooterHorizonHtml(copy) {
    return `
      <section class="sum-footer-horizon" data-summer-node="1" data-sum-anim="1" aria-label="Tropical coastal miniature horizon">
        <div class="sum-footer-wish-wrap">
          <p class="sum-footer-script" id="sum-footer-script">${copy.footerScript}</p>
          <p class="sum-footer-wish" id="sum-footer-wish">${copy.footerWish}</p>
        </div>
        <div class="sum-footer-scene">
          <svg viewBox="0 0 1440 265" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <!-- Daylight Warm Sun + Seabirds · Night Glow Crescent Moon + Stars -->
            <g class="sum-day-only">
              <circle cx="1060" cy="56" r="52" fill="url(#sgGlowSun)" />
              <circle cx="1060" cy="56" r="20" fill="#FFF4C8" />
              <g stroke="#167E98" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.58">
                <path d="M510,50 Q516,44 522,50 Q528,44 534,50" />
                <path d="M558,64 Q563,59 568,64 Q573,59 578,64" />
                <path d="M890,44 Q896,38 902,44 Q908,38 914,44" />
              </g>
            </g>
            <g class="sum-night-only">
              <circle cx="1060" cy="54" r="48" fill="url(#sgGlowMoon)" class="sum-div-moon" />
              <path d="M1065,36 A18,18 0 1,0 1065,72 A13,13 0 1,1 1065,36 Z" fill="#FFF9E6" />
              <g fill="#FFF9E6" opacity="0.76">
                <circle cx="420" cy="36" r="1.5" /><circle cx="580" cy="24" r="1.9" />
                <circle cx="760" cy="44" r="1.4" /><circle cx="910" cy="28" r="1.7" />
                <circle cx="1220" cy="34" r="1.6" /><circle cx="1340" cy="56" r="1.3" />
              </g>
            </g>

            <!-- Distant Tropical Island Hills -->
            <path class="sum-day-only" d="M0,174 Q220,122 480,166 Q760,138 1060,168 Q1280,138 1440,166 L1440,265 L0,265 Z" fill="#A7C67B" opacity="0.42" />
            <path class="sum-night-only" d="M0,174 Q220,122 480,166 Q760,138 1060,168 Q1280,138 1440,166 L1440,265 L0,265 Z" fill="#143F39" opacity="0.68" />

            <!-- Layered Crystal Turquoise / Midnight Ocean Waters -->
            <path class="sum-wave-back sum-day-only" d="M-40,164 C240,146 520,178 840,160 C1120,144 1320,170 1490,156 L1490,268 L-40,268 Z" fill="url(#sgOceanDay)" />
            <path class="sum-wave-back sum-night-only" d="M-40,164 C240,146 520,178 840,160 C1120,144 1320,170 1490,156 L1490,268 L-40,268 Z" fill="url(#sgOceanNight)" />

            <!-- Sunlit / Moonlit Water Shimmer Reflections -->
            <g class="sum-day-only" opacity="0.48">
              <ellipse cx="1060" cy="184" rx="52" ry="3.5" fill="#FFFDF7" />
              <ellipse cx="1060" cy="196" rx="36" ry="2.6" fill="#FFF4C8" />
            </g>
            <g class="sum-night-only sum-div-moon">
              <ellipse cx="1060" cy="184" rx="50" ry="4.5" fill="#DCEAF0" opacity="0.34" />
              <ellipse cx="1060" cy="198" rx="36" ry="3.2" fill="#DCEAF0" opacity="0.28" />
              <ellipse cx="1060" cy="212" rx="24" ry="2.6" fill="#7ADBD0" opacity="0.38" />
            </g>

            <!-- Miniature Sailboat Floating -->
            <g transform="translate(805, 132)">
              <g class="sum-footer-boat">
                <path d="M0,32 L44,32 L37,40 L7,40 Z" fill="#FAF5E8" stroke="#B68B5E" stroke-width="1.1" />
                <path d="M21,2 L21,31 L5,31 Z" fill="#FFFDF8" />
                <path d="M23,7 L23,31 L40,31 Z" fill="#EF947D" />
              </g>
            </g>

            <!-- Mid Shallow Turquoise Wave & Rolling Foam -->
            <path class="sum-wave-mid sum-day-only" d="M-40,196 C260,214 580,176 900,200 C1160,216 1340,184 1490,198 L1490,268 L-40,268 Z" fill="#40BFC1" opacity="0.72" />
            <path class="sum-wave-mid sum-night-only" d="M-40,196 C260,214 580,176 900,200 C1160,216 1340,184 1490,198 L1490,268 L-40,268 Z" fill="#0E2E44" opacity="0.84" />
            <path class="sum-wave-foam sum-day-only" d="M360,214 C540,196 760,226 980,206 C1120,196 1240,214 1340,208" fill="none" stroke="#FFFDF7" stroke-width="3" stroke-linecap="round" opacity="0.86" />
            <path class="sum-wave-foam sum-night-only" d="M360,214 C540,196 760,226 980,206 C1120,196 1240,214 1340,208" fill="none" stroke="#7ADBD0" stroke-width="2.4" stroke-linecap="round" opacity="0.68" />

            <!-- Left Tropical Bluff: 2 Curved Coconut Palms, Clay Cottage, Hibiscus Garden, Sandy Beach & Dock -->
            <path d="M-10,188 Q170,158 345,202 Q440,224 540,268 L-10,268 Z" fill="#24543C" />
            <path d="M245,212 Q355,206 490,268 L210,268 Z" fill="url(#sgSand)" />
            <!-- Wooden Dock -->
            <g transform="translate(378, 210)">
              <rect x="0" y="0" width="80" height="6.5" rx="2" fill="#8B5E3C" />
              <rect x="10" y="6" width="5" height="24" fill="#6B4428" />
              <rect x="38" y="6" width="5" height="26" fill="#6B4428" />
              <rect x="66" y="6" width="5" height="24" fill="#6B4428" />
            </g>
            <!-- Tall Curved Coconut Palm #1 (Left of Cottage) -->
            <g transform="translate(32, 30)">
              <path d="M38,162 C44,124 52,92 68,52 L76,55 C62,94 55,126 50,162 Z" fill="url(#sgTrunk)" />
              <g class="sum-palm-crown">
                <path d="M71,52 C44,24 14,24 -4,44 C20,38 42,40 66,56 Z" fill="url(#sgPalmDark)" />
                <path d="M72,50 C96,18 128,18 148,40 C122,34 98,38 74,56 Z" fill="url(#sgPalmLight)" />
                <path d="M70,50 C60,18 76,0 100,-4 C88,16 80,32 74,52 Z" fill="url(#sgPalmLight)" />
                <path d="M70,54 C46,56 26,72 14,92 C36,76 54,66 72,58 Z" fill="#62994D" />
                <path d="M74,54 C96,60 116,78 124,102 C106,82 90,68 72,58 Z" fill="#24543C" />
                <circle cx="68" cy="59" r="5" fill="#7D4C29" /><circle cx="76" cy="60" r="4.6" fill="#925C34" />
              </g>
            </g>
            <!-- Curved Coconut Palm #2 (Right of Cottage, leaning toward sea) -->
            <g transform="translate(216, 56)">
              <path d="M20,148 C34,114 48,84 68,52 L75,55 C58,86 45,116 32,148 Z" fill="url(#sgTrunk)" />
              <g class="sum-palm-crown sum-palm-crown--alt">
                <path d="M70,52 C46,28 20,28 4,46 C26,42 46,44 66,56 Z" fill="url(#sgPalmDark)" />
                <path d="M72,50 C96,24 126,28 142,50 C118,44 96,46 74,56 Z" fill="url(#sgPalmLight)" />
                <path d="M70,50 C68,20 84,6 106,8 C92,22 82,36 74,52 Z" fill="url(#sgPalmLight)" />
                <path d="M74,54 C94,64 110,82 114,104 C100,84 88,70 72,58 Z" fill="#24543C" />
              </g>
            </g>
            <!-- Miniature Terracotta Beach Cottage -->
            <g transform="translate(136, 118)">
              <rect x="0" y="28" width="76" height="48" rx="4" fill="#FAF5E8" stroke="#B68B5E" stroke-width="1.3" />
              <path d="M-10,32 L38,2 L86,32 Z" fill="#D97A5C" stroke="#9C4F38" stroke-width="1.3" />
              <rect x="52" y="8" width="10" height="18" rx="1.5" fill="#C96F58" />
              <rect x="29" y="45" width="18" height="31" rx="9" fill="#8B5E3C" />
              <circle cx="15" cy="48" r="7" fill="#F5D991" />
              <circle cx="61" cy="48" r="7" fill="#F5D991" />
              <circle cx="15" cy="48" r="15" fill="url(#sgGlowSun)" class="sum-night-only" />
              <circle cx="61" cy="48" r="15" fill="url(#sgGlowSun)" class="sum-night-only" />
            </g>
            <!-- Cottage Hibiscus & Bougainvillea Garden + Beach Shells -->
            <circle cx="116" cy="184" r="16" fill="#24543C" /><circle cx="132" cy="192" r="12" fill="#62994D" />
            <circle cx="228" cy="188" r="15" fill="#62994D" />
            <circle cx="112" cy="180" r="4" fill="#EF947D" /><circle cx="126" cy="186" r="3.8" fill="#D9799C" />
            <circle cx="232" cy="184" r="4" fill="#FFFDF7" /><circle cx="244" cy="192" r="3.6" fill="#F3C65B" />
            <g transform="translate(310, 240) rotate(-12)">
              <path d="M0,-8 L2.2,-2.6 L8,-2.4 L3.4,1.2 L5,7 L0,3.5 L-5,7 L-3.4,1.2 L-8,-2.4 L-2.2,-2.6 Z" fill="url(#sgCoral)" />
            </g>

            <!-- Right Rocky Headland, 2 Curved Coconut Palms & Miniature Clay Lighthouse -->
            <path d="M1140,268 Q1245,178 1450,166 L1450,268 Z" fill="#1F4A36" />
            <path d="M1178,268 Q1275,198 1450,190 L1450,268 Z" fill="#2E6449" />
            <!-- Coconut Palm #3 & #4 on Right Headland -->
            <g transform="translate(1312, 46)">
              <path d="M62,148 C54,114 44,86 30,52 L22,55 C36,88 45,116 52,148 Z" fill="url(#sgTrunk)" />
              <g class="sum-palm-crown sum-palm-crown--alt">
                <path d="M26,52 C4,28 -22,30 -36,50 C-14,44 6,46 24,56 Z" fill="url(#sgPalmLight)" />
                <path d="M28,50 C52,24 80,26 96,46 C72,40 50,44 30,56 Z" fill="url(#sgPalmDark)" />
                <path d="M26,50 C24,20 10,6 -12,8 C2,22 14,36 22,52 Z" fill="url(#sgPalmLight)" />
                <path d="M24,54 C4,64 -10,82 -14,104 C0,84 12,70 26,58 Z" fill="#24543C" />
              </g>
            </g>
            <g transform="translate(1372, 84) scale(0.76)">
              <path d="M52,130 C44,100 36,76 26,48 L19,51 C29,78 37,102 44,130 Z" fill="url(#sgTrunk)" />
              <g class="sum-palm-crown">
                <path d="M22,48 C2,26 -20,28 -34,46 C-12,42 4,44 20,52 Z" fill="url(#sgPalmDark)" />
                <path d="M24,46 C46,24 72,26 86,44 C64,40 44,42 26,52 Z" fill="url(#sgPalmLight)" />
                <path d="M22,46 C20,18 8,6 -12,8 C2,20 12,34 19,48 Z" fill="#62994D" />
              </g>
            </g>
            <!-- Miniature Clay Lighthouse -->
            <g transform="translate(1236, 92)">
              <polygon class="sum-night-only sum-lighthouse-beam" points="14,16 -260,-28 -260,60" fill="url(#sgBeacon)" />
              <path d="M4,98 L10,22 L28,22 L34,98 Z" fill="#FAF5E8" stroke="#9C4F38" stroke-width="1.2" />
              <path d="M8,44 L30,44 L31.5,58 L6.5,58 Z" fill="#C96F58" />
              <path d="M5.5,74 L32.5,74 L33.5,86 L4.5,86 Z" fill="#C96F58" />
              <rect x="10" y="11" width="18" height="11" rx="2" fill="#F5D991" />
              <path d="M7,12 L19,0 L31,12 Z" fill="#167E98" />
              <circle cx="19" cy="16" r="18" fill="url(#sgGlowSun)" class="sum-night-only" />
            </g>

            <!-- Bioluminescent Shoreline Accents (Night Glow) -->
            <g class="sum-night-only sum-div-bio">
              <circle cx="480" cy="228" r="2.8" fill="#7ADBD0" />
              <circle cx="620" cy="236" r="2.4" fill="#D9FFF9" />
              <circle cx="790" cy="224" r="3" fill="#7ADBD0" />
              <circle cx="1020" cy="234" r="2.6" fill="#7ADBD0" />
              <circle cx="1135" cy="226" r="2.4" fill="#D9FFF9" />
            </g>
          </svg>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     9. Pre-Baked Offscreen Sprites for Shared Ambient Canvas (0 Per-Frame Blur)
     ------------------------------------------------------------------------ */
  function buildSummerSprites() {
    function makeSprite(size, drawFn) {
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      const g = c.getContext('2d');
      if (g) drawFn(g, size);
      return c;
    }

    const pollen = makeSprite(24, (g, s) => {
      const r = s / 2;
      const grad = g.createRadialGradient(r, r, 1, r, r, r);
      grad.addColorStop(0, 'rgba(255, 250, 224, 0.96)');
      grad.addColorStop(0.45, 'rgba(243, 198, 91, 0.54)');
      grad.addColorStop(1, 'rgba(243, 198, 91, 0)');
      g.fillStyle = grad;
      g.beginPath();
      g.arc(r, r, r, 0, Math.PI * 2);
      g.fill();
    });

    const butterflyWarm = makeSprite(36, (g, s) => {
      const cx = s / 2;
      const cy = s / 2;
      g.fillStyle = 'rgba(239, 148, 125, 0.94)';
      g.beginPath();
      g.ellipse(cx - 6, cy - 3, 7, 5, -0.35, 0, Math.PI * 2);
      g.ellipse(cx + 6, cy - 3, 7, 5, 0.35, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(255, 248, 233, 0.92)';
      g.beginPath();
      g.ellipse(cx - 5, cy + 4, 5, 3.8, 0.3, 0, Math.PI * 2);
      g.ellipse(cx + 5, cy + 4, 5, 3.8, -0.3, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#24543C';
      g.fillRect(cx - 1, cy - 5, 2, 10);
    });

    const butterflySea = makeSprite(36, (g, s) => {
      const cx = s / 2;
      const cy = s / 2;
      g.fillStyle = 'rgba(64, 191, 193, 0.94)';
      g.beginPath();
      g.ellipse(cx - 6, cy - 3, 7, 5, -0.35, 0, Math.PI * 2);
      g.ellipse(cx + 6, cy - 3, 7, 5, 0.35, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(249, 243, 230, 0.92)';
      g.beginPath();
      g.ellipse(cx - 5, cy + 4, 5, 3.8, 0.3, 0, Math.PI * 2);
      g.ellipse(cx + 5, cy + 4, 5, 3.8, -0.3, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#102E45';
      g.fillRect(cx - 1, cy - 5, 2, 10);
    });

    const firefly = makeSprite(28, (g, s) => {
      const r = s / 2;
      const grad = g.createRadialGradient(r, r, 1, r, r, r);
      grad.addColorStop(0, 'rgba(255, 252, 224, 1)');
      grad.addColorStop(0.32, 'rgba(245, 217, 145, 0.8)');
      grad.addColorStop(1, 'rgba(245, 217, 145, 0)');
      g.fillStyle = grad;
      g.beginPath();
      g.arc(r, r, r, 0, Math.PI * 2);
      g.fill();
    });

    const biolum = makeSprite(28, (g, s) => {
      const r = s / 2;
      const grad = g.createRadialGradient(r, r, 1, r, r, r);
      grad.addColorStop(0, 'rgba(225, 255, 250, 0.98)');
      grad.addColorStop(0.35, 'rgba(122, 219, 208, 0.74)');
      grad.addColorStop(1, 'rgba(122, 219, 208, 0)');
      g.fillStyle = grad;
      g.beginPath();
      g.arc(r, r, r, 0, Math.PI * 2);
      g.fill();
    });

    return { pollen, butterflyWarm, butterflySea, firefly, biolum };
  }

  /* ------------------------------------------------------------------------
     10. Isolated Seasonal Engine (window.PeachySummer)
     ------------------------------------------------------------------------ */
  const PeachySummer = {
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
      return SUMMER_COPY[this.getLang()] || SUMMER_COPY.en;
    },

    setQuality(tier) {
      this.quality = tier;
      root.setAttribute('data-sum-quality', tier);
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
      root.setAttribute('data-sum-effects', cfg.effectsEnabled ? '1' : '0');

      const copy = this.getCopy();

      // 1. Inject shared SVG defs once
      document.body.insertAdjacentHTML('afterbegin', createSummerSharedDefsSvg());

      // 2. Header tropical accents
      const brandMark = document.querySelector('.brand-mark');
      if (brandMark) brandMark.insertAdjacentHTML('beforeend', createBrandSprigSvg());
      const pillNav = document.querySelector('.pill-nav');
      if (pillNav) pillNav.insertAdjacentHTML('beforeend', createNavGarlandSvg());

      // 3. Hero — Turquoise Lagoon Horizon + Tall Curved Coconut Palms + Lush Tropical Flora
      const heroStage = document.querySelector('.hero-stage');
      if (heroStage) {
        heroStage.insertAdjacentHTML('beforeend', createHeroHorizonSvg());
        heroStage.insertAdjacentHTML('beforeend', createTallPalmSvg('sum-hero-palm sum-hero-palm--left', 'left'));
        heroStage.insertAdjacentHTML('beforeend', createTallPalmSvg('sum-hero-palm sum-hero-palm--right', 'right'));
        heroStage.insertAdjacentHTML('beforeend', createTropicalClusterSvg('sum-hero-botanical sum-hero-botanical--left', 'left', 'beach'));
        heroStage.insertAdjacentHTML('beforeend', createTropicalClusterSvg('sum-hero-botanical sum-hero-botanical--right', 'right', 'beach'));
      }

      // 4. Hero Seasonal Script Ribbon
      const heroContent = document.querySelector('.hero-content');
      if (heroContent) {
        const ribbon = document.createElement('span');
        ribbon.className = 'sum-hero-ribbon';
        ribbon.id = 'sum-hero-ribbon';
        ribbon.setAttribute('data-summer-node', '1');
        ribbon.textContent = copy.heroRibbon;
        heroContent.insertBefore(ribbon, heroContent.firstChild);
      }

      // 5. Interactive Breeze / Firefly Burst Pill in Hero Bottom Bar
      const heroBottom = document.querySelector('.hero-bottom-bar');
      if (heroBottom && cfg.effectsEnabled && cfg.snowfallEnabled && this.quality !== 'static') {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sum-breeze-btn mono';
        btn.id = 'sum-breeze-btn';
        btn.setAttribute('data-summer-node', '1');
        btn.innerHTML = `<span aria-hidden="true">✦</span><span id="sum-breeze-label">${copy.breezeBtnNight}</span>`;
        btn.addEventListener('click', () => {
          if (typeof this.burstFn === 'function') this.burstFn();
        });
        heroBottom.appendChild(btn);
      }

      // 6. Section Environmental Framing (Botanical Corners + PRIORITY #custom Tropical Beach Paradise!)
      const manifestoSec = document.getElementById('manifesto');
      if (manifestoSec) {
        manifestoSec.insertAdjacentHTML('beforeend', createTropicalClusterSvg('sum-env-corner sum-env-corner--bl', 'left', 'floral'));
        manifestoSec.insertAdjacentHTML('beforeend', createTropicalClusterSvg('sum-env-corner sum-env-corner--br', 'right', 'beach'));
      }

      const creationsSec = document.getElementById('creations');
      if (creationsSec) {
        creationsSec.insertAdjacentHTML('beforeend', createTropicalClusterSvg('sum-env-corner sum-env-corner--bl', 'left', 'beach'));
      }

      const craftSec = document.getElementById('craft');
      if (craftSec) {
        craftSec.insertAdjacentHTML('beforeend', createTropicalClusterSvg('sum-env-corner sum-env-corner--br', 'right', 'floral'));
      }

      const customSec = document.getElementById('custom');
      if (customSec) {
        customSec.insertAdjacentHTML('afterbegin', createCustomParadiseEnvHtml());
      }

      const storySec = document.getElementById('story');
      if (storySec) {
        storySec.insertAdjacentHTML('beforeend', createTropicalClusterSvg('sum-env-corner sum-env-corner--br', 'right', 'bougain'));
      }

      const studioSec = document.getElementById('studio');
      if (studioSec) {
        studioSec.insertAdjacentHTML('beforeend', createTropicalClusterSvg('sum-env-corner sum-env-corner--bl', 'left', 'bougain'));
      }

      // 7. 5 Upgraded Luxury Tropical & Ocean Dividers
      const dividerTargets = [
        { sel: '#creations', variant: 'palm-plumeria' },
        { sel: '#craft', variant: 'ocean-wave-jewels' },
        { sel: '#custom', variant: 'tropical-island' },
        { sel: '#story', variant: 'floral-crown' },
        { sel: '#contact', variant: 'moonlit-coastal' },
      ];
      dividerTargets.forEach(({ sel, variant }) => {
        const el = document.querySelector(sel);
        if (el && el.parentNode) {
          el.insertAdjacentHTML('beforebegin', createDividerHtml(variant));
        }
      });

      // 8. Creations keepsake tag & Contact "Letters from Paradise" stamp + bottle
      const creationsInfo = document.querySelector('#creations .gallery-info-col');
      if (creationsInfo) {
        const tag = document.createElement('span');
        tag.className = 'sum-keepsake-tag mono';
        tag.id = 'sum-keepsake-tag';
        tag.setAttribute('data-summer-node', '1');
        tag.textContent = copy.keepsakeTag;
        creationsInfo.insertBefore(tag, creationsInfo.firstChild);
      }

      const contactShell = document.querySelector('#contact .contact-shell');
      if (contactShell) {
        contactShell.insertAdjacentHTML('beforeend', createMessageBottleSvg());
      }
      const contactInfo = document.querySelector('#contact .contact-info-col');
      if (contactInfo) {
        const stamp = document.createElement('span');
        stamp.className = 'sum-contact-stamp mono';
        stamp.id = 'sum-contact-stamp';
        stamp.setAttribute('data-summer-node', '1');
        stamp.textContent = copy.contactStamp;
        contactInfo.insertBefore(stamp, contactInfo.firstChild);
      }

      // 9. Footer "The Tropical Endless Horizon" panoramic landscape
      const siteFooter = document.querySelector('.site-footer');
      if (siteFooter && siteFooter.parentNode) {
        siteFooter.insertAdjacentHTML('beforebegin', createFooterHorizonHtml(copy));
      }

      // 10. Private Preview Banner (Admin Theme Preview Only)
      if (cfg.isPreview && !window.PeachyContentStudio?.isPreviewMode?.()) {
        const banner = document.createElement('div');
        banner.className = 'sum-preview-banner';
        banner.setAttribute('data-summer-node', '1');
        banner.innerHTML = `
          <span class="sum-preview-tag mono" id="sum-prev-tag">${copy.previewTag}</span>
          <span class="sum-preview-text" id="sum-prev-text">${copy.previewText}</span>
          <button type="button" class="sum-preview-exit mono" id="sum-prev-exit">${copy.previewExit}</button>
        `;
        document.body.appendChild(banner);
        const exitBtn = banner.querySelector('#sum-prev-exit');
        if (exitBtn) {
          exitBtn.addEventListener('click', () => {
            window.location.href = window.location.pathname;
          });
        }
      }

      // 11. Start single shared ambient canvas, visibility gating, copy sync & micro-interactions
      if (cfg.effectsEnabled && cfg.snowfallEnabled && this.quality !== 'static') {
        this.startAmbientCanvas();
      }
      this.setupVisibilityGating();
      this.applySummerCopy();
      this.bindMicroInteractions();
    },

    startAmbientCanvas() {
      const canvas = document.createElement('canvas');
      canvas.id = 'summer-ambient-canvas';
      canvas.setAttribute('data-summer-node', '1');
      canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(canvas);

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const sprites = buildSummerSprites();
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

      const MAX_POOL = 30;
      const pool = new Array(MAX_POOL);
      const resetParticle = (p, randomY) => {
        p.x = Math.random() * width;
        p.y = randomY ? Math.random() * height : height + 16 + Math.random() * 40;
        p.vx = (Math.random() - 0.5) * 20;
        p.vy = -(9 + Math.random() * 17);
        p.phase = Math.random() * Math.PI * 2;
        p.freq = 0.9 + Math.random() * 1.3;
        p.amp = 10 + Math.random() * 15;
        p.size = 11 + Math.random() * 12;
        p.alpha = 0.45 + Math.random() * 0.45;
        p.kind = Math.random() < 0.25 ? 1 : (Math.random() < 0.55 ? 2 : 0);
        p.burst = 0;
      };
      for (let i = 0; i < MAX_POOL; i++) {
        pool[i] = {};
        resetParticle(pool[i], true);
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

      let breezeBoost = 0;
      this.burstFn = () => {
        breezeBoost = 1.6;
        const count = Math.min(12, MAX_POOL);
        for (let i = 0; i < count; i++) {
          const p = pool[i];
          p.x = width * (0.2 + Math.random() * 0.6);
          p.y = height * (0.55 + Math.random() * 0.35);
          p.vx = (Math.random() - 0.5) * 62;
          p.vy = -(34 + Math.random() * 42);
          p.burst = 1.0;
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
        if (breezeBoost > 0) breezeBoost = Math.max(0, breezeBoost - dt * 0.65);

        ctx.clearRect(0, 0, width, height);
        const isNight = root.getAttribute('data-theme') !== 'day';
        const activeCount = getActiveCount();

        for (let i = 0; i < activeCount; i++) {
          const p = pool[i];
          if (p.burst > 0) {
            p.burst = Math.max(0, p.burst - dt * 0.45);
            p.vx *= 0.985;
            p.vy *= 0.985;
          }
          const sway = Math.cos(simTime * p.freq + p.phase) * p.amp * dt;
          p.x += p.vx * dt + sway + breezeBoost * 12 * dt;
          p.y += p.vy * dt;

          if (p.y < -28) {
            resetParticle(p, false);
          } else if (p.x < -28) {
            p.x = width + 20;
          } else if (p.x > width + 28) {
            p.x = -20;
          }

          const twinkle = 0.55 + 0.45 * Math.sin(simTime * (p.freq * 1.6) + p.phase);
          if (isNight) {
            const sp = p.kind === 1 ? sprites.biolum : sprites.firefly;
            const sz = p.size * (0.85 + twinkle * 0.3);
            ctx.globalAlpha = p.alpha * twinkle * 0.88;
            ctx.drawImage(sp, p.x - sz * 0.5, p.y - sz * 0.5, sz, sz);
          } else {
            if (p.kind === 1) {
              const sp = i % 2 === 0 ? sprites.butterflyWarm : sprites.butterflySea;
              const wing = 0.58 + 0.42 * Math.abs(Math.sin(simTime * 5.2 + p.phase));
              const w = p.size * 1.45 * wing;
              const h = p.size * 1.45;
              ctx.globalAlpha = p.alpha * 0.78;
              ctx.drawImage(sp, p.x - w * 0.5, p.y - h * 0.5, w, h);
            } else {
              const sz = p.size * 0.75;
              ctx.globalAlpha = p.alpha * twinkle * 0.56;
              ctx.drawImage(sprites.pollen, p.x - sz * 0.5, p.y - sz * 0.5, sz, sz);
            }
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
      const targets = document.querySelectorAll('[data-sum-anim="1"]');
      const revealTargets = document.querySelectorAll('[data-sum-reveal="1"]');
      if (prefersReducedMotion || this.quality === 'static' || !('IntersectionObserver' in window)) {
        revealTargets.forEach((el) => el.classList.add('is-revealed'));
      }
      if (!('IntersectionObserver' in window) || !targets.length) return;

      this.animObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            entry.target.classList.toggle('is-offscreen', !entry.isIntersecting);
            if (entry.isIntersecting && entry.target.hasAttribute('data-sum-reveal')) {
              entry.target.classList.add('is-revealed');
            }
          });
        },
        { rootMargin: '110px 0px' }
      );
      targets.forEach((el) => this.animObserver.observe(el));
    },

    applySummerCopy(opts = {}) {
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
          setTxt('#sum-hero-ribbon', copy.heroRibbon);
        }
        setHtml('.hero-title', copy.heroTitleHtml);
        setTxt('.hero-subtitle', copy.heroSubtitle);
        setTxt('.hero-cta-row a.btn-primary span:first-child', copy.heroCta);
        setTxt('#hero-light-label', isNight ? copy.heroLightToDay : copy.heroLightToNight);
        setTxt('#hero-mode-caption', isNight ? copy.heroCaptionNight : copy.heroCaptionDay);
      }

      setTxt('#sum-breeze-label', isNight ? copy.breezeBtnNight : copy.breezeBtnDay);
      setTxt('#sum-keepsake-tag', copy.keepsakeTag);
      setTxt('#sum-contact-stamp', copy.contactStamp);
      setTxt('#sum-footer-script', copy.footerScript);
      setTxt('#sum-footer-wish', copy.footerWish);
      setTxt('#sum-prev-tag', copy.previewTag);
      setTxt('#sum-prev-text', copy.previewText);
      setTxt('#sum-prev-exit', copy.previewExit);
    },

    bindMicroInteractions() {
      const nameInput = document.getElementById('custom-name-input');
      const plaqueMock = document.getElementById('plaque-arch-mock');
      if (nameInput && plaqueMock) {
        let timer = null;
        const onInput = () => {
          plaqueMock.classList.add('is-sum-shimmer');
          clearTimeout(timer);
          timer = setTimeout(() => plaqueMock.classList.remove('is-sum-shimmer'), 420);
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
            this.applySummerCopy({ lightingOnly });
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
      document.querySelectorAll('[data-summer-node="1"]').forEach((el) => el.remove());
      root.removeAttribute('data-sum-effects');
      root.removeAttribute('data-sum-quality');
      this.burstFn = null;
      this.mounted = false;
      this.config = null;
    },
  };

  window.PeachySummer = PeachySummer;

  if (window.__PEACHY_SEASON__ && window.__PEACHY_SEASON__.activeTheme === 'summer') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => PeachySummer.mount(window.__PEACHY_SEASON__), { once: true });
    } else {
      PeachySummer.mount(window.__PEACHY_SEASON__);
    }
  }
})();
