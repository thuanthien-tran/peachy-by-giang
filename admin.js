/* ==========================================================================
   Peachy Studio CMS — Full CRUD Admin Controller
   Supports Vercel Blob + ADMIN_PASSWORD in production & localStorage locally
   ========================================================================== */

const DEFAULT_JOURNAL_POSTS = [
  {
    id: 'seed_cat_clip',
    mediaType: 'video',
    mediaUrl: './assets/tiny-cat-clip.mp4',
    posterUrl: './assets/tiny-cat-poster.webp',
    tag: 'Meet the Cat',
    date: '2026-11-26',
    pinned: false,
    hidden: false,
    captionVi: 'Chú mèo đen tí hon nằm gọn trên đầu ngón tay — đôi mắt vàng và chiếc vòng cổ trăng khuyết đều được vẽ từng nét một trong ánh đèn tối ở góc bàn nhỏ.',
    captionEn: 'Our tiny midnight clay cat sitting right on my fingertips—golden eyes and crescent moon collar hand-painted brushstroke by brushstroke at my desk.',
  },
  {
    id: 'seed_dragon_wip',
    mediaType: 'image',
    mediaUrl: './assets/step-02-dragon.webp',
    tag: 'Behind the Clay',
    date: '2026-11-22',
    pinned: false,
    hidden: false,
    captionVi: 'Từng chiếc sừng nhỏ xíu của chú rồng trắng đang thành hình. Làm chậm lại một chút để mỗi đường nặn đều giữ được nét dịu dàng riêng.',
    captionEn: 'Shaping each tiny horn on the upcoming white dragon. Slowing down so every curve holds a gentle handmade warmth.',
  },
  {
    id: 'seed_studio_corner',
    mediaType: 'image',
    mediaUrl: './assets/studio-02.webp',
    tag: 'Studio Note',
    date: '2026-11-18',
    pinned: false,
    hidden: false,
    captionVi: 'Một buổi chiều nắng nghiêng qua khung cửa sổ nhỏ — nơi mấy hũ màu acrylic, đất sét mềm và chú gấu tốt nghiệp cùng nhau tạo nên những góc nhỏ phát sáng.',
    captionEn: 'A sunlit afternoon by the window—acrylic jars, soft clay, and quiet daydreams slowly becoming glowing miniature worlds.',
  },
];

const DEFAULT_CREATIONS = [
  {
    id: 'shrine',
    status: 'available',
    nameEn: 'The Moonlit Cat Shrine',
    nameVi: 'Miếu Mèo Ánh Trăng',
    editionEn: 'EDITION 1 OF 1',
    editionVi: 'ĐỘC BẢN 1 / 1',
    storyEn: 'Under the glow of midnight lanterns, a tiny guardian watches over the stars. Sculpted with an ornate golden archway, hand-painted drifting lantern backdrop, and a curious clay black cat wearing a crescent moon collar.',
    storyVi: 'Dưới ánh đèn lồng lung linh giữa đêm khuya, một người bạn mèo nhỏ lặng lẽ trông coi bầu trời sao. Tác phẩm gồm khung vòm chạm khắc mạ vàng, nền trời đèn hoa đăng vẽ tay và chú mèo đen đất sét đeo vòng cổ mặt trăng.',
    etsyUrl: 'https://www.etsy.com/shop/PeachyByGiang',
    specs: [
      { labelEn: 'MEDIUM', valueEn: 'Soft Clay & Gilded Wood', labelVi: 'CHẤT LIỆU', valueVi: 'Đất sét mềm & Gỗ mạ vàng' },
      { labelEn: 'LIGHTING', valueEn: 'Built-in Warm LED Switch', labelVi: 'ÁNH SÁNG', valueVi: 'Công tắc đèn LED vàng ấm' },
      { labelEn: 'PERSONALIZATION', valueEn: 'Optional Gold Back Plaque', labelVi: 'CÁ NHÂN HÓA', valueVi: 'Viết tên vàng kim mặt sau' },
      { labelEn: 'ORIGIN', valueEn: 'Handmade in Vietnam', labelVi: 'XUẤT XỨ', valueVi: 'Thủ công tại Việt Nam' },
    ],
    angles: [
      { type: 'image', src: './assets/shrine-main.webp', labelEn: 'Night Glow', labelVi: 'Đèn Đêm' },
      { type: 'image', src: './assets/shrine-blue.webp', labelEn: 'Blue Moon', labelVi: 'Trăng Xanh' },
      { type: 'image', src: './assets/shrine-gold.webp', labelEn: 'Golden Arch', labelVi: 'Vòm Vàng' },
      { type: 'video', src: './assets/tiny-cat-clip.mp4', poster: './assets/tiny-cat-poster.webp', labelEn: 'Meet the Cat', labelVi: 'Clip Chú Mèo' },
    ],
    hotspots: [
      { id: '01', x: 52, y: 23, titleEn: 'Crescent Moon & Star Charm', descEn: 'A tiny golden moon and star suspended gently beneath the hand-carved shrine arch.', titleVi: 'Mặt Trăng & Ngôi Sao Vàng', descVi: 'Mặt trăng khuyết và ngôi sao ánh vàng nhỏ xíu treo nhẹ dưới mái vòm chạm khắc thủ công.' },
      { id: '02', x: 50, y: 59, titleEn: 'Hand-Sculpted Midnight Cat', descEn: 'Shaped entirely by hand from soft clay, painted with expressive golden eyes and a miniature crescent moon collar.', titleVi: 'Chú Mèo Đen Nặn Tay', descVi: 'Được nặn hoàn toàn bằng tay từ đất sét mềm, đôi mắt vàng tò mò và chiếc vòng cổ mặt trăng.' },
      { id: '03', x: 34, y: 42, titleEn: 'Floating Lantern Sky', descEn: 'Deep blue midnight backdrop painted in layered acrylic strokes with warm glowing miniature lanterns.', titleVi: 'Bầu Trời Đèn Hoa Đăng', descVi: 'Phông nền đêm xanh thẫm vẽ tay bằng màu acrylic nhiều lớp cùng những chiếc đèn lồng phát sáng ấm áp.' },
      { id: '04', x: 72, y: 44, titleEn: 'Gilded Ancient Pillars', descEn: 'Individually carved and brushed with antique metallic gold leaf accents.', titleVi: 'Cột Đá Cổ Mạ Vàng', descVi: 'Từng trụ cột được điêu khắc riêng và phủ lớp ánh vàng cổ điển tinh tế.' },
    ],
  },
  {
    id: 'cottage',
    status: 'available',
    nameEn: 'Secret Garden Cottage Tea Room',
    nameVi: 'Phòng Trà Khu Vườn Bí Mật',
    editionEn: 'EDITION 1 OF 1',
    editionVi: 'ĐỘC BẢN 1 / 1',
    storyEn: 'A palm-sized vintage woodland room where afternoon tea never ends. Complete with tiny sculpted pastries, a green floral teapot, a microscopic hand-painted copy of “The Secret Garden”, and a glowing fairy-light tree.',
    storyVi: 'Căn phòng gỗ cổ tích nhỏ gọn trong lòng bàn tay, nơi tiệc trà chiều không bao giờ kết thúc. Đầy đủ bánh ngọt nặn tay, ấm trà hoa xanh cổ điển, cuốn sách “The Secret Garden” siêu nhỏ và tán cây đèn lồng trái tim phát sáng.',
    etsyUrl: 'https://www.etsy.com/shop/PeachyByGiang',
    specs: [
      { labelEn: 'MEDIUM', valueEn: 'Clay, Felt & Miniature Wood', labelVi: 'CHẤT LIỆU', valueVi: 'Đất sét, Vải nỉ & Gỗ thu nhỏ' },
      { labelEn: 'LIGHTING', valueEn: 'Glowing Tree & Heart Lantern', labelVi: 'ÁNH SÁNG', valueVi: 'Cây đèn dây & Đèn trái tim' },
      { labelEn: 'HIGHLIGHT', valueEn: 'Micro “Secret Garden” Book', labelVi: 'ĐIỂM NHẤN', valueVi: 'Sách “Secret Garden” vẽ tay' },
      { labelEn: 'ORIGIN', valueEn: 'Handmade in Vietnam', labelVi: 'XUẤT XỨ', valueVi: 'Thủ công tại Việt Nam' },
    ],
    angles: [
      { type: 'image', src: './assets/cottage-full.webp', labelEn: 'Full Room', labelVi: 'Toàn Cảnh' },
      { type: 'image', src: './assets/cottage-tea.webp', labelEn: 'Tea Table', labelVi: 'Bàn Trà' },
      { type: 'image', src: './assets/cottage-window.webp', labelEn: 'Moonlit View', labelVi: 'Cửa Sổ Đêm' },
    ],
    hotspots: [
      { id: '01', x: 73, y: 46, titleEn: 'Glowing Heart Clay Lantern', descEn: 'Hanging from the enchanted tree branch—flip the switch and warm golden light shines through the tiny heart cutout.', titleVi: 'Đèn Lồng Trái Tim Phát Sáng', descVi: 'Treo trên cành cây cổ thụ — gạt công tắc là ánh sáng vàng ấm xuyên qua ô trái tim nhỏ xíu.' },
      { id: '02', x: 54, y: 58, titleEn: 'Miniature Woodland Tea Table', descEn: 'Freshly sculpted pastries, wild berries, and a hand-painted sage green floral teapot.', titleVi: 'Bàn Trà Khu Rừng Thu Nhỏ', descVi: 'Bánh ngọt mới ra lò, quả mọng rừng và ấm trà xanh hoa nhí vẽ tay tỉ mỉ.' },
      { id: '03', x: 41, y: 49, titleEn: 'Handcrafted Cottage Companion', descEn: 'Softly sculpted woodland girl with textured braids and a delicate floral dress.', titleVi: 'Cô Bé Trong Căn Nhà Gỗ', descVi: 'Tạo hình dịu dàng với bím tóc tết tay và chiếc váy hoa nhỏ xinh.' },
      { id: '04', x: 26, y: 27, titleEn: 'Tiny Bookshelf & Classics', descEn: 'Hand-bound miniature books resting above a vintage framed wildflower painting.', titleVi: 'Kệ Sách Cổ Điển Siêu Nhỏ', descVi: 'Những cuốn sách đóng bìa thủ công đặt ngay phía trên khung tranh hoa dại.' },
    ],
  },
];

const DEFAULT_NEXT_STORY = {
  visible: true,
  videoUrl: './assets/dragon-teaser.mp4',
  badgeEn: 'WORK IN PROGRESS · EDITION OF 1',
  badgeVi: 'ĐANG HOÀN THIỆN · ĐỘC BẢN 1 / 1',
  titleEn: 'A gentle white dragon is waking up.',
  titleVi: 'Chú rồng trắng dịu dàng sắp thức giấc.',
  descEn: 'Our upcoming enchanted lantern diorama is a single one-of-a-kind piece—hand-sculpted horn by horn at Giang’s desk and coming soon to Etsy.',
  descVi: 'Tác phẩm đèn lồng cổ tích tiếp theo chỉ có duy nhất một bản — được Giang nặn tay từng chiếc sừng nhỏ và sẽ sớm lên kệ Etsy.',
  ctaLabelEn: 'Follow Progress on Instagram',
  ctaLabelVi: 'Theo Dõi Tiến Độ Trên Instagram',
  ctaUrl: 'https://www.instagram.com/peachy.tinystudio',
};

const DEFAULT_FAQ = [
  {
    qEn: 'How are fragile clay dioramas protected during international shipping?',
    aEn: 'Every sculpture is sealed with a protective matte finish, cushioned in multi-layer soft foam inside a sturdy inner box, and double-boxed for international transit from Vietnam with full tracking.',
    qVi: 'Mô hình đất sét mỏng manh được bảo vệ thế nào khi gửi đi quốc tế?',
    aVi: 'Mỗi tác phẩm đều được phủ lớp bảo vệ chống bụi, bọc nhiều lớp mút xốp êm bên trong hộp cứng và đóng gói 2 lớp hộp cẩn thận khi gửi từ Việt Nam kèm mã theo dõi.',
  },
  {
    qEn: 'How do the built-in fairy lights and lanterns work?',
    aEn: 'Each diorama has discreet, low-heat warm LED lights powered by a hidden miniature battery pack with a simple on/off switch tucked neatly on the back or base.',
    qVi: 'Hệ thống đèn dây và đèn lồng mini hoạt động như thế nào?',
    aVi: 'Mỗi mô hình đều gắn sẵn đèn LED ánh vàng dịu không tỏa nhiệt, dùng hộp pin nhỏ gọn giấu khéo phía sau hoặc dưới đế kèm công tắc bật/tắt tiện lợi.',
  },
  {
    qEn: 'Can I request a custom pet sculpture or golden name plaque?',
    aEn: 'Yes! You can add a hand-lettered golden name to the back of any available shrine or message Giang on Etsy to discuss a bespoke miniature inspired by your own pet.',
    qVi: 'Tôi có thể đặt nặn thú cưng riêng hoặc viết tên ánh vàng không?',
    aVi: 'Hoàn toàn được! Bạn có thể nhờ Giang viết tay tên ánh vàng lên mặt sau bất kỳ mẫu nào có sẵn, hoặc nhắn tin trên Etsy để đặt làm riêng mô hình theo thú cưng của bạn.',
  },
  {
    qEn: 'Since pieces are 1-of-1, what if my favorite diorama is already adopted?',
    aEn: 'Because no molds are used, every diorama is truly one of a kind. Follow Peachy on Instagram or reach out via Contact Studio to hear about the next batch first.',
    qVi: 'Vì mỗi mẫu là độc bản 1-of-1, nếu tác phẩm tôi thích đã bán thì sao?',
    aVi: 'Do không dùng khuôn đúc nên mỗi tác phẩm đều là duy nhất. Bạn có thể theo dõi Peachy trên Instagram hoặc nhắn trực tiếp qua mục Liên Hệ để biết sớm đợt mở bán tiếp theo.',
  },
];

const DEFAULT_MAKER = {
  photoUrl: './assets/artist-giang.webp',
  tagEn: 'GIANG · FOUNDER & SCULPTOR',
  tagVi: 'GIANG · NGƯỜI SÁNG LẬP & NGHỆ NHÂN',
  titleEn: 'Sculpting tiny worlds to heal the inner child.',
  titleVi: 'Nặn nên những thế giới nhỏ để chữa lành đứa trẻ bên trong.',
  quoteEn: '“Whenever reality feels a bit too loud and overwhelming, my little desk becomes a quiet sanctuary. Shaping tiny lanterns, sleepy cats, and gentle dragons out of clay is my favorite way to slow down—and I hope each piece brings that same soft calm into your home.”',
  quoteVi: '“Mỗi khi thế giới ngoài kia trở nên quá ồn ào và vội vã, góc bàn nhỏ này là chốn trú ẩn bình yên của mình. Tự tay nặn từng chiếc đèn lồng, chú mèo ngái ngủ hay chú rồng nhỏ là cách mình sống chậm lại — và mong mỗi tác phẩm cũng mang chút dịu dàng ấy đến ngôi nhà của bạn.”',
  signEn: '— Giang, Peachy By Giang (Vietnam)',
  signVi: '— Giang, Peachy By Giang (Việt Nam)',
  etsyUrl: 'https://www.etsy.com/shop/PeachyByGiang',
  igUrl: 'https://www.instagram.com/peachy.tinystudio',
  threadsUrl: 'https://www.threads.net/@peachy.tinystudio',
  email: 'giangpeachy@gmail.com',
};

