/* ==========================================================================
   PEACHY BY GIANG — CONTENT STUDIO ENGINE V3.1 (content-studio.js)
   - Shared Global + Seasonal Overrides + VI/EN 3-State Resolver
   - Unicode Grapheme Counter & Validation Policy
   - Safe Text-Segment Emphasis Renderer (Zero Raw HTML / XSS-Proof)
   - Width-Based Seamless Marquee Engine (ResizeObserver + Offscreen/Tab Pause + A11y)
   - CSS-First Adaptive Length-Tier Classifier
   - Same-Origin Isolated Live Preview Bridge (?content_preview=1)
   ========================================================================== */

(() => {
  const LIMITS = {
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
      speeds: { slow: 25, normal: 40, fast: 60 },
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

  /* Verified authentic original copy from repository source (i18n.js, christmas.js, tet.js) */
  const BUNDLED_BASELINES = {
    default: {
      en: {
        hero: {
          seasonalScript: { value: '', hidden: true },
          eyebrow: { value: '100% HAND-SCULPTED IN VIETNAM · SHIPS WORLDWIDE', hidden: false },
          headline: {
            value: 'When the world feels too loud,\nstep into a tiny glowing sanctuary.',
            emphasis: { text: 'glowing', occurrence: 1, style: 'italic-accent' },
          },
          description: {
            value: 'One-of-a-kind miniature clay dioramas with built-in warm lights—shaped millimeter by millimeter for your desk, bookshelf, or bedside.',
            hidden: false,
          },
          primaryCta: { value: 'Explore Available Pieces' },
          secondaryCta: { value: 'Switch to Daylight', dayValue: 'Flip the Lights On', nightValue: 'Switch to Daylight' },
          modeCaption: {
            value: 'VIEWING: GLOWING CLAY LANTERN SCENE (NIGHT GLOW)',
            dayValue: 'VIEWING: SUNLIT WOODLAND TEA ROOM (DAYLIGHT)',
            nightValue: 'VIEWING: GLOWING CLAY LANTERN SCENE (NIGHT GLOW)',
            hidden: false,
          },
        },
        philosophy: {
          sectionLabel: { value: 'THE PHILOSOPHY OF SLOW ART' },
          statement: {
            value: 'Every miniature tile, petal, and whisker is sculpted entirely by hand—never molded, never mass-produced. Flip one tiny switch at midnight, and your desk quietly becomes a fairytale.',
            emphasis: null,
          },
          supportingDesc: { value: '', hidden: true },
        },
        marquee: {
          enabled: true,
          speed: 'normal',
          items: [
            { id: 'mq_1', text: '100% HAND-SCULPTED CLAY', enabled: true },
            { id: 'mq_2', text: 'BUILT-IN WARM LED LIGHTS', enabled: true },
            { id: 'mq_3', text: 'ONE-OF-A-KIND (1 OF 1)', enabled: true },
            { id: 'mq_4', text: 'PROTECTIVE WORLDWIDE SHIPPING', enabled: true },
            { id: 'mq_5', text: 'CUSTOM GOLD NAME PLAQUES', enabled: true },
            { id: 'mq_6', text: 'MADE WITH LOVE IN VIETNAM', enabled: true },
          ],
        },
        creativeCorner: {
          sectionLabel: { value: 'MY TINY CREATIVE CORNER' },
          sectionTagline: { value: 'LITTLE THINGS, LOVELY FEELINGS', hidden: false },
          heading: {
            value: 'Where imagination takes shape.',
            emphasis: { text: 'shape.', occurrence: 1, style: 'italic-accent' },
          },
          brandQuote: { value: '“Little Things, Lovely Feelings.”', hidden: false },
          signature: { value: 'PEACHY BY GIANG · HANDCRAFTED IN VIETNAM', hidden: false },
          paragraphs: [
            { id: 'para_1', text: 'Peachy was born from a journey of finding myself, learning to slow down, reconnect with my inner world, and rediscover the joy of creating.', enabled: true },
            { id: 'para_2', text: 'Each little clay creation is handmade with love, patience, and imagination. Every piece carries a part of my journey, a little story, and a touch of my heart.', enabled: true },
            { id: 'para_3', text: 'Peachy is more than just handmade creations. It’s about embracing the little things, growing at my own pace, and sharing a bit of warmth with the world.', enabled: true },
          ],
        },
      },
      vi: {
        hero: {
          seasonalScript: { value: '', hidden: true },
          eyebrow: { value: '100% ĐIÊU KHẮC THỦ CÔNG TẠI VIỆT NAM · GIAO TOÀN CẦU', hidden: false },
          headline: {
            value: 'Khi thế giới ngoài kia quá ồn ào,\nhãy bước vào góc nhỏ phát sáng.',
            emphasis: { text: 'phát sáng.', occurrence: 1, style: 'italic-accent' },
          },
          description: {
            value: 'Mô hình đất sét thu nhỏ độc bản tích hợp đèn LED ánh vàng ấm — được nặn tỉ mỉ từng milimet cho bàn làm việc, kệ sách hay góc đầu giường của bạn.',
            hidden: false,
          },
          primaryCta: { value: 'Khám Phá Tác Phẩm' },
          secondaryCta: { value: 'Chuyển Sang Ban Ngày', dayValue: 'Bật Công Tắc Đèn', nightValue: 'Chuyển Sang Ban Ngày' },
          modeCaption: {
            value: 'ĐANG XEM: ĐÈN LỒNG ĐẤT SÉT PHÁT SÁNG (BAN ĐÊM)',
            dayValue: 'ĐANG XEM: PHÒNG TRÀ KHU RỪNG NẮNG SỚM (BAN NGÀY)',
            nightValue: 'ĐANG XEM: ĐÈN LỒNG ĐẤT SÉT PHÁT SÁNG (BAN ĐÊM)',
            hidden: false,
          },
        },
        philosophy: {
          sectionLabel: { value: 'TRIẾT LÝ NGHỆ THUẬT CHẬM' },
          statement: {
            value: 'Từng viên ngói, cánh hoa hay sợi râu nhỏ xíu đều được nặn hoàn toàn bằng tay — không khuôn đúc, không sản xuất hàng loạt. Chỉ cần gạt nhẹ công tắc lúc nửa đêm, bàn làm việc của bạn sẽ hóa thành một câu chuyện cổ tích.',
            emphasis: null,
          },
          supportingDesc: { value: '', hidden: true },
        },
        marquee: {
          enabled: true,
          speed: 'normal',
          items: [
            { id: 'mq_1', text: '100% ĐẤT SÉT NẶN THỦ CÔNG', enabled: true },
            { id: 'mq_2', text: 'ĐÈN LED ÁNH VÀNG TÍCH HỢP', enabled: true },
            { id: 'mq_3', text: 'ĐỘC BẢN DUY NHẤT (1 OF 1)', enabled: true },
            { id: 'mq_4', text: 'ĐÓNG GÓI CHỐNG SỐC GIAO TOÀN CẦU', enabled: true },
            { id: 'mq_5', text: 'KHẮC TÊN ÁNH VÀNG THEO YÊU CẦU', enabled: true },
            { id: 'mq_6', text: 'THỦ CÔNG TỪ VIỆT NAM', enabled: true },
          ],
        },
        creativeCorner: {
          sectionLabel: { value: 'GÓC SÁNG TẠO NHỎ CỦA TÔI' },
          sectionTagline: { value: 'NHỮNG ĐIỀU NHỎ BÉ, CẢM XÚC DỊU DÀNG', hidden: false },
          heading: {
            value: 'Nơi trí tưởng tượng thành hình hài.',
            emphasis: { text: 'hình hài.', occurrence: 1, style: 'italic-accent' },
          },
          brandQuote: { value: '“Những Điều Nhỏ Bé, Cảm Xúc Dịu Dàng.”', hidden: false },
          signature: { value: 'PEACHY BY GIANG · THỦ CÔNG TẠI VIỆT NAM', hidden: false },
          paragraphs: [
            { id: 'para_1', text: 'Peachy ra đời từ hành trình tìm lại chính mình — học cách sống chậm lại, kết nối với thế giới nội tâm và tìm lại niềm vui giản dị khi được tự tay sáng tạo.', enabled: true },
            { id: 'para_2', text: 'Mỗi tác phẩm đất sét nhỏ xinh đều được làm thủ công bằng tình yêu, sự kiên nhẫn và trí tưởng tượng. Mỗi món đồ đều mang theo một phần hành trình của mình, một câu chuyện nhỏ và một chút ấm áp từ trái tim.', enabled: true },
            { id: 'para_3', text: 'Peachy không chỉ là những món đồ thủ công. Đó là cách trân trọng những điều nhỏ bé, lớn lên theo nhịp điệu của riêng mình và sẻ chia chút dịu dàng đến với thế giới.', enabled: true },
          ],
        },
      },
    },

    christmas: {
      en: {
        hero: {
          seasonalScript: { value: 'The Enchanted Christmas Atelier', hidden: false },
          eyebrow: { value: 'CHRISTMAS ATELIER EDITION · HAND-SCULPTED IN VIETNAM · SHIPS WORLDWIDE', hidden: false },
          headline: {
            value: 'A little Christmas magic,\nhandcrafted with love.',
            emphasis: { text: 'Christmas', occurrence: 1, style: 'italic-accent' },
          },
          description: {
            value: 'Step into a cozy miniature winter atelier of hand-sculpted clay dioramas, glowing lanterns, and heartfelt keepsakes shaped millimeter by millimeter.',
            hidden: false,
          },
          primaryCta: { value: 'Explore Christmas Magic' },
          secondaryCta: { value: 'Daylight · Lights Off', dayValue: 'Christmas Lights On', nightValue: 'Daylight · Lights Off' },
          modeCaption: {
            value: 'VIEWING: GLOWING WINTER VILLAGE SANCTUARY (NIGHT GLOW)',
            dayValue: 'VIEWING: SNOW-LIT CHRISTMAS ATELIER (DAYLIGHT)',
            nightValue: 'VIEWING: GLOWING WINTER VILLAGE SANCTUARY (NIGHT GLOW)',
            hidden: false,
          },
        },
      },
      vi: {
        hero: {
          seasonalScript: { value: 'Xưởng Nghệ Thuật Giáng Sinh Thu Nhỏ', hidden: false },
          eyebrow: { value: 'PHIÊN BẢN GIÁNG SINH · NẶN TAY TẠI VIỆT NAM · GIAO TOÀN CẦU', hidden: false },
          headline: {
            value: 'Một chút phép màu\nGiáng sinh, nặn bằng tay.',
            emphasis: { text: 'phép màu', occurrence: 1, style: 'italic-accent' },
          },
          description: {
            value: 'Bước vào xưởng thủ công mùa đông thu nhỏ với những mô hình đất sét nặn tay, ánh đèn vàng ấm và những món quà mang trọn cảm xúc dịu dàng.',
            hidden: false,
          },
          primaryCta: { value: 'Khám Phá Phép Màu Giáng Sinh' },
          secondaryCta: { value: 'Tắt Đèn · Ban Ngày', dayValue: 'Bật Đèn Giáng Sinh', nightValue: 'Tắt Đèn · Ban Ngày' },
          modeCaption: {
            value: 'ĐANG XEM: NGÔI LÀNG ĐÈN LỒNG ĐÊM GIÁNG SINH (NIGHT GLOW)',
            dayValue: 'ĐANG XEM: XƯỞNG GIÁNG SINH BAN NGÀY (DAYLIGHT)',
            nightValue: 'ĐANG XEM: NGÔI LÀNG ĐÈN LỒNG ĐÊM GIÁNG SINH (NIGHT GLOW)',
            hidden: false,
          },
        },
      },
    },

    tet: {
      en: {
        hero: {
          seasonalScript: { value: 'A Little World Blooming with Spring', hidden: false },
          eyebrow: { value: 'VIETNAMESE LUNAR NEW YEAR · HAND-SCULPTED IN VIETNAM', hidden: false },
          headline: {
            value: 'A little Tết magic,\nhandcrafted with love.',
            emphasis: { text: 'Tết', occurrence: 1, style: 'italic-accent' },
          },
          description: {
            value: 'Step into a nostalgic miniature Vietnamese courtyard of glowing silk lanterns, golden mai blossoms, and clay keepsakes shaped by hand.',
            hidden: false,
          },
          primaryCta: { value: 'Explore Spring Creations' },
          secondaryCta: { value: 'Daylight · Sun', dayValue: 'Night Glow · Lanterns', nightValue: 'Daylight · Sun' },
          modeCaption: {
            value: 'VIEWING: TẾT LANTERN COURTYARD (NIGHT GLOW)',
            dayValue: 'VIEWING: SUNLIT MAI BLOSSOM ATELIER (DAYLIGHT)',
            nightValue: 'VIEWING: TẾT LANTERN COURTYARD (NIGHT GLOW)',
            hidden: false,
          },
        },
      },
      vi: {
        hero: {
          seasonalScript: { value: 'Một Mùa Xuân Trong Thế Giới Nhỏ', hidden: false },
          eyebrow: { value: 'PHIÊN BẢN TẾT VIỆT · NẶN THỦ CÔNG TẠI VIỆT NAM', hidden: false },
          headline: {
            value: 'Một mùa Tết an yên,\nnặn bằng cả yêu thương.',
            emphasis: { text: 'Tết', occurrence: 1, style: 'italic-accent' },
          },
          description: {
            value: 'Bước vào hiên nhà Việt thu nhỏ ngập sắc mai vàng, hoa đào, đèn lồng lụa ấm áp và những tiểu cảnh đất sét được nặn tỉ mỉ từng milimet.',
            hidden: false,
          },
          primaryCta: { value: 'Khám Phá Tác Phẩm Xuân' },
          secondaryCta: { value: 'Nắng Xuân · Ban Ngày', dayValue: 'Thắp Đèn Lồng · Đêm Giao Thừa', nightValue: 'Nắng Xuân · Ban Ngày' },
          modeCaption: {
            value: 'ĐANG XEM: HIÊN NHÀ ĐÈN LỒNG TẾT (NIGHT GLOW)',
            dayValue: 'ĐANG XEM: XƯỞNG HOA MAI NẮNG XUÂN (DAYLIGHT)',
            nightValue: 'ĐANG XEM: HIÊN NHÀ ĐÈN LỒNG TẾT (NIGHT GLOW)',
            hidden: false,
          },
        },
      },
    },
    summer: {
      en: {
        hero: {
          seasonalScript: { value: 'Where the Garden Meets the Sea.', hidden: false },
          eyebrow: { value: 'SUMMER DAYDREAM · HAND-SCULPTED IN VIETNAM', hidden: false },
          headline: {
            value: 'A little garden, an endless ocean,\na summer dream.',
            emphasis: { text: 'summer', occurrence: 1, style: 'italic-accent' },
          },
          description: {
            value: 'Follow the golden sunlight from a secret garden to the sea, where little handcrafted worlds hold the warmth and wonder of summer.',
            hidden: false,
          },
          primaryCta: { value: 'Explore Little Worlds' },
          secondaryCta: { value: 'Switch to Daylight', dayValue: 'Discover Night Glow', nightValue: 'Switch to Daylight' },
          modeCaption: {
            value: 'VIEWING: MOONLIT COASTAL COVE (NIGHT GLOW)',
            dayValue: 'VIEWING: SUNLIT GARDEN BY THE SEA (DAYLIGHT)',
            nightValue: 'VIEWING: MOONLIT COASTAL COVE (NIGHT GLOW)',
            hidden: false,
          },
        },
      },
      vi: {
        hero: {
          seasonalScript: { value: 'Nơi khu vườn gặp biển cả.', hidden: false },
          eyebrow: { value: 'GIẤC MƠ MÙA HẠ · THỦ CÔNG TẠI VIỆT NAM', hidden: false },
          headline: {
            value: 'Một khu vườn nhỏ, một biển trời,\nmột giấc mơ mùa hạ.',
            emphasis: { text: 'mùa hạ.', occurrence: 1, style: 'italic-accent' },
          },
          description: {
            value: 'Theo ánh nắng vàng từ khu vườn bí mật đến biển cả, nơi những thế giới nhỏ lưu giữ sự ấm áp và diệu kỳ của mùa hè.',
            hidden: false,
          },
          primaryCta: { value: 'Khám phá thế giới nhỏ' },
          secondaryCta: { value: 'Nắng Biển · Ban Ngày', dayValue: 'Khám phá ánh đêm', nightValue: 'Nắng Biển · Ban Ngày' },
          modeCaption: {
            value: 'ĐANG XEM: VỊNH BIỂN ÁNH TRĂNG & ĐOM ĐÓM (NIGHT GLOW)',
            dayValue: 'ĐANG XEM: KHU VƯỜN NẮNG HẠ BÊN BIỂN (DAYLIGHT)',
            nightValue: 'ĐANG XEM: VỊNH BIỂN ÁNH TRĂNG & ĐOM ĐÓM (NIGHT GLOW)',
            hidden: false,
          },
        },
      },
    },
    autumn: {
      en: {
        hero: {
          seasonalScript: { value: 'Where Autumn Whispers Little Dreams.', hidden: false },
          eyebrow: { value: 'AUTUMN WHISPER · HAND-SCULPTED IN VIETNAM', hidden: false },
          headline: {
            value: 'Little worlds, wrapped in\nautumn warmth.',
            emphasis: { text: 'autumn', occurrence: 1, style: 'italic-accent' },
          },
          description: {
            value: 'Follow the falling leaves into a tiny woodland, where golden afternoons, glowing cottages and handmade wonders capture the quiet magic of autumn.',
            hidden: false,
          },
          primaryCta: { value: 'Explore Little Worlds' },
          secondaryCta: { value: 'Switch to Daylight', dayValue: 'Discover Night Glow', nightValue: 'Switch to Daylight' },
          modeCaption: {
            value: 'VIEWING: THE LANTERN WOODLAND (NIGHT GLOW)',
            dayValue: 'VIEWING: THE GOLDEN AUTUMN VALLEY (DAYLIGHT)',
            nightValue: 'VIEWING: THE LANTERN WOODLAND (NIGHT GLOW)',
            hidden: false,
          },
        },
      },
      vi: {
        hero: {
          seasonalScript: { value: 'Nơi mùa thu thì thầm những giấc mơ.', hidden: false },
          eyebrow: { value: 'LỜI THÌ THẦM MÙA THU · THỦ CÔNG TẠI VIỆT NAM', hidden: false },
          headline: {
            value: 'Những thế giới nhỏ, ôm trọn\nhơi ấm mùa thu.',
            emphasis: { text: 'mùa thu.', occurrence: 1, style: 'italic-accent' },
          },
          description: {
            value: 'Theo những chiếc lá rơi vào khu rừng nhỏ, nơi chiều thu vàng, những ngôi nhà phát sáng và tác phẩm thủ công lưu giữ vẻ đẹp dịu dàng của mùa thu.',
            hidden: false,
          },
          primaryCta: { value: 'Khám phá thế giới nhỏ' },
          secondaryCta: { value: 'Nắng Thu · Ban Ngày', dayValue: 'Khám phá ánh đêm', nightValue: 'Nắng Thu · Ban Ngày' },
          modeCaption: {
            value: 'ĐANG XEM: KHU RỪNG ĐÈN LỒNG MÙA THU (NIGHT GLOW)',
            dayValue: 'ĐANG XEM: THUNG LŨNG RỪNG PHONG NẮNG VÀNG (DAYLIGHT)',
            nightValue: 'ĐANG XEM: KHU RỪNG ĐÈN LỒNG MÙA THU (NIGHT GLOW)',
            hidden: false,
          },
        },
      },
    },
  };

  /* ------------------------------------------------------------------------
     Unicode Grapheme Counter (Vietnamese NFC & Combining-Mark Accurate)
     ------------------------------------------------------------------------ */
  let segmenter = null;
  function getSegmenter() {
    if (segmenter !== null) return segmenter;
    try {
      segmenter = typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function'
        ? new Intl.Segmenter('vi', { granularity: 'grapheme' })
        : false;
    } catch (_) {
      segmenter = false;
    }
    return segmenter;
  }

  function countGraphemes(str) {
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

  function getBundledSection(season, lang, sectionKey) {
    const l = lang === 'vi' ? 'vi' : 'en';
    const s = BUNDLED_BASELINES[season] ? season : 'default';
    const defSec = BUNDLED_BASELINES.default[l][sectionKey];
    const seaSec = BUNDLED_BASELINES[s] && BUNDLED_BASELINES[s][l] && BUNDLED_BASELINES[s][l][sectionKey];
    return seaSec ? structuredClone(seaSec) : structuredClone(defSec);
  }

  function getBundledBaseline(season, lang) {
    return {
      hero: getBundledSection(season, lang, 'hero'),
      philosophy: getBundledSection(season, lang, 'philosophy'),
      marquee: getBundledSection(season, lang, 'marquee'),
      creativeCorner: getBundledSection(season, lang, 'creativeCorner'),
    };
  }

  /* ------------------------------------------------------------------------
     Strict 3-State Content Resolver (Season Override -> Global -> Bundled)
     Never uses truthy shortcuts so empty/false/hidden remain unambiguous.
     ------------------------------------------------------------------------ */
  function readEntry(branch, scope, lang, sectionKey) {
    if (!branch || typeof branch !== 'object') return null;
    if (scope === 'global') {
      return branch.global && branch.global[lang] ? branch.global[lang][sectionKey] || null : null;
    }
    return branch.seasons && branch.seasons[scope] && branch.seasons[scope][lang]
      ? branch.seasons[scope][lang][sectionKey] || null
      : null;
  }

  function resolveScalar(seasonField, globalField, bundledField, spec) {
    const evaluate = (raw, sourceName) => {
      if (!raw || typeof raw !== 'object') return null;
      if (raw.mode === 'hidden' && spec.optional) {
        return { hidden: true, value: '', emphasis: null, source: sourceName, mode: 'hidden' };
      }
      if (raw.mode === 'custom') {
        const val = typeof raw.value === 'string' ? raw.value : '';
        if (!val && !spec.optional) return null; // Required empty falls through safely
        return {
          hidden: false,
          value: val,
          emphasis: spec.allowEmphasis && raw.emphasis && raw.emphasis.text ? raw.emphasis : null,
          source: sourceName,
          mode: 'custom',
        };
      }
      return null;
    };

    const fromSeason = evaluate(seasonField, 'season');
    if (fromSeason) return fromSeason;

    const fromGlobal = evaluate(globalField, 'global');
    if (fromGlobal) return fromGlobal;

    const b = bundledField || {};
    return {
      hidden: Boolean(b.hidden),
      value: typeof b.value === 'string' ? b.value : '',
      dayValue: b.dayValue,
      nightValue: b.nightValue,
      emphasis: b.emphasis || null,
      source: 'bundled',
      mode: b.hidden ? 'hidden' : 'bundled',
    };
  }

  function resolveMarquee(seasonMq, globalMq, bundledMq) {
    const evaluate = (raw, sourceName) => {
      if (!raw || typeof raw !== 'object') return null;
      if (raw.mode === 'hidden') {
        return { hidden: true, enabled: false, speed: 'normal', items: [], source: sourceName, mode: 'hidden' };
      }
      if (raw.mode === 'custom') {
        const items = Array.isArray(raw.items)
          ? raw.items
              .filter((it) => it && typeof it === 'object')
              .map((it, idx) => ({
                id: String(it.id || `mq_${idx + 1}`),
                text: String(it.text || '').trim(),
                enabled: it.enabled !== false,
              }))
          : [];
        return {
          hidden: false,
          enabled: raw.enabled !== false,
          speed: LIMITS.marquee.speeds[raw.speed] ? raw.speed : 'normal',
          items,
          source: sourceName,
          mode: 'custom',
        };
      }
      return null;
    };

    const fromSeason = evaluate(seasonMq, 'season');
    if (fromSeason) return fromSeason;
    const fromGlobal = evaluate(globalMq, 'global');
    if (fromGlobal) return fromGlobal;
    return {
      hidden: false,
      enabled: bundledMq.enabled !== false,
      speed: bundledMq.speed || 'normal',
      items: structuredClone(bundledMq.items || []),
      source: 'bundled',
      mode: 'bundled',
    };
  }

  function resolveParagraphs(seasonParas, globalParas, bundledParas) {
    const evaluate = (raw, sourceName) => {
      if (!raw || typeof raw !== 'object' || raw.mode !== 'custom') return null;
      const items = Array.isArray(raw.items)
        ? raw.items
            .filter((p) => p && typeof p === 'object')
            .map((p, idx) => ({
              id: String(p.id || `para_${idx + 1}`),
              text: String(p.text || '').trim(),
              enabled: p.enabled !== false,
            }))
        : [];
      return { items, source: sourceName, mode: 'custom' };
    };
    const fromSeason = evaluate(seasonParas, 'season');
    if (fromSeason) return fromSeason;
    const fromGlobal = evaluate(globalParas, 'global');
    if (fromGlobal) return fromGlobal;
    return { items: structuredClone(bundledParas || []), source: 'bundled', mode: 'bundled' };
  }

  function resolveAll(studioData, season, lang, opts = {}) {
    const s = BUNDLED_BASELINES[season] ? season : 'default';
    const l = lang === 'vi' ? 'vi' : 'en';
    const useDraft = Boolean(opts.useDraft);

    const pub = studioData && studioData.published ? studioData.published : null;
    const drf = useDraft && studioData && studioData.drafts ? studioData.drafts : null;

    // In draft preview mode, merge draft on top of published for each scope
    const getSec = (scope, sectionKey) => {
      const pSec = readEntry(pub, scope, l, sectionKey);
      const dSec = drf ? readEntry(drf, scope, l, sectionKey) : null;
      if (!dSec) return pSec;
      if (sectionKey === 'marquee') return dSec;
      return { ...(pSec || {}), ...dSec };
    };

    const bundled = getBundledBaseline(s, l);

    const heroS = getSec(s, 'hero') || {};
    const heroG = getSec('global', 'hero') || {};
    const hero = {};
    for (const [k, spec] of Object.entries(LIMITS.hero)) {
      hero[k] = resolveScalar(heroS[k], heroG[k], bundled.hero[k], spec);
    }

    const philS = getSec(s, 'philosophy') || {};
    const philG = getSec('global', 'philosophy') || {};
    const philosophy = {};
    for (const [k, spec] of Object.entries(LIMITS.philosophy)) {
      philosophy[k] = resolveScalar(philS[k], philG[k], bundled.philosophy[k], spec);
    }

    const marquee = resolveMarquee(getSec(s, 'marquee'), getSec('global', 'marquee'), bundled.marquee);

    const ccS = getSec(s, 'creativeCorner') || {};
    const ccG = getSec('global', 'creativeCorner') || {};
    const creativeCorner = {};
    ['sectionLabel', 'sectionTagline', 'heading', 'brandQuote', 'signature'].forEach((k) => {
      creativeCorner[k] = resolveScalar(ccS[k], ccG[k], bundled.creativeCorner[k], LIMITS.creativeCorner[k]);
    });
    creativeCorner.paragraphs = resolveParagraphs(ccS.paragraphs, ccG.paragraphs, bundled.creativeCorner.paragraphs);

    return { season: s, lang: l, hero, philosophy, marquee, creativeCorner };
  }

  /* ------------------------------------------------------------------------
     Safe Text-Segment Emphasis Renderer (Zero innerHTML / Zero XSS)
     ------------------------------------------------------------------------ */
  function findNthOccurrence(haystack, needle, n = 1) {
    if (!haystack || !needle) return -1;
    const target = Math.max(1, Number(n) || 1);
    let fromIdx = 0;
    let count = 0;
    while (fromIdx <= haystack.length) {
      const pos = haystack.indexOf(needle, fromIdx);
      if (pos === -1) return -1;
      count += 1;
      if (count === target) return pos;
      fromIdx = pos + Math.max(1, needle.length);
    }
    return -1;
  }

  function countOccurrences(haystack, needle) {
    if (!haystack || !needle) return 0;
    let count = 0;
    let fromIdx = 0;
    while (fromIdx <= haystack.length) {
      const pos = haystack.indexOf(needle, fromIdx);
      if (pos === -1) break;
      count += 1;
      fromIdx = pos + Math.max(1, needle.length);
    }
    return count;
  }

  function buildSegments(text, emphasis) {
    const clean = String(text || '').normalize('NFC');
    if (!emphasis || !emphasis.text) return [{ text: clean, emphasized: false, style: null }];
    const needle = String(emphasis.text).normalize('NFC');
    const idx = findNthOccurrence(clean, needle, emphasis.occurrence || 1);
    if (idx === -1) return [{ text: clean, emphasized: false, style: null }];
    const out = [];
    if (idx > 0) out.push({ text: clean.slice(0, idx), emphasized: false, style: null });
    out.push({ text: clean.slice(idx, idx + needle.length), emphasized: true, style: emphasis.style || 'italic-accent' });
    if (idx + needle.length < clean.length) {
      out.push({ text: clean.slice(idx + needle.length), emphasized: false, style: null });
    }
    return out;
  }

  function renderSegmentedText(el, text, emphasis, opts = {}) {
    if (!el) return;
    const accentClass = opts.accentClass || 'glow-word';
    const allowNewlines = Boolean(opts.allowNewlines);
    const segments = buildSegments(text, emphasis);
    const frag = document.createDocumentFragment();

    const appendTextWithBreaks = (parent, str) => {
      if (!allowNewlines || !str.includes('\n')) {
        parent.appendChild(document.createTextNode(str));
        return;
      }
      const lines = str.split('\n');
      lines.forEach((line, i) => {
        if (i > 0) parent.appendChild(document.createElement('br'));
        if (line) parent.appendChild(document.createTextNode(line));
      });
    };

    segments.forEach((seg) => {
      if (!seg.emphasized) {
        appendTextWithBreaks(frag, seg.text);
      } else {
        const em = document.createElement('em');
        if (seg.style === 'italic') {
          em.className = 'serif-it cs-em-italic';
        } else if (seg.style === 'accent') {
          em.className = `cs-em-accent ${accentClass}`;
        } else {
          em.className = `serif-it ${accentClass}`;
        }
        appendTextWithBreaks(em, seg.text);
        frag.appendChild(em);
      }
    });

    el.textContent = '';
    el.appendChild(frag);
  }

  /* Safe Manifesto Word-Splitter with Emphasis Support (Zero innerHTML) */
  function renderManifestoStatement(el, text, emphasis) {
    if (!el) return;
    const segments = buildSegments(text, emphasis);
    const frag = document.createDocumentFragment();
    let wordCount = 0;

    segments.forEach((seg) => {
      const parts = seg.text.split(/(\s+)/);
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(' '));
          return;
        }
        wordCount += 1;
        const span = document.createElement('span');
        span.className = 'manifesto-word';
        if (seg.emphasized) {
          span.classList.add('is-emphasized');
          if (seg.style === 'italic') span.classList.add('serif-it', 'cs-em-italic');
          else if (seg.style === 'accent') span.classList.add('cs-em-accent', 'glow-accent');
          else span.classList.add('serif-it', 'glow-accent');
        }
        span.textContent = part;
        frag.appendChild(span);
      });
    });

    el.textContent = '';
    el.appendChild(frag);
    return wordCount;
  }

  /* ------------------------------------------------------------------------
     Adaptive Length-Tier Classifier (CSS-First Fluid Typography Support)
     ------------------------------------------------------------------------ */
  function classifyLength(len, t1, t2, t3) {
    if (len <= t1) return 'short';
    if (len <= t2) return 'normal';
    if (len <= t3) return 'long';
    return 'extra-long';
  }

  /* ------------------------------------------------------------------------
     Marquee Motion Engine (Width-Based Constant Speed + Minimal Clones + A11y)
     ------------------------------------------------------------------------ */
  const marqueeState = {
    observer: null,
    io: null,
    visBound: false,
    userPaused: false,
    offscreen: false,
    tabHidden: false,
    lastSignature: '',
    measureRaf: null,
    activeSpeedPx: 40,
    activeItems: [],
    season: 'default',
    lang: 'en',
  };

  function stripLeadingOrnament(text) {
    return String(text || '').replace(/^[✦✿✧•·★☆\s]+/, '').trim();
  }

  function isReducedMotionActive() {
    if (document.documentElement.getAttribute('data-preview-reduced-motion') === '1') return true;
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function syncMarqueePlayState() {
    const wrap = document.querySelector('.marquee-wrap');
    if (!wrap) return;
    const paused = marqueeState.userPaused || marqueeState.offscreen || marqueeState.tabHidden || isReducedMotionActive();
    wrap.classList.toggle('is-marquee-paused', paused);
    const btn = wrap.querySelector('.marquee-pause-btn');
    if (btn) {
      const isVi = marqueeState.lang === 'vi';
      btn.setAttribute('aria-pressed', String(marqueeState.userPaused));
      btn.setAttribute(
        'aria-label',
        marqueeState.userPaused
          ? (isVi ? 'Tiếp tục chạy dải chữ' : 'Resume scrolling highlights')
          : (isVi ? 'Tạm dừng dải chữ' : 'Pause scrolling highlights')
      );
      btn.title = btn.getAttribute('aria-label');
      const icon = btn.querySelector('.mq-pause-icon');
      if (icon) icon.textContent = marqueeState.userPaused ? '▶' : '❚❚';
    }
  }

  function ensureMarqueePauseButton(wrap) {
    let btn = wrap.querySelector('.marquee-pause-btn');
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'marquee-pause-btn';
      btn.innerHTML = '<span class="mq-pause-icon" aria-hidden="true">❚❚</span>';
      btn.addEventListener('click', () => {
        marqueeState.userPaused = !marqueeState.userPaused;
        syncMarqueePlayState();
      });
      wrap.appendChild(btn);
    }
    return btn;
  }

  function buildMarqueeGroupElement(items, ornament, isClone) {
    const group = document.createElement('div');
    group.className = 'marquee-group mono';
    if (isClone) group.setAttribute('aria-hidden', 'true');
    items.forEach((it) => {
      const span = document.createElement('span');
      span.className = 'marquee-item';
      const dot = document.createElement('span');
      dot.className = 'dot';
      dot.setAttribute('aria-hidden', 'true');
      dot.textContent = ornament;
      const txt = document.createElement('span');
      txt.className = 'marquee-item-text';
      txt.textContent = stripLeadingOrnament(it.text);
      span.appendChild(dot);
      span.appendChild(document.createTextNode(' '));
      span.appendChild(txt);
      group.appendChild(span);
    });
    return group;
  }

  function recalcMarqueeGeometry() {
    const wrap = document.querySelector('.marquee-wrap');
    const track = wrap ? wrap.querySelector('.marquee-track') : null;
    if (!wrap || !track || wrap.classList.contains('is-hidden')) return;

    const primary = track.querySelector('.marquee-group:not([aria-hidden="true"])');
    if (!primary) return;

    const reduced = isReducedMotionActive();
    const activeCount = marqueeState.activeItems.length;

    // 1 item or Reduced Motion -> clean static centered wrap (no cloning, no movement)
    if (reduced || activeCount <= 1) {
      Array.from(track.querySelectorAll('.marquee-group[aria-hidden="true"]')).forEach((el) => el.remove());
      wrap.classList.add('is-static');
      wrap.classList.remove('is-animated');
      track.style.removeProperty('--marquee-seq-w');
      track.style.removeProperty('--marquee-duration');
      const pauseBtn = wrap.querySelector('.marquee-pause-btn');
      if (pauseBtn) pauseBtn.classList.add('is-hidden');
      return;
    }

    // Batched DOM read first
    wrap.classList.remove('is-static');
    const wrapWidth = wrap.clientWidth || window.innerWidth || 1024;
    const seqWidth = Math.ceil(primary.getBoundingClientRect().width);

    if (seqWidth < 12) return;

    // Minimal visual clones needed to fill viewport + 1 full sequence seamlessly (capped at 5 clones max)
    const neededClones = Math.min(5, Math.max(1, Math.ceil(wrapWidth / seqWidth)));
    const existingClones = Array.from(track.querySelectorAll('.marquee-group[aria-hidden="true"]'));
    const ornament = marqueeState.season === 'tet' ? '✿' : '✦';

    // Batched DOM write
    if (existingClones.length !== neededClones) {
      existingClones.forEach((el) => el.remove());
      const frag = document.createDocumentFragment();
      for (let i = 0; i < neededClones; i++) {
        frag.appendChild(buildMarqueeGroupElement(marqueeState.activeItems, ornament, true));
      }
      track.appendChild(frag);
    }

    const durationSec = Math.max(5, Math.min(180, seqWidth / marqueeState.activeSpeedPx));
    track.style.setProperty('--marquee-seq-w', `${seqWidth}px`);
    track.style.setProperty('--marquee-duration', `${durationSec.toFixed(2)}s`);
    wrap.classList.add('is-animated');

    const pauseBtn = ensureMarqueePauseButton(wrap);
    pauseBtn.classList.remove('is-hidden');
    syncMarqueePlayState();
  }

  function scheduleMarqueeMeasure() {
    if (marqueeState.measureRaf) cancelAnimationFrame(marqueeState.measureRaf);
    marqueeState.measureRaf = requestAnimationFrame(() => {
      marqueeState.measureRaf = null;
      recalcMarqueeGeometry();
    });
  }

  function renderMarquee(resolvedMq, season, lang) {
    const wrap = document.querySelector('.marquee-wrap');
    const track = wrap ? wrap.querySelector('.marquee-track') : null;
    if (!wrap || !track) return;

    const activeItems = resolvedMq && !resolvedMq.hidden && resolvedMq.enabled !== false && Array.isArray(resolvedMq.items)
      ? resolvedMq.items.filter((it) => it && it.enabled !== false && stripLeadingOrnament(it.text).length > 0)
      : [];

    marqueeState.activeItems = activeItems;
    marqueeState.season = season;
    marqueeState.lang = lang;
    marqueeState.activeSpeedPx = LIMITS.marquee.speeds[resolvedMq && resolvedMq.speed] || LIMITS.marquee.speeds.normal;

    if (activeItems.length === 0) {
      wrap.classList.add('is-hidden');
      wrap.classList.remove('is-animated', 'is-static');
      track.textContent = '';
      marqueeState.lastSignature = 'EMPTY';
      return;
    }

    wrap.classList.remove('is-hidden');
    const ornament = season === 'tet' ? '✿' : '✦';
    const sig = JSON.stringify({
      ornament,
      speed: marqueeState.activeSpeedPx,
      reduced: isReducedMotionActive(),
      items: activeItems.map((i) => [i.id, i.text]),
    });

    if (sig !== marqueeState.lastSignature) {
      marqueeState.lastSignature = sig;
      track.textContent = '';
      track.appendChild(buildMarqueeGroupElement(activeItems, ornament, false));
      scheduleMarqueeMeasure();
    } else {
      syncMarqueePlayState();
    }

    // Bind ResizeObserver + IntersectionObserver + Tab Visibility ONCE
    if (!marqueeState.observer && 'ResizeObserver' in window) {
      let lastWidth = wrap.clientWidth;
      marqueeState.observer = new ResizeObserver((entries) => {
        const w = entries[0] ? Math.round(entries[0].contentRect.width) : wrap.clientWidth;
        if (Math.abs(w - lastWidth) > 8) {
          lastWidth = w;
          scheduleMarqueeMeasure();
        }
      });
      marqueeState.observer.observe(wrap);
    }

    if (!marqueeState.io && 'IntersectionObserver' in window) {
      marqueeState.io = new IntersectionObserver(
        (entries) => {
          marqueeState.offscreen = entries[0] ? !entries[0].isIntersecting : false;
          syncMarqueePlayState();
        },
        { rootMargin: '100px 0px' }
      );
      marqueeState.io.observe(wrap);
    }

    if (!marqueeState.visBound) {
      marqueeState.visBound = true;
      document.addEventListener('visibilitychange', () => {
        marqueeState.tabHidden = document.hidden;
        syncMarqueePlayState();
      });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          if (marqueeState.activeItems.length > 1) scheduleMarqueeMeasure();
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     Public Document Renderer (4 Managed Areas + Zero Side-Effects)
     ------------------------------------------------------------------------ */
  let currentStudioData = window.__PEACHY_CONTENT_STUDIO__ || null;
  let previewModeActive = false;
  let previewDraftData = null;
  let lastResolvedCache = null;
  const appliedSectionSigs = { hero: '', philosophy: '', creativeCorner: '' };

  function getActiveSeason() {
    const attr = document.documentElement.getAttribute('data-season');
    if (attr && BUNDLED_BASELINES[attr]) return attr;
    if (window.__PEACHY_SEASON__ && BUNDLED_BASELINES[window.__PEACHY_SEASON__.activeTheme]) {
      return window.__PEACHY_SEASON__.activeTheme;
    }
    return 'default';
  }

  function getActiveLang() {
    return document.documentElement.getAttribute('lang') === 'vi' ? 'vi' : 'en';
  }

  function getActiveLighting() {
    return document.documentElement.getAttribute('data-theme') === 'day' ? 'day' : 'night';
  }

  function getResolvedCurrent() {
    const season = getActiveSeason();
    const lang = getActiveLang();
    const src = previewModeActive && previewDraftData ? previewDraftData : currentStudioData;
    const useDraft = Boolean(previewModeActive && previewDraftData);
    if (
      lastResolvedCache &&
      lastResolvedCache.src === src &&
      lastResolvedCache.season === season &&
      lastResolvedCache.lang === lang &&
      lastResolvedCache.useDraft === useDraft
    ) {
      return lastResolvedCache.resolved;
    }
    const resolved = resolveAll(src, season, lang, { useDraft });
    lastResolvedCache = { src, season, lang, useDraft, resolved };
    return resolved;
  }

  function applyHeroLightingOnly() {
    const resolved = getResolvedCurrent();
    const isNight = getActiveLighting() === 'night';

    const secCta = resolved.hero.secondaryCta;
    const heroLightLabel = document.getElementById('hero-light-label');
    if (heroLightLabel && secCta) {
      if (secCta.source === 'bundled') {
        heroLightLabel.textContent = isNight ? (secCta.nightValue || secCta.value) : (secCta.dayValue || secCta.value);
      } else {
        heroLightLabel.textContent = secCta.value;
      }
    }

    const modeCap = resolved.hero.modeCaption;
    const captionEl = document.getElementById('hero-mode-caption');
    if (captionEl && modeCap) {
      if (modeCap.hidden || !modeCap.value) {
        captionEl.classList.add('is-hidden');
      } else {
        captionEl.classList.remove('is-hidden');
        if (modeCap.source === 'bundled') {
          captionEl.textContent = isNight ? (modeCap.nightValue || modeCap.value) : (modeCap.dayValue || modeCap.value);
        } else {
          captionEl.textContent = modeCap.value;
        }
      }
    }
  }

  function applyHeroSection(resolved) {
    const h = resolved.hero;
    const season = resolved.season;
    const heroContent = document.querySelector('.hero-content');
    const seasonAnnouncementOff =
      (season === 'christmas' || season === 'tet' || season === 'summer' || season === 'autumn') &&
      window.__PEACHY_SEASON__ &&
      window.__PEACHY_SEASON__.announcementEnabled === false &&
      h.seasonalScript.source === 'bundled';

    const heroSig = JSON.stringify({
      season,
      lang: resolved.lang,
      h,
      seasonAnnouncementOff,
      hasRibbon: Boolean(
        document.getElementById('xmas-hero-ribbon') ||
        document.getElementById('tet-hero-ribbon') ||
        document.getElementById('sum-hero-ribbon') ||
        document.getElementById('aut-hero-ribbon')
      ),
    });
    if (heroSig === appliedSectionSigs.hero) {
      applyHeroLightingOnly();
      return;
    }
    appliedSectionSigs.hero = heroSig;

    // 1. Seasonal Script Ribbon
    const xmasRibbon = document.getElementById('xmas-hero-ribbon');
    const tetRibbon = document.getElementById('tet-hero-ribbon');
    const sumRibbon = document.getElementById('sum-hero-ribbon');
    const autRibbon = document.getElementById('aut-hero-ribbon');
    let customDefaultRibbon = document.getElementById('hero-script-ribbon');
    const activeRibbonEl = season === 'christmas'
      ? xmasRibbon
      : season === 'tet'
        ? tetRibbon
        : season === 'summer'
          ? sumRibbon
          : season === 'autumn'
            ? autRibbon
            : customDefaultRibbon;

    const showScript = !h.seasonalScript.hidden && Boolean(h.seasonalScript.value) && !seasonAnnouncementOff;

    if (season === 'default') {
      if (showScript && heroContent) {
        if (!customDefaultRibbon) {
          customDefaultRibbon = document.createElement('p');
          customDefaultRibbon.id = 'hero-script-ribbon';
          customDefaultRibbon.className = 'hero-script-ribbon';
          heroContent.insertBefore(customDefaultRibbon, heroContent.firstChild);
        }
        customDefaultRibbon.textContent = h.seasonalScript.value;
        customDefaultRibbon.classList.remove('is-hidden');
        customDefaultRibbon.dataset.len = classifyLength(countGraphemes(h.seasonalScript.value), 24, 44, 58);
      } else if (customDefaultRibbon) {
        customDefaultRibbon.classList.add('is-hidden');
        customDefaultRibbon.textContent = '';
      }
    } else {
      if (customDefaultRibbon) customDefaultRibbon.classList.add('is-hidden');
      if (activeRibbonEl) {
        if (showScript) {
          activeRibbonEl.textContent = h.seasonalScript.value;
          activeRibbonEl.classList.remove('is-hidden');
          activeRibbonEl.dataset.len = classifyLength(countGraphemes(h.seasonalScript.value), 24, 44, 58);
        } else {
          activeRibbonEl.classList.add('is-hidden');
          activeRibbonEl.textContent = '';
        }
      }
    }

    if (heroContent) {
      heroContent.classList.toggle('has-hero-script', showScript);
    }

    // 2. Eyebrow / Badge
    const eyebrowWrap = document.querySelector('.hero-eyebrow');
    const eyebrowText = document.querySelector('.hero-eyebrow span:last-child');
    if (eyebrowWrap) {
      const showEyebrow = !h.eyebrow.hidden && Boolean(h.eyebrow.value);
      eyebrowWrap.classList.toggle('is-hidden', !showEyebrow);
      if (showEyebrow && eyebrowText) {
        eyebrowText.textContent = h.eyebrow.value;
        eyebrowWrap.dataset.len = classifyLength(countGraphemes(h.eyebrow.value), 32, 55, 72);
      }
    }

    // 3. Main Headline (Safe Emphasis + Adaptive Length Tier)
    const titleEl = document.querySelector('.hero-title');
    if (titleEl && h.headline.value) {
      renderSegmentedText(titleEl, h.headline.value, h.headline.emphasis, {
        accentClass: 'glow-word',
        allowNewlines: true,
      });
      const hLen = countGraphemes(h.headline.value);
      titleEl.dataset.len = classifyLength(hLen, 36, 65, 88);
    }

    // 4. Hero Description
    const subEl = document.querySelector('.hero-subtitle');
    if (subEl) {
      const showSub = !h.description.hidden && Boolean(h.description.value);
      subEl.classList.toggle('is-hidden', !showSub);
      if (showSub) {
        subEl.textContent = h.description.value;
        subEl.dataset.len = classifyLength(countGraphemes(h.description.value), 90, 165, 225);
      }
    }

    // 5. Primary CTA Label (Preserves exact <a href="#creations"> & arrow)
    const primaryCtaSpan = document.querySelector('.hero-cta-row a.btn-primary span:first-child');
    if (primaryCtaSpan && h.primaryCta.value) {
      primaryCtaSpan.textContent = h.primaryCta.value;
    }

    // 6. Secondary CTA Label & Mode Caption (Preserves Day/Night toggle button logic!)
    applyHeroLightingOnly();

    // 7. Overall Hero Density Class for Combined Worst-Case Protection
    if (heroContent) {
      const totalHeroChars =
        (showScript ? countGraphemes(h.seasonalScript.value) : 0) +
        (!h.eyebrow.hidden ? countGraphemes(h.eyebrow.value) : 0) +
        countGraphemes(h.headline.value) +
        (!h.description.hidden ? countGraphemes(h.description.value) : 0);
      heroContent.dataset.heroDensity = totalHeroChars > 340 ? 'dense' : totalHeroChars < 130 ? 'compact' : 'normal';
    }
  }

  function applyPhilosophySection(resolved) {
    const p = resolved.philosophy;
    const philSig = JSON.stringify({ lang: resolved.lang, p, rm: isReducedMotionActive() });
    if (philSig === appliedSectionSigs.philosophy) return;
    appliedSectionSigs.philosophy = philSig;

    const kickerEl = document.querySelector('#manifesto .section-kicker');
    if (kickerEl) {
      // Strictly preserve fixed "01 /" section number
      const cleanLabel = String(p.sectionLabel.value || '').replace(/^01\s*\/\s*/i, '').trim();
      kickerEl.textContent = `01 / ${cleanLabel}`;
    }

    const statementEl = document.getElementById('manifesto-text');
    if (statementEl && p.statement.value) {
      renderManifestoStatement(statementEl, p.statement.value, p.statement.emphasis);
      const sLen = countGraphemes(p.statement.value);
      statementEl.dataset.len = classifyLength(sLen, 105, 225, 310);
      if (typeof window.__refreshManifestoScrollReveal === 'function') {
        window.__refreshManifestoScrollReveal();
      } else {
        statementEl.querySelectorAll('.manifesto-word').forEach((w) => { w.style.opacity = '1'; });
      }
    }

    // Optional Supporting Description (never rendered unless explicitly configured & non-empty)
    const manifestoContainer = document.querySelector('#manifesto .container');
    let suppEl = document.getElementById('manifesto-supporting');
    const showSupp = !p.supportingDesc.hidden && Boolean(p.supportingDesc.value);
    if (showSupp && manifestoContainer) {
      if (!suppEl) {
        suppEl = document.createElement('p');
        suppEl.id = 'manifesto-supporting';
        suppEl.className = 'manifesto-supporting';
        manifestoContainer.appendChild(suppEl);
      }
      suppEl.textContent = p.supportingDesc.value;
      suppEl.classList.remove('is-hidden');
      if (statementEl) statementEl.classList.add('has-supporting-desc');
    } else {
      if (suppEl) {
        suppEl.classList.add('is-hidden');
        suppEl.textContent = '';
      }
      if (statementEl) statementEl.classList.remove('has-supporting-desc');
    }
  }

  function applyCreativeCornerSection(resolved) {
    const cc = resolved.creativeCorner;
    const ccSig = JSON.stringify({ lang: resolved.lang, cc });
    if (ccSig === appliedSectionSigs.creativeCorner) return;
    appliedSectionSigs.creativeCorner = ccSig;

    const studioInfoCol = document.querySelector('#studio .studio-info-col');

    // 1. Kicker ("06 /" fixed + Label + optional Tagline without orphan separator)
    const kickerEl = document.querySelector('#studio .section-kicker');
    if (kickerEl) {
      const cleanLabel = String(cc.sectionLabel.value || '').replace(/^06\s*\/\s*/i, '').trim();
      const showTag = !cc.sectionTagline.hidden && Boolean(cc.sectionTagline.value);
      kickerEl.textContent = showTag
        ? `06 / ${cleanLabel} · ${cc.sectionTagline.value}`
        : `06 / ${cleanLabel}`;
    }

    // 2. Main Heading + Safe Emphasis
    const headingEl = document.querySelector('#studio .section-title');
    if (headingEl && cc.heading.value) {
      renderSegmentedText(headingEl, cc.heading.value, cc.heading.emphasis, {
        accentClass: 'glow-accent',
        allowNewlines: false,
      });
      headingEl.dataset.len = classifyLength(countGraphemes(cc.heading.value), 26, 55, 78);
    }

    // 3. Brand Quote & Signature (hide wrapper cleanly if both hidden -> zero orphan divider border)
    const leadWrap = document.querySelector('#studio .studio-story-lead');
    const quoteEl = document.querySelector('#studio .studio-tagline');
    const sigEl = document.querySelector('#studio .studio-origin');
    const showQuote = !cc.brandQuote.hidden && Boolean(cc.brandQuote.value);
    const showSig = !cc.signature.hidden && Boolean(cc.signature.value);

    if (quoteEl) {
      quoteEl.classList.toggle('is-hidden', !showQuote);
      if (showQuote) quoteEl.textContent = cc.brandQuote.value;
    }
    if (sigEl) {
      sigEl.classList.toggle('is-hidden', !showSig);
      sigEl.classList.toggle('has-explicit-signature', showSig);
      if (showSig) sigEl.textContent = cc.signature.value;
    }
    if (leadWrap) {
      leadWrap.classList.toggle('is-hidden', !showQuote && !showSig);
    }

    // 4. Story Paragraphs (Distinct <p> elements via textContent, zero empty <p>)
    const copyWrap = document.querySelector('#studio .studio-story-copy');
    if (copyWrap) {
      const activeParas = (cc.paragraphs && Array.isArray(cc.paragraphs.items) ? cc.paragraphs.items : [])
        .filter((p) => p && p.enabled !== false && String(p.text || '').trim().length > 0);

      copyWrap.textContent = '';
      let totalChars = 0;
      const frag = document.createDocumentFragment();
      activeParas.forEach((p) => {
        const clean = String(p.text).trim();
        totalChars += countGraphemes(clean);
        const pEl = document.createElement('p');
        pEl.textContent = clean;
        frag.appendChild(pEl);
      });
      copyWrap.appendChild(frag);
      copyWrap.classList.toggle('is-hidden', activeParas.length === 0);

      if (studioInfoCol) {
        studioInfoCol.dataset.storyDensity =
          totalChars > 820 || activeParas.length >= 5
            ? 'long'
            : totalChars < 260 && activeParas.length <= 2
              ? 'short'
              : 'normal';
      }
    }
  }

  function applyToDocument(opts = {}) {
    const resolved = getResolvedCurrent();
    if (opts.onlyHero) {
      applyHeroSection(resolved);
      return resolved;
    }
    applyHeroSection(resolved);
    applyPhilosophySection(resolved);
    renderMarquee(resolved.marquee, resolved.season, resolved.lang);
    applyCreativeCornerSection(resolved);
    return resolved;
  }

  function setData(rawStudioData) {
    const next = rawStudioData && typeof rawStudioData === 'object' ? rawStudioData : null;
    const prevJson = currentStudioData ? JSON.stringify(currentStudioData.published || null) : 'null';
    const nextJson = next ? JSON.stringify(next.published || null) : 'null';
    if (prevJson === nextJson && appliedSectionSigs.hero) return;
    currentStudioData = next;
    lastResolvedCache = null;
    if (!previewModeActive) {
      applyToDocument();
    }
  }

  /* ------------------------------------------------------------------------
     Isolated Same-Origin Live Preview Bridge (Active ONLY with ?content_preview=1)
     ------------------------------------------------------------------------ */
  function initPreviewBridge() {
    let isContentPreview = false;
    try {
      isContentPreview = new URLSearchParams(window.location.search).get('content_preview') === '1';
    } catch (_) {}
    if (!isContentPreview) return;

    previewModeActive = true;
    document.documentElement.setAttribute('data-content-preview', '1');

    // Immediately dismiss intro preloader inside preview iframe for instant feedback
    const killIntro = () => {
      document.body.classList.remove('is-intro-active');
      const pre = document.getElementById('intro-preloader');
      if (pre) pre.classList.add('is-done');
    };
    if (document.body) killIntro();
    else document.addEventListener('DOMContentLoaded', killIntro, { once: true });

    // Prevent real form submissions & accidental external navigation inside preview iframe
    document.addEventListener('submit', (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
    }, true);
    document.addEventListener('click', (e) => {
      const link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (link) {
        const href = link.getAttribute('href') || '';
        if (!href.startsWith('#')) {
          e.preventDefault();
          e.stopImmediatePropagation();
        }
      }
    }, true);

    window.addEventListener('message', (event) => {
      if (event.origin !== window.location.origin) return;
      const msg = event.data;
      if (!msg || typeof msg !== 'object' || msg.type !== 'peachy:content-preview') return;

      if (msg.studioData !== undefined) {
        previewDraftData = msg.studioData;
        lastResolvedCache = null;
      }

      if (typeof msg.reducedMotion === 'boolean') {
        if (msg.reducedMotion) {
          document.documentElement.setAttribute('data-preview-reduced-motion', '1');
        } else {
          document.documentElement.removeAttribute('data-preview-reduced-motion');
        }
      }

      if ((msg.lighting === 'day' || msg.lighting === 'night') && msg.lighting !== getActiveLighting()) {
        if (typeof window.__setPeachyLighting === 'function') {
          window.__setPeachyLighting(msg.lighting, false);
        } else {
          document.documentElement.setAttribute('data-theme', msg.lighting);
        }
      }

      if ((msg.lang === 'en' || msg.lang === 'vi') && msg.lang !== getActiveLang()) {
        if (typeof window.__setPeachyLang === 'function') {
          window.__setPeachyLang(msg.lang, false);
        } else {
          document.documentElement.setAttribute('lang', msg.lang);
        }
      }

      if (msg.season && BUNDLED_BASELINES[msg.season] && msg.season !== getActiveSeason()) {
        if (typeof window.__applyPreviewSeason === 'function') {
          window.__applyPreviewSeason(msg.season);
        } else {
          document.documentElement.setAttribute('data-season', msg.season);
        }
      }

      lastResolvedCache = null;
      appliedSectionSigs.hero = '';
      appliedSectionSigs.philosophy = '';
      appliedSectionSigs.creativeCorner = '';
      applyToDocument();

      if (msg.scrollToSection) {
        const targetMap = {
          hero: '#hero',
          philosophy: '#manifesto',
          marquee: '.marquee-wrap',
          creativeCorner: '#studio',
        };
        const sel = targetMap[msg.scrollToSection];
        const targetEl = sel ? document.querySelector(sel) : null;
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'instant', block: msg.scrollToSection === 'marquee' ? 'center' : 'start' });
        }
      }
    });

    // Notify parent admin window that preview iframe is ready
    const notifyReady = () => {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'peachy:content-preview-ready' }, window.location.origin);
      }
    };
    if (document.readyState === 'complete') notifyReady();
    else window.addEventListener('load', notifyReady, { once: true });
  }

  initPreviewBridge();

  window.PeachyContentStudio = {
    LIMITS,
    BUNDLED_BASELINES,
    countGraphemes,
    countOccurrences,
    findNthOccurrence,
    getBundledBaseline,
    getBundledSection,
    resolveAll,
    renderSegmentedText,
    applyToDocument,
    applyHeroLightingOnly,
    recalcMarquee: scheduleMarqueeMeasure,
    setData,
    getData: () => currentStudioData,
    isPreviewMode: () => previewModeActive,
  };
})();