const DEFAULT_STUDIO_PHOTOS = [
  {
    src: './assets/studio-02.webp',
    thumbVi: '01 · Bậu Cửa Sổ',
    thumbEn: '01 · Window Sill',
    captionVi: 'Góc cửa sổ đầy nắng — nơi đặt những hũ màu, giấc mơ ban ngày và bầu trời buổi sớm.',
    captionEn: 'The sunlit window corner — paint jars, daydreams, and morning skies.',
  },
  {
    src: './assets/studio-03.webp',
    thumbVi: '02 · Bàn Chế Tác Nắng Chiều',
    thumbEn: '02 · Golden Hour Desk',
    captionVi: 'Nắng vàng buổi chiều trên bàn chế tác — hoa hướng dương đất sét, sách và sự tĩnh lặng.',
    captionEn: 'Golden hour on the crafting desk — tiny clay sunflowers, books, and quiet focus.',
  },
  {
    src: './assets/studio-01.webp',
    thumbVi: '03 · Khoảng Trời Yên Bình',
    thumbEn: '03 · Quiet Sky View',
    captionVi: 'Ngước nhìn lên giữa những giờ nặn tượng — một hơi thở nhẹ dưới bầu trời xanh.',
    captionEn: 'Looking up between sculpting hours — a calm breath under blue clouds.',
  },
];

const $ = (id) => document.getElementById(id);

let apiAvailable = false;
let serverRuntime = 'vercel';
let adminPassword = '';
let journalPosts = [];
let cmsContent = {};

// Creations state
let creationsList = structuredClone(DEFAULT_CREATIONS);
let activeCreationIdx = 0;
let activePinIdx = 0;

// FAQ state
let faqList = structuredClone(DEFAULT_FAQ);

// Next story & Maker & Studio pending media
let nextVideoUrl = DEFAULT_NEXT_STORY.videoUrl;
let nextVideoFile = null;
let makerPhotoUrl = DEFAULT_MAKER.photoUrl;
let makerPhotoFile = null;
let studioPhotosList = structuredClone(DEFAULT_STUDIO_PHOTOS);

// Background Music state
const DEFAULT_MUSIC_CONFIG = {
  enabled: true,
  autoplayMode: 'first-touch',
  playMode: 'playlist',
  defaultVolume: 25,
  activeTrackId: '',
  tracks: [],
};
let musicConfig = structuredClone(DEFAULT_MUSIC_CONFIG);
let muSelectedFile = null;

// Journal form state
let jSelectedFile = null;
let jPreviewUrl = null;

function setStatus(el, msg, isError = false, previewAnchor = '') {
  if (!el) return;
  el.classList.toggle('is-error', isError);
  if (previewAnchor && !isError) {
    const href = `./?cms=${Date.now()}#${previewAnchor}`;
    el.innerHTML = `${escapeHtml(msg)} <a href="${href}" style="color:var(--accent);text-decoration:underline;margin-left:0.4rem;">Xem ngay trên trang chủ →</a>`;
  } else {
    el.textContent = msg;
  }
}

const viewSiteLink = $('view-site-link');
if (viewSiteLink) {
  viewSiteLink.addEventListener('click', () => {
    viewSiteLink.href = `./?cms=${Date.now()}`;
  });
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Không thể đọc tệp cục bộ.'));
    reader.readAsDataURL(file);
  });
}

async function uploadMediaFile(file, folder = 'cms/media') {
  if (!apiAvailable) {
    if (file.size > 3.5 * 1024 * 1024) {
      throw new Error('Chế độ xem thử Local chỉ hỗ trợ tệp dưới 3.5 MB (trên VPS / Cloud hỗ trợ đến 50 MB).');
    }
    return await fileToDataUrl(file);
  }
  if (serverRuntime === 'vps') {
    const res = await fetch(`/api/upload?filename=${encodeURIComponent(file.name)}`, {
      method: 'POST',
      headers: {
        'x-admin-password': adminPassword,
        'x-upload-folder': folder,
        'content-type': file.type || 'application/octet-stream',
      },
      body: file,
    });
    const data = await res.json();
    if (!res.ok || !data.ok || !data.url) {
      throw new Error(data.error || 'Không thể tải tệp lên VPS.');
    }
    return data.url;
  }
  const { upload } = await import('https://esm.sh/@vercel/blob@2/client');
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const blob = await upload(`${folder}/${Date.now()}-${safeName}`, file, {
    access: 'public',
    handleUploadUrl: '/api/journal-upload',
    clientPayload: JSON.stringify({ password: adminPassword }),
  });
  return blob.url;
}

function readLocalStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
}

function writeLocalStorage(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (err) {
    throw new Error('Bộ nhớ trình duyệt đã đầy khi lưu tệp lớn ở chế độ Local. Hãy chọn ảnh nhỏ hơn hoặc đẩy lên Vercel Blob để lưu không giới hạn.');
  }
}

async function saveCmsSection(section, data) {
  if (!apiAvailable) {
    const local = readLocalStorage('peachy-local-cms', {});
    local[section] = data;
    writeLocalStorage('peachy-local-cms', local);
    cmsContent = local;
    return cmsContent;
  }
  const res = await fetch('/api/content', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'x-admin-password': adminPassword,
    },
    body: JSON.stringify({ section, data }),
  });
  const json = await res.json();
  if (!res.ok || !json.ok) throw new Error(json.error || 'Không thể lưu nội dung.');
  cmsContent = json.content || {};
  return cmsContent;
}

async function resetCmsSection(section) {
  if (!apiAvailable) {
    const local = readLocalStorage('peachy-local-cms', {});
    delete local[section];
    writeLocalStorage('peachy-local-cms', local);
    cmsContent = local;
    return cmsContent;
  }
  const res = await fetch(`/api/content?section=${encodeURIComponent(section)}`, {
    method: 'DELETE',
    headers: { 'x-admin-password': adminPassword },
  });
  const json = await res.json();
  if (!res.ok || !json.ok) throw new Error(json.error || 'Không thể khôi phục mặc định.');
  cmsContent = json.content || {};
  return cmsContent;
}

/* ==========================================================================
   Tabs Navigation
   ========================================================================== */
function activateAdminTab(target) {
  document.querySelectorAll('.cms-tab').forEach((b) => {
    const active = b.dataset.tab === target;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('.tab-panel').forEach((panel) => {
    panel.classList.toggle('is-hidden', panel.id !== `tab-${target}`);
  });
  if (target === 'content-studio' && window.PeachyAdminContentStudio) {
    window.PeachyAdminContentStudio.onTabActivated();
  }
}

document.querySelectorAll('.cms-tab').forEach((btn) => {
  btn.addEventListener('click', () => activateAdminTab(btn.dataset.tab));
});

window.__peachyAdminBridge = {
  getPassword: () => adminPassword,
  isApiAvailable: () => apiAvailable,
  getCmsContent: () => cmsContent,
  setCmsContent: (next) => { cmsContent = next || {}; },
  saveLocalCms: (section, data) => {
    const local = readLocalStorage('peachy-local-cms', {});
    local[section] = data;
    writeLocalStorage('peachy-local-cms', local);
    cmsContent = local;
  },
  openTab: (tabId) => activateAdminTab(tabId),
  getActivePublishedTheme: () => (cmsContent.theme && cmsContent.theme.activeTheme) || 'default',
};

/* ==========================================================================
   TAB 1: STUDIO JOURNAL (CREATE, READ, UPDATE, DELETE, PIN, HIDE)
   ========================================================================== */
const jDate = $('j-date');
jDate.value = new Date().toISOString().slice(0, 10);

function resetJournalForm() {
  $('j-edit-id').value = '';
  $('j-form-kicker').textContent = 'NEW ENTRY';
  $('j-form-title').textContent = 'Đăng bài viết ngắn mới';
  $('j-submit-btn').textContent = 'Đăng lên Studio Journal ✦';
  $('j-cancel-edit').classList.add('is-hidden');
  $('journal-form').reset();
  jDate.value = new Date().toISOString().slice(0, 10);
  handleJournalFile(null);
}

function handleJournalFile(file) {
  jSelectedFile = file || null;
  if (jPreviewUrl) {
    URL.revokeObjectURL(jPreviewUrl);
    jPreviewUrl = null;
  }
  const preview = $('j-preview');
  const info = $('j-file-info');
  if (!jSelectedFile) {
    preview.classList.add('is-hidden');
    preview.innerHTML = '';
    info.textContent = 'Hỗ trợ JPG, PNG, WebP, MP4, MOV (tối đa 50 MB)';
    return;
  }
  const mb = (jSelectedFile.size / (1024 * 1024)).toFixed(2);
  info.textContent = `${jSelectedFile.name} (${mb} MB)`;
  jPreviewUrl = URL.createObjectURL(jSelectedFile);
  preview.innerHTML = jSelectedFile.type.startsWith('video/')
    ? `<video src="${jPreviewUrl}" controls playsinline muted></video>`
    : `<img src="${jPreviewUrl}" alt="Preview" />`;
  preview.classList.remove('is-hidden');
}

$('j-file').addEventListener('change', (e) => handleJournalFile(e.target.files[0]));
$('j-cancel-edit').addEventListener('click', () => {
  resetJournalForm();
  setStatus($('j-status'), '');
});

function startEditJournalPost(post) {
  $('j-edit-id').value = post.id;
  $('j-form-kicker').textContent = 'EDITING POST';
  $('j-form-title').textContent = 'Chỉnh sửa bài viết';
  $('j-submit-btn').textContent = 'Lưu thay đổi bài viết ✦';
  $('j-cancel-edit').classList.remove('is-hidden');

  $('j-tag').value = post.tag || 'Studio Note';
  $('j-date').value = post.date || new Date().toISOString().slice(0, 10);
  $('j-cap-vi').value = post.captionVi || '';
  $('j-cap-en').value = post.captionEn || '';
  $('j-pinned').checked = Boolean(post.pinned);
  $('j-hidden').checked = Boolean(post.hidden);

  jSelectedFile = null;
  const preview = $('j-preview');
  preview.innerHTML = post.mediaType === 'video'
    ? `<video src="${escapeHtml(post.mediaUrl)}" controls playsinline muted></video>`
    : `<img src="${escapeHtml(post.mediaUrl)}" alt="Preview" />`;
  preview.classList.remove('is-hidden');
  $('j-file-info').textContent = 'Đang dùng ảnh/video hiện tại — chọn tệp mới nếu muốn thay thế';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderJournalList() {
  const listEl = $('j-list');
  if (!journalPosts.length) {
    listEl.innerHTML = '<div class="empty-note">Chưa có bài viết nào. Hãy đăng bài đầu tiên ở khung bên trái!</div>';
    return;
  }

  listEl.innerHTML = '';
  journalPosts.forEach((post) => {
    const row = document.createElement('div');
    row.className = `item-row${post.hidden ? ' is-hidden-post' : ''}`;
    const thumb = post.mediaType === 'video'
      ? `<video src="${escapeHtml(post.mediaUrl)}#t=0.2" muted playsinline preload="metadata"></video>`
      : `<img src="${escapeHtml(post.mediaUrl)}" alt="" loading="lazy" />`;
    const badges = `${post.pinned ? '[GHIM] ' : ''}${post.hidden ? '[ẨN] ' : ''}`;
    row.innerHTML = `
      <div class="item-thumb">${thumb}</div>
      <div>
        <div class="item-meta">${badges}${escapeHtml(post.tag || 'Studio Note')} · ${escapeHtml(post.date || '')}</div>
        <div class="item-cap">${escapeHtml(post.captionVi || post.captionEn || '')}</div>
        <div class="item-actions">
          <button type="button" class="btn-sm" data-act="edit">Sửa</button>
          <button type="button" class="btn-sm${post.pinned ? ' is-on' : ''}" data-act="pin">${post.pinned ? 'Bỏ ghim' : 'Ghim'}</button>
          <button type="button" class="btn-sm${post.hidden ? ' is-on' : ''}" data-act="hide">${post.hidden ? 'Hiện lại' : 'Ẩn bài'}</button>
          <button type="button" class="btn-sm is-danger" data-act="del">Xóa</button>
        </div>
      </div>
    `;

    row.querySelector('[data-act="edit"]').addEventListener('click', () => startEditJournalPost(post));
    row.querySelector('[data-act="pin"]').addEventListener('click', () => quickUpdateJournal(post.id, { pinned: !post.pinned }));
    row.querySelector('[data-act="hide"]').addEventListener('click', () => quickUpdateJournal(post.id, { hidden: !post.hidden }));
    row.querySelector('[data-act="del"]').addEventListener('click', () => deleteJournalPost(post.id));
    listEl.appendChild(row);
  });
}

async function quickUpdateJournal(id, patch) {
  if (!apiAvailable) {
    journalPosts = journalPosts.map((p) => (p.id === id ? { ...p, ...patch } : p));
    writeLocalStorage('peachy-local-journal', journalPosts);
    renderJournalList();
    return;
  }
  try {
    const res = await fetch('/api/journal', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'x-admin-password': adminPassword },
      body: JSON.stringify({ id, ...patch }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Lỗi cập nhật');
    journalPosts = data.posts || [];
    renderJournalList();
  } catch (err) {
    setStatus($('j-status'), err.message, true);
  }
}

async function deleteJournalPost(id) {
  if (!confirm('Xóa bài viết này khỏi Studio Journal?')) return;
  if (!apiAvailable) {
    journalPosts = journalPosts.filter((p) => p.id !== id);
    writeLocalStorage('peachy-local-journal', journalPosts);
    renderJournalList();
    setStatus($('j-status'), 'Đã xóa bài viết (Local).');
    return;
  }
  try {
    const res = await fetch(`/api/journal?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { 'x-admin-password': adminPassword },
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Lỗi xóa bài');
    journalPosts = data.posts || [];
    renderJournalList();
    setStatus($('j-status'), 'Đã xóa bài viết thành công.');
  } catch (err) {
    setStatus($('j-status'), err.message, true);
  }
}

$('journal-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const editId = $('j-edit-id').value.trim();
  const btn = $('j-submit-btn');
  const statusEl = $('j-status');

  if (!editId && !jSelectedFile) {
    setStatus(statusEl, 'Vui lòng chọn 1 hình ảnh hoặc video cho bài mới.', true);
    return;
  }

  btn.disabled = true;
  try {
    let mediaUrl = '';
    let mediaType = '';
    if (jSelectedFile) {
      setStatus(statusEl, 'Đang tải ảnh/video lên...');
      mediaUrl = await uploadMediaFile(jSelectedFile, 'journal/media');
      mediaType = jSelectedFile.type.startsWith('video/') ? 'video' : 'image';
    }

    const payload = {
      tag: $('j-tag').value,
      date: $('j-date').value,
      captionVi: $('j-cap-vi').value.trim(),
      captionEn: $('j-cap-en').value.trim() || $('j-cap-vi').value.trim(),
      pinned: $('j-pinned').checked,
      hidden: $('j-hidden').checked,
      ...(mediaUrl ? { mediaUrl, mediaType } : {}),
    };

    if (!apiAvailable) {
      if (editId) {
        journalPosts = journalPosts.map((p) => (p.id === editId ? { ...p, ...payload } : p));
      } else {
        journalPosts = [{ id: `local_${Date.now()}`, ...payload }, ...journalPosts];
      }
      writeLocalStorage('peachy-local-journal', journalPosts);
      renderJournalList();
      resetJournalForm();
      setStatus(statusEl, editId ? 'Đã cập nhật bài viết (Local)!' : 'Đã đăng bài mới (Local)!', false, 'journal');
      return;
    }

    setStatus(statusEl, editId ? 'Đang lưu thay đổi...' : 'Đang đăng bài...');
    const res = await fetch('/api/journal', {
      method: editId ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-password': adminPassword },
      body: JSON.stringify(editId ? { id: editId, ...payload } : payload),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || 'Không thể lưu bài viết.');
    journalPosts = data.posts || [];
    renderJournalList();
    resetJournalForm();
    setStatus(statusEl, editId ? 'Đã cập nhật bài viết thành công!' : 'Đã đăng bài lên Studio Journal!', false, 'journal');
  } catch (err) {
    setStatus(statusEl, err.message, true);
  } finally {
    btn.disabled = false;
  }
});

/* ==========================================================================
   TAB 2: CREATIONS (02 / AVAILABLE FOR ADOPTION) + VISUAL PIN EDITOR
   ========================================================================== */
function getActiveCreation() {
  if (!creationsList.length) creationsList = structuredClone(DEFAULT_CREATIONS);
  if (activeCreationIdx >= creationsList.length) activeCreationIdx = 0;
  return creationsList[activeCreationIdx];
}

function syncCreationFieldsToState() {
  const piece = getActiveCreation();
  piece.nameVi = $('c-name-vi').value.trim();
  piece.nameEn = $('c-name-en').value.trim() || piece.nameVi;
  piece.status = $('c-status-sel').value === 'adopted' ? 'adopted' : 'available';
  piece.etsyUrl = $('c-etsy-url').value.trim() || 'https://www.etsy.com/shop/PeachyByGiang';
  piece.storyVi = $('c-story-vi').value.trim();
  piece.storyEn = $('c-story-en').value.trim() || piece.storyVi;
  piece.leadTimeVi = $('c-lead-vi').value.trim();
  piece.leadTimeEn = $('c-lead-en').value.trim() || piece.leadTimeVi;
  piece.editionVi = $('c-edition-vi').value.trim() || 'ĐỘC BẢN 1 / 1';
  piece.editionEn = $('c-edition-en').value.trim() || 'EDITION 1 OF 1';
}

function renderCreationsSidebar() {
  const wrap = $('c-piece-list');
  wrap.innerHTML = '';
  creationsList.forEach((p, idx) => {
    const thumb = (p.angles && p.angles[0] && (p.angles[0].poster || p.angles[0].src)) || './assets/shrine-main.webp';
    const row = document.createElement('div');
    row.style.cssText = 'display:flex; gap:0.35rem; align-items:center;';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `piece-item-btn${idx === activeCreationIdx ? ' is-active' : ''}`;
    btn.style.flex = '1';
    btn.innerHTML = `
      <img src="${escapeHtml(thumb)}" alt="" />
      <div>
        <div class="piece-item-name">${String(idx + 1).padStart(2, '0')} · ${escapeHtml(p.nameVi || p.nameEn)}</div>
        <div class="piece-item-sub">${p.status === 'adopted' ? 'ADOPTED / ĐÃ BÁN' : 'AVAILABLE ON ETSY'}</div>
      </div>
    `;
    btn.addEventListener('click', () => {
      syncCreationFieldsToState();
      activeCreationIdx = idx;
      activePinIdx = 0;
      renderCreationEditor();
    });
    const orderBtns = document.createElement('div');
    orderBtns.style.cssText = 'display:flex; flex-direction:column; gap:0.2rem;';
    const upBtn = document.createElement('button');
    upBtn.type = 'button';
    upBtn.className = 'btn-sm';
    upBtn.textContent = '↑';
    upBtn.disabled = idx === 0;
    upBtn.title = 'Đưa lên trên';
    upBtn.addEventListener('click', () => {
      syncCreationFieldsToState();
      [creationsList[idx - 1], creationsList[idx]] = [creationsList[idx], creationsList[idx - 1]];
      if (activeCreationIdx === idx) activeCreationIdx = idx - 1;
      else if (activeCreationIdx === idx - 1) activeCreationIdx = idx;
      renderCreationEditor();
    });
    const dnBtn = document.createElement('button');
    dnBtn.type = 'button';
    dnBtn.className = 'btn-sm';
    dnBtn.textContent = '↓';
    dnBtn.disabled = idx === creationsList.length - 1;
    dnBtn.title = 'Đưa xuống dưới';
    dnBtn.addEventListener('click', () => {
      syncCreationFieldsToState();
      [creationsList[idx], creationsList[idx + 1]] = [creationsList[idx + 1], creationsList[idx]];
      if (activeCreationIdx === idx) activeCreationIdx = idx + 1;
      else if (activeCreationIdx === idx + 1) activeCreationIdx = idx;
      renderCreationEditor();
    });
    orderBtns.append(upBtn, dnBtn);
    row.append(btn, orderBtns);
    wrap.appendChild(row);
  });
}

function renderSpecsEditor() {
  const piece = getActiveCreation();
  if (!Array.isArray(piece.specs)) piece.specs = [];
  const list = $('c-specs-list');
  if (!list) return;
  list.innerHTML = '';
  piece.specs.forEach((sp, idx) => {
    const row = document.createElement('div');
    row.className = 'faq-card';
    row.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.45rem;">
        <span class="kicker" style="margin:0;">THÔNG SỐ #${idx + 1}</span>
        <button type="button" class="btn-sm is-danger" data-del-spec="${idx}">Xóa</button>
      </div>
      <div class="field-row">
        <div class="field" style="margin-bottom:0.45rem;"><label>Nhãn (VI)</label><input type="text" data-slvi="${idx}" value="${escapeHtml(sp.labelVi || sp.label || '')}" placeholder="KÍCH THƯỚC" /></div>
        <div class="field" style="margin-bottom:0.45rem;"><label>Giá trị (VI)</label><input type="text" data-svvi="${idx}" value="${escapeHtml(sp.valueVi || sp.value || '')}" placeholder="9 × 11 cm" /></div>
      </div>
      <div class="field-row">
        <div class="field" style="margin-bottom:0;"><label>Label (EN)</label><input type="text" data-slen="${idx}" value="${escapeHtml(sp.labelEn || sp.label || '')}" placeholder="DIMENSIONS" /></div>
        <div class="field" style="margin-bottom:0;"><label>Value (EN)</label><input type="text" data-sven="${idx}" value="${escapeHtml(sp.valueEn || sp.value || '')}" placeholder="9 × 11 cm" /></div>
      </div>
    `;
    row.querySelector(`[data-slvi="${idx}"]`).addEventListener('input', (e) => { sp.labelVi = e.target.value; });
    row.querySelector(`[data-svvi="${idx}"]`).addEventListener('input', (e) => { sp.valueVi = e.target.value; });
    row.querySelector(`[data-slen="${idx}"]`).addEventListener('input', (e) => { sp.labelEn = e.target.value; });
    row.querySelector(`[data-sven="${idx}"]`).addEventListener('input', (e) => { sp.valueEn = e.target.value; });
    row.querySelector(`[data-del-spec="${idx}"]`).addEventListener('click', () => {
      piece.specs.splice(idx, 1);
      renderSpecsEditor();
    });
    list.appendChild(row);
  });
}

function renderAnglesEditor() {
  const piece = getActiveCreation();
  const list = $('c-angles-list');
  list.innerHTML = '';
  piece.angles.forEach((ang, idx) => {
    const row = document.createElement('div');
    row.className = 'angle-row';
    const mediaHtml = ang.type === 'video'
      ? `<video src="${escapeHtml(ang.src)}#t=0.2" muted playsinline preload="metadata"></video>`
      : `<img src="${escapeHtml(ang.src)}" alt="" />`;
    row.innerHTML = `
      ${mediaHtml}
      <div class="field-row" style="gap:0.45rem;">
        <input type="text" data-ang-vi="${idx}" value="${escapeHtml(ang.labelVi || ang.labelEn || '')}" placeholder="Nhãn VI (vd: Đèn Đêm)" />
        <input type="text" data-ang-en="${idx}" value="${escapeHtml(ang.labelEn || ang.labelVi || '')}" placeholder="Label EN (vd: Night Glow)" />
      </div>
      <button type="button" class="btn-sm is-danger" data-del-ang="${idx}" ${piece.angles.length <= 1 ? 'disabled' : ''}>Xóa</button>
    `;
    row.querySelector(`[data-ang-vi="${idx}"]`).addEventListener('input', (e) => { ang.labelVi = e.target.value; });
    row.querySelector(`[data-ang-en="${idx}"]`).addEventListener('input', (e) => { ang.labelEn = e.target.value; });
    row.querySelector(`[data-del-ang="${idx}"]`).addEventListener('click', () => {
      if (piece.angles.length <= 1) return;
      piece.angles.splice(idx, 1);
      renderAnglesEditor();
      renderPinEditor();
    });
    list.appendChild(row);
  });
}

function renderPinEditor() {
  const piece = getActiveCreation();
  if (!Array.isArray(piece.hotspots)) piece.hotspots = [];
  const mainPhoto = (piece.angles && piece.angles[0] && piece.angles[0].type !== 'video' && piece.angles[0].src) || './assets/shrine-main.webp';
  $('c-pin-img').src = mainPhoto;

  const dotsWrap = $('c-pin-dots');
  dotsWrap.innerHTML = '';

  if (!piece.hotspots.length) {
    $('c-pin-active-label').textContent = '—';
    $('c-pin-coords').textContent = 'Chưa có pin';
    $('c-pin-title-vi').value = '';
    $('c-pin-desc-vi').value = '';
    $('c-pin-title-en').value = '';
    $('c-pin-desc-en').value = '';
    return;
  }

  if (activePinIdx >= piece.hotspots.length) activePinIdx = 0;

  piece.hotspots.forEach((spot, idx) => {
    spot.id = String(idx + 1).padStart(2, '0');
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `pin-dot${idx === activePinIdx ? ' is-active' : ''}`;
    dot.style.left = `${spot.x}%`;
    dot.style.top = `${spot.y}%`;
    dot.textContent = spot.id;
    dot.addEventListener('click', (e) => {
      e.stopPropagation();
      activePinIdx = idx;
      renderPinEditor();
    });
    dotsWrap.appendChild(dot);
  });

  const cur = piece.hotspots[activePinIdx];
  $('c-pin-active-label').textContent = cur.id;
  $('c-pin-coords').textContent = `${Math.round(cur.x)}%, ${Math.round(cur.y)}%`;
  $('c-pin-title-vi').value = cur.titleVi || '';
  $('c-pin-desc-vi').value = cur.descVi || '';
  $('c-pin-title-en').value = cur.titleEn || '';
  $('c-pin-desc-en').value = cur.descEn || '';
}

function renderCreationEditor() {
  const piece = getActiveCreation();
  renderCreationsSidebar();
  $('c-editor-heading').textContent = `Đang sửa: ${piece.nameVi || piece.nameEn}`;
  $('c-name-vi').value = piece.nameVi || '';
  $('c-name-en').value = piece.nameEn || '';
  $('c-status-sel').value = piece.status === 'adopted' ? 'adopted' : 'available';
  $('c-etsy-url').value = piece.etsyUrl || '';
  $('c-story-vi').value = piece.storyVi || '';
  $('c-story-en').value = piece.storyEn || '';
  $('c-lead-vi').value = piece.leadTimeVi || '';
  $('c-lead-en').value = piece.leadTimeEn || '';
  $('c-edition-vi').value = piece.editionVi || 'ĐỘC BẢN 1 / 1';
  $('c-edition-en').value = piece.editionEn || 'EDITION 1 OF 1';
  renderSpecsEditor();
  renderAnglesEditor();
  renderPinEditor();
}

if ($('c-add-spec')) {
  $('c-add-spec').addEventListener('click', () => {
    const piece = getActiveCreation();
    if (!Array.isArray(piece.specs)) piece.specs = [];
    piece.specs.push({ labelVi: 'THÔNG SỐ', valueVi: '', labelEn: 'SPEC', valueEn: '' });
    renderSpecsEditor();
  });
}

$('c-pin-canvas').addEventListener('click', (e) => {
  const piece = getActiveCreation();
  if (!piece.hotspots.length) return;
  const rect = $('c-pin-canvas').getBoundingClientRect();
  const x = Math.max(6, Math.min(94, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
  const y = Math.max(6, Math.min(94, Math.round(((e.clientY - rect.top) / rect.height) * 100)));
  piece.hotspots[activePinIdx].x = x;
  piece.hotspots[activePinIdx].y = y;
  renderPinEditor();
});

['c-pin-title-vi', 'c-pin-desc-vi', 'c-pin-title-en', 'c-pin-desc-en'].forEach((id) => {
  $(id).addEventListener('input', () => {
    const piece = getActiveCreation();
    const cur = piece.hotspots[activePinIdx];
    if (!cur) return;
    cur.titleVi = $('c-pin-title-vi').value;
    cur.descVi = $('c-pin-desc-vi').value;
    cur.titleEn = $('c-pin-title-en').value;
    cur.descEn = $('c-pin-desc-en').value;
  });
});

$('c-add-pin').addEventListener('click', () => {
  const piece = getActiveCreation();
  piece.hotspots.push({
    id: String(piece.hotspots.length + 1).padStart(2, '0'),
    x: 50,
    y: 50,
    titleVi: 'Chi tiết mới',
    descVi: 'Mô tả điểm nhấn thủ công...',
    titleEn: 'New Detail',
    descEn: 'Describe this handcrafted detail...',
  });
  activePinIdx = piece.hotspots.length - 1;
  renderPinEditor();
});

$('c-del-pin').addEventListener('click', () => {
  const piece = getActiveCreation();
  if (!piece.hotspots.length) return;
  piece.hotspots.splice(activePinIdx, 1);
  activePinIdx = Math.max(0, activePinIdx - 1);
  renderPinEditor();
});

$('c-angle-file').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const info = $('c-angle-upload-info');
  info.textContent = 'Đang tải tệp lên...';
  try {
    const url = await uploadMediaFile(file, 'cms/creations');
    const isVideo = file.type.startsWith('video/');
    const piece = getActiveCreation();
    piece.angles.push({
      type: isVideo ? 'video' : 'image',
      src: url,
      labelVi: isVideo ? 'Clip thực tế' : `Góc ${piece.angles.length + 1}`,
      labelEn: isVideo ? 'Video Clip' : `Angle ${piece.angles.length + 1}`,
    });
    renderAnglesEditor();
    renderPinEditor();
    renderCreationsSidebar();
    info.textContent = '✓ Đã thêm góc chụp mới — nhớ bấm “Lưu tất cả Tác phẩm”!';
  } catch (err) {
    info.textContent = err.message;
  } finally {
    e.target.value = '';
  }
});

$('c-add-piece').addEventListener('click', () => {
  syncCreationFieldsToState();
  creationsList.push({
    id: `piece_${Date.now()}`,
    status: 'available',
    nameVi: 'Tác phẩm mới',
    nameEn: 'New Miniature Piece',
    editionVi: 'ĐỘC BẢN 1 / 1',
    editionEn: 'EDITION 1 OF 1',
    storyVi: 'Mô tả câu chuyện của tác phẩm thủ công này...',
    storyEn: 'Tell the story of this handcrafted miniature...',
    etsyUrl: 'https://www.etsy.com/shop/PeachyByGiang',
    specs: [
      { labelEn: 'MEDIUM', valueEn: 'Soft Clay & Miniature Wood', labelVi: 'CHẤT LIỆU', valueVi: 'Đất sét mềm & Gỗ mini' },
      { labelEn: 'LIGHTING', valueEn: 'Built-in Warm LED Switch', labelVi: 'ÁNH SÁNG', valueVi: 'Đèn LED vàng ấm' },
      { labelEn: 'EDITION', valueEn: '1-of-1 Handmade', labelVi: 'PHIÊN BẢN', valueVi: 'Độc bản 1 / 1' },
      { labelEn: 'ORIGIN', valueEn: 'Handmade in Vietnam', labelVi: 'XUẤT XỨ', valueVi: 'Thủ công tại Việt Nam' },
    ],
    angles: [{ type: 'image', src: './assets/shrine-main.webp', labelVi: 'Góc Chính', labelEn: 'Main View' }],
    hotspots: [{ id: '01', x: 50, y: 50, titleVi: 'Chi tiết nổi bật', descVi: 'Nặn tay hoàn toàn từ đất sét mềm.', titleEn: 'Handcrafted Highlight', descEn: 'Sculpted entirely by hand.' }],
  });
  activeCreationIdx = creationsList.length - 1;
  activePinIdx = 0;
  renderCreationEditor();
});

$('c-delete-piece').addEventListener('click', () => {
  if (creationsList.length <= 1) {
    setStatus($('c-status'), 'Cần giữ lại ít nhất 1 tác phẩm trên trang.', true);
    return;
  }
  if (!confirm('Xóa tác phẩm này khỏi danh sách?')) return;
  creationsList.splice(activeCreationIdx, 1);
  activeCreationIdx = 0;
  activePinIdx = 0;
  renderCreationEditor();
});

$('c-save-all').addEventListener('click', async () => {
  syncCreationFieldsToState();
  const btn = $('c-save-all');
  btn.disabled = true;
  setStatus($('c-status'), 'Đang lưu danh sách tác phẩm...');
  try {
    await saveCmsSection('creations', creationsList);
    renderCreationsSidebar();
    setStatus($('c-status'), 'Đã lưu toàn bộ tác phẩm lên trang chủ!', false, 'creations');
  } catch (err) {
    setStatus($('c-status'), err.message, true);
  } finally {
    btn.disabled = false;
  }
});

$('c-reset-default').addEventListener('click', async () => {
  if (!confirm('Khôi phục lại 2 tác phẩm mặc định ban đầu?')) return;
  try {
    await resetCmsSection('creations');
    creationsList = structuredClone(DEFAULT_CREATIONS);
    activeCreationIdx = 0;
    activePinIdx = 0;
    renderCreationEditor();
    setStatus($('c-status'), 'Đã khôi phục 2 tác phẩm mặc định.');
  } catch (err) {
    setStatus($('c-status'), err.message, true);
  }
});

/* ==========================================================================
   TAB 3: NEXT STORY (07 / #waitlist)
   ========================================================================== */
function renderNextStoryEditor() {
  const ns = { ...DEFAULT_NEXT_STORY, ...(cmsContent.nextStory || {}) };
  nextVideoUrl = ns.videoUrl || DEFAULT_NEXT_STORY.videoUrl;
  nextVideoFile = null;
  $('n-visible').checked = ns.visible !== false;
  $('n-badge-vi').value = ns.badgeVi || '';
  $('n-badge-en').value = ns.badgeEn || '';
  $('n-title-vi').value = ns.titleVi || '';
  $('n-title-en').value = ns.titleEn || '';
  $('n-desc-vi').value = ns.descVi || '';
  $('n-desc-en').value = ns.descEn || '';
  $('n-cta-vi').value = ns.ctaLabelVi || '';
  $('n-cta-en').value = ns.ctaLabelEn || '';
  $('n-cta-url').value = ns.ctaUrl || '';
  $('n-preview').innerHTML = `<video src="${escapeHtml(nextVideoUrl)}" controls playsinline muted></video>`;
}

$('n-file').addEventListener('change', (e) => {
  const file = e.target.files[0];
  nextVideoFile = file || null;
  if (!file) return;
  $('n-file-info').textContent = `${file.name} (${(file.size / 1048576).toFixed(2)} MB)`;
  $('n-preview').innerHTML = `<video src="${URL.createObjectURL(file)}" controls playsinline muted></video>`;
});

$('next-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = $('n-save-btn');
  btn.disabled = true;
  try {
    let vidUrl = nextVideoUrl;
    if (nextVideoFile) {
      setStatus($('n-status'), 'Đang tải video teaser lên...');
      vidUrl = await uploadMediaFile(nextVideoFile, 'cms/next-story');
      nextVideoUrl = vidUrl;
      nextVideoFile = null;
    }
    setStatus($('n-status'), 'Đang lưu mục 07...');
    await saveCmsSection('nextStory', {
      visible: $('n-visible').checked,
      videoUrl: vidUrl,
      badgeVi: $('n-badge-vi').value.trim(),
      badgeEn: $('n-badge-en').value.trim(),
      titleVi: $('n-title-vi').value.trim(),
      titleEn: $('n-title-en').value.trim(),
      descVi: $('n-desc-vi').value.trim(),
      descEn: $('n-desc-en').value.trim(),
      ctaLabelVi: $('n-cta-vi').value.trim(),
      ctaLabelEn: $('n-cta-en').value.trim(),
      ctaUrl: $('n-cta-url').value.trim(),
    });
    setStatus($('n-status'), 'Đã lưu mục Câu chuyện sắp ra mắt!', false, 'waitlist');
  } catch (err) {
    setStatus($('n-status'), err.message, true);
  } finally {
    btn.disabled = false;
  }
});

$('n-reset-btn').addEventListener('click', async () => {
  if (!confirm('Khôi phục mục 07 về mặc định ban đầu?')) return;
  await resetCmsSection('nextStory');
  renderNextStoryEditor();
  setStatus($('n-status'), 'Đã khôi phục mặc định.');
});

/* ==========================================================================
   TAB 4: COLLECTOR FAQ (08 / #faq)
   ========================================================================== */
function renderFaqEditor() {
  const wrap = $('f-list');
  wrap.innerHTML = '';
  faqList.forEach((item, idx) => {
    const box = document.createElement('div');
    box.className = 'faq-card';
    box.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.55rem;">
        <span class="kicker" style="margin:0;">CÂU HỎI #${idx + 1}</span>
        <div class="btn-row">
          <button type="button" class="btn-sm" data-up="${idx}" ${idx === 0 ? 'disabled' : ''}>↑</button>
          <button type="button" class="btn-sm" data-dn="${idx}" ${idx === faqList.length - 1 ? 'disabled' : ''}>↓</button>
          <button type="button" class="btn-sm is-danger" data-rm="${idx}">Xóa</button>
        </div>
      </div>
      <div class="field-row">
        <div class="field"><label>Câu hỏi (VI)</label><input type="text" data-qvi="${idx}" value="${escapeHtml(item.qVi || '')}" /></div>
        <div class="field"><label>Question (EN)</label><input type="text" data-qen="${idx}" value="${escapeHtml(item.qEn || '')}" /></div>
      </div>
      <div class="field-row">
        <div class="field"><label>Trả lời (VI)</label><textarea rows="2" data-avi="${idx}">${escapeHtml(item.aVi || '')}</textarea></div>
        <div class="field"><label>Answer (EN)</label><textarea rows="2" data-aen="${idx}">${escapeHtml(item.aEn || '')}</textarea></div>
      </div>
    `;
    box.querySelector(`[data-qvi="${idx}"]`).addEventListener('input', (e) => { item.qVi = e.target.value; });
    box.querySelector(`[data-qen="${idx}"]`).addEventListener('input', (e) => { item.qEn = e.target.value; });
    box.querySelector(`[data-avi="${idx}"]`).addEventListener('input', (e) => { item.aVi = e.target.value; });
    box.querySelector(`[data-aen="${idx}"]`).addEventListener('input', (e) => { item.aEn = e.target.value; });
    box.querySelector(`[data-up="${idx}"]`).addEventListener('click', () => {
      if (idx === 0) return;
      [faqList[idx - 1], faqList[idx]] = [faqList[idx], faqList[idx - 1]];
      renderFaqEditor();
    });
    box.querySelector(`[data-dn="${idx}"]`).addEventListener('click', () => {
      if (idx >= faqList.length - 1) return;
      [faqList[idx], faqList[idx + 1]] = [faqList[idx + 1], faqList[idx]];
      renderFaqEditor();
    });
    box.querySelector(`[data-rm="${idx}"]`).addEventListener('click', () => {
      faqList.splice(idx, 1);
      renderFaqEditor();
    });
    wrap.appendChild(box);
  });
}

$('f-add-btn').addEventListener('click', () => {
  faqList.push({ qVi: '', aVi: '', qEn: '', aEn: '' });
  renderFaqEditor();
});

$('f-save-btn').addEventListener('click', async () => {
  const clean = faqList.filter((i) => (i.qVi || i.qEn).trim());
  const btn = $('f-save-btn');
  btn.disabled = true;
  setStatus($('f-status'), 'Đang lưu FAQ...');
  try {
    await saveCmsSection('faq', clean);
    faqList = clean.length ? clean : structuredClone(DEFAULT_FAQ);
    renderFaqEditor();
    setStatus($('f-status'), 'Đã lưu danh sách FAQ lên trang chủ!', false, 'faq');
  } catch (err) {
    setStatus($('f-status'), err.message, true);
  } finally {
    btn.disabled = false;
  }
});

$('f-reset-btn').addEventListener('click', async () => {
  if (!confirm('Khôi phục lại 4 câu hỏi FAQ gốc?')) return;
  await resetCmsSection('faq');
  faqList = structuredClone(DEFAULT_FAQ);
  renderFaqEditor();
  setStatus($('f-status'), 'Đã khôi phục 4 câu hỏi gốc.');
});

/* ==========================================================================
   TAB 5: MEET GIANG (05 / #story)
   ========================================================================== */
function renderMakerEditor() {
  const mk = { ...DEFAULT_MAKER, ...(cmsContent.maker || {}) };
  makerPhotoUrl = mk.photoUrl || DEFAULT_MAKER.photoUrl;
  makerPhotoFile = null;
  $('m-tag-vi').value = mk.tagVi || '';
  $('m-tag-en').value = mk.tagEn || '';
  $('m-title-vi').value = mk.titleVi || '';
  $('m-title-en').value = mk.titleEn || '';
  $('m-quote-vi').value = mk.quoteVi || '';
  $('m-quote-en').value = mk.quoteEn || '';
  $('m-sign-vi').value = mk.signVi || '';
  $('m-sign-en').value = mk.signEn || '';
  $('m-etsy').value = mk.etsyUrl || '';
  $('m-ig').value = mk.igUrl || '';
  $('m-threads').value = mk.threadsUrl || '';
  $('m-email').value = mk.email || 'giangpeachy@gmail.com';
  $('m-preview').innerHTML = `<img src="${escapeHtml(makerPhotoUrl)}" alt="Giang portrait" />`;
}

$('m-file').addEventListener('change', (e) => {
  const file = e.target.files[0];
  makerPhotoFile = file || null;
  if (!file) return;
  $('m-file-info').textContent = `${file.name} (${(file.size / 1048576).toFixed(2)} MB)`;
  $('m-preview').innerHTML = `<img src="${URL.createObjectURL(file)}" alt="Preview" />`;
});

$('maker-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = $('m-save-btn');
  btn.disabled = true;
  try {
    let imgUrl = makerPhotoUrl;
    if (makerPhotoFile) {
      setStatus($('m-status'), 'Đang tải ảnh chân dung lên...');
      imgUrl = await uploadMediaFile(makerPhotoFile, 'cms/maker');
      makerPhotoUrl = imgUrl;
      makerPhotoFile = null;
    }
    setStatus($('m-status'), 'Đang lưu hồ sơ Meet Giang...');
    await saveCmsSection('maker', {
      photoUrl: imgUrl,
      tagVi: $('m-tag-vi').value.trim(),
      tagEn: $('m-tag-en').value.trim(),
      titleVi: $('m-title-vi').value.trim(),
      titleEn: $('m-title-en').value.trim(),
      quoteVi: $('m-quote-vi').value.trim(),
      quoteEn: $('m-quote-en').value.trim(),
      signVi: $('m-sign-vi').value.trim(),
      signEn: $('m-sign-en').value.trim(),
      etsyUrl: $('m-etsy').value.trim(),
      igUrl: $('m-ig').value.trim(),
      threadsUrl: $('m-threads').value.trim(),
      email: $('m-email').value.trim() || 'giangpeachy@gmail.com',
    });
    setStatus($('m-status'), 'Đã cập nhật hồ sơ Meet Giang!', false, 'story');
    if (apiAvailable) loadInquiries();
  } catch (err) {
    setStatus($('m-status'), err.message, true);
  } finally {
    btn.disabled = false;
  }
});

$('m-reset-btn').addEventListener('click', async () => {
  if (!confirm('Khôi phục hồ sơ Meet Giang về mặc định?')) return;
  await resetCmsSection('maker');
  renderMakerEditor();
  setStatus($('m-status'), 'Đã khôi phục mặc định.');
});

/* ==========================================================================
   Boot & Authentication
   ========================================================================== */
async function hydrateAllTabs() {
  if (!apiAvailable) {
    const rawJournal = localStorage.getItem('peachy-local-journal');
    if (rawJournal === null) {
      journalPosts = structuredClone(DEFAULT_JOURNAL_POSTS);
      writeLocalStorage('peachy-local-journal', journalPosts);
    } else {
      journalPosts = readLocalStorage('peachy-local-journal', []);
    }
    cmsContent = readLocalStorage('peachy-local-cms', {});
  } else {
    try {
      const [jRes, cRes] = await Promise.all([
        fetch('/api/journal?all=1', { cache: 'no-store' }),
        fetch('/api/content?includeDrafts=1', {
          cache: 'no-store',
          headers: adminPassword ? { 'x-admin-password': adminPassword } : {},
        }),
      ]);
      const jData = jRes.ok ? await jRes.json() : { posts: [] };
      const cData = cRes.ok ? await cRes.json() : { content: {} };
      journalPosts = Array.isArray(jData.posts) ? jData.posts : [];
      cmsContent = cData.content || {};
    } catch (_) {
      journalPosts = [];
      cmsContent = {};
    }
  }

  creationsList = Array.isArray(cmsContent.creations) && cmsContent.creations.length
    ? structuredClone(cmsContent.creations)
    : structuredClone(DEFAULT_CREATIONS);
  faqList = Array.isArray(cmsContent.faq) && cmsContent.faq.length
    ? structuredClone(cmsContent.faq)
    : structuredClone(DEFAULT_FAQ);

  renderJournalList();
  renderCreationEditor();
  renderNextStoryEditor();
  renderFaqEditor();
  renderMakerEditor();
  renderStudioEditor();
  renderMusicEditor();
  renderAppearanceEditor();
  if (window.PeachyAdminContentStudio && typeof window.PeachyAdminContentStudio.hydrate === 'function') {
    window.PeachyAdminContentStudio.hydrate(cmsContent);
  }
  await loadInquiries();
}

/* ==========================================================================
   TAB 5B: TINY STUDIO CORNER (06 / #studio 3-Photo Slideshow)
   ========================================================================== */
function renderStudioEditor() {
  const saved = cmsContent.studio && Array.isArray(cmsContent.studio.photos) && cmsContent.studio.photos.length
    ? cmsContent.studio.photos
    : DEFAULT_STUDIO_PHOTOS;
  studioPhotosList = DEFAULT_STUDIO_PHOTOS.map((def, idx) => ({ ...def, ...(saved[idx] || {}) }));

  const wrap = $('s-list');
  if (!wrap) return;
  wrap.innerHTML = '';
  studioPhotosList.forEach((ph, idx) => {
    const card = document.createElement('div');
    card.className = 'faq-card';
    card.innerHTML = `
      <div style="display:flex; gap:0.85rem; align-items:center; margin-bottom:0.65rem;">
        <img src="${escapeHtml(ph.src)}" alt="" id="s-img-${idx}" style="width:82px; height:54px; object-fit:cover; border-radius:0.5rem; background:#070A13; border:1px solid var(--border);" />
        <div style="flex:1;">
          <div class="kicker" style="margin-bottom:0.25rem;">ẢNH STUDIO #${idx + 1}</div>
          <label class="btn-sm" style="display:inline-block; cursor:pointer;">
            Đổi ảnh #${idx + 1}
            <input type="file" accept="image/*" data-sfile="${idx}" style="display:none;" />
          </label>
          <span id="s-info-${idx}" style="font-size:0.74rem; color:var(--muted); margin-left:0.45rem;"></span>
        </div>
      </div>
      <div class="field-row">
        <div class="field"><label>Nhãn nhỏ (VI)</label><input type="text" data-stvi="${idx}" value="${escapeHtml(ph.thumbVi || '')}" /></div>
        <div class="field"><label>Thumb Label (EN)</label><input type="text" data-sten="${idx}" value="${escapeHtml(ph.thumbEn || '')}" /></div>
      </div>
      <div class="field-row">
        <div class="field" style="margin-bottom:0;"><label>Chú thích ảnh (VI)</label><textarea rows="2" data-scvi="${idx}">${escapeHtml(ph.captionVi || '')}</textarea></div>
        <div class="field" style="margin-bottom:0;"><label>Caption (EN)</label><textarea rows="2" data-scen="${idx}">${escapeHtml(ph.captionEn || '')}</textarea></div>
      </div>
    `;
    card.querySelector(`[data-stvi="${idx}"]`).addEventListener('input', (e) => { ph.thumbVi = e.target.value; });
    card.querySelector(`[data-sten="${idx}"]`).addEventListener('input', (e) => { ph.thumbEn = e.target.value; });
    card.querySelector(`[data-scvi="${idx}"]`).addEventListener('input', (e) => { ph.captionVi = e.target.value; });
    card.querySelector(`[data-scen="${idx}"]`).addEventListener('input', (e) => { ph.captionEn = e.target.value; });
    card.querySelector(`[data-sfile="${idx}"]`).addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const info = $(`s-info-${idx}`);
      info.textContent = 'Đang tải...';
      try {
        const url = await uploadMediaFile(file, 'cms/studio');
        ph.src = url;
        $(`s-img-${idx}`).src = url;
        info.textContent = 'Đã tải ảnh mới (bấm Lưu ảnh Studio)';
      } catch (err) {
        info.textContent = err.message;
      } finally {
        e.target.value = '';
      }
    });
    wrap.appendChild(card);
  });
}

if ($('s-save-btn')) {
  $('s-save-btn').addEventListener('click', async () => {
    const btn = $('s-save-btn');
    btn.disabled = true;
    setStatus($('s-status'), 'Đang lưu ảnh Studio...');
    try {
      await saveCmsSection('studio', { photos: studioPhotosList });
      setStatus($('s-status'), 'Đã cập nhật 3 ảnh góc Studio lên trang chủ!', false, 'studio');
    } catch (err) {
      setStatus($('s-status'), err.message, true);
    } finally {
      btn.disabled = false;
    }
  });
}

if ($('s-reset-btn')) {
  $('s-reset-btn').addEventListener('click', async () => {
    if (!confirm('Khôi phục 3 ảnh góc Studio về mặc định?')) return;
    await resetCmsSection('studio');
    renderStudioEditor();
    setStatus($('s-status'), 'Đã khôi phục 3 ảnh mặc định.');
  });
}

/* ==========================================================================
   TAB 7: BACKGROUND MUSIC LIBRARY & PLAYBACK SETTINGS
   ========================================================================== */
function normalizeMusicConfig(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const tracks = Array.isArray(src.tracks)
    ? src.tracks
        .filter((t) => t && typeof t === 'object' && String(t.url || '').trim())
        .map((t, i) => ({
          id: String(t.id || `trk_${i + 1}`),
          title: String(t.title || `Track ${i + 1}`).trim().slice(0, 80),
          subtitle: String(t.subtitle || '').trim().slice(0, 80),
          url: String(t.url || '').trim(),
        }))
    : [];
  const activeExists = tracks.some((t) => t.id === src.activeTrackId);
  const vol = Number(src.defaultVolume);
  return {
    enabled: src.enabled !== false,
    autoplayMode: src.autoplayMode === 'manual' ? 'manual' : 'first-touch',
    playMode: src.playMode === 'single' ? 'single' : 'playlist',
    defaultVolume: Number.isFinite(vol) ? Math.min(80, Math.max(5, Math.round(vol))) : 25,
    activeTrackId: activeExists ? String(src.activeTrackId) : (tracks[0] ? tracks[0].id : ''),
    tracks,
  };
}

function collectMusicFormSettings() {
  if ($('mu-enabled')) musicConfig.enabled = $('mu-enabled').checked;
  if ($('mu-autoplay')) musicConfig.autoplayMode = $('mu-autoplay').value === 'manual' ? 'manual' : 'first-touch';
  if ($('mu-playmode')) musicConfig.playMode = $('mu-playmode').value === 'single' ? 'single' : 'playlist';
  if ($('mu-volume')) {
    const v = Number($('mu-volume').value);
    musicConfig.defaultVolume = Number.isFinite(v) ? Math.min(80, Math.max(5, Math.round(v))) : 25;
  }
}

function renderMusicEditor() {
  musicConfig = normalizeMusicConfig(cmsContent.music);
  if ($('mu-enabled')) $('mu-enabled').checked = musicConfig.enabled;
  if ($('mu-autoplay')) $('mu-autoplay').value = musicConfig.autoplayMode;
  if ($('mu-playmode')) $('mu-playmode').value = musicConfig.playMode;
  if ($('mu-volume')) $('mu-volume').value = String(musicConfig.defaultVolume);
  if ($('mu-volume-val')) $('mu-volume-val').textContent = `${musicConfig.defaultVolume}%`;
  renderMusicTrackList();
}

function renderMusicTrackList() {
  const wrap = $('mu-track-list');
  if (!wrap) return;
  if (!musicConfig.tracks.length) {
    wrap.innerHTML = `<div class="empty-note">Chưa có bản nhạc nào. Giang hãy chọn file nhạc (.mp3, .m4a...) hoặc dán link ở cột bên trái để thêm nhạc nền cho trang chủ nhé!</div>`;
    return;
  }

  wrap.innerHTML = '';
  musicConfig.tracks.forEach((trk, idx) => {
    const isActive = trk.id === musicConfig.activeTrackId || (!musicConfig.activeTrackId && idx === 0);
    const card = document.createElement('div');
    card.className = `music-track-card${isActive ? ' is-active' : ''}`;
    card.innerHTML = `
      <div class="music-track-head">
        <div style="flex:1; min-width:180px;">
          <div class="music-track-title">${escapeHtml(trk.title || 'Untitled Track')}</div>
          ${trk.subtitle ? `<div class="music-track-sub">${escapeHtml(trk.subtitle)}</div>` : ''}
        </div>
        <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
          <button type="button" class="btn-sm${isActive ? ' is-on' : ''}" data-mu-active="${idx}">${isActive ? '★ Bài chính' : 'Chọn làm bài chính'}</button>
          ${musicConfig.tracks.length > 1 ? `<button type="button" class="btn-sm" data-mu-up="${idx}" ${idx === 0 ? 'disabled' : ''} title="Đưa lên">↑</button>` : ''}
          ${musicConfig.tracks.length > 1 ? `<button type="button" class="btn-sm" data-mu-down="${idx}" ${idx === musicConfig.tracks.length - 1 ? 'disabled' : ''} title="Đưa xuống">↓</button>` : ''}
          <button type="button" class="btn-sm is-danger" data-mu-del="${idx}">Xóa</button>
        </div>
      </div>
      <div class="field-row">
        <div class="field" style="margin-bottom:0;"><label>Tên bài hiển thị</label><input type="text" maxlength="80" data-mu-title="${idx}" value="${escapeHtml(trk.title || '')}" /></div>
        <div class="field" style="margin-bottom:0;"><label>Nghệ sĩ / Mood</label><input type="text" maxlength="80" data-mu-sub="${idx}" value="${escapeHtml(trk.subtitle || '')}" /></div>
      </div>
      <audio class="music-audio-preview" controls preload="metadata" src="${escapeHtml(trk.url)}"></audio>
    `;

    card.querySelector(`[data-mu-title="${idx}"]`).addEventListener('input', (e) => {
      trk.title = e.target.value;
    });
    card.querySelector(`[data-mu-sub="${idx}"]`).addEventListener('input', (e) => {
      trk.subtitle = e.target.value;
    });
    card.querySelector(`[data-mu-active="${idx}"]`).addEventListener('click', () => {
      musicConfig.activeTrackId = trk.id;
      renderMusicTrackList();
      setStatus($('mu-status'), `Đã chọn "${trk.title || 'bài hát'}" làm bài chính (bấm Lưu cấu hình nhạc ♪).`);
    });

    const upBtn = card.querySelector(`[data-mu-up="${idx}"]`);
    if (upBtn) {
      upBtn.addEventListener('click', () => {
        if (idx <= 0) return;
        const [moved] = musicConfig.tracks.splice(idx, 1);
        musicConfig.tracks.splice(idx - 1, 0, moved);
        renderMusicTrackList();
      });
    }
    const downBtn = card.querySelector(`[data-mu-down="${idx}"]`);
    if (downBtn) {
      downBtn.addEventListener('click', () => {
        if (idx >= musicConfig.tracks.length - 1) return;
        const [moved] = musicConfig.tracks.splice(idx, 1);
        musicConfig.tracks.splice(idx + 1, 0, moved);
        renderMusicTrackList();
      });
    }
    card.querySelector(`[data-mu-del="${idx}"]`).addEventListener('click', () => {
      if (!confirm(`Xóa bài "${trk.title || 'này'}" khỏi thư viện?`)) return;
      const wasActive = musicConfig.activeTrackId === trk.id;
      musicConfig.tracks.splice(idx, 1);
      if (wasActive) {
        musicConfig.activeTrackId = musicConfig.tracks[0] ? musicConfig.tracks[0].id : '';
      }
      renderMusicTrackList();
      setStatus($('mu-status'), 'Đã gỡ bài khỏi danh sách (bấm Lưu cấu hình nhạc ♪ để cập nhật trang chủ).');
    });

    wrap.appendChild(card);
  });
}

function handleMusicFilePick(file) {
  if (!file) return;
  const isAudioMime = /^audio\//i.test(file.type || '');
  const isAudioExt = /\.(mp3|m4a|ogg|wav|aac|webm)$/i.test(file.name || '');
  if (!isAudioMime && !isAudioExt) {
    setStatus($('mu-upload-status'), 'Vui lòng chọn đúng file âm thanh (.mp3, .m4a, .ogg, .wav, .aac).', true);
    return;
  }
  muSelectedFile = file;
  const mb = (file.size / 1048576).toFixed(2);
  if ($('mu-file-label')) {
    $('mu-file-label').textContent = `Đã chọn: ${file.name} (${mb} MB)`;
  }
  if ($('mu-title') && !$('mu-title').value.trim()) {
    $('mu-title').value = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim().slice(0, 80);
  }
  setStatus(
    $('mu-upload-status'),
    file.size > 15 * 1024 * 1024
      ? 'File hơi lớn (>15 MB), khách dùng 4G có thể tải chậm một chút. Bấm "+ Thêm bài vào thư viện" để upload.'
      : 'Sẵn sàng! Bấm "+ Thêm bài vào thư viện" để tải lên.'
  );
}

if ($('mu-file')) {
  $('mu-file').addEventListener('change', (e) => {
    handleMusicFilePick(e.target.files[0]);
  });
}

if ($('mu-dropzone')) {
  $('mu-dropzone').addEventListener('dragover', (e) => {
    e.preventDefault();
    $('mu-dropzone').classList.add('is-drag');
  });
  $('mu-dropzone').addEventListener('dragleave', () => {
    $('mu-dropzone').classList.remove('is-drag');
  });
  $('mu-dropzone').addEventListener('drop', (e) => {
    e.preventDefault();
    $('mu-dropzone').classList.remove('is-drag');
    if (e.dataTransfer && e.dataTransfer.files[0]) {
      handleMusicFilePick(e.dataTransfer.files[0]);
    }
  });
}

if ($('mu-volume')) {
  $('mu-volume').addEventListener('input', (e) => {
    if ($('mu-volume-val')) $('mu-volume-val').textContent = `${e.target.value}%`;
  });
}

if ($('mu-add-btn')) {
  $('mu-add-btn').addEventListener('click', async () => {
    const addBtn = $('mu-add-btn');
    const typedUrl = $('mu-url') ? $('mu-url').value.trim() : '';
    const titleInput = $('mu-title') ? $('mu-title').value.trim() : '';
    const subInput = $('mu-subtitle') ? $('mu-subtitle').value.trim() : '';

    if (!muSelectedFile && !typedUrl) {
      setStatus($('mu-upload-status'), 'Hãy chọn file nhạc từ máy hoặc dán link URL trước nhé.', true);
      return;
    }

    addBtn.disabled = true;
    setStatus($('mu-upload-status'), muSelectedFile ? 'Đang tải file nhạc lên máy chủ...' : 'Đang thêm bài hát...');
    try {
      let finalUrl = typedUrl;
      if (muSelectedFile) {
        finalUrl = await uploadMediaFile(muSelectedFile, 'cms/music');
      } else if (!/^(https?:\/\/|\.\/|\/|data:audio\/)/i.test(finalUrl)) {
        throw new Error('Link nhạc phải bắt đầu bằng https://, http:// hoặc /...');
      }

      const fallbackName = muSelectedFile
        ? muSelectedFile.name.replace(/\.[^.]+$/, '')
        : `Peachy Track ${musicConfig.tracks.length + 1}`;
      const newTrack = {
        id: `trk_${Date.now().toString(36)}`,
        title: (titleInput || fallbackName).slice(0, 80),
        subtitle: subInput.slice(0, 80),
        url: finalUrl,
      };

      collectMusicFormSettings();
      musicConfig.tracks.push(newTrack);
      if (!musicConfig.activeTrackId || musicConfig.tracks.length === 1) {
        musicConfig.activeTrackId = newTrack.id;
      }

      await saveCmsSection('music', normalizeMusicConfig(musicConfig));
      cmsContent.music = normalizeMusicConfig(musicConfig);

      muSelectedFile = null;
      if ($('mu-file')) $('mu-file').value = '';
      if ($('mu-file-label')) $('mu-file-label').textContent = 'Chọn hoặc kéo thả file nhạc vào đây (nên ≤ 15 MB để khách tải nhanh)';
      if ($('mu-url')) $('mu-url').value = '';
      if ($('mu-title')) $('mu-title').value = '';
      if ($('mu-subtitle')) $('mu-subtitle').value = '';

      renderMusicTrackList();
      setStatus($('mu-upload-status'), `Đã thêm "${newTrack.title}" & lưu lên trang chủ!`, false, 'hero');
      setStatus($('mu-status'), 'Thư viện nhạc đã đồng bộ lên trang chủ.', false, 'hero');
    } catch (err) {
      setStatus($('mu-upload-status'), err.message || 'Không thể thêm nhạc.', true);
    } finally {
      addBtn.disabled = false;
    }
  });
}

if ($('mu-save-btn')) {
  $('mu-save-btn').addEventListener('click', async () => {
    const btn = $('mu-save-btn');
    btn.disabled = true;
    setStatus($('mu-status'), 'Đang lưu cấu hình nhạc nền...');
    try {
      collectMusicFormSettings();
      const payload = normalizeMusicConfig(musicConfig);
      await saveCmsSection('music', payload);
      cmsContent.music = payload;
      renderMusicEditor();
      setStatus($('mu-status'), 'Đã lưu cấu hình nhạc nền lên trang chủ!', false, 'hero');
    } catch (err) {
      setStatus($('mu-status'), err.message || 'Lỗi lưu cấu hình nhạc.', true);
    } finally {
      btn.disabled = false;
    }
  });
}

if ($('mu-reset-btn')) {
  $('mu-reset-btn').addEventListener('click', async () => {
    if (!confirm('Xóa toàn bộ thư viện nhạc nền và tắt trình phát nhạc trên trang chủ?')) return;
    await resetCmsSection('music');
    delete cmsContent.music;
    renderMusicEditor();
    setStatus($('mu-status'), 'Đã xóa toàn bộ thư viện nhạc nền.');
  });
}

/* ==========================================================================
   TAB 8: PEACHY SEASONAL UNIVERSE MANAGER (DEFAULT / CHRISTMAS / TẾT)
   ========================================================================== */
const SEASON_META = {
  default: {
    id: 'default',
    title: 'Giao diện Mặc định — Peachy Original',
    shortName: 'Default Theme',
    pill: '● DEFAULT ACTIVE',
    confirmPrompt: 'Chuyển trang chủ công khai về Giao diện Mặc định (Peachy Original)?',
    activatingMsg: 'Đang khôi phục Giao diện Mặc định...',
    publishedMsg: 'Đã khôi phục Giao diện Mặc định lên trang chủ!',
  },
  christmas: {
    id: 'christmas',
    title: 'Christmas Wonderland — The Enchanted Christmas Atelier (Đang bật công khai)',
    shortName: 'Christmas Wonderland',
    pill: '✦ CHRISTMAS LIVE',
    confirmPrompt: 'Xuất bản giao diện Christmas Wonderland cho toàn bộ khách truy cập trang chủ?',
    activatingMsg: 'Đang kích hoạt Christmas Wonderland...',
    publishedMsg: 'Đã xuất bản Christmas Wonderland lên trang chủ!',
  },
  tet: {
    id: 'tet',
    title: 'A Little Tết Wonderland — Tết Nguyên Đán Việt Nam (Đang bật công khai)',
    shortName: 'Tết Nguyên Đán',
    pill: '✿ TẾT WONDERLAND LIVE',
    confirmPrompt: 'Xuất bản giao diện Tết Nguyên Đán (A Little Tết Wonderland) cho toàn bộ khách truy cập trang chủ?',
    activatingMsg: 'Đang kích hoạt A Little Tết Wonderland...',
    publishedMsg: 'Đã xuất bản A Little Tết Wonderland lên trang chủ!',
  },
  summer: {
    id: 'summer',
    title: 'Summer Daydream — Where the Garden Meets the Sea (Đang bật công khai)',
    shortName: 'Summer Daydream',
    pill: '☀ SUMMER DAYDREAM LIVE',
    confirmPrompt: 'Xuất bản giao diện Summer Daydream (Where the Garden Meets the Sea) cho toàn bộ khách truy cập trang chủ?',
    activatingMsg: 'Đang kích hoạt Summer Daydream...',
    publishedMsg: 'Đã xuất bản Summer Daydream lên trang chủ!',
  },
  autumn: {
    id: 'autumn',
    title: 'Autumn Whisper — The Golden Woodland (Đang bật công khai)',
    shortName: 'Autumn Whisper',
    pill: '🍁 AUTUMN WHISPER LIVE',
    confirmPrompt: 'Xuất bản giao diện Autumn Whisper (The Golden Woodland) cho toàn bộ khách truy cập trang chủ?',
    activatingMsg: 'Đang kích hoạt Autumn Whisper...',
    publishedMsg: 'Đã xuất bản Autumn Whisper lên trang chủ!',
  },
};

const DEFAULT_THEME_SETTINGS = {
  activeTheme: 'default',
  effectsEnabled: true,
  snowfallEnabled: true,
  introEnabled: true,
  introDuration: '1.5',
  introFrequency: 'session',
  announcementEnabled: true,
};
let themeSettings = structuredClone(DEFAULT_THEME_SETTINGS);
let lastPreviewedInfo = '';

function normalizeThemeSettings(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  let active = String(src.activeTheme || '').trim().toLowerCase();
  if (!active && src.christmasEnabled === true) active = 'christmas';
  const dur = String(src.introDuration ?? '1.5').trim();
  const freq = String(src.introFrequency || 'session').trim().toLowerCase();
  return {
    activeTheme: Object.prototype.hasOwnProperty.call(SEASON_META, active) ? active : 'default',
    effectsEnabled: src.effectsEnabled !== false,
    snowfallEnabled: src.snowfallEnabled !== false,
    introEnabled: src.introEnabled !== false,
    introDuration: ['0.8', '1.2', '1.5', '1.8'].includes(dur) ? dur : '1.5',
    introFrequency: ['session', 'first', 'always'].includes(freq) ? freq : 'session',
    announcementEnabled: src.announcementEnabled !== false,
  };
}

function collectThemeToggleOptions() {
  return {
    effectsEnabled: $('th-effects') ? $('th-effects').checked : true,
    snowfallEnabled: $('th-snow') ? $('th-snow').checked : true,
    introEnabled: $('th-intro') ? $('th-intro').checked : true,
    introDuration: $('th-intro-duration') ? $('th-intro-duration').value : '1.5',
    introFrequency: $('th-intro-frequency') ? $('th-intro-frequency').value : 'session',
    announcementEnabled: $('th-announcement') ? $('th-announcement').checked : true,
  };
}

function renderAppearanceEditor() {
  themeSettings = normalizeThemeSettings(cmsContent.theme);
  const active = themeSettings.activeTheme;
  const meta = SEASON_META[active] || SEASON_META.default;

  const banner = $('th-published-banner');
  const label = $('th-published-label');
  const pill = $('th-published-pill');
  const prevPill = $('th-preview-pill');
  if (banner) {
    banner.classList.toggle('is-christmas', active === 'christmas');
    banner.classList.toggle('is-tet', active === 'tet');
    banner.classList.toggle('is-summer', active === 'summer');
    banner.classList.toggle('is-autumn', active === 'autumn');
  }
  if (label) label.textContent = meta.title;
  if (pill) {
    pill.textContent = meta.pill;
    pill.classList.toggle('is-christmas', active === 'christmas');
    pill.classList.toggle('is-tet', active === 'tet');
    pill.classList.toggle('is-summer', active === 'summer');
    pill.classList.toggle('is-autumn', active === 'autumn');
  }
  if (prevPill) {
    prevPill.classList.toggle('is-hidden', !lastPreviewedInfo);
    if (lastPreviewedInfo) prevPill.textContent = `PREVIEW: ${lastPreviewedInfo}`;
  }

  ['default', 'christmas', 'tet', 'summer', 'autumn'].forEach((id) => {
    const isAct = active === id;
    const card = $(`th-card-${id}`);
    const badge = $(`th-badge-${id}`);
    const btn = $(`th-activate-${id}`);
    if (card) card.classList.toggle('is-published', isAct);
    if (badge) badge.classList.toggle('is-hidden', !isAct);
    if (btn) {
      btn.disabled = isAct;
      if (id === 'default') btn.textContent = isAct ? 'Đang áp dụng Mặc định' : 'Quay về Mặc định';
      else if (id === 'christmas') btn.textContent = isAct ? 'Đang xuất bản Giáng sinh ✦' : 'Xuất bản Giáng sinh ✦';
      else if (id === 'tet') btn.textContent = isAct ? 'Đang xuất bản Tết Việt ✿' : 'Xuất bản Tết Việt ✿';
      else if (id === 'summer') btn.textContent = isAct ? 'Đang xuất bản Mùa Hạ ☀' : 'Xuất bản Mùa Hạ ☀';
      else if (id === 'autumn') btn.textContent = isAct ? 'Đang xuất bản Mùa Thu 🍁' : 'Xuất bản Mùa Thu 🍁';
    }
  });

  if ($('th-effects')) $('th-effects').checked = themeSettings.effectsEnabled;
  if ($('th-snow')) $('th-snow').checked = themeSettings.snowfallEnabled;
  if ($('th-intro')) $('th-intro').checked = themeSettings.introEnabled;
  if ($('th-intro-duration')) $('th-intro-duration').value = themeSettings.introDuration || '1.5';
  if ($('th-intro-frequency')) $('th-intro-frequency').value = themeSettings.introFrequency || 'session';
  if ($('th-announcement')) $('th-announcement').checked = themeSettings.announcementEnabled;
  renderBrandingEditor();
}

const DEFAULT_BRANDING = {
  titleVi: 'Peachy By Giang — Mô Hình Đất Sét Thủ Công & Góc Nhỏ Phát Sáng',
  titleEn: 'Peachy By Giang — Hand-Sculpted Clay Dioramas & Glowing Night Sanctuaries',
  faviconUrl: './assets/peachy-icon.png',
};

function syncBrandingPreview() {
  const titleVi = ($('br-title-vi') && $('br-title-vi').value.trim()) || '';
  const titleEn = ($('br-title-en') && $('br-title-en').value.trim()) || '';
  const favUrl = ($('br-favicon-url') && $('br-favicon-url').value.trim()) || DEFAULT_BRANDING.faviconUrl;
  if ($('br-preview-title')) {
    $('br-preview-title').textContent = titleVi || titleEn || DEFAULT_BRANDING.titleVi;
  }
  if ($('br-preview-icon')) {
    $('br-preview-icon').src = favUrl;
  }
}

function renderBrandingEditor() {
  const br = (cmsContent && cmsContent.branding && typeof cmsContent.branding === 'object')
    ? cmsContent.branding
    : {};
  if ($('br-title-vi')) $('br-title-vi').value = br.titleVi || '';
  if ($('br-title-en')) $('br-title-en').value = br.titleEn || '';
  if ($('br-favicon-url')) $('br-favicon-url').value = br.faviconUrl || '';
  syncBrandingPreview();
}

['br-title-vi', 'br-title-en', 'br-favicon-url'].forEach((id) => {
  if ($(id)) $(id).addEventListener('input', syncBrandingPreview);
});

if ($('br-favicon-file')) {
  $('br-favicon-file').addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    setStatus($('br-status'), 'Đang tải logo Favicon lên máy chủ...');
    try {
      const url = await uploadMediaFile(file, 'branding');
      if ($('br-favicon-url')) $('br-favicon-url').value = url;
      syncBrandingPreview();
      setStatus($('br-status'), 'Đã tải ảnh Favicon xong — bấm "Lưu Tiêu đề & Favicon" để áp dụng.');
    } catch (err) {
      setStatus($('br-status'), err.message || 'Không thể tải ảnh Favicon.', true);
    } finally {
      e.target.value = '';
    }
  });
}

if ($('br-save')) {
  $('br-save').addEventListener('click', async () => {
    const btn = $('br-save');
    btn.disabled = true;
    setStatus($('br-status'), 'Đang lưu tiêu đề & Favicon...');
    try {
      const payload = {
        titleVi: ($('br-title-vi') && $('br-title-vi').value.trim()) || '',
        titleEn: ($('br-title-en') && $('br-title-en').value.trim()) || '',
        faviconUrl: ($('br-favicon-url') && $('br-favicon-url').value.trim()) || '',
      };
      await saveCmsSection('branding', payload);
      cmsContent.branding = payload;
      syncBrandingPreview();
      setStatus($('br-status'), 'Đã lưu Tiêu đề & Logo Favicon thành công! Tải lại trang chủ để thấy ngay.');
    } catch (err) {
      setStatus($('br-status'), err.message || 'Không thể lưu tiêu đề & Favicon.', true);
    } finally {
      btn.disabled = false;
    }
  });
}

if ($('br-reset')) {
  $('br-reset').addEventListener('click', async () => {
    if (!confirm('Khôi phục Tiêu đề & Logo Favicon trên thanh tab về mặc định của Peachy By Giang?')) return;
    setStatus($('br-status'), 'Đang khôi phục mặc định...');
    try {
      const payload = { titleVi: '', titleEn: '', faviconUrl: '' };
      await saveCmsSection('branding', payload);
      cmsContent.branding = payload;
      renderBrandingEditor();
      setStatus($('br-status'), 'Đã khôi phục Tiêu đề & Logo Favicon về mặc định.');
    } catch (err) {
      setStatus($('br-status'), err.message || 'Không thể khôi phục mặc định.', true);
    }
  });
}

async function publishSeasonalTheme(targetTheme) {
  if (!Object.prototype.hasOwnProperty.call(SEASON_META, targetTheme)) return;
  const meta = SEASON_META[targetTheme];
  if (!confirm(meta.confirmPrompt)) return;

  const opts = collectThemeToggleOptions();
  const payload = normalizeThemeSettings({ ...opts, activeTheme: targetTheme });
  setStatus($('th-status'), meta.activatingMsg);
  try {
    await saveCmsSection('theme', payload);
    cmsContent.theme = payload;
    renderAppearanceEditor();
    setStatus($('th-status'), meta.publishedMsg, false, 'hero');
  } catch (err) {
    setStatus($('th-status'), err.message || 'Không thể cập nhật giao diện mùa.', true);
  }
}

async function openSeasonalPreview(targetTheme, lighting = '') {
  if (!Object.prototype.hasOwnProperty.call(SEASON_META, targetTheme)) return;
  const meta = SEASON_META[targetTheme];
  const opts = collectThemeToggleOptions();
  const previewCfg = normalizeThemeSettings({ ...opts, activeTheme: targetTheme });
  const lightSuffix = lighting ? ` · ${lighting === 'day' ? 'Daylight' : 'Night Glow'}` : '';
  setStatus($('th-status'), 'Đang tạo liên kết xem trước riêng tư (không ảnh hưởng trang công khai)...');
  try {
    if (!apiAvailable) {
      sessionStorage.setItem('peachy-local-season-preview', JSON.stringify(previewCfg));
      const url = `./?local_season_preview=1${lighting ? `&lighting=${encodeURIComponent(lighting)}` : ''}`;
      window.open(url, '_blank', 'noopener');
      lastPreviewedInfo = `${meta.shortName}${lightSuffix}`;
      renderAppearanceEditor();
      setStatus($('th-status'), `Đã mở tab xem trước Local (${meta.shortName}${lightSuffix}). Trang công khai không thay đổi.`);
      return;
    }

    const res = await fetch('/api/theme-preview', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-password': adminPassword,
      },
      body: JSON.stringify(previewCfg),
    });
    const data = await res.json();
    if (!res.ok || !data.ok || !data.previewUrl) {
      throw new Error(data.error || 'Không thể tạo liên kết xem trước.');
    }
    const finalUrl = `${data.previewUrl}${lighting ? `&lighting=${encodeURIComponent(lighting)}` : ''}`;
    window.open(finalUrl, '_blank', 'noopener');
    lastPreviewedInfo = `${meta.shortName}${lightSuffix}`;
    renderAppearanceEditor();
    setStatus(
      $('th-status'),
      `Đã mở tab xem trước bảo mật (${meta.shortName}${lightSuffix}). Khách truy cập công khai vẫn đang xem giao diện đã xuất bản.`
    );
  } catch (err) {
    setStatus($('th-status'), err.message || 'Lỗi tạo xem trước.', true);
  }
}

if ($('th-activate-default')) {
  $('th-activate-default').addEventListener('click', () => publishSeasonalTheme('default'));
}
if ($('th-activate-christmas')) {
  $('th-activate-christmas').addEventListener('click', () => publishSeasonalTheme('christmas'));
}
if ($('th-activate-tet')) {
  $('th-activate-tet').addEventListener('click', () => publishSeasonalTheme('tet'));
}
if ($('th-activate-summer')) {
  $('th-activate-summer').addEventListener('click', () => publishSeasonalTheme('summer'));
}
if ($('th-activate-autumn')) {
  $('th-activate-autumn').addEventListener('click', () => publishSeasonalTheme('autumn'));
}
if ($('th-preview-default')) {
  $('th-preview-default').addEventListener('click', () => openSeasonalPreview('default'));
}
if ($('th-preview-xmas-night')) {
  $('th-preview-xmas-night').addEventListener('click', () => openSeasonalPreview('christmas', 'night'));
}
if ($('th-preview-xmas-day')) {
  $('th-preview-xmas-day').addEventListener('click', () => openSeasonalPreview('christmas', 'day'));
}
if ($('th-preview-tet-night')) {
  $('th-preview-tet-night').addEventListener('click', () => openSeasonalPreview('tet', 'night'));
}
if ($('th-preview-tet-day')) {
  $('th-preview-tet-day').addEventListener('click', () => openSeasonalPreview('tet', 'day'));
}
if ($('th-preview-summer-night')) {
  $('th-preview-summer-night').addEventListener('click', () => openSeasonalPreview('summer', 'night'));
}
if ($('th-preview-summer-day')) {
  $('th-preview-summer-day').addEventListener('click', () => openSeasonalPreview('summer', 'day'));
}
if ($('th-preview-autumn-night')) {
  $('th-preview-autumn-night').addEventListener('click', () => openSeasonalPreview('autumn', 'night'));
}
if ($('th-preview-autumn-day')) {
  $('th-preview-autumn-day').addEventListener('click', () => openSeasonalPreview('autumn', 'day'));
}
async function saveThemeToggleOptions(customMsg = '') {
  const btn = $('th-save-options');
  if (btn) btn.disabled = true;
  setStatus($('th-status'), 'Đang lưu tùy chọn...');
  try {
    const opts = collectThemeToggleOptions();
    const payload = normalizeThemeSettings({ ...opts, activeTheme: themeSettings.activeTheme });
    await saveCmsSection('theme', payload);
    cmsContent.theme = payload;
    renderAppearanceEditor();
    setStatus(
      $('th-status'),
      customMsg || 'Đã lưu tùy chọn hiệu ứng & intro (trạng thái giao diện công khai giữ nguyên).'
    );
  } catch (err) {
    setStatus($('th-status'), err.message || 'Không thể lưu tùy chọn.', true);
  } finally {
    if (btn) btn.disabled = false;
  }
}

if ($('th-intro')) {
  $('th-intro').addEventListener('change', () => {
    const on = $('th-intro').checked;
    saveThemeToggleOptions(
      on
        ? 'Đã BẬT màn hình Intro khi vào web.'
        : 'Đã TẮT màn hình Intro — khách truy cập sẽ vào thẳng trang chủ ngay lập tức.'
    );
  });
}

if ($('th-save-options')) {
  $('th-save-options').addEventListener('click', () => saveThemeToggleOptions());
}
if ($('th-replay-intro')) {
  $('th-replay-intro').addEventListener('click', () => {
    window.open('./?replay_intro=1', '_blank', 'noopener');
  });
}

/* ==========================================================================
   TAB 6: CUSTOMER INBOX (CONTACT & CUSTOM INQUIRIES)
   ========================================================================== */
let inquiriesList = [];
let inboxFilter = 'all';
let inboxSearchQuery = '';
let inboxEmailStatus = null;

function renderEmailStatusBanner() {
  const banner = $('inbox-mail-banner');
  const titleEl = $('inbox-mail-title');
  const subEl = $('inbox-mail-sub');
  const testBtn = $('inbox-test-email-btn');
  if (!banner || !titleEl || !subEl) return;

  const fallbackRecipient = (cmsContent.maker && cmsContent.maker.email) || 'giangpeachy@gmail.com';
  const recipient = (inboxEmailStatus && inboxEmailStatus.recipient) || fallbackRecipient;
  const configured = Boolean(inboxEmailStatus && inboxEmailStatus.configured);
  const maskedSender = (inboxEmailStatus && inboxEmailStatus.smtpUserMasked) || '';

  banner.classList.toggle('is-ok', configured);
  banner.classList.toggle('is-warn', !configured);

  if (!apiAvailable) {
    titleEl.textContent = `Nhận thông báo về: ${recipient} (Chế độ Local demo)`;
    subEl.textContent = 'Cần chạy server Node.js/Vercel kèm SMTP_USER & SMTP_PASS để gửi Gmail tự động.';
    if (testBtn) testBtn.disabled = true;
    return;
  }

  if (configured) {
    titleEl.textContent = `✓ Tự động báo Gmail đang BẬT → ${recipient}`;
    subEl.textContent = `Gửi qua Gmail App Password (${maskedSender}) ngay khi có khách gửi form 04 hoặc 09.`;
    if (testBtn) testBtn.disabled = false;
  } else {
    titleEl.textContent = `⚠ Chưa cấu hình Gmail App Password (vẫn lưu về Hộp thư)`;
    subEl.textContent = `Email nhận hiện tại: ${recipient}. Hãy thêm SMTP_USER và SMTP_PASS (16 ký tự App Password) vào .env trên VPS hoặc Vercel Environment Variables.`;
    if (testBtn) testBtn.disabled = true;
  }
}

function formatInquiryDate(iso) {
  if (!iso) return '';
  try {
    const d = new Date(iso);
    return d.toLocaleString('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch (_) {
    return String(iso);
  }
}

function getFilteredInquiries() {
  const q = inboxSearchQuery.trim().toLowerCase();
  return inquiriesList.filter((item) => {
    if (inboxFilter === 'unread' && item.replied) return false;
    if (inboxFilter === 'custom' && item.source !== 'custom') return false;
    if (inboxFilter === 'contact' && item.source === 'custom') return false;
    if (!q) return true;
    const hay = [
      item.name,
      item.email,
      item.topic,
      item.piece,
      item.finish,
      item.plaqueName,
      item.message,
      item.note,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });
}

function updateInboxBadge() {
  const badge = $('inbox-badge');
  if (!badge) return;
  const unread = inquiriesList.filter((item) => !item.replied).length;
  badge.textContent = String(unread);
  badge.classList.toggle('is-hidden', unread === 0);
}

function renderInbox() {
  const wrap = $('inbox-list');
  const summaryEl = $('inbox-summary');
  if (!wrap) return;
  updateInboxBadge();

  const visibleList = getFilteredInquiries();
  const unreadCount = inquiriesList.filter((item) => !item.replied).length;
  if (summaryEl) {
    summaryEl.textContent = `Đang hiển thị ${visibleList.length} / ${inquiriesList.length} tin nhắn · ${unreadCount} chưa trả lời`;
  }

  if (!visibleList.length) {
    wrap.innerHTML = `<p style="color:var(--muted); font-size:0.86rem;">${
      inboxSearchQuery.trim()
        ? 'Không tìm thấy khách hàng nào khớp với từ khóa.'
        : inboxFilter === 'unread'
          ? 'Không còn tin nhắn chưa trả lời nào.'
          : 'Chưa có tin nhắn liên hệ hoặc yêu cầu đặt riêng nào từ khách hàng.'
    }</p>`;
    return;
  }

  wrap.innerHTML = visibleList
    .map((item) => {
      const isCustom = item.source === 'custom';
      const sourceLabel = isCustom ? 'Đặt làm riêng (04)' : 'Liên hệ Studio (09)';
      const details = [];
      if (item.topic) details.push(`Chủ đề: ${item.topic}`);
      if (item.piece) details.push(`Tác phẩm: ${item.piece}`);
      if (item.finish) details.push(`Màu bảng gỗ: ${item.finish}`);
      if (item.plaqueName) details.push(`Tên khắc vàng: "${item.plaqueName}"`);
      const mailSubject = encodeURIComponent(
        isCustom
          ? `Peachy By Giang — Phản hồi yêu cầu đặt riêng (${item.plaqueName || item.piece || 'Custom'})`
          : 'Peachy By Giang — Phản hồi tin nhắn liên hệ'
      );

      return `
        <article class="inbox-card${item.replied ? ' is-replied' : ''}">
          <div class="inbox-head">
            <div>
              <span class="inbox-sender">${escapeHtml(item.name || 'Khách hàng')}</span>
              ${item.email ? `<a class="inbox-email" href="mailto:${escapeHtml(item.email)}?subject=${mailSubject}">${escapeHtml(item.email)}</a>` : ''}
            </div>
            <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
              <span class="inbox-pill">${escapeHtml(sourceLabel)}</span>
              ${item.notifiedAt ? '<span class="inbox-pill is-done" title="Đã gửi email thông báo tới Gmail">Đã báo mail ✓</span>' : ''}
              <span class="inbox-pill${item.replied ? ' is-done' : ''}">${item.replied ? 'Đã trả lời' : 'Chưa trả lời'}</span>
            </div>
          </div>
          <div class="inbox-meta">${escapeHtml(formatInquiryDate(item.createdAt))}${details.length ? ` · ${escapeHtml(details.join(' · '))}` : ''}</div>
          <div class="inbox-msg">${escapeHtml(item.message || '(Không có lời nhắn)')}</div>
          <div class="inbox-note-row">
            <input type="text" data-inq-note="${escapeHtml(item.id)}" value="${escapeHtml(item.note || '')}" placeholder="Ghi chú nội bộ của Giang (vd: Đã báo giá, chốt đơn Etsy...)" />
            <button type="button" class="btn-sm" data-inq-save-note="${escapeHtml(item.id)}">Lưu ghi chú</button>
          </div>
          <div class="item-actions">
            ${item.email ? `<a class="btn-sm" href="mailto:${escapeHtml(item.email)}?subject=${mailSubject}" style="text-decoration:none;">Trả lời qua Email</a>` : ''}
            <button type="button" class="btn-sm${item.replied ? ' is-on' : ''}" data-inq-toggle="${escapeHtml(item.id)}" data-inq-replied="${item.replied ? '1' : '0'}">${item.replied ? 'Đánh dấu chưa trả lời' : 'Đánh dấu đã trả lời'}</button>
            <button type="button" class="btn-sm is-danger" data-inq-del="${escapeHtml(item.id)}">Xóa</button>
          </div>
        </article>
      `;
    })
    .join('');

  wrap.querySelectorAll('[data-inq-save-note]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.inqSaveNote;
      const input = wrap.querySelector(`[data-inq-note="${CSS.escape(id)}"]`);
      saveInquiryNote(id, input ? input.value : '');
    });
  });
  wrap.querySelectorAll('[data-inq-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleInquiryReplied(btn.dataset.inqToggle, btn.dataset.inqReplied !== '1');
    });
  });
  wrap.querySelectorAll('[data-inq-del]').forEach((btn) => {
    btn.addEventListener('click', () => deleteInquiry(btn.dataset.inqDel));
  });
}

async function saveInquiryNote(id, note) {
  const cleanNote = String(note || '').trim().slice(0, 1000);
  if (!apiAvailable) {
    const target = inquiriesList.find((item) => item.id === id);
    if (target) target.note = cleanNote;
    writeLocalStorage('peachy-local-inquiries', inquiriesList);
    renderInbox();
    setStatus($('inbox-status'), 'Đã lưu ghi chú nội bộ.');
    return;
  }
  try {
    const res = await fetch('/api/inquiries', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'x-admin-password': adminPassword },
      body: JSON.stringify({ id, note: cleanNote }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Lỗi lưu ghi chú');
    inquiriesList = Array.isArray(data.inquiries) ? data.inquiries : [];
    renderInbox();
    setStatus($('inbox-status'), 'Đã lưu ghi chú nội bộ.');
  } catch (err) {
    setStatus($('inbox-status'), err.message, true);
  }
}

function escapeCsvCell(val) {
  let str = String(val ?? '').replace(/\r?\n/g, ' ');
  if (/^[=+\-@]/.test(str)) str = `'${str}`;
  return `"${str.replace(/"/g, '""')}"`;
}

function exportInboxCsv() {
  const rows = getFilteredInquiries();
  if (!rows.length) {
    setStatus($('inbox-status'), 'Không có dữ liệu phù hợp để xuất CSV.', true);
    return;
  }
  const headers = ['Thời gian', 'Nguồn', 'Họ tên', 'Email', 'Chủ đề / Tác phẩm', 'Màu gỗ', 'Tên khắc vàng', 'Lời nhắn', 'Trạng thái', 'Ghi chú nội bộ'];
  const lines = [headers.map(escapeCsvCell).join(',')];
  rows.forEach((item) => {
    lines.push([
      formatInquiryDate(item.createdAt),
      item.source === 'custom' ? 'Đặt làm riêng (04)' : 'Liên hệ (09)',
      item.name || '',
      item.email || '',
      item.piece || item.topic || '',
      item.finish || '',
      item.plaqueName || '',
      item.message || '',
      item.replied ? 'Đã trả lời' : 'Chưa trả lời',
      item.note || '',
    ].map(escapeCsvCell).join(','));
  });
  const blob = new Blob([`\uFEFF${lines.join('\n')}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `peachy-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  setStatus($('inbox-status'), `Đã xuất ${rows.length} dòng ra file CSV.`);
}

async function loadInquiries() {
  if (!apiAvailable) {
    const local = readLocalStorage('peachy-local-inquiries', []);
    inquiriesList = Array.isArray(local) ? local : [];
    inboxEmailStatus = null;
    renderEmailStatusBanner();
    renderInbox();
    return;
  }
  try {
    const res = await fetch('/api/inquiries', {
      headers: { 'x-admin-password': adminPassword },
      cache: 'no-store',
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Không thể tải hộp thư');
    inquiriesList = Array.isArray(data.inquiries) ? data.inquiries : [];
    inboxEmailStatus = data.emailStatus || null;
    renderEmailStatusBanner();
    renderInbox();
  } catch (err) {
    renderEmailStatusBanner();
    setStatus($('inbox-status'), err.message, true);
  }
}

async function toggleInquiryReplied(id, replied) {
  if (!apiAvailable) {
    const target = inquiriesList.find((item) => item.id === id);
    if (target) target.replied = replied;
    writeLocalStorage('peachy-local-inquiries', inquiriesList);
    renderInbox();
    setStatus($('inbox-status'), replied ? 'Đã đánh dấu là đã trả lời.' : 'Đã chuyển lại trạng thái chưa trả lời.');
    return;
  }
  try {
    const res = await fetch('/api/inquiries', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'x-admin-password': adminPassword },
      body: JSON.stringify({ id, replied }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Lỗi cập nhật trạng thái');
    inquiriesList = Array.isArray(data.inquiries) ? data.inquiries : [];
    renderInbox();
    setStatus($('inbox-status'), replied ? 'Đã đánh dấu là đã trả lời.' : 'Đã chuyển lại trạng thái chưa trả lời.');
  } catch (err) {
    setStatus($('inbox-status'), err.message, true);
  }
}

async function deleteInquiry(id) {
  if (!confirm('Xóa tin nhắn này khỏi hộp thư?')) return;
  if (!apiAvailable) {
    inquiriesList = inquiriesList.filter((item) => item.id !== id);
    writeLocalStorage('peachy-local-inquiries', inquiriesList);
    renderInbox();
    setStatus($('inbox-status'), 'Đã xóa tin nhắn khỏi hộp thư.');
    return;
  }
  try {
    const res = await fetch(`/api/inquiries?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { 'x-admin-password': adminPassword },
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Lỗi xóa tin nhắn');
    inquiriesList = Array.isArray(data.inquiries) ? data.inquiries : [];
    renderInbox();
    setStatus($('inbox-status'), 'Đã xóa tin nhắn khỏi hộp thư.');
  } catch (err) {
    setStatus($('inbox-status'), err.message, true);
  }
}

document.querySelectorAll('[data-inbox-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    inboxFilter = btn.dataset.inboxFilter || 'all';
    document.querySelectorAll('[data-inbox-filter]').forEach((b) => {
      b.classList.toggle('is-on', b === btn);
    });
    renderInbox();
  });
});

if ($('inbox-search')) {
  $('inbox-search').addEventListener('input', (e) => {
    inboxSearchQuery = e.target.value;
    renderInbox();
  });
}

if ($('inbox-export-csv')) {
  $('inbox-export-csv').addEventListener('click', exportInboxCsv);
}

if ($('inbox-refresh-btn')) {
  $('inbox-refresh-btn').addEventListener('click', () => {
    setStatus($('inbox-status'), 'Đang tải lại hộp thư...');
    loadInquiries().then(() => setStatus($('inbox-status'), 'Đã cập nhật hộp thư mới nhất.'));
  });
}

if ($('inbox-test-email-btn')) {
  $('inbox-test-email-btn').addEventListener('click', async () => {
    const btn = $('inbox-test-email-btn');
    btn.disabled = true;
    setStatus($('inbox-status'), 'Đang gửi email kiểm tra qua Gmail SMTP...');
    try {
      const res = await fetch('/api/inquiries?action=test-email', {
        method: 'POST',
        headers: { 'x-admin-password': adminPassword },
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'Không thể gửi email thử.');
      setStatus($('inbox-status'), `Đã gửi email test thành công tới ${data.to}! Hãy kiểm tra hộp thư đến (hoặc tab Quảng cáo/Spam).`);
    } catch (err) {
      setStatus($('inbox-status'), `Lỗi gửi email: ${err.message}`, true);
    } finally {
      btn.disabled = false;
    }
  });
}

window.addEventListener('storage', (e) => {
  if (e.key === 'peachy-local-inquiries' && !apiAvailable) {
    loadInquiries();
  }
});

const AUTH_GREETINGS = [
  'Hello cô gái xinh đẹp nhất Trái Đất 🌎',
  'Hello cô em xinh tươi!',
  'Cơm nước gì chưa người đẹp?',
  'Hi cô chủ nhỏ dễ thương!',
  'Hello Bà Đậu Tikiu!',
];

function applyRandomAuthGreeting() {
  const el = $('auth-greeting');
  if (!el) return;
  let lastIdx = -1;
  try {
    lastIdx = Number(sessionStorage.getItem('peachy-last-greeting'));
  } catch (_) {}
  let nextIdx = Math.floor(Math.random() * AUTH_GREETINGS.length);
  if (AUTH_GREETINGS.length > 1 && nextIdx === lastIdx) {
    nextIdx = (nextIdx + 1 + Math.floor(Math.random() * (AUTH_GREETINGS.length - 1))) % AUTH_GREETINGS.length;
  }
  try { sessionStorage.setItem('peachy-last-greeting', String(nextIdx)); } catch (_) {}
  el.textContent = AUTH_GREETINGS[nextIdx];
}

let authParticlesRaf = null;
function startAuthParticles() {
  const canvas = $('auth-particles');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (authParticlesRaf) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  const count = Math.min(28, Math.max(14, Math.floor(window.innerWidth / 55)));
  const dots = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: 1.1 + Math.random() * 2.1,
    vx: (Math.random() - 0.5) * 0.28,
    vy: -0.14 - Math.random() * 0.34,
    phase: Math.random() * Math.PI * 2,
  }));

  const tick = () => {
    if ($('auth-section').classList.contains('is-hidden')) {
      authParticlesRaf = null;
      return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const d of dots) {
      d.x += d.vx;
      d.y += d.vy;
      d.phase += 0.025;
      if (d.y < -12) {
        d.y = canvas.height + 12;
        d.x = Math.random() * canvas.width;
      }
      if (d.x < -12) d.x = canvas.width + 12;
      if (d.x > canvas.width + 12) d.x = -12;

      const alpha = 0.2 + ((Math.sin(d.phase) + 1) / 2) * 0.55;
      const grad = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r * 3.4);
      grad.addColorStop(0, `rgba(255, 224, 152, ${alpha.toFixed(2)})`);
      grad.addColorStop(1, 'rgba(244, 185, 90, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r * 3.4, 0, Math.PI * 2);
      ctx.fill();
    }
    authParticlesRaf = requestAnimationFrame(tick);
  };
  authParticlesRaf = requestAnimationFrame(tick);
}

function triggerAuthShake() {
  const shell = $('auth-shell');
  if (!shell) return;
  shell.classList.remove('is-shaking');
  void shell.offsetWidth;
  shell.classList.add('is-shaking');
}

function getSavedAdminPass() {
  try {
    return localStorage.getItem('peachy-admin-pass') || sessionStorage.getItem('peachy-admin-pass') || '';
  } catch (_) {
    return '';
  }
}

function saveAdminPass(password, persist) {
  try {
    localStorage.removeItem('peachy-admin-pass');
    sessionStorage.removeItem('peachy-admin-pass');
    if (persist) {
      localStorage.setItem('peachy-admin-pass', password);
    } else {
      sessionStorage.setItem('peachy-admin-pass', password);
    }
  } catch (_) {}
}

function clearSavedAdminPass() {
  try {
    localStorage.removeItem('peachy-admin-pass');
    sessionStorage.removeItem('peachy-admin-pass');
  } catch (_) {}
}

if ($('toggle-pass-btn') && $('admin-pass-input')) {
  $('toggle-pass-btn').addEventListener('click', () => {
    const input = $('admin-pass-input');
    const btn = $('toggle-pass-btn');
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    btn.textContent = show ? 'Ẩn' : 'Hiện';
    btn.setAttribute('aria-pressed', String(show));
    input.focus();
  });
}

function openWorkspace(withTransition = false) {
  const shell = $('auth-shell');
  const finish = () => {
    if (shell) shell.classList.remove('is-unlocking');
    $('auth-section').classList.add('is-hidden');
    $('cms-workspace').classList.remove('is-hidden');
    if (apiAvailable) $('logout-btn').classList.remove('is-hidden');
    hydrateAllTabs();
  };
  if (withTransition && shell && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    shell.classList.add('is-unlocking');
    setTimeout(finish, 240);
  } else {
    finish();
  }
}

async function verifyAndLogin(password, isAutoRestore = false) {
  const loginBtn = $('login-btn');
  if (loginBtn) {
    loginBtn.disabled = true;
    loginBtn.textContent = 'Đang xác thực...';
  }
  setStatus($('login-status'), isAutoRestore ? 'Đang khôi phục phiên đăng nhập...' : 'Đang kiểm tra mật khẩu...');
  try {
    const res = await fetch('/api/journal?action=verify', {
      method: 'POST',
      headers: { 'x-admin-password': password },
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || 'Sai mật khẩu quản trị.');
    adminPassword = password;
    if (data.runtime === 'vps') serverRuntime = 'vps';
    const remember = $('remember-pass') ? $('remember-pass').checked : false;
    saveAdminPass(password, isAutoRestore ? Boolean(localStorage.getItem('peachy-admin-pass')) : remember);
    setStatus($('login-status'), '');
    if (serverRuntime !== 'vps' && !data.blobConfigured) {
      $('env-banner').innerHTML = '<strong>Chưa gắn Vercel Blob Storage:</strong> Hãy vào Vercel Dashboard → Storage → Create Blob Store và kết nối với dự án.';
      $('env-banner').classList.remove('is-hidden');
    }
    openWorkspace(!isAutoRestore);
  } catch (err) {
    if (isAutoRestore) {
      clearSavedAdminPass();
      setStatus($('login-status'), '');
    } else {
      triggerAuthShake();
      setStatus($('login-status'), err.message, true);
    }
  } finally {
    if (loginBtn) {
      loginBtn.disabled = false;
      loginBtn.textContent = 'Mở không gian quản trị';
    }
  }
}

$('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  verifyAndLogin($('admin-pass-input').value.trim(), false);
});

$('logout-btn').addEventListener('click', () => {
  adminPassword = '';
  clearSavedAdminPass();
  $('cms-workspace').classList.add('is-hidden');
  $('logout-btn').classList.add('is-hidden');
  $('auth-section').classList.remove('is-hidden');
  $('admin-pass-input').value = '';
  setStatus($('login-status'), '');
  applyRandomAuthGreeting();
  startAuthParticles();
});

(async function boot() {
  const connPill = $('auth-conn-pill');
  const connLabel = $('auth-conn-label');
  applyRandomAuthGreeting();
  startAuthParticles();
  try {
    const probe = await fetch('/api/journal', { cache: 'no-store' });
    const ct = probe.headers.get('content-type') || '';
    if (probe.ok && ct.includes('application/json')) {
      const probeData = await probe.json();
      apiAvailable = true;
      serverRuntime = probeData && probeData.runtime === 'vps' ? 'vps' : 'vercel';
      if (connLabel) connLabel.textContent = serverRuntime === 'vps' ? 'Hệ thống sẵn sàng' : 'Cloud sẵn sàng';
      const saved = getSavedAdminPass();
      if (saved) verifyAndLogin(saved, true);
      return;
    }
  } catch (_) {}

  apiAvailable = false;
  if (connPill) connPill.classList.add('is-local');
  if (connLabel) connLabel.textContent = 'Chế độ xem thử Local';
  $('env-banner').innerHTML = '<strong>Chế độ xem thử Local:</strong> Toàn bộ thao tác Thêm / Sửa / Xóa / Chấm Pin được lưu tạm vào trình duyệt để bạn test ngay trên <code>localhost:8765</code> (lưu ý: trang chủ đang có 2 ngôn ngữ EN & VI, hãy sửa đúng ngôn ngữ bạn đang xem). Khi chạy qua <strong>server Node.js trên VPS</strong>, dữ liệu và ảnh upload sẽ lưu trực tiếp vào thư mục <code>storage/</code> trên server.';
  $('env-banner').classList.remove('is-hidden');
  openWorkspace();
})();
