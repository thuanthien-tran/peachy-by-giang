# PEACHY BY GIANG — ĐỀ XUẤT NÂNG CẤP THỊ GIÁC & CHUYỂN ĐỘNG NGHỆ THUẬT

**Dự án:** `https://peachybygiang.art/`  
**Định hướng:** *Immersive Miniature Universe + Cinematic Storytelling + Optical Illusion + Realistic Motion + Artistic Interaction*  
**Trạng thái:** Phase 1–5 Hoàn tất — **Chờ phê duyệt trước khi chỉnh sửa mã nguồn (Phase 6–8)**  
**Ngày lập báo cáo:** 2026-12-04  

---

## Mục lục 18 Deliverables

1. [Báo cáo phân tích website hiện tại (Phase 1 Audit)](#1-b%C3%A1o-c%C3%A1o-ph%C3%A2n-t%C3%ADch-website-hi%E1%BB%87n-t%E1%BA%A1i)
2. [Danh sách điểm mạnh cần giữ lại](#2-danh-s%C3%A1ch-%C4%91i%E1%BB%83m-m%E1%BA%A1nh-c%E1%BA%A7n-gi%E1%BB%AF-l%E1%BA%A1i)
3. [Danh sách vấn đề UI/UX và Animation đã xác minh](#3-danh-s%C3%A1ch-v%E1%BA%A5n-%C4%91%E1%BB%81-uiux-v%C3%A0-animation-%C4%91%C3%A3-x%C3%A1c-minh)
4. [Bộ sưu tập 26 website & demo tham khảo thực tế](#4-b%E1%BB%99-s%C6%B0u-t%E1%BA%ADp-website-v%C3%A0-demo-tham-kh%E1%BA%A3o-th%E1%BB%B1c-t%E1%BA%BF)
5. [Creative Motion Moodboard](#5-creative-motion-moodboard)
6. [Peachy Motion Language](#6-peachy-motion-language)
7. [Danh sách 16 đề xuất hiệu ứng chi tiết (20 mục/đề xuất)](#7-danh-s%C3%A1ch-hi%E1%BB%87u-%E1%BB%A9ng-s%C3%A1ng-t%E1%BA%A1o-chi-ti%E1%BA%BFt)
8. [Đề xuất cải tiến theo từng Section](#8-%C4%91%E1%BB%81-xu%E1%BA%A5t-theo-t%E1%BB%ABng-section)
9. [10 Signature Interaction Concepts](#9-signature-interaction-concepts)
10. [Motion Storyboard & Choreography Toàn Trang](#10-motion-storyboard--choreography)
11. [Performance Budget](#11-performance-budget)
12. [Adaptive Motion Plan (Level A/B/C + Reduced Motion)](#12-adaptive-motion-plan)
13. [Danh sách công nghệ phù hợp](#13-danh-s%C3%A1ch-c%C3%B4ng-ngh%E1%BB%87-ph%C3%B9-h%E1%BB%A3p)
14. [Bảng xếp hạng & chấm điểm hiệu ứng (11 tiêu chí / thang 10)](#14-b%E1%BA%A3ng-x%E1%BA%BFp-h%E1%BA%A1ng-hi%E1%BB%87u-%E1%BB%A9ng-theo-hi%E1%BB%87u-qu%E1%BA%A3-v%C3%A0-chi-ph%C3%AD)
15. [Kế hoạch triển khai từng giai đoạn](#15-k%E1%BA%BF-ho%E1%BA%A1ch-tri%E1%BB%83n-khai)
16. [Kế hoạch bảo vệ logic nghiệp vụ](#16-k%E1%BA%BF-ho%E1%BA%A1ch-b%E1%BA%A3o-v%E1%BB%87-logic)
17. [Kế hoạch kiểm thử (Regression & Performance)](#17-k%E1%BA%BF-ho%E1%BA%A1ch-ki%E1%BB%83m-th%E1%BB%AD)
18. [Các giới hạn chưa thể xác minh](#18-c%C3%A1c-gi%E1%BB%9Bi-h%E1%BA%A1n-ch%C6%B0a-th%E1%BB%83-x%C3%A1c-minh)

---

## 1. Báo cáo phân tích website hiện tại

### 1.1 Kiến trúc kỹ thuật & Runtime
- **Framework / Stack:** HTML5 + CSS3 thuần (`styles.css`, ~5.280 dòng) + Vanilla JavaScript IIFE (`script.js`, ~2.942 dòng) + Từ điển song ngữ `i18n.js` (`585` dòng). Không dùng React/Next/bundler.
- **Thư viện Animation hiện có:**
  - `GSAP 3.12.5` + `ScrollTrigger` (nạp qua CDN `cdnjs.cloudflare.com`, dùng cho Hero entrance stagger, Manifesto word-scrub, Hotspot card stagger, Craft modal content stagger).
  - **Khác biệt Production vs. Local hiện tại:** Bản live `https://peachybygiang.art/` đang chạy commit `1b23f13` (`styles.css?v=65`, `script.js?v=61`, có `lenis@1.1.18`), trong khi bản workspace local (`landing-page/`) đã cập nhật lên `styles.css?v=66`, `script.js?v=62` (gỡ bỏ Lenis theo yêu cầu tránh lag scroll, pre-bake sprite cho fireflies và sleep khi `cursorGlow` đứng yên).
- **Backend & CMS:** `server.js` (Node.js HTTP server độc lập cổng `3100` sau Nginx + Certbot SSL) cùng các API `/api/content`, `/api/journal`, `/api/inquiries`, `/api/upload`, quản trị qua `admin.html` + `admin.js`.
- **Rendering Pipeline & State:**
  - Giao diện render sẵn HTML tiếng Anh + hydrat nội dung song ngữ qua `applyLanguage()` và dữ liệu động CMS qua `initCmsContent()`.
  - Chủ đề sáng/tối điều khiển qua thuộc tính `html[data-theme="night"|"day"]` và biến CSS custom properties.

### 1.2 Baseline đo đạc thực tế trên `https://peachybygiang.art/`
| Hạng mục đo kiểm | Kết quả quan sát trên Production (`1280×800`) | Ghi chú |
|---|---|---|
| Tổng request tải trang ban đầu | `30` requests (`27` HTTP `200`, `3` HTTP `206`) | `0` lỗi HTTP `>=400` |
| Thời gian load trang đo qua browser | `1.566 ms` (navigation → load complete) | Chưa gồm video tự phát lúc cuộn |
| Tổng DOM nodes | `647` phần tử | Gọn nhẹ dưới ngưỡng `1.500` |
| Tràn ngang (`1280` / `820` / `390`) | `false` ở mức `document`/`body` | Riêng `.hero-stage` mobile có lỗi cắt nội bộ |
| Tài nguyên nặng nhất trong `assets/` | `dragon-teaser.mp4` (`11.99 MB`), `tiny-cat-clip.mp4` (`1.20 MB`) | Ảnh WebP rất tối ưu (`23 KB – 186.5 KB`) |
| Ảnh dự phòng thừa chưa dọn | `studio-01..03.jpg` (`166–215 KB`) | Đã có bản `.webp` (`112–152 KB`) |

### 1.3 Audit 26 khu vực & chức năng hiện có
1. **Header & Navigation:** Floating glass bar (`.site-header` + `.pill-nav`), scroll-spy `IntersectionObserver` (`rootMargin: '-35% 0px -50% 0px'`), hiển thị `%` cuộn (`#scroll-pct`), nút Etsy + switch theme + switch EN/VI. Tablet (`<=980px`) chuyển sang `#mobile-menu-btn` + `#mobile-lang-toggle`.
2. **Hero Section (`#hero`):** `.hero-stage` full-bleed chứa 2 ảnh (`hero-day.webp` & `hero-night.webp`), `.hero-scrim`, `.hero-sunbeams`, `.hero-lantern-aura` chạy theo chuột (`--hero-lx`, `--hero-ly`), parallax cuộn (`0.12–0.13 * scrollY`), GSAP entrance.
3. **Daylight Mode (`data-theme="day"`):** Tông kem ấm (`#FAF5EE`, `--accent: #D9825B`), nắng xiên (`sunbeamBreathe`), bụi nắng + cánh đào rơi trên canvas.
4. **Night Glow Mode (`data-theme="night"`):** Tông xanh đêm (`#0B0F1A`, `--accent: #F4B95A`), đom đóm vàng trên canvas, quầng sáng đèn lồng, sóng ripple chuyển theme (`.theme-ripple`).
5. **Philosophy Section (`#manifesto`):** Tách từng từ `.manifesto-word`, GSAP `ScrollTrigger` scrub opacity `0.28 -> 1` từ `top 78%` đến `center 35%`, đi kèm marquee chạy vô hạn (`marqueeScroll 28s`).
6. **Product Showcase (`#creations`):** Bố cục 2 cột `1.3fr 0.9fr` (Stage + Info card), 4 nút góc nhìn bên dưới stage, badge trạng thái `Available`/`Adopted`.
7. **Product Switching (`.piece-tab`):** Chuyển đổi giữa *Moonlit Cat Shrine*, *Secret Garden Cottage* (và các tác phẩm CMS thêm vào).
8. **Image Gallery (`#gallery-stage`):** Lớp `#gallery-crossfade-img` chuyển mờ preloaded giữa các góc ảnh + badge `#gallery-angle-badge` (`01 / 04`).
9. **Product Zoom (`#gallery-loupe` + `#lightbox-modal`):** Kính lúp `2×` theo con trỏ (`pointerdown`/`pointermove`) + click ảnh mở Lightbox toàn màn hình (có swipe-down đóng trên mobile).
10. **Product Detail (`.info-card`):** Edition, Tên, Câu chuyện, Spec grid (`4` mục), Lead-time, nút Etsy + link `#custom`, ghi chú đóng gói.
11. **Video Preview (`#gallery-video-stage`):** Video 9:16 kèm backdrop blur nền video, nút âm thanh `#gallery-video-sound-btn` và overlay xem lại.
12. **Behind the Scenes (`#craft`):** Carousel 4 bước làm thủ công (`01` Phác thảo → `04` Kiến trúc & giao hàng), mũi tên, chấm chỉ báo, tilt 3D nhẹ trên desktop (`--tilt-rx`, `--tilt-ry`).
13. **Craft Process Popup (`#craft-modal`):** Modal 2 cột xem chi tiết từng bước + prev/next chuyển bước mượt bằng GSAP `fromTo`.
14. **Custom Name Plaque (`#custom`):** Ghép song song ảnh thật (`plaque-karren.webp`) và khung mô phỏng gỗ vòm `#plaque-arch-mock` với 3 màu gỗ (`cream`, `midnight`, `oak`) + 3 dòng sản phẩm chọn cá nhân hóa (`shrine`, `cottage`, `dragon`).
15. **Live Personalization Preview:** Nhập `#custom-name-input` (tối đa `22` ký tự) cập nhật chữ calligraphy `Great Vibes` tức thì, nút preset chips, sparkle + vệt sáng `plaqueSweep`, nút `Copy Order Note` và mở `#custom-modal` prefill sẵn tên.
16. **Meet the Maker (`#story`):** Chân dung Giang trong khung vòm `.arch-portrait` với hiệu ứng `clip-path` vén màn + câu chuyện + 4 social pills (Etsy, Instagram, Threads, Email).
17. **Studio Gallery (`#studio`):** Slideshow 3 ảnh bàn làm việc (`studio-01..03.webp`), Ken Burns zoom liên tục `11s`, chuyển ảnh bằng mũi tên/thumb/vuốt cảm ứng, click ảnh mở Lightbox.
18. **Studio Journal (`#journal`):** Lưới 3 cột (mobile thành thanh vuốt ngang `scroll-snap`), render từ `SEED_POSTS` + hydrat từ `/api/journal`.
19. **Photo & Video Filters + Load More:** 3 nút lọc (`All`, `Photos`, `Videos`), nút `Load More` tăng bước `6` bài, modal đọc bài `#journal-modal`.
20. **Dragon Drop (`#waitlist`):** Khối giới thiệu tác phẩm rồng trắng sắp ra mắt, video 9:16 tự phát khi vào `45%` viewport (`IntersectionObserver`), nút bật tiếng / xem lại / link Instagram.
21. **FAQ (`#faq`):** 4 câu hỏi dùng thẻ `<details>` native đóng mở tức thì.
22. **Contact Form (`#contact`):** Metadata studio (`VIETNAM`, `WITHIN 24 HOURS`, `giangpeachy@gmail.com`), 4 pill liên hệ + form 4 trường gửi về `POST /api/inquiries`.
23. **Footer (`.site-footer`):** Thương hiệu + dòng bản quyền gọn.
24. **Modals & Overlays:** `#lightbox-modal`, `#craft-modal`, `#custom-modal`, `#journal-modal`, `#mobile-drawer`.
25. **Language Switching (`EN ↔ VI`):** Chuyển đổi toàn bộ từ điển `i18n.js`, đổi font serif Việt sang `Cormorant Garamond`, refresh `ScrollTrigger`, re-render Journal & CMS.
26. **Khác (Intro Preloader + FAB Utility Dock):** `#intro-preloader` bloom 0→100% (`2.1s` lần đầu / `1.1s` quay lại trong phiên, tap/Enter/ESC để bỏ qua) + `#fab-dock` (Quick Chat 4 mục + nút lên đầu trang có vòng tròn tiến trình SVG).

---

## 2. Danh sách điểm mạnh cần giữ lại

1. **Bản sắc ánh sáng sản phẩm rất rõ ràng:** Cơ chế chuyển Daylight ↔ Night Glow chạm đúng giá trị thật của sản phẩm đèn đất sét, kèm ripple lan tỏa (`theme-ripple`) và quầng đèn Hero đi theo trỏ chuột.
2. **Trải nghiệm khám phá tác phẩm đa lớp:** Kết hợp Hotspot Pin thông minh (tự chọn hướng hiển thị tránh che pin khác) + Kính lúp `2×` + Video tỷ lệ trên tay (`12s`) + Lightbox.
3. **Cá nhân hóa bảng tên (`04 / Personalization`):** Cho phép khách chọn sản phẩm, chất gỗ và gõ tên thấy ngay chữ nhũ vàng phản hồi, giúp tăng động lực đặt hàng tùy chỉnh.
4. **Hệ thống Typography song ngữ chuẩn mực:** Tự động chuyển serif sang `Cormorant Garamond` khi ở `lang="vi"` nên không lỗi dấu tiếng Việt.
5. **Kiến trúc Vanilla JS gọn & sạch (`0` build step):** Thời gian tải thực tế ~1.56s, dễ kiểm soát, có `localStorage` fallback và bảo toàn đầy đủ API CMS.

---

## 3. Danh sách vấn đề UI/UX và Animation đã xác minh

1. **[Nghiêm trọng — Đã chứng minh qua audit trên `peachybygiang.art` `390×844`]:**
   - Khối `.hero-content` và ảnh bên trong `.hero-stage` bị lệch trái ~`52px` (`h1.x = -24.56px`, cạnh phải ảnh hụt một dải trống ~`45px` trong khung bo góc).
   - **Nguyên nhân gốc đã xác minh:** `.hero-stage` đang đặt `overflow: hidden` (trong trình duyệt Chromium, phần tử `overflow: hidden` vẫn có thể bị cuộn ngang nội bộ `scrollLeft > 0` khi có phần tử con rộng `white-space: nowrap` như `.hero-eyebrow` hoặc thao tác focus/resize từ 1280 → 390).
2. **[Hiệu năng Scroll trên Production `1b23f13`]:**
   - Production hiện vẫn chạy `lenis@1.1.18` đồng bộ qua `gsap.ticker` 60fps + 26 lệnh `createRadialGradient` mỗi frame trên `#fireflies-canvas` + `tickGlow()` chạy vô tận khi chuột đứng yên — đây là nguyên nhân người dùng cảm nhận lag khi cuộn (bản local `v66`/`v62` đã gỡ Lenis & sửa 2 vòng lặp ngầm này, nhưng chưa đẩy lên production).
3. **[Quá tải thị giác & Compositor GPU từ `backdrop-filter`]:**
   - Nhiều phần tử `.liquid-glass` (`backdrop-filter: blur(14px)`) xếp chồng trực tiếp lên `<canvas id="fireflies-canvas">` (`z-index: 5`) buộc GPU liên tục tổng hợp lại vùng blur phía sau trong lúc cuộn.
4. **[Chuyển cảnh thiếu chiều sâu không gian & liên kết vật lý]:**
   - Chuyển đổi Ngày ↔ Đêm hiện mới chỉ fade `opacity` toàn khung ảnh thay vì mô phỏng ánh đèn sáng lên từ ngọn đèn và lan tỏa ra xung quanh.
   - Chuyển ảnh Studio Corner (`showStudioPhoto`) vẫn giật `opacity: 0.35 -> 1` qua `setTimeout(150ms)`.
   - Kính lúp `2×` (`updateLoupePosition`) di chuyển cứng 1:1 theo tọa độ chuột, chưa có quán tính trượt êm như kính lúp cầm tay thật.
   - Khi bấm Hotspot Pin (`01..04`), thẻ chi tiết xuất hiện tại góc gần pin nhưng thiếu đường nối ánh sáng thị giác và vùng chi tiết ảnh chưa phóng nhẹ (subtle spotlight/focus) để dẫn mắt người xem.
   - Thẻ Journal khi bấm bộ lọc `All / Photos / Videos` biến mất và hiện lại đột ngột (`grid.innerHTML = ''`), thiếu chuyển cảnh reflow mượt (FLIP).
   - FAQ `<details>` đóng mở tức thời (0ms) thiếu cảm giác đàn hồi mềm mại; Dragon Drop video 9:16 chưa có khung khí quyển sương mờ & ánh lửa rồng đặc trưng để kể câu chuyện "đang thức giấc".
5. **[Tài nguyên Video]:** `dragon-teaser.mp4` dung lượng `11.99 MB` (cần cân nhắc tối ưu nén H.264/MP4 khi deploy để mobile tải nhanh hơn, giữ nguyên chất lượng hình ảnh).

---

## 4. Bộ sưu tập website và demo tham khảo thực tế

> **Minh bạch nguồn nghiên cứu:** Các dự án và demo dưới đây được tổng hợp từ tìm kiếm web trực tiếp (`search_web`) trên kho lưu trữ của Awwwards, Codrops, FWA, Lapa Ninja, Motion.dev, GSAP, Chrome Developers, Three.js, Spline và 21st.dev. Giới hạn: do không mở trực tiếp 26 domain bên thứ 3 trong phiên trình duyệt riêng để profile FPS từng trang ngoài, thông số chi phí hiệu năng được đánh giá dựa trên kiến trúc công nghệ công bố và kinh nghiệm trình duyệt tiêu chuẩn.

| # | Tên website / Demo | URL tham khảo | Mô tả hiệu ứng | Điểm sáng tạo | Kỹ thuật sử dụng | Chân thực | Hợp Peachy | Chi phí hiệu năng | Mobile | Biến đổi thành bản sắc Peachy |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | **Lantern House** | awwwards.com (Honorable Mention) | Portfolio dạng ngôi nhà đèn lồng thu nhỏ có thể khám phá | Gắn dự án trực tiếp vào các vùng sáng của lồng đèn | Blender, Three.js, GSAP | 9/10 | 10/10 | Cao (WebGL 3D) | Trung bình | Giả lập bằng 2.5D layered glow trên ảnh thật thay vì dựng 3D giả |
| 2 | **April the Lantern** | awwwards.com (Nominee) | Kể chuyện thiền định quanh ánh sáng đèn lồng | Camera chuyển cảnh êm dẫn dắt nhịp cảm xúc chậm | Next.js, Three.js, GSAP | 8/10 | 9/10 | Cao | Trung bình | Áp dụng nhịp camera push-in nhẹ và ánh sáng thở cho Dragon Drop |
| 3 | **Nine Lanterns - Ferayna** | awwwards.com (Nominee) | Cảnh đêm sương mù, trỏ chuột khơi sáng từng ngọn đèn | Ánh sáng phản hồi trực tiếp theo tương tác con trỏ | Three.js, WebGL, Blender | 8/10 | 9/10 | Cao | Thấp | Biến thành cơ chế **Living Lantern** phản chiếu gần đèn ở Hero & Gallery |
| 4 | **Art Here 2025 – Richard Mille** | awwwards.com (SOTD 2026) | Triển lãm nghệ thuật số chủ đề ánh sáng & bóng đổ | Chuyển đổi ánh sáng định hướng tạo khối không gian | Three.js, Dynamic Shadows | 9/10 | 8/10 | Cao | Trung bình | Mô phỏng bóng đổ mềm theo hướng chuột trên bảng gỗ Custom Plaque |
| 5 | **House of Dreamers** | awwwards.com (SOTD 2024) | Triển lãm mộng mơ chuyển cảnh không gian mượt | Nhịp chuyển chương liền mạch như phim nghệ thuật | WebGL + Custom Transitions | 8/10 | 9/10 | Cao | Trung bình | Dùng **Aperture / Iris Blur Crossfade** khi chuyển giữa các tác phẩm |
| 6 | **Hearst Exhibit 2026** | awwwards.com (SOTD 2026) | Triển lãm ảnh kỷ niệm hiệu ứng lật cong giấy & khung ảnh | Cảm giác vật liệu giấy/album vật lý khi xem ảnh | WebGL Paper-curl, Layout | 9/10 | 8/10 | Trung bình-Cao | Trung bình | Chuyển thể nhẹ bằng CSS 3D soft card lift & memory frame border |
| 7 | **Cartier Into the Wild** | awwwards.com (SOTD/SOTM) | Không gian trưng bày sản phẩm thủ công cao cấp | Cách phối ánh sáng sân khấu tập trung vào chi tiết tinh xảo | 3D Stage + Editorial HUD | 9/10 | 8/10 | Rất cao | Thấp | Áp dụng nguyên tắc spotlight dịu vào Hotspot chi tiết thay vì nền sáng tràn |
| 8 | **Ōmbia Studio** | awwwards.com (SOTD) | Showroom gốm điêu khắc thủ công tối giản cao cấp | Tỷ lệ chữ serif kết hợp gallery tôn chất liệu đất | Smooth UI, Meticulous Type | 10/10 | 10/10 | Thấp | Xuất sắc | Giữ khung nhìn sạch, chỉ điểm xuyết ánh vàng ấm làm điểm nhấn |
| 9 | **Moyceram** | awwwards.com (Hon. Mention) | Website gốm nghệ thuật parallax + mask mượt mà | Chuyển động hữu cơ gợi cảm giác đất nặn tay | Image Masks + Parallax | 9/10 | 10/10 | Thấp-TB | Tốt | Học cách dùng parallax đa lớp dịu và mask bo cong mềm |
| 10 | **CaiYawen Ceramics** | awwwards.com (Hon. Mention) | Portfolio nghệ nhân gốm nhấn mạnh nhịp chậm | Tốc độ reveal điềm đạm, không gây phân tâm khỏi tác phẩm | Subtle Type & Scroll Reveal | 10/10 | 10/10 | Rất thấp | Xuất sắc | Tinh chỉnh timing **Peachy Motion Language** theo nhịp thở nghệ nhân |
| 11 | **Palmer Tableware** | awwwards.com (SOTD) | Chuyển đổi linh hoạt Canvas ↔ Grid + kéo ngang gallery | Người dùng tự kiểm soát nhịp xem như đi xem triển lãm | Draggable Canvas + Filter | 9/10 | 8/10 | Trung bình | Tốt | Áp dụng kéo/quán tính tự nhiên + bộ lọc FLIP cho Studio Journal |
| 12 | **OCCUPY** | awwwards.com (SOTD) | Trang sức thủ công kể chuyện dark luxury & hiệu ứng xé/mở lớp | Yếu tố nghi thức mở hộp/hé lộ tác phẩm đầy cảm xúc | Custom Scroll + Mouse Track | 9/10 | 8/10 | Trung bình | Tốt | Ứng dụng cảm giác "mở lớp giấy gói" vào màn hình Dragon Teaser |
| 13 | **Luminaire Authentik** | awwwards.com (SOTD) | Tùy biến đèn thủ công đa chất liệu hoàn thiện | Thử thay đổi chất liệu thấy ánh sáng đổi tức thì | Real-time Configurator | 9/10 | 9/10 | Cao | Trung bình | Nâng cấp bảng gỗ Custom Plaque với ánh phản chiếu thật theo finish |
| 14 | **Floema (Bürocratik)** | awwwards.com (SOTD) | Chuyển động mượt tinh tế cho sản phẩm tự nhiên & thủ công | Chi tiết typography và micro-transition giàu cảm xúc | Custom Motion System | 9/10 | 9/10 | Trung bình | Tốt | Tổ chức hệ thống chuyển động đồng bộ cả trang thay vì rời rạc |
| 15 | **Power of Storytelling (Noomo)** | awwwards.com (SOTD 2026) | Kể chuyện tương tác chuyển cảnh liền mạch theo chương | Liên kết vị trí/ánh sáng giữa cảnh cũ và cảnh mới | WebGL + Seamless Transition | 8/10 | 8/10 | Cao | Thấp | Áp dụng "Light Continuity" khi chuyển Hero → Manifesto → Creations |
| 16 | **OceanX 2025 (Unseen Studio)** | awwwards.com (SOTD 2026) | Không gian sâu + hạt trôi lơ lửng theo độ sâu thị sai | Hạt trôi phân tầng gần/xa tạo cảm giác 3D tức thì | Canvas/WebGL Depth Particles | 9/10 | 8/10 | Trung bình | Trung bình | Phân tầng 2 lớp hạt sáng (gần to mờ + xa nhỏ rõ) cho `#fireflies-canvas` |
| 17 | **Codrops: Fake 3D Image Depth Map** | https://tympanus.net/codrops/2019/02/20/how-to-create-a-fake-3d-image-effect-with-webgl/ | Tạo chiều sâu 2.5D từ ảnh 2D + depth map theo trỏ chuột | Ảnh phẳng bỗng có phối cảnh cận-viễn sống động | WebGL Fragment Shader / Depth Map | 9/10 | 9/10 | Trung bình | TB (cần fallback) | Đánh dấu **P2 Prototype** cho Hero; ưu tiên CSS Multi-Plane 0KB trước |
| 18 | **Codrops: Scroll-Reactive 3D Gallery** | https://tympanus.net/codrops/ | Gallery phản ứng theo tốc độ lướt không hijack cuộn | Tốc độ vuốt tạo nghiêng/chiều sâu nhẹ rất tự nhiên | CSS/JS Velocity Mapping | 8/10 | 8/10 | Thấp-TB | Tốt | Gắn độ nghiêng vi mô 1–2° theo vận tốc trượt ngang ở `#craft-carousel` |
| 19 | **Codrops: Shape Slideshow Clip-Path** | https://tympanus.net/codrops/2021/03/10/shape-slideshow-with-clip-path/ | Chuyển ảnh bằng mặt nạ hữu cơ SVG/CSS clip-path | Mềm mại như ánh đèn loang hoặc vệt cọ | CSS `clip-path` / SVG Mask | 8/10 | 9/10 | Thấp | Xuất sắc | Dùng cho hiệu ứng **Living Lantern Light Reveal** khi bật đèn đêm |
| 20 | **Codrops: SVG Filter Thumbnail Hover** | https://tympanus.net/codrops/2021/06/09/thumbnail-hover-effect-with-svg-filters/ | Hiệu ứng chất liệu/nổi viền nhẹ qua SVG filter | Tăng cảm giác bề mặt thủ công không cần thư viện | Inline SVG Filter + CSS | 7/10 | 7/10 | TB (cần giới hạn vùng) | Trung bình | Chỉ dùng nhẹ cho nút/khung nhỏ hoặc thay bằng CSS gradient sheen |
| 21 | **Chrome View Transitions API** | https://developer.chrome.com/docs/web-platform/view-transitions | Shared-element morph giữa thumbnail & ảnh lớn | Ảnh bay/nở trực tiếp từ thẻ nguồn lên Lightbox | Native `document.startViewTransition` | 10/10 | 10/10 | Cực thấp (Native) | Xuất sắc | Biến thành **Gallery → Lightbox** & **Journal Card → Modal** Shared Expand |
| 22 | **CSS Scroll-Driven (`view()`/`scroll()`)** | https://developer.chrome.com/docs/web-platform/ | Timeline chạy hoàn toàn trên compositor thread | Mượt 60/120fps không tốn JS main thread | CSS `animation-timeline: view()` | 10/10 | 10/10 | Cực thấp | Xuất sắc | Áp dụng cho thanh đọc + parallax nhẹ khung ảnh (`@supports` fallback) |
| 23 | **GSAP Flip Plugin** | https://gsap.com/showcase | Chuyển bố cục mượt khi lọc hoặc thay đổi vị trí | Thẻ tự lướt sang vị trí mới khi đổi bộ lọc Journal | FLIP (First-Last-Invert-Play) | 10/10 | 9/10 | Thấp | Xuất sắc | Tự viết micro-FLIP thuần 35 dòng hoặc plugin cho Journal filter |
| 24 | **Motion.dev Springs & Layout** | https://motion.dev/examples | Chuyển động lò xo dựa trên khối lượng & lực cản | Nút, kính lúp, thẻ phản hồi như có trọng lượng thật | Spring physics (`stiffness`, `damping`) | 10/10 | 9/10 | Thấp | Xuất sắc | Viết helper `lerpSpring()` 20 dòng cho Kính lúp `2×` & Hero Parallax |
| 25 | **Aceternity Card Spotlight & Magic UI Beam** | https://21st.dev/ | Ánh sáng theo trỏ chuột & vệt sáng chạy dọc viền thẻ | Viền thẻ lóe ấm nhẹ khi tương tác | CSS Radial Gradient + Mask | 8/10 | 8/10 | Rất thấp | Tốt | Làm dịu cường độ thành ánh nến hổ phách cho Custom Plaque & Info Card |
| 26 | **Rive Interactive State Machines** | https://rive.app/ | Đồ họa vector tương tác theo state machine | Phản ứng tinh tế cho biểu tượng ngọn đèn / công tắc | `.riv` Runtime | 8/10 | 7/10 | Thấp-TB | Tốt | Không cần thêm runtime 200KB nếu thay bằng SVG + CSS 2KB |

---

## 5. Creative Motion Moodboard

- **Cảm giác không gian (Spatial Feel):** Như đang cúi sát xuống một chiếc hộp gỗ kính nhỏ đặt bên cửa sổ phòng ngủ lúc chạng vạng — bên ngoài trời dịu dần, bên trong góc tiểu cảnh bật chiếc công tắc nhỏ khiến ánh vàng mật ong lan ra từng cành lá và viên ngói đất sét.
- **Chất liệu ánh sáng (Lighting Texture):** Không phải ánh neon lạnh hay tia laser SaaS, mà là ánh đèn dây tóc ấm (`2400K–2700K`), vệt phản chiếu mờ trên sơn vàng kim (antique gold leaf), và tia nắng ban mai hắt qua khung cửa sổ gỗ.
- **Nhịp điệu (Cadence):** Chậm rãi lúc ngắm nhìn (600–950ms ease-out dài), chắc chắn và êm ái khi chạm tương tác (120–240ms).
- **Kỹ thuật nhiếp ảnh dẫn đường:** Tilt-shift độ sâu trường ảnh nông (Foreground mờ nhẹ — Subject sắc nét — Background sâu), Kính lúp thợ thủ công (Macro Loupe), và Chuyển nét ống kính (Rack Focus).

---

## 6. Peachy Motion Language

Tên hệ thống chuyển động riêng: **Warm Atelier Physics**.

1. **Nguyên tắc 1 — Light Originates from the Piece (Ánh sáng phát ra từ tác phẩm):** Mọi hiệu ứng sáng (Day/Night, Spotlight, Pin kết nối, Sparkle bảng tên) luôn khởi phát từ tâm điểm vật lý (ngọn đèn, ngôi sao vàng, vị trí chạm) chứ không nhấp nháy toàn màn hình.
2. **Nguyên tắc 2 — Tactile Weight & Natural Damping (Trọng lượng thủ công):** Các tương tác liên tục như Kính lúp `2×`, di chuyển ánh sáng, vuốt đóng modal dùng quán tính mượt có giảm chấn tự nhiên (`ζ ≈ 0.8`), **không lạm dụng nảy tưng (overshoot/bounce)** kiểu hoạt hình trẻ con.
3. **Nguyên tắc 3 — Continuity Over Teleportation (Liên kết hơn là cắt cảnh):** Khi mở Lightbox từ Gallery hoặc Studio, khi lọc Journal, khi chuyển góc ảnh hoặc bước Craft, người xem luôn nhìn thấy liên kết không gian hoặc ánh sáng giữa trạng thái cũ và mới.
4. **Nguyên tắc 4 — Interruptible Always (Luôn ngắt ngang tức thì):** Bấm liên tục đổi tác phẩm, đổi màu gỗ hoặc bật/tắt đèn giữa chừng phải chuyển tiếp mượt ngay từ trạng thái hiện tại, không bao giờ khóa click hay nhảy về vị trí 0.
5. **Nguyên tắc 5 — Restraint & Rest (Biết đứng yên đúng lúc):** Khi người đọc đang đọc mô tả sản phẩm, FAQ hoặc điền form liên hệ, chuyển động nền tự lùi lại; không có hiệu ứng lặp chạy ngoài viewport.

**Bảng Easing & Timing chuẩn của Peachy:**
- `peachy-snap` (`cubic-bezier(0.2, 0.9, 0.3, 1)` · `100–180ms`): Phản hồi nhấn nút, chọn chip, chuyển swatch gỗ.
- `peachy-silk` (`cubic-bezier(0.22, 1, 0.36, 1)` · `320–620ms`): Chuyển góc ảnh, mở popup, reveal thẻ, thẻ hotspot.
- `peachy-bloom` (`cubic-bezier(0.16, 1, 0.3, 1)` · `750–1050ms`): Bật/tắt đèn Ngày ↔ Đêm, mở vòm chân dung, thức giấc Dragon Teaser.

---

## 7. Danh sách hiệu ứng sáng tạo chi tiết

> **Quy ước:** Mỗi đề xuất gồm đủ **20 trường thông số chuẩn** và tuân thủ nguyên tắc *Presentation Layer Only — 0 thay đổi backend/business logic*.

---

### Đề xuất #1 — `[P0]` Hero Overflow-Clip Guard & 2.5D Multi-Plane Diorama Depth
1. **Tên hiệu ứng:** Hero Viewport Stabilization + 2.5D Foreground/Subject/Vignette Parallax.
2. **Vị trí áp dụng:** `#hero` (`.hero-stage`, `.hero-media-frame`, `.hero-sunbeams`, `.hero-lantern-aura`, `.hero-content`).
3. **Hiện trạng:** `.hero-stage` dùng `overflow: hidden` khiến mobile `390×844` phát sinh `scrollLeft ≈ 52px` làm lệch trái toàn bộ chữ/ảnh Hero; toàn bộ khung `.hero-media-frame` dịch chuyển như 1 mặt phẳng duy nhất.
4. **Vấn đề cần cải thiện:** Sửa dứt điểm lỗi cắt chữ trái trên mobile và tạo ảo giác chiều sâu 3 lớp (nền ảnh — ánh sáng trung cảnh — chữ tiền cảnh) mà không làm biến dạng tác phẩm.
5. **Ý tưởng sáng tạo:** Khi người dùng nghiêng chuột nhẹ (Desktop) hoặc cuộn nhẹ trang, lớp ánh nắng/quầng đèn (`.hero-sunbeams` / `.hero-lantern-aura`) dịch chuyển với biên độ khác lớp ảnh nền (`1.4×`) và lớp chữ tiền cảnh đứng vững (`0.4×` ngược chiều cực nhẹ ±3px), tạo ảo giác đang nhìn qua khung cửa kính vào một tiểu cảnh có độ dày thật.
6. **Mô tả chuyển động theo giai đoạn:**
   - Giai đoạn 1 (Mount / Load): Sửa `.hero-stage` sang `overflow: clip`, reset `scrollLeft = 0`, giữ nguyên LCP ảnh tải ngay lập tức.
   - Giai đoạn 2 (Mouse depth — Desktop `fine pointer`): `heroMedia` dịch tối đa ±10px, lớp aura đèn dịch ngược hướng ±16px, lớp typography giữ ổn định độ sắc nét.
   - Giai đoạn 3 (Scroll exit): Khi cuộn xuống `Manifesto`, ảnh trượt chậm hơn trang (`0.12y`) kèm tối viền rất nhẹ tạo chiều sâu đi vào phần triết lý.
7. **Nguồn tham khảo:** *Moyceram*, *Nine Lanterns*, *Codrops Depth Parallax*.
8. **Công nghệ đề xuất:** CSS `overflow: clip` + `transform: translate3d()` + rAF có điểm dừng (tự ngắt `rAF` khi đạt trạng thái cân bằng).
9. **Timing & easing:** Lerp quán tính `0.09` trên chuột; `transition: transform 0.9s var(--ease-smooth)` khi rời chuột.
10. **Desktop behavior:** Hoạt động mượt với `fine pointer`; giữ nguyên nút `Explore` và `Switch to Daylight` song song.
11. **Mobile behavior:** Tắt mouse parallax; chỉ giữ bố cục bottom-anchored sạch + `overflow: clip` + `max-width: 100%; overflow-wrap: anywhere` cho `.hero-eyebrow` tránh lệch khung hoàn toàn.
12. **Reduced-motion behavior:** Giữ nguyên tĩnh vị trí `translate3d(0,0,0)`, tắt parallax cuộn & chuột.
13. **Performance cost:** JS `~0.4 KB`; GPU `~0.1ms/frame` (chỉ composite transform); `0` layout shift (`CLS = 0`).
14. **Expected visual impact:** Chấm dứt hoàn toàn lỗi hiển thị mobile và nâng Hero từ ảnh nền phẳng thành "cổng không gian thu nhỏ".
15. **File & component liên quan:** `styles.css` (`.hero-stage`, `.hero-eyebrow`, `.hero-sunbeams`), `script.js` (`initMicroAnimations`).
16. **Các logic có khả năng bị ảnh hưởng:** Hero theme toggle, `applyLanguage()` cập nhật chữ Hero, LCP loading.
17. **Phương án bảo vệ logic:** Không đổi ID `#hero-light-toggle`, không trì hoãn render ảnh `hero-day`/`hero-night`, giữ nguyên `fetchpriority="high"`.
18. **Phương án fallback:** Trình duyệt không hỗ trợ `overflow: clip` rơi về `overflow: hidden` + `heroStage.scrollLeft = 0` trong listener `resize`.
19. **Phương án rollback:** Hoàn tác rule CSS `.hero-stage` và `heroLanternAura` về bản cũ trong 1 commit nhỏ.
20. **Mức độ ưu tiên:** **P0** (Sửa bug nghiêm trọng + nâng chiều sâu ngay lập tức).

---

### Đề xuất #2 — `[P0]` Living Lantern Ignition (Chuyển cảnh Ngày ↔ Đêm lan từ tâm đèn)
1. **Tên hiệu ứng:** Living Lantern Light-Bloom Transition.
2. **Vị trí áp dụng:** `#hero` (`.hero-img-night`, `.hero-lantern-aura`, `.theme-ripple`, `.hero-light-toggle`) và toàn trang (`data-theme`).
3. **Hiện trạng:** Hiện đổi theme chỉ fade opacity tuyến tính của `hero-img-night` kết hợp 1 vòng tròn `.theme-ripple` xuất phát từ nút bấm.
4. **Vấn đề cần cải thiện:** Bấm nút bật đèn đêm chưa tạo cảm giác "công tắc điện trong tiểu cảnh vừa bật lên khiến chiếc đèn lồng ở chính giữa bức ảnh tự phát sáng lan tỏa ra căn phòng".
5. **Ý tưởng sáng tạo:** Khi chuyển sang `Night Glow`, tâm đèn lồng trong ảnh lóe sáng ấm lên trước tiên (`180ms`), rồi vùng ảnh đêm lan tỏa dạng hào quang mềm (`radial-gradient` mask / soft opacity bloom từ vùng đèn) trong khi các hạt đom đóm nhẹ nhàng thức giấc; khi tắt sang `Daylight`, ánh sáng nắng ban mai đẩy lùi bóng đêm êm dịu mà không chớp gắt.
6. **Mô tả chuyển động theo giai đoạn:**
   - `0ms`: Nhấn công tắc → `.light-orb` phát xung sáng phản hồi (`140ms`).
   - `80–420ms`: Lớp `.hero-lantern-aura` tăng ấm vùng đèn lồng trung tâm (`opacity: 0 -> 1`, `scale(0.88 -> 1.04)`).
   - `150–900ms`: `hero-img-night` hiện lên mượt với CSS `--theme-progress` và subtle warm saturation settle (`0` chớp gắt), theme toàn trang chuyển nền êm `700ms`.
7. **Nguồn tham khảo:** *Lantern House*, *Codrops Shape Clip-Path*, *Cartier Into the Wild*.
8. **Công nghệ đề xuất:** CSS `opacity` + `radial-gradient` + `CSS transform` (không animate `filter` nặng toàn màn hình).
9. **Timing & easing:** `880ms` `cubic-bezier(0.16, 1, 0.3, 1)` (`peachy-bloom`), ngắt ngang chuyển ngược tức thì nếu click liên tục.
10. **Desktop behavior:** Đồng bộ cả switch trên Header và nút Hero; phát ripple xuất phát từ vị trí nút + lantern bloom tại tâm đèn `56% 52%`.
11. **Mobile behavior:** Rút ngắn thời gian còn `680ms`, giảm bán kính glow phụ để giữ 60fps trên GPU mobile.
12. **Reduced-motion behavior:** Chuyển trạng thái `data-theme` tức thì (`0.01ms`) không hiệu ứng lan tỏa.
13. **Performance cost:** JS `~0.3 KB`; không dùng canvas thêm; GPU rất thấp (`opacity` + `transform`).
14. **Expected visual impact:** Biến nút đổi theme thành tương tác "gạt công tắc đèn đất sét" có hồn nhất trên website.
15. **File & component liên quan:** `styles.css` (`.hero-img-night`, `.hero-lantern-aura`, `.theme-ripple`), `script.js` (`applyTheme`, `triggerThemeRipple`).
16. **Các logic có khả năng bị ảnh hưởng:** Lưu `localStorage('peachy-theme')`, đồng bộ text 3 nút (`headerToggle`, `heroLightToggle`, `drawerThemeToggle`).
17. **Phương án bảo vệ logic:** Giữ nguyên hàm `applyTheme()` và `toggleTheme()`; hiệu ứng chỉ chạy qua class CSS `.is-igniting` có timer dọn dẹp sạch.
18. **Phương án fallback:** Chuyển đổi opacity tiêu chuẩn như hiện tại nếu browser cũ.
19. **Phương án rollback:** Xóa class `.is-igniting` trong `styles.css` và `script.js`.
20. **Mức độ ưu tiên:** **P0**.

---

### Đề xuất #3 — `[P0]` Inertial Macro Loupe 2× & Optical Lens Refraction
1. **Tên hiệu ứng:** Spring-Damped Macro Optical Loupe.
2. **Vị trí áp dụng:** `#creations` (`.gallery-stage`, `#gallery-loupe`, `#gallery-loupe-toggle`).
3. **Hiện trạng:** Kính lúp cập nhật tọa độ `left`/`top` & `backgroundPosition` tức thì 1:1 theo mỗi sự kiện `pointermove`, tạo cảm giác con trỏ cơ học hơn là thấu kính cầm tay.
4. **Vấn đề cần cải thiện:** Bổ sung quán tính nhẹ, độ sâu thấu kính (glass inner rim highlight + viền tối ngoài tách nền), phóng mở kính lúp theo spring scale khi bật, và tính chuẩn tỷ lệ trên `requestAnimationFrame` để không gây layout thrashing.
5. **Ý tưởng sáng tạo:** Khi bật `Zoom 2×`, thấu kính nở nhẹ như đặt ống kính macro xuống tác phẩm; khi rê chuột/ngón tay, vị trí thấu kính bám theo với quán tính siêu mượt (`lerp = 0.24`) vừa nhanh nhạy vừa có độ đằm của thủy tinh, đồng thời vùng ảnh xung quanh dịu sáng xuống ~`12%` để mắt tập trung hoàn toàn vào đường vân đất sét bên trong thấu kính.
6. **Mô tả chuyển động theo giai đoạn:**
   - Mở `Zoom 2×`: Thấu kính bật từ `scale(0.65)` → `scale(1)` (`280ms`, `peachy-silk`) ngay tại tâm ảnh.
   - Rê chuột/chạm: Vòng `rAF` nội suy vị trí `sx, sy` tới mục tiêu (`dx, dy < 0.2px` tự dừng loop), đọc `stageRect` 1 lần lúc bắt đầu hover/scroll thay vì đọc mỗi frame.
   - Tắt / đổi góc ảnh: Thu nhỏ `scale(0.76)` mượt và nhả lớp dimming nền.
7. **Nguồn tham khảo:** *Cartier Watches & Wonders*, *Motion.dev Springs*.
8. **Công nghệ đề xuất:** JS rAF lerp loop + CSS `transform: translate3d(x, y, 0)` (thay thế `left`/`top` layout mutation!) + CSS inner specular ring.
9. **Timing & easing:** Lerp `0.24` (độ trễ cảm giác < 25ms, không gây cảm giác "chậm"); mở/đóng `260ms`.
10. **Desktop behavior:** Kích hoạt `pointermove` mượt, nhấn ảnh thường (khi tắt Loupe) vẫn mở Lightbox bình thường.
11. **Mobile behavior:** Chạm giữ và kéo ngón tay (`pointerdown` + `pointermove` với `touch-action: none` chỉ khi bật Loupe), tự cân vị trí thấu kính lệch lên trên ngón tay `28px` để ngón tay không che mất chi tiết đang soi!
12. **Reduced-motion behavior:** Cập nhật vị trí tức thì không lerp, tắt scale animation.
13. **Performance cost:** Giảm cost so với hiện tại nhờ bỏ đọc `getBoundingClientRect` + bỏ sửa `left`/`top` mỗi frame, chuyển sang `translate3d`.
14. **Expected visual impact:** Giúp khách hàng cảm nhận rõ chất đất sét nặn tay từng milimet — đặc biệt trên mobile khi ngón tay không còn che vùng zoom!
15. **File & component liên quan:** `styles.css` (`.gallery-loupe`, `.gallery-stage-wrap.is-loupe-mode`), `script.js` (`updateLoupePosition`, `setLoupeMode`).
16. **Các logic có khả năng bị ảnh hưởng:** `isLoupeMode` flag, `hotspots-layer` ẩn khi zoom, click mở Lightbox khi tắt zoom.
17. **Phương án bảo vệ logic:** Giữ nguyên `#gallery-loupe-toggle` và `setLoupeMode()`; chỉ tối ưu cách vẽ tọa độ & thêm offset chạm cảm ứng.
18. **Phương án fallback:** Nếu không chạy `rAF`, cập nhật trực tiếp như cũ.
19. **Phương án rollback:** Khôi phục `updateLoupePosition()` trong `script.js`.
20. **Mức độ ưu tiên:** **P0**.

---

### Đề xuất #4 — `[P0]` Hotspot Pin Visual Tether & Micro Focus Spotlight
1. **Tên hiệu ứng:** Luminous Pin-to-Card Tether & Subtle Area Spotlight.
2. **Vị trí áp dụng:** `#creations` (`.hotspot-pin`, `#hotspot-card`, `#gallery-stage`).
3. **Hiện trạng:** Khi bấm chấm `01..04`, `#hotspot-card` nhảy vị trí sang tọa độ mới và đổi nội dung bằng GSAP; thiếu liên kết thị giác rõ ràng với pin và không gian xung quanh chưa làm nổi bật vị trí pin đang ngắm.
4. **Vấn đề cần cải thiện:** Tạo liên kết mắt tức thì giữa chấm số trên tác phẩm và thẻ chú thích, đồng thời di chuyển nhẹ một quầng spotlight sáng cực dịu về phía tọa độ `(spot.x%, spot.y%)` của pin đang chọn.
5. **Ý tưởng sáng tạo:** Giữ nguyên vị trí các pin không bao giờ lệch vùng click, bổ sung 1 lớp overlay gradient siêu nhẹ (radial spotlight tại tọa độ pin đang chọn) + thanh ánh sáng nhỏ trên `#hotspot-card` hướng đúng về pin; khi đổi từ pin `01` → `02`, `#hotspot-card` trượt mượt qua (`transition: left 0.36s, top 0.36s`) thay vì nhảy tức thời!
6. **Mô tả chuyển động theo giai đoạn:**
   - Chọn Pin: Pin cũ thu nhỏ về `1`, Pin mới bật viền vàng ấm (`180ms`).
   - Spotlight layer: Biến `--spot-x`, `--spot-y` chuyển mượt (`480ms`) đưa quầng sáng tập trung vào chi tiết được chọn.
   - `#hotspot-card`: Di chuyển mượt giữa các vị trí tính toán bởi `positionHotspotCard()`, thanh vàng `.hotspot-accent-line` quét nhẹ (`350ms`) đồng bộ chữ tiêu đề.
7. **Nguồn tham khảo:** *Art Here 2025*, *Aceternity Spotlight*, *Codrops Gallery*.
8. **Công nghệ đề xuất:** CSS transition + 1 pseudo-layer gradient trên `.gallery-stage` (`pointer-events: none`).
9. **Timing & easing:** `360–480ms` `cubic-bezier(0.22, 1, 0.36, 1)`.
10. **Desktop behavior:** Card di chuyển mượt quanh pin; không che ảnh chính, tắt card trả lại toàn bộ ảnh sáng đồng đều.
11. **Mobile behavior:** Card luôn nằm gọn bên dưới ảnh nên không dịch vị trí card; chỉ giữ pin active + subtle spotlight trên ảnh.
12. **Reduced-motion behavior:** Hiện nội dung và pin tức thì không transition vị trí/spotlight.
13. **Performance cost:** ~`0.1ms`; zero layout impact ngoài 1 lần tính `positionHotspotCard` khi click.
14. **Expected visual impact:** Nâng khu vực khám phá sản phẩm từ "tooltip kỹ thuật" thành "hướng dẫn viên triển lãm bảo tàng".
15. **File & component liên quan:** `styles.css` (`.hotspot-card`, `.gallery-stage::after`), `script.js` (`showHotspot`, `positionHotspotCard`).
16. **Các logic có khả năng bị ảnh hưởng:** Thuật toán chống chồng lấn `positionHotspotCard()`, đóng card bằng `#hotspot-close`, Ẩn khi bật `Loupe`.
17. **Phương án bảo vệ logic:** Tuyệt đối giữ nguyên thuật toán tính `best.left`/`best.top` và tọa độ `spot.x`/`spot.y`.
18. **Phương án fallback:** Ẩn spotlight nếu CSS custom properties không được cập nhật.
19. **Phương án rollback:** Bỏ transition `left/top` và pseudo spotlight CSS.
20. **Mức độ ưu tiên:** **P0**.

---

### Đề xuất #5 — `[P0]` Studio Corner Dual-Buffer Crossfade & Window Sun-Breath
1. **Tên hiệu ứng:** Seamless Studio Window Slideshow & Ambient Sun-Drift.
2. **Vị trí áp dụng:** `#studio` (`.studio-stage`, `#studio-slide-img`, `.studio-caption-bar`).
3. **Hiện trạng:** `showStudioPhoto()` vẫn hạ `studioImg.style.opacity = '0.35'`, chờ `150ms` rồi mới gán `src` mới — gây nhấp nháy khung ảnh; hiệu ứng Ken Burns `11s` chạy liên tục kể cả khi section đã cuộn ra khỏi màn hình.
4. **Vấn đề cần cải thiện:** Đồng bộ chuẩn chuyển ảnh preloaded dual-buffer như Gallery (`02 / Creations`), kèm thanh caption trượt nhẹ chữ khi đổi ảnh và tự tạm dừng animation `studioKenBurns` khi `#studio` nằm ngoài viewport!
5. **Ý tưởng sáng tạo:** Khi chuyển 3 góc bàn làm việc của Giang, ảnh mới được preload ngầm rồi crossfade mượt với chuyển động đẩy khung máy cực nhẹ (`1.04 -> 1.0`), đồng thời có vệt nắng cửa sổ mờ chạy chậm qua góc ảnh chỉ khi người dùng đang nhìn thấy `#studio`.
6. **Mô tả chuyển động theo giai đoạn:**
   - Click thumb / mũi tên / vuốt ngang: Preload ảnh đích; giữ ảnh cũ trên buffer phụ.
   - Khi ảnh mới sẵn sàng: Crossfade êm `480ms` + caption trượt nhẹ `y: 6px -> 0` (`280ms`).
   - Ngoài viewport: `IntersectionObserver` gán `.is-paused` để dừng `animation-play-state: paused` của Ken Burns.
7. **Nguồn tham khảo:** *CaiYawen Ceramics*, *Ombia Studio*.
8. **Công nghệ đề xuất:** Dual-buffer `<img>` + `IntersectionObserver` `animation-play-state`.
9. **Timing & easing:** Crossfade `480ms` `peachy-silk`; pause tự động ngoài màn hình.
10. **Desktop behavior:** Crossfade + mũi tên/thumb + click mở Lightbox.
11. **Mobile behavior:** Vuốt trái/phải đổi ảnh mượt tức thì không chớp khung.
12. **Reduced-motion behavior:** Đổi ảnh trực tiếp, tắt Ken Burns zoom.
13. **Performance cost:** Thực tế **giảm CPU/GPU** nhờ tạm dừng Ken Burns khi ngoài màn hình!
14. **Expected visual impact:** Xóa bỏ cảm giác web chớp giật thô khi xem góc studio, tạo không khí yên bình như nhìn qua ô cửa sổ.
15. **File & component liên quan:** `index.html` (`#studio-stage`), `styles.css` (`.studio-slide-img`), `script.js` (`showStudioPhoto`).
16. **Các logic có khả năng bị ảnh hưởng:** CMS hydration cập nhật `STUDIO_PHOTOS`, touch swipe handler, Lightbox click trên `#studio-slide-img`.
17. **Phương án bảo vệ logic:** Giữ nguyên mảng `STUDIO_PHOTOS` và ID `#studio-slide-img` làm ảnh chính để `initCmsContent` & `openLightbox` không bị ảnh hưởng.
18. **Phương án fallback:** Chuyển `src` trực tiếp nếu image crossfade buffer chưa sẵn sàng.
19. **Phương án rollback:** Bỏ `studio-crossfade-img` và khôi phục `showStudioPhoto` 6 dòng.
20. **Mức độ ưu tiên:** **P0**.

---

### Đề xuất #6 — `[P0]` Hand-Gilded Gold Plaque Specular Reflection & Lettering Rhythm
1. **Tên hiệu ứng:** Interactive Gold-Leaf Angle Reflection.
2. **Vị trí áp dụng:** `#custom` (`#plaque-arch-mock`, `.plaque-live-text`, `.plaque-star`, `.swatch-btn`).
3. **Hiện trạng:** `.plaque-arch-mock` đang dao động lên xuống liên tục (`archFloat 5.5s`) và chạy gradient chữ vàng cố định (`goldShimmer 4.5s`).
4. **Vấn đề cần cải thiện:** Làm mặt gỗ & chữ nhũ vàng phản chiếu ánh sáng thật theo vị trí trỏ chuột (hoặc khi chạm chip/swatch), tắt `archFloat` khi section ra khỏi màn hình, và nhấn nhẹ từng ký tự khi đổi preset/gõ tên (không cắt DOM chữ khi input đang gõ để bảo toàn cursor/accessibility).
5. **Ý tưởng sáng tạo:** Khi rê chuột qua khu vực bảng gỗ (`#plaque-arch-mock`), một lớp vệt sáng Specular mềm (giống ánh đèn bàn rọi nghiêng trên bề mặt gỗ sơn & chữ mạ vàng) trượt nhẹ qua thẻ gỗ với độ nghiêng 3D cực tinh tế `±4°` — cho cảm giác cầm bảng tên nghiêng dưới ánh đèn để ngắm ánh kim!
6. **Mô tả chuyển động theo giai đoạn:**
   - Rê chuột trên `#plaque-arch-mock`: Cập nhật biến `--shine-x`, `--shine-y`, tilt `±4°` qua CSS vars.
   - Đổi chất liệu gỗ (`.swatch-btn`): Quét vệt sáng ấm qua mặt gỗ + chuyển màu nền trong `420ms`.
   - Gõ tên vào `#custom-name-input`: Giữ `textContent` cập nhật tức thì `0ms` + độ sáng chữ tăng nhẹ rồi dịu lại (`220ms`).
7. **Nguồn tham khảo:** *Luminaire Authentik*, *Aceternity Glare Card*.
8. **Công nghệ đề xuất:** CSS `linear-gradient` sheen layer + `perspective(700px) rotateX/Y` qua CSS vars + `IntersectionObserver` pause `archFloat` ngoài viewport.
9. **Timing & easing:** `140ms` ease-out khi theo chuột; `420ms` `peachy-silk` khi trả về cân bằng.
10. **Desktop behavior:** Nghiêng ánh kim theo con trỏ chuột trên `#plaque-arch-mock`.
11. **Mobile behavior:** Không kích hoạt mouse tilt; tự quét một vệt ánh vàng nhẹ khi người dùng chạm đổi Finish Swatch hoặc Preset Chip.
12. **Reduced-motion behavior:** Giữ tĩnh hoàn toàn, tắt `archFloat` & `goldShimmer`.
13. **Performance cost:** `~0.1ms` khi hover trong section `#custom`, `0ms` khi cuộn ở nơi khác.
14. **Expected visual impact:** Làm khu vực cá nhân hóa (vốn tạo chuyển đổi đơn đặt hàng cao) mang cảm giác vật liệu thật cao cấp gấp bội.
15. **File & component liên quan:** `styles.css` (`.plaque-arch-mock`, `.plaque-live-text`), `script.js` (`updatePlaquePreview`, section `#custom`).
16. **Các logic có khả năng bị ảnh hưởng:** `maxlength="22"`, `#plaque-char-count`, `copy-custom-brief`, prefill `#inq-plaque` trong modal.
17. **Phương án bảo vệ logic:** Tuyệt đối không can thiệp value input hay tách span bên trong `#plaque-live-text` khi gõ; giữ nguyên toàn bộ event input & preset.
18. **Phương án fallback:** Chỉ giữ `plaqueSweep` như cũ trên thiết bị không có hover.
19. **Phương án rollback:** Bỏ listener `mousemove` trên `#plaque-arch-mock` và thuộc tính shine.
20. **Mức độ ưu tiên:** **P0**.

---

### Đề xuất #7 — `[P1]` Gallery → Lightbox & Journal Shared-Element Aperture Expand
1. **Tên hiệu ứng:** Shared-Element View Transition (Gallery/Studio → Lightbox, Journal Card → Modal).
2. **Vị trí áp dụng:** `#creations` / `#studio` → `#lightbox-modal`; `#journal` → `#journal-modal`.
3. **Hiện trạng:** Khi bấm ảnh phóng to hoặc bấm bài Journal, popup hiện ra từ giữa màn hình (`scale(0.94 -> 1)`), tách rời khỏi vị trí ảnh vừa bấm.
4. **Vấn đề cần cải thiện:** Tạo cảm giác chính bức ảnh/thẻ bài người dùng vừa chạm đang được nhấc lên và mở rộng mượt mà ra toàn màn hình.
5. **Ý tưởng sáng tạo:** Sử dụng **Chrome View Transitions API** (`document.startViewTransition`) khi trình duyệt hỗ trợ (chỉ gán tạm `view-transition-name` cho đúng ảnh nguồn và `#lightbox-img`, xong xóa ngay để không xung đột!) và fallback sang **FLIP Geometry Micro-Transform** (đo `rect` ảnh nguồn → transform `#lightbox-figure` từ `rect` nguồn nở về trung tâm trong `380ms`) trên Safari/Firefox cũ!
6. **Mô tả chuyển động theo giai đoạn:**
   - Click ảnh nguồn: Đo `sourceRect` (`left, top, width, height`).
   - Mở overlay: Backdrop mờ dần `0 -> 1` (`260ms`), đồng thời ảnh phóng trực tiếp từ tọa độ & kích thước `sourceRect` ra giữa màn hình (`380ms` `peachy-silk`).
   - Đóng (`ESC` / `×` / vuốt xuống): Thu êm lại hoặc trượt xuống biến mất sạch sẽ.
7. **Nguồn tham khảo:** *Chrome View Transitions API*, *GSAP Flip*, *House of Dreamers*.
8. **Công nghệ đề xuất:** Native `document.startViewTransition` + Fallback 25 dòng FLIP `getBoundingClientRect()` (không cần tải thêm GSAP Flip plugin!).
9. **Timing & easing:** `380ms` `cubic-bezier(0.22, 1, 0.36, 1)`.
10. **Desktop behavior:** Ảnh mở bung từ đúng vị trí trong Gallery hoặc Studio lên khung Lightbox.
11. **Mobile behavior:** Mở nhanh gọn (`320ms`), giữ nguyên cử chỉ vuốt xuống để đóng (`attachSwipeDismiss`).
12. **Reduced-motion behavior:** Hiện Lightbox/Modal trực tiếp không bay tọa độ.
13. **Performance cost:** JS `~1.0 KB`; `0` chạy nền; chỉ kích hoạt đúng lúc click mở popup.
14. **Expected visual impact:** Tạo ấn tượng chuẩn app cao cấp / triển lãm nghệ thuật (nhấn một cái là tác phẩm "bước ra" trước mắt).
15. **File & component liên quan:** `styles.css` (`::view-transition-*`, `.lightbox-overlay`), `script.js` (`openLightbox`, `openJournalModal`).
16. **Các logic có khả năng bị ảnh hưởng:** `isLoupeMode` chặn mở Lightbox, `body.style.overflow = 'hidden'`, phím `ESC`.
17. **Phương án bảo vệ logic:** Nếu `startViewTransition` gặp lỗi hoặc bấm đóng giữa chừng, hủy bỏ tức thì và khôi phục `overflow = ''`.
18. **Phương án fallback:** Modal fade+scale hiện tại nếu trình duyệt cũ.
19. **Phương án rollback:** Bỏ wrapper FLIP / `startViewTransition` trong `openLightbox`.
20. **Mức độ ưu tiên:** **P1**.

---

### Đề xuất #8 — `[P1]` Living Aperture Gallery Switch (Crossfade + Focus Depth)
1. **Tên hiệu ứng:** Rack-Focus Aperture Transition (Đổi tác phẩm & đổi góc nhìn).
2. **Vị trí áp dụng:** `#creations` (`.piece-tab`, `#gallery-stage`, `.info-card`).
3. **Hiện trạng:** Khi đổi giữa *Miếu Mèo* và *Phòng Trà*, ảnh có crossfade mượt rồi nhưng khối chữ bên phải (`.info-card`: tên, câu chuyện, 4 thông số spec) vẫn nhảy text tức thì cùng lúc.
4. **Vấn đề cần cải thiện:** Tạo nhịp đối xứng giữa ảnh và phần giới thiệu khi đổi tác phẩm (synchronized editorial text cadence).
5. **Ý tưởng sáng tạo:** Khi bấm đổi tab tác phẩm (`.piece-tab`), ngoài crossfade ảnh ở bên trái, phần chữ trong `.info-card` bên phải (`.piece-name`, `.piece-story`, `.piece-specs li`) chuyển nhịp nhẹ (`opacity 0.25 -> 1`, `translate3d(0, 8px, 0) -> 0` trong `240ms` với stagger siêu ngắn `25ms`), tạo cảm giác lật trang catalogue sang trọng mà tổng thời gian chỉ `~280ms` (hoàn toàn không làm người dùng chờ đợi).
6. **Mô tả chuyển động theo giai đoạn:**
   - Click `.piece-tab` khác: Nút tab có pill highlight trượt mượt (`.piece-tab.is-active`).
   - Ảnh trái bắt đầu preloaded crossfade (`450ms`).
   - Chữ phải mờ nhẹ `80ms` lúc thay dữ liệu rồi trồi lên sắc nét (`220ms`), giữ nguyên chiều cao card tránh nhảy layout dưới.
7. **Nguồn tham khảo:** *Ōmbia Studio*, *Floema (Bürocratik)*.
8. **Công nghệ đề xuất:** CSS keyframe nhẹ trên `.info-card.is-switching` + preloaded crossfade có `galleryRenderSeq` bảo vệ ngắt ngang.
9. **Timing & easing:** `240ms` `peachy-silk` cho text; `450ms` cho ảnh; interruptible `100%`.
10. **Desktop behavior:** Phối hợp đồng bộ cột trái (ảnh) và cột phải (thông tin).
11. **Mobile behavior:** Giữ nguyên flow dọc, tắt stagger specs để hiển thị ngay tức thì.
12. **Reduced-motion behavior:** Thay nội dung ngay lập tức không transition.
13. **Performance cost:** `0` library mới, `~0.1ms` chỉ khi click tab.
14. **Expected visual impact:** Chuyển đổi tác phẩm trở nên tinh tế, đồng bộ hai cột như sách lookbook cao cấp.
15. **File & component liên quan:** `styles.css` (`.info-card`), `script.js` (`renderGallery`, `.piece-tab` click).
16. **Các logic có khả năng bị ảnh hưởng:** `applyCmsContent` cập nhật tab động, `applyLanguage` gọi lại `renderGallery`.
17. **Phương án bảo vệ logic:** Chỉ kích hoạt text animation khi `opts.pieceChanged === true` (không chạy lại khi `applyLanguage` hay đổi góc thumbnail cùng 1 tác phẩm!).
18. **Phương án fallback:** Render text bình thường không animation.
19. **Phương án rollback:** Bỏ class `is-switching` trong `renderGallery`.
20. **Mức độ ưu tiên:** **P1**.

---

### Đề xuất #9 — `[P1]` Behind the Scenes — Filmstrip Velocity & Progress Thread
1. **Tên hiệu ứng:** Artisan Workbench Filmstrip & Connected Golden Thread.
2. **Vị trí áp dụng:** `#craft` (`.craft-carousel`, `.craft-slide`, `.craft-dots`).
3. **Hiện trạng:** Carousel 4 bước dùng scroll ngang HTML thuần + tilt 3D lúc hover; các nút chấm `.craft-dot` chỉ sáng chấm đang active.
4. **Vấn đề cần cải thiện:** Tạo cảm giác 4 bước (`Phác thảo` → `Điêu khắc` → `Sơn & Đèn` → `Kiến trúc & Giao hàng`) là một dòng chảy nối tiếp nhau trên bàn làm việc thay vì 4 hộp tách rời, mà tuyệt đối không dùng scroll hijacking.
5. **Ý tưởng sáng tạo:**
   - Thêm một **Golden Progress Thread** (đường chỉ vàng mảnh chạy nối các chấm step ở `.craft-carousel-footer`) dài dần theo tỷ lệ `scrollLeft` thực tế của `#craft-carousel`.
   - Trên Desktop, hỗ trợ thêm kéo-thả mượt (drag-to-scroll nhẹ trên carousel ngoài 2 nút mũi tên) và khi cuộn ngang, các thẻ ở mép rìa hơi thu nhẹ scale `0.975` so với thẻ trung tâm (`1.0`).
6. **Mô tả chuyển động theo giai đoạn:**
   - Cuộn/kéo `#craft-carousel`: Cập nhật biến `--craft-progress` (`0 -> 1`) gắn trực tiếp vào đường chỉ vàng nối các bước.
   - Dừng cuộn / click mũi tên / click chấm dot: Thẻ đang xem nổi bật viền vàng dịu; bấm thẻ mở ngay `#craft-modal`.
7. **Nguồn tham khảo:** *Codrops Scroll-Reactive Gallery*, *Palmer Tableware*.
8. **Công nghệ đề xuất:** Native horizontal scroll + CSS custom property `--craft-progress` + CSS scroll-snap (tận dụng `craftCarousel` scroll event đã có).
9. **Timing & easing:** `scale` 220ms `peachy-silk`; drag momentum dựa vào scroll native.
10. **Desktop behavior:** Hỗ trợ nút `← / →`, cuộn Trackpad ngang, hoặc click giữ kéo nhẹ carousel mà vẫn giữ phân biệt click (`dx < 6px` mới mở modal).
11. **Mobile behavior:** Vuốt ngang mượt theo `scroll-snap-type: x mandatory`, đường chỉ vàng chạy êm bên dưới báo vị trí `01 → 04`.
12. **Reduced-motion behavior:** Đường chỉ tiến trình vẫn hoạt động (hữu ích về UX), tắt hiệu ứng scale thẻ rìa.
13. **Performance cost:** JS `~0.6 KB`; không tạo animation loop liên tục.
14. **Expected visual impact:** Khiến mục `03 / Behind the Scenes` có cấu trúc kể chuyện tuyến tính rõ ràng hơn hẳn.
15. **File & component liên quan:** `styles.css` (`.craft-dots`, `.craft-slide`), `script.js` (`craftCarousel` scroll listener).
16. **Các logic có khả năng bị ảnh hưởng:** Click mở `#craft-modal` (`idx`), cập nhật `CRAFT_STEPS` song ngữ.
17. **Phương án bảo vệ logic:** Nếu dùng drag-to-scroll, chỉ prevent click khi người dùng kéo quá `8px`; mọi thao tác click/Enter/Space mở modal vẫn giữ 100%.
18. **Phương án fallback:** Carousel ngang hiện tại.
19. **Phương án rollback:** Bỏ CSS `--craft-progress` và drag listener.
20. **Mức độ ưu tiên:** **P1**.

---

### Đề xuất #10 — `[P1]` Studio Journal — Soft FLIP Filter Flow & Card Warmth
1. **Tên hiệu ứng:** FLIP Layout Reflow cho Bộ Lọc Nhật Ký + Filter Pill Sliding Indicator.
2. **Vị trí áp dụng:** `#journal` (`.journal-filters`, `.journal-filter-btn`, `#journal-grid`, `.journal-card`).
3. **Hiện trạng:** Khi bấm lọc `All / Photos / Videos`, `#journal-grid` xóa trắng rồi vẽ lại ngay lập tức (`grid.innerHTML = ''`), thẻ mới hiện đột ngột; nút active đổi màu background đơn thuần.
4. **Vấn đề cần cải thiện:** Giúp việc chuyển đổi giữa Tất cả / Ảnh / Video và bấm `Load More Notes ↓` mượt mà như sắp xếp ảnh trên mặt bàn.
5. **Ý tưởng sáng tạo:**
   - Thêm một pill vàng trượt mượt giữa 3 tab lọc (`All ↔ Photos ↔ Videos`).
   - Khi lọc hoặc bấm `Load More`, các thẻ giữ lại trượt từ vị trí cũ sang vị trí mới bằng **Micro-FLIP** (`300ms`), các thẻ mới xuất hiện nhẹ từ `translate3d(0, 14px, 0)` với stagger `45ms`.
6. **Mô tả chuyển động theo giai đoạn:**
   - Click bộ lọc: Thanh pill nền trượt qua tab đích (`260ms` `peachy-silk`).
   - `renderGrid()`: Ghi nhận map `{ id -> DOMRect }` trước khi lọc; sau khi lọc, thẻ còn tồn tại dịch từ tọa độ cũ về vị trí mới bằng `transform`; thẻ mới hiện êm.
7. **Nguồn tham khảo:** *GSAP Flip*, *Palmer Tableware*.
8. **Công nghệ đề xuất:** Pure Vanilla JS Micro-FLIP (~30 dòng) + CSS transform.
9. **Timing & easing:** `300ms` `cubic-bezier(0.22, 1, 0.36, 1)`.
10. **Desktop behavior:** Reflow mượt trên lưới 3 cột khi lọc hoặc mở rộng bài viết.
11. **Mobile behavior:** Trên thanh cuộn ngang, đặt lại `scrollLeft = 0` mượt và hiện thẻ lọc được.
12. **Reduced-motion behavior:** Cập nhật DOM trực tiếp không di chuyển FLIP.
13. **Performance cost:** JS `~0.8 KB`; chỉ chạy đúng lúc người dùng click filter hoặc `Load More`.
14. **Expected visual impact:** Làm khu vực Studio Journal trông như một tính năng web app thực thụ chứ không phải đoạn render HTML cơ bản.
15. **File & component liên quan:** `styles.css` (`.journal-filters`, `.journal-card`), `script.js` (`initStudioJournal` -> `renderGrid`).
16. **Các logic có khả năng bị ảnh hưởng:** Hydrat từ `/api/journal`, đồng bộ `localStorage('peachy-local-journal')`, click mở `#journal-modal`, `visibleLimit += 6`.
17. **Phương án bảo vệ logic:** FLIP chạy hoàn toàn trong pha render DOM sau khi mảng `slice` đã tính xong theo logic hiện tại; gắn `data-post-id` để theo dõi thẻ cũ/mới không chạm logic dữ liệu.
18. **Phương án fallback:** Render thẳng như hiện tại nếu `slice.length === 0`.
19. **Phương án rollback:** Xóa block FLIP trong `renderGrid()`.
20. **Mức độ ưu tiên:** **P1**.

---

### Đề xuất #11 — `[P1]` Dragon Drop — Atmospheric Mist & Warm Ember Silhouette Aura
1. **Tên hiệu ứng:** Dragon Awakening Atmospheric Framing (Viewport-Gated).
2. **Vị trí áp dụng:** `#waitlist` (`.waitlist-card`, `#dragon-video-box`, `.media-badge-inline`).
3. **Hiện trạng:** Section `07 / Next Story Coming Soon` đặt video 9:16 cạnh cột chữ bên trong card tĩnh; video tải nặng `11.99 MB`.
4. **Vấn đề cần cải thiện:** Tạo bầu không khí kỳ ảo riêng cho teaser chú rồng trắng ("đang thức giấc") quanh khung video mà **không che khuất video** và chỉ kích hoạt khi user thực sự cuộn tới `#waitlist`.
5. **Ý tưởng sáng tạo:** Bao quanh khung video `#dragon-video-box` là 2 lớp ánh sáng cực nhẹ: một vầng hào quang hổ phách-trắng ngà phía sau khung video nhịp thở chậm (`6s`) + 1 dải sương mỏng (gradient CSS `opacity: 0.22`) lướt rất khẽ ở mép dưới video; khi user chưa cuộn tới hoặc đã cuộn qua khỏi `#waitlist`, toàn bộ hiệu ứng tự tạm dừng (`animation-play-state: paused`). *(Ghi chú bổ sung về hiệu năng tài nguyên: đề xuất nén tối ưu lại file `dragon-teaser.mp4` từ `11.99 MB` xuống ~`2.5–3.5 MB` ở bước riêng khi triển khai để không ảnh hưởng tốc độ tải mobile.)*
6. **Mô tả chuyển động theo giai đoạn:**
   - Trước khi vào viewport: Dừng toàn bộ animation hào quang & sương; giữ `preload="metadata"`.
   - Khi vào `30%` viewport: Hào quang sau khung video sáng ấm dần (`900ms`), video chạy tự nhiên theo logic sẵn có (ưu tiên có tiếng, fallback muted + tap for sound).
   - Ngoài viewport: Tạm dừng video (giữ nguyên) + tạm dừng animation nền.
7. **Nguồn tham khảo:** *April the Lantern*, *Nine Lanterns*, *OCCUPY*.
8. **Công nghệ đề xuất:** CSS pseudo-elements + radial gradients + tận dụng `IntersectionObserver` đang quan sát `#dragon-video-box`.
9. **Timing & easing:** Thở chậm `6s ease-in-out infinite`, vào khung `900ms` `peachy-bloom`.
10. **Desktop behavior:** Làm khung 9:16 ở cột trái nổi bật hẳn lên trên nền đêm hoặc kem sáng.
11. **Mobile behavior:** Giảm phạm vi glow cho gọn trong `waitlist-card`.
12. **Reduced-motion behavior:** Giữ quầng sáng tĩnh đẹp mắt, tắt nhịp thở & sương trôi.
13. **Performance cost:** `~0.1ms` khi hiển thị, `0ms` ngoài viewport; không tạo thêm canvas hay WebGL.
14. **Expected visual impact:** Tạo dấu ấn riêng cho chương "Rồng trắng" thay vì giống một thẻ video thông thường.
15. **File & component liên quan:** `styles.css` (`.waitlist-card`, `.waitlist-media`), `script.js` (`vidObserver`).
16. **Các logic có khả năng bị ảnh hưởng:** Video sound prompt, autoplay logic, replay overlay, `applyCmsContent` cập nhật `cmsData.nextStory` (lưu ý nếu admin ẩn section `hidden` hoặc đổi video).
17. **Phương án bảo vệ logic:** Giữ nguyên toàn bộ selector `#dragon-video`, `#dragon-sound-btn`, `#dragon-replay-overlay` và logic `vidObserver`.
18. **Phương án fallback:** Khung video tĩnh sạch hiện tại.
19. **Phương án rollback:** Bỏ pseudo-element hào quang trong `styles.css`.
20. **Mức độ ưu tiên:** **P1**.

---

### Đề xuất #12 — `[P1]` Tactile Accordion (`FAQ`), Nav Indicator Pill & Form Micro-Feedback
1. **Tên hiệu ứng:** Polished Interactive Controls (Smooth FAQ, Sliding Nav Pill, Input Glow & Copy Feedback).
2. **Vị trí áp dụng:** `.pill-nav`, `#faq .faq-item`, `#contact-form`, `#copy-custom-brief`, `#fab-chat-menu`.
3. **Hiện trạng:** `<details>` FAQ đóng mở cứng; `.nav-link.is-active` đổi màu nền từng nút rời rạc; các ô input form đổi màu viền đơn giản.
4. **Vấn đề cần cải thiện:** Chuẩn hóa tốc độ phản hồi micro-interaction `80–240ms` đồng bộ toàn site mà ưu tiên tốc độ thao tác tối đa.
5. **Ý tưởng sáng tạo:**
   - **FAQ (`<details>`):** Dùng CSS modern `::details-content` + `@supports` / `interpolate-size: allow-keywords` (có fallback `Web Animations API` 15 dòng khi đóng/mở) để đoạn trả lời trượt êm `260ms` và dấu `+` xoay mượt `45°` thành `×`.
   - **Pill Nav:** Khi scroll-spy đổi mục, indicator nền lướt êm (`280ms`).
   - **Nút Copy & Submit:** Nút `#copy-custom-brief` đổi trạng thái viền xanh/vàng dịu trong `2s` kèm icon `✓` vẽ bằng CSS stroke, đảm bảo không khóa nút nếu bấm lại.
6. **Mô tả chuyển động theo giai đoạn:**
   - Click FAQ summary: Dấu `+` xoay `45°` (`220ms`), nội dung mở mượt (`260ms`).
   - Focus input form: Viền phát hào quang ấm mảnh (`180ms`), label mono sáng nhẹ màu `--accent`.
7. **Nguồn tham khảo:** *Motion.dev Micro-interactions*, *Magic UI*.
8. **Công nghệ đề xuất:** CSS `interpolate-size` / `transition` + Web Animations API fallback cho `<details>`.
9. **Timing & easing:** `140–260ms` `peachy-snap` / `peachy-silk`.
10. **Desktop behavior:** Phản hồi sắc nét tức thì, không trễ thao tác.
11. **Mobile behavior:** Bấm FAQ mượt, chạm FAB menu bung từ tâm nút (`transform-origin: bottom right`).
12. **Reduced-motion behavior:** Đóng mở FAQ tức thời không animate chiều cao.
13. **Performance cost:** Gần như `0ms`; không chạy lúc cuộn trừ đổi tab active.
14. **Expected visual impact:** Khiến mọi góc nhỏ tương tác của web đều có độ chỉn chu đồng nhất.
15. **File & component liên quan:** `styles.css` (`.faq-item`, `.field-group`, `.nav-link`), `script.js` (FAQ & Copy feedback).
16. **Các logic có khả năng bị ảnh hưởng:** Trạng thái `open` của `<details>`, form validation HTML5 (`required`), `navigator.clipboard`.
17. **Phương án bảo vệ logic:** Giữ nguyên thẻ `<details>`/`<summary>` chuẩn accessibility; chỉ animate khi click chứ không chặn thuộc tính `open`.
18. **Phương án fallback:** `<details>` mặc định của trình duyệt.
19. **Phương án rollback:** Bỏ JS smooth `<details>` và giữ CSS hiện tại.
20. **Mức độ ưu tiên:** **P1**.

---

### Đề xuất #13 — `[P1]` Editorial Ambient Particle Depth (2-Plane Parallax Fireflies & Sun Dust)
1. **Tên hiệu ứng:** Depth-Layered Low-Cost Firefly & Blossom Drift.
2. **Vị trí áp dụng:** `#fireflies-canvas`.
3. **Hiện trạng:** Trên production hiện tại (`1b23f13`), canvas vẽ 26 `createRadialGradient` mỗi frame ở 60fps. (Bản local đã tối ưu pre-baked sprite 30fps).
4. **Vấn đề cần cải thiện:** Khi đã có pre-baked sprite siêu nhẹ (ở local), có thể chia hạt thành **2 tầng độ sâu** (tiền cảnh to hơn trôi chậm mờ nhẹ + hậu cảnh li ti sắc hơn) và **tự động giảm mật độ theo Adaptive Motion Plan** (Level A/B/C) + giảm nhẹ độ mờ quanh khối chữ lớn để không bao giờ gây rối mắt.
5. **Ý tưởng sáng tạo:** Các đom đóm đêm và hạt bụi nắng không chỉ bay đều 1 cỡ mà phân thành 2 lớp cận-viễn, đồng thời phản hồi cực nhẹ (`±6px`) với chiều cuộn trang, tạo cảm giác cả bầu không khí đang trôi trong không gian hộp tiểu cảnh.
6. **Mô tả chuyển động theo giai đoạn:**
   - Pre-bake 2 sprite `32×32` lúc init (`< 0.5ms`).
   - Vòng vẽ ~30fps (Level A), ~20fps hoặc ít hạt hơn (Level B/C), tự tắt khi `document.hidden` hoặc `prefersReducedMotion`.
7. **Nguồn tham khảo:** *OceanX 2025 (Unseen Studio)*.
8. **Công nghệ đề xuất:** HTML5 Canvas 2D `drawImage` từ Offscreen Canvas sprite + `visibilitychange`.
9. **Timing & easing:** Chậm (`vx/vy` siêu nhỏ), không giật cục.
10. **Desktop behavior:** Tối đa 18–22 hạt (Night) / 14 bụi nắng + 6 cánh đào (Day).
11. **Mobile behavior:** Tối đa 10 hạt, giảm kích thước, không ảnh hưởng scroll performance.
12. **Reduced-motion behavior:** Không vẽ animation canvas.
13. **Performance cost:** `< 0.4ms / frame` ở 30fps (giảm >85% tải GPU so với `createRadialGradient` 60fps trên production hiện tại!).
14. **Expected visual impact:** Giữ chất thơ mộng đặc trưng của Peachy nhưng nhẹ tênh, không bao giờ gây lag cuộn.
15. **File & component liên quan:** `script.js` (mục `4. Ambient Particles Canvas`), `styles.css` (`#fireflies-canvas`).
16. **Các logic có khả năng bị ảnh hưởng:** Chuyển theme Day ↔ Night đổi loại hạt tức thì.
17. **Phương án bảo vệ logic:** Đọc `root.getAttribute('data-theme')` trong vòng lặp hiện có, không đổi selector canvas.
18. **Phương án fallback:** Ẩn canvas trên Level C (máy yếu).
19. **Phương án rollback:** Dùng tham số cố định không phân 2 lớp.
20. **Mức độ ưu tiên:** **P1**.

---

### Đề xuất #14 — `[P1]` Meet the Maker — Warm Window Glow & Natural Portrait Respect
1. **Tên hiệu ứng:** Subtle Atelier Window Light (Giữ 100% nét thật của nghệ sĩ).
2. **Vị trí áp dụng:** `#story` (`.arch-portrait`, `.maker-tag`, `.social-pills`).
3. **Hiện trạng:** `.arch-portrait` đã có curtain reveal rất đẹp, `.maker-tag` nằm gọn dưới vòm.
4. **Vấn đề cần cải thiện:** Tăng độ liên kết giữa khung ảnh vòm của Giang và câu chuyện bên cạnh bằng một vệt nắng cửa sổ dịu hắt nhẹ lên viền khung (không đặt hiệu ứng méo hay lọc màu lên khuôn mặt thật) và pill mạng xã hội phản hồi đồng nhất.
5. **Ý tưởng sáng tạo:** Khi `.arch-portrait` mở màn xong, vầng sáng hổ phách rất dịu dọc viền vòm ấm lên, nút mạng xã hội (`Etsy`, `Instagram`, `Threads`, `Email`) trượt nhẹ theo nhịp `50ms` kết thúc bằng đường kẻ gạch chân mảnh khi hover.
6. **Mô tả chuyển động theo giai đoạn:**
   - Scroll vào `#story`: Vòm mở (`clip-path` + `scale 0.96 -> 1`), tag `GIANG · FOUNDER` nổi lên sau `220ms`.
   - Khi đang xem: Vầng sáng viền ổn định, giữ ảnh thật đứng yên hoàn toàn.
7. **Nguồn tham khảo:** *CaiYawen Ceramics*, *Ōmbia Studio*.
8. **Công nghệ đề xuất:** CSS `box-shadow` transition + `::after` radial rim light.
9. **Timing & easing:** `950ms` `peachy-bloom` cho vòm; `180ms` cho social pills.
10. **Desktop behavior:** Bố cục 2 cột thoáng, ánh sáng viền dịu.
11. **Mobile behavior:** Tự thu gọn 1 cột cân đối, ảnh không rung/lắc.
12. **Reduced-motion behavior:** Hiện vòm hoàn chỉnh ngay lập tức.
13. **Performance cost:** `~0ms` sau khi hiện xong.
14. **Expected visual impact:** Chân thành, gần gũi, nâng chất lượng phần giới thiệu nghệ nhân lên tầm boutique.
15. **File & component liên quan:** `styles.css` (`.arch-portrait`, `.social-pill`), `script.js` (`initScrollReveals`).
16. **Các logic có khả năng bị ảnh hưởng:** CMS hydration cập nhật `#story` quote/title/links/portrait (`cmsData.maker`).
17. **Phương án bảo vệ logic:** Giữ nguyên `img` src & `.arch-portrait` selector để `applyCmsContent()` thay ảnh & text chuẩn xác.
18. **Phương án fallback:** CSS hiện tại.
19. **Phương án rollback:** Bỏ CSS shadow bổ sung.
20. **Mức độ ưu tiên:** **P1**.

---

### Đề xuất #15 — `[P2 · Prototype Required]` Optical Depth-Map 2.5D Shader cho Ảnh Hero
1. **Tên hiệu ứng:** Real-Time 2.5D Depth-Map Parallax trên `hero-night` / `hero-day`.
2. **Vị trí áp dụng:** `#hero` (chỉ Desktop Level A khi có đủ ngân sách hiệu năng).
3. **Hiện trạng:** Hero dùng ảnh tĩnh WebP + lớp parallax 2D.
4. **Vấn đề cần cải thiện:** Khám phá khả năng tạo ảo giác góc nhìn thay đổi thật (`±2–3°`) giữa cây, đèn lồng tiền cảnh và khung cửa sổ hậu cảnh.
5. **Ý tưởng sáng tạo:** Tạo 2 grayscale depth map (~25 KB WebP) cho ảnh `hero-day` và `hero-night`, dựng 1 mini WebGL shader (`~3 KB` vanilla WebGL không cần Three.js 160KB!) dịch chuyển UV theo bản đồ độ sâu với biên độ siêu nhỏ (`0.012`) để đèn lồng tách nổi khỏi hậu cảnh như 3D thật.
6. **Mô tả chuyển động theo giai đoạn:** Lazy-load shader chỉ sau khi LCP đã vẽ xong và kiểm tra thiết bị đạt `Quality Level A`; tự tắt ngay khi cuộn xuống dưới Hero (`y > 1.1 * vh`).
7. **Nguồn tham khảo:** *Codrops: Fake 3D Image Effect with WebGL*.
8. **Công nghệ đề xuất:** Raw WebGL fragment shader (~80 dòng JS) hoặc OGL siêu nhẹ, **không cài Three.js**.
9. **Timing & easing:** Lerp `0.08` theo trỏ chuột, tắt khi cuộn qua Hero.
10. **Desktop behavior:** Chỉ kích hoạt ở Level A; khi di chuột thấy góc đèn nhích nhẹ trước nền cửa sổ.
11. **Mobile behavior:** **Tắt hoàn toàn** (fallback về CSS 2.5D ở Đề xuất #1) để bảo vệ pin và tránh méo ảnh trên màn hình dọc.
12. **Reduced-motion behavior:** Tắt hoàn toàn, dùng ảnh `<img>` tĩnh.
13. **Performance cost:** Asset `~50 KB` (2 depth maps lazy) + shader GPU ~`1.5–2.5ms`; **bắt buộc prototype benchmark** ở Phase 6 xem có làm mờ chi tiết đất sét hay tăng nhiệt laptop không.
14. **Expected visual impact:** Hiệu ứng "wow" đẳng cấp Awwwards nếu giữ được độ sắc nét ảnh gốc.
15. **File & component liên quan:** Module mới tùy chọn `hero-depth.js` (lazy import sau `load`) + canvas overlay trong `.hero-media-frame`.
16. **Các logic có khả năng bị ảnh hưởng:** Hero LCP, chuyển Day/Night `hero-img-day`/`hero-img-night`, CMS không sửa ảnh Hero nên an toàn.
17. **Phương án bảo vệ logic:** Giữ `<img>` gốc làm lớp nền & LCP; canvas chỉ fade đè sau `window.load` và tự gỡ bỏ nếu `fps < 50`.
18. **Phương án fallback:** Tự động dùng Đề xuất #1 (CSS Multi-Plane) nếu WebGL fail, mobile, Level B/C hoặc mất focus.
19. **Phương án rollback:** Xóa lệnh dynamic import module `hero-depth.js`.
20. **Mức độ ưu tiên:** **P2 (Thử nghiệm có điều kiện — chỉ tích hợp nếu Prototype Phase 6 đạt 60fps & ảnh nét 100%)**.

---

### Đề xuất #16 — `[P3 · Loại bỏ]` Các hiệu ứng đề nghị KHÔNG triển khai
1. **Thay thế sản phẩm bằng mô hình 3D tự dựng (`Three.js` / `Spline` toàn bộ):** Làm mất chất liệu đất sét nặn tay, dấu vân tay nghệ nhân và ánh sáng chụp thực tế của Giang; tải nặng `200KB–2MB+`. → **Loại bỏ (P3)**.
2. **Scroll Hijacking / Smooth Wheel JavaScript (`Lenis` / `Locomotive`):** Đã kiểm chứng thực tế gây cảm giác trễ/lag với người dùng trên máy hiện tại → **Loại bỏ (P3)**.
3. **Con trỏ chuột tùy chỉnh thay thế con trỏ thật hoặc vệt biến dạng chất lỏng (`Liquid Distortion Trail`):** Dễ che chữ nhỏ/nút bấm, cản trở thao tác và có cảm giác kỹ thuật hơn thủ công → **Loại bỏ (P3)**.

---

## 8. Đề xuất theo từng Section

| Section | Nhiệm vụ cảm xúc | Hiệu ứng chủ đạo (tối đa 1 chính + micro phụ) | Trạng thái nghỉ (Resting State) |
|---|---|---|---|
| **0. Intro Preloader** | Mở cánh cổng ngắn, không cưỡng ép | Giữ nguyên Radial Bloom + tăng tốc thoát khi chạm/ESC (`sessionStorage` rút ngắn còn `1.1s`) | Biến mất hoàn toàn (`visibility: hidden`, dừng timer) |
| **1. Header & Nav** | Điều hướng tinh gọn, tin cậy | Scroll-spy trượt pill mượt + progress `%` throttled | Tĩnh, dễ bấm, `backdrop-filter` gọn nhẹ |
| **2. Hero + Day/Night** | Bước vào thế giới ánh đèn thu nhỏ | **P0-1 (2.5D Multi-Plane + Clip Fix)** + **P0-2 (Living Lantern Ignition)** | Sau entrance, chỉ phản ứng nhẹ theo chuột/công tắc |
| **3. Philosophy (`01`)** | Chậm lại để đọc tuyên ngôn | Giữ **GSAP Word Scrub** + marquee chạy êm | Chữ đứng rõ `opacity: 1` sau khi qua đoạn đọc |
| **4. Product Gallery (`02`)** | Ngắm & soi chất đất sét từng milimet | **P0-3 (Inertial Loupe 2×)** + **P0-4 (Pin Spotlight)** + **P1-1 (Aperture Expand → Lightbox)** | Ảnh đứng nét hoàn toàn để ngắm sản phẩm |
| **5. Craft Process (`03`)** | Theo dõi hành trình đôi bàn tay | **P1-2 (Filmstrip Thread)** + tilt nhẹ chỉ khi hover card đã mở | Carousel đứng yên theo `scroll-snap` |
| **6. Custom Plaque (`04`)** | Cảm giác khắc tên nhũ vàng cho riêng mình | **P0-6 (Gold Specular Angle)** + **P0-5/sweep** khi đổi chữ/gỗ | Chữ vàng đứng rõ, `archFloat` dừng khi ngoài viewport |
| **7. Meet Maker & Studio (`05–06`)** | Ghé qua ô cửa sổ xưởng nhỏ của Giang | **P1-4 (Window Rim Glow)** + **P0-5 (Studio Crossfade + Pause Ken Burns)** | Chân dung người thật tĩnh & trung thực 100% |
| **8. Studio Journal** | Đọc nhật ký ngắn bàn làm việc | **P1-5 (Micro-FLIP Filter + View Transition Modal)** | Lưới bài viết phẳng đẹp, không rung lắc |
| **9. Dragon Drop (`07`)** | Hé lộ câu chuyện chú rồng sắp thức giấc | **P1-3 (Mist & Warm Ember Aura)** gated theo viewport | Dừng hiệu ứng & video ngay khi cuộn đi |
| **10. FAQ, Contact & Footer** | Đọc rõ, đặt câu hỏi nhanh, tin tưởng | **P1-6 (Smooth `<details>` + Tactile Form Feedback)** | Tối giản tối đa tốc độ phản hồi |

---

## 9. Signature Interaction Concepts (10 Ý tưởng Đặc trưng cho Peachy)

1. **Portal into Peachy (`P0-1`):** Mở Hero bằng 3 lớp chiều sâu ánh sáng-ảnh-chữ không làm méo sản phẩm; trên mobile trả lại nửa trên khung hình hoàn toàn sạch sẽ cho tác phẩm.
2. **Living Lantern Ignition (`P0-2`):** Công tắc Ngày ↔ Đêm lan tỏa hơi ấm từ đúng chiếc đèn lồng ở trung tâm tiểu cảnh.
3. **Artisan Glass Loupe (`P0-3`):** Thấu kính `2×` có quán tính thủy tinh êm ái (trên mobile tự nâng tâm soi lên trên ngón tay để không che sản phẩm).
4. **Luminous Exhibit Tether (`P0-4`):** Quầng spotlight di chuyển êm về chi tiết được chọn khi bấm chấm `01..04`.
5. **Rack-Focus Gallery Morph (`P1-1`):** Bấm phóng to ảnh Gallery hoặc Studio khiến chính bức ảnh đó nở thẳng ra Lightbox.
6. **Gilded Wood Specular (`P0-6`):** Rê nhẹ chuột qua bảng gỗ khắc tên thấy ánh kim lướt theo góc nhìn như cầm vật thật dưới đèn bàn.
7. **Golden Workbench Thread (`P1-2`):** Sợi chỉ vàng chạy nối liền 4 bước nặn đất sét khi kéo ngang qua quy trình.
8. **Window Breath (`P0-5` & `P1-4`):** Khung ảnh bàn làm việc chuyển mượt không chớp, tự động nghỉ khi rời mắt khỏi khung cửa sổ.
9. **Dragon Ember Mist (`P1-3`):** Hào quang sương mỏng thở chậm quanh khung video teaser chú rồng trắng.
10. **Tabletop Journal FLIP (`P1-5`):** Lọc Ảnh/Video làm các tấm thẻ nhật ký trượt đổi chỗ trên mặt bàn thay vì biến mất đột ngột.

---

## 10. Motion Storyboard & Choreography

### 10.1 Dòng thời gian trải nghiệm toàn trang
1. **0.0s – 1.5s (First Load):** Tối ưu tải Hero + Preloader radial bloom (`click/tap/ESC` bỏ qua ngay lập tức; lượt sau trong phiên rút gọn `1.1s`). Trong lúc Preloader thoát (`transform: translateY(-100%)`), Hero chạy GSAP stagger mượt (`eyebrow -> title -> subtitle -> cta` cách nhau `100ms`), tránh đè giật lên LCP.
2. **Hero → Manifesto (`01`):** Khi cuộn khỏi Hero, parallax nhẹ (`0.12y`) đưa người xem sang vùng đọc chữ serif lớn; tại đây **hạt ánh sáng nền lùi độ đậm** nhường toàn bộ sự chú ý cho hiệu ứng tô đậm từng từ (`setupManifestoReveal`).
3. **Creations (`02`) & Craft (`03`):** Tiêu đề chương mở bằng **Clip-Mask** (`editorialMaskReveal`), khung trưng bày mở bằng **GPU Lift**. Không tự kích animation liên tục trên sản phẩm để mắt ngắm chi tiết đất sét sắc nét; animation chỉ đáp lại đúng hành động chọn góc, bật kính lúp, chọn hotspot hoặc kéo filmstrip.
4. **Custom (`04`) → Maker/Studio (`05–06`) → Journal:** Nhịp chuyển từ sáng tác/mua hàng (`02–04`) sang chiều sâu cảm xúc (`05–06`) bằng `arch-portrait` mở vòm chậm (`1.15s`) và góc bàn làm việc bên cửa sổ.
5. **Dragon (`07`) → Conversion (`08–09`):** Cao trào cuối với khung rồng trắng thức giấc ở `07`, rồi **giảm tối đa chuyển động trang trí** tại FAQ (`08`) và Contact Form (`09`) để người dùng thao tác nhanh, chính xác.

### 10.2 Quy tắc ngăn cạnh tranh chú ý
- **1 Section = 1 hiệu ứng chủ đạo.** Ví dụ: ở `#manifesto`, chữ là chủ đạo nên không chạy parallax ảnh; ở `#creations`, tương tác soi chi tiết là chủ đạo nên không cho thẻ lắc lư; ở `#contact`, tốc độ nhập liệu là chủ đạo nên chỉ giữ focus border mảnh.
- Mọi hiệu ứng lặp vô hạn (Ken Burns studio, `archFloat` bảng gỗ, `Dragon Mist`, `Marquee`) đều được quản lý bởi `IntersectionObserver` để **tạm dừng hoàn toàn (`paused`) khi ở ngoài màn hình**.

---

## 11. Performance Budget

### 11.1 Baseline hiện tại vs Mục tiêu sau nâng cấp
| Chỉ số | Baseline Production (`1b23f13`) | Mục tiêu sau nâng cấp (P0 + P1) | Cách đo & kiểm chứng |
|---|---|---|---|
| **FPS cuộn & tương tác** | Có trễ nhẹ do Lenis + 60fps canvas/glow | **Ổn định 60 FPS** (desktop & mobile phổ thông) | Chrome DevTools Performance + FPS Meter |
| **Frame time trung bình** | >16.7ms khi cuộn nhanh qua glass + canvas | **<= 12–16.7 ms/frame** | DevTools Main + GPU frame trace |
| **LCP (Largest Contentful Paint)** | Load xong ~1.56s (nhanh nhờ WebP ~140–186KB) | **<= 2.2s** (không để motion chặn ảnh Hero) | Lighthouse / PageSpeed Insights |
| **INP (Interaction to Next Paint)** | Nút bấm phản hồi nhanh (~<150ms) | **<= 150 ms** (giữ P1 dưới 200ms) | DevTools Interaction trace |
| **CLS (Cumulative Layout Shift)** | ~0 (trừ lỗi cắt ngang mobile hero nội bộ) | **<= 0.05** (tối đa <= 0.1) | Lighthouse & kiểm tra rect resize |
| **Tổng JS thêm mới (P0 + P1)** | Không thêm thư viện ngoài | **<= +4.5 KB** (gỡ Lenis `-18 KB` → thực tế **giảm ròng ~13.5 KB JS!**) | So sánh tổng byte network tải về |
| **Tài sản ảnh/video đề xuất** | `dragon-teaser.mp4` `11.99 MB` | Giảm video xuống **<= 3.5 MB** (tách ở bước asset), không thêm WebGL nặng ở P0/P1 | Kiểm tra thư mục `assets/` |

### 11.2 Ngân sách từng nhóm tính năng mới
- **Gỡ Lenis + Pre-baked Canvas Sprite + Idle Sleep (`cursorGlow`):** **-18 KB JS** và giảm **~70–85% GPU frame work** lúc cuộn & nghỉ.
- **P0 Pack (#1–#6):** `+1.8 KB` CSS/JS, `0` request mạng mới, `~0.2ms` GPU/interaction.
- **P1 Pack (#7–#14):** `+2.7 KB` CSS/JS, dùng View Transitions native + Micro-FLIP, chỉ chạy theo sự kiện click/hover.
- **P2 (#15 Hero Depth Map — Tùy chọn sau Prototype):** `+50 KB` lazy webp depth maps + `+3 KB` JS; chỉ bật khi đo trên máy thực vẫn giữ `>= 58 FPS`.

---

## 12. Adaptive Motion Plan

Thay vì phán đoán thô sơ theo kích thước màn hình và **tuyệt đối không fingerprinting**, đề xuất một bộ phân tầng chất lượng gọn `MotionProfile` (~20 dòng) dựa trên 4 tín hiệu công khai chuẩn W3C:

1. **Reduced Motion Mode (`prefers-reduced-motion: reduce`):**
   - Tắt parallax, tắt canvas hạt, tắt Ken Burns, tắt FLIP di chuyển và clip-path mở màn.
   - Giữ nguyên toàn bộ tính năng, chuyển theme tức thì, giữ highlight viền khi hover/focus.
2. **Quality Level C — Lite** *(Kích hoạt khi `navigator.connection?.saveData === true` hoặc `navigator.hardwareConcurrency <= 2` hoặc `navigator.deviceMemory <= 2`)*:
   - Tắt canvas hạt, tắt specular mouse tracking và 3D tilt, giữ crossfade đơn giản, tắt View Transitions phức tạp nhưng vẫn giữ đầy đủ thông tin & thao tác nhanh.
3. **Quality Level B — Standard** *(Mặc định cho mobile phổ thông / laptop tiết kiệm pin)*:
   - Giữ Pre-baked Fireflies tối giản (`10` hạt ở 24fps), dùng toàn bộ **P0** + các **P1** thuần `transform`/`opacity` (`Gallery Crossfade`, `Smooth FAQ`, `Micro-FLIP`), tắt `Hero Depth Map WebGL (P2)`.
4. **Quality Level A — Enhanced** *(Desktop/Tablet khỏe, `hardwareConcurrency >= 4`, không bật `saveData`)*:
   - Đầy đủ **P0 + P1** (2.5D Multi-Plane, Inertial Loupe, Gold Specular Tilt, Shared View Transition, 2-plane Fireflies ~30fps, và tùy chọn **P2** nếu prototype đạt chuẩn).
   - **Auto-Downgrade Watchdog:** Trong 2 giây đầu nếu phát hiện frame drop kéo dài trên thiết bị thực, tự hạ cấp âm thầm từ `A -> B` hoặc `B -> C` để bảo vệ sự mượt mà.

---

## 13. Danh sách công nghệ phù hợp

| Công nghệ | Quyết định | Lý do kỹ thuật & Hiệu năng |
|---|---|---|
| **CSS3 Transforms, Custom Properties & Keyframes** | **Chính (Ưu tiên 1)** | Chạy thẳng trên Compositor Thread, `0 KB` JS phụ thuộc. |
| **Vanilla JS `requestAnimationFrame` có Auto-Sleep** | **Chính (Ưu tiên 1)** | Dùng cho Lerp Loupe, Parallax, Particles; tự hủy `rAF` khi đạt mục tiêu tránh đốt CPU. |
| **Native View Transitions API (`startViewTransition`)** | **Có chọn lọc (P1)** | Tạo Shared-Element Expand cực mượt, có fallback FLIP cho browser cũ. |
| **GSAP `3.12.5` + `ScrollTrigger` (Đã có sẵn)** | **Giữ nguyên** | Đã nạp sẵn cho Hero stagger, Manifesto scrub, Hotspot stagger — tận dụng tối đa, không cài thêm GSAP plugins trả phí/nặng. |
| **HTML5 Canvas 2D + Pre-baked Offscreen Sprite** | **Giữ & Tối ưu** | Rẻ hơn 10× so với tạo `createRadialGradient` mỗi frame. |
| **CSS Scroll-Driven Animations (`view()`)** | **Tăng cường có `@supports`** | Zero JS cho progress / subtle scroll parallax trên Chrome/Edge/Safari mới. |
| **Lenis / Locomotive Scroll** | **Không dùng (Loại)** | Đã gây lag thực tế với setup của user; native scroll nhanh và tin cậy nhất. |
| **Three.js / Spline / Lottie / Rive** | **Không cài thêm** | Quá nặng so với giá trị mang lại; ảnh chụp thật mới là linh hồn sản phẩm. *(P2 Depth Map nếu thử nghiệm sẽ dùng pure WebGL ~3KB).* |

---

## 14. Bảng xếp hạng hiệu ứng theo hiệu quả và chi phí

*(Chấm điểm 11 tiêu chí trên thang 10: Visual Impact, Creativity, Realism, Optical Illusion, Brand Match, UX Value, Perf Efficiency, Mobile Exp, Simplicity, Maintainability, Safety/Low-Risk)*

| Mã | Tên đề xuất | Vis | Cre | Real | Opt | Brand | UX | Perf | Mob | Simp | Maint | Safe | **TB** | Mức |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **P0-1** | Hero Clip Fix & 2.5D Multi-Plane | 9 | 8 | 9 | 9 | 10 | 10 | 10 | 10 | 9 | 10 | 10 | **9.5** | **P0** |
| **P0-2** | Living Lantern Ignition | 10 | 9 | 9 | 8 | 10 | 9 | 9 | 9 | 9 | 9 | 10 | **9.3** | **P0** |
| **P0-3** | Inertial Macro Loupe 2× | 9 | 8 | 10 | 8 | 10 | 10 | 10 | 9 | 9 | 9 | 10 | **9.3** | **P0** |
| **P0-4** | Pin Visual Tether & Spotlight | 8 | 8 | 9 | 7 | 9 | 10 | 10 | 8 | 9 | 9 | 10 | **8.8** | **P0** |
| **P0-5** | Studio Crossfade & Pause Ken Burns | 8 | 7 | 9 | 6 | 9 | 9 | 10 | 9 | 10 | 10 | 10 | **8.8** | **P0** |
| **P0-6** | Gold Plaque Specular Reflection | 9 | 9 | 9 | 8 | 10 | 9 | 9 | 8 | 9 | 9 | 10 | **9.0** | **P0** |
| **P1-1** | View Transition Gallery → Lightbox | 9 | 9 | 9 | 8 | 9 | 9 | 9 | 8 | 7 | 8 | 9 | **8.6** | **P1** |
| **P1-2** | Synchronized Aperture Info Switch | 8 | 8 | 8 | 6 | 9 | 8 | 10 | 9 | 9 | 9 | 10 | **8.5** | **P1** |
| **P1-3** | Craft Filmstrip Thread & Lift | 8 | 8 | 8 | 7 | 9 | 9 | 9 | 9 | 8 | 9 | 9 | **8.5** | **P1** |
| **P1-4** | Studio Journal Micro-FLIP Filter | 8 | 8 | 8 | 6 | 9 | 9 | 9 | 8 | 7 | 8 | 9 | **8.2** | **P1** |
| **P1-5** | Dragon Drop Mist & Ember Aura | 9 | 9 | 8 | 7 | 10 | 8 | 9 | 8 | 9 | 9 | 9 | **8.6** | **P1** |
| **P1-6** | FAQ Smooth + Tactile Micro Controls | 7 | 7 | 8 | 5 | 9 | 10 | 10 | 9 | 9 | 9 | 10 | **8.5** | **P1** |
| **P1-7** | 2-Plane Pre-baked Firefly Depth | 8 | 8 | 9 | 8 | 10 | 7 | 9 | 9 | 9 | 9 | 10 | **8.7** | **P1** |
| **P1-8** | Maker Atelier Window Rim Glow | 8 | 7 | 10 | 6 | 10 | 8 | 10 | 9 | 10 | 10 | 10 | **8.9** | **P1** |
| **P2-1** | WebGL Hero Depth-Map Shader | 10 | 10 | 9 | 10 | 9 | 7 | 6 | 4 | 5 | 6 | 7 | **7.5** | **P2** |
| **P3** | Full 3D Replacement / Lenis / Liquid Cursor | 6 | 7 | 3 | 6 | 3 | 4 | 3 | 2 | 3 | 4 | 4 | **4.1** | **P3 (Loại)** |

---

## 15. Kế hoạch triển khai

1. **Phase 5 (Hiện tại — Chờ duyệt):** Trình bày bản đề xuất này để Chủ dự án duyệt phạm vi (chọn full **P0 + P1**, và có muốn làm thêm **P2 Prototype** không). **Chưa chạm bất kỳ dòng mã nguồn nào.**
2. **Phase 6 (Local Branch / Prototype):**
   - Tạo nhánh Git riêng `feat/immersive-motion-upgrade` để thử nghiệm cô lập hoàn toàn khỏi `main` và production.
   - Đẩy đồng thời bản tối ưu scroll đã làm ở local (`v66`/`v62` không còn Lenis) vào nhánh này.
   - Nếu duyệt **P2-1**, dựng prototype độc lập cho Depth-Map Hero và đo frame time trước khi quyết định gộp.
3. **Phase 7 (Triển khai từng đợt có kiểm chứng):**
   - **Đợt 1 (Nhóm P0 — Sửa lỗi Mobile Hero + Cốt lõi ánh sáng & kính lúp):** Thực hiện `P0-1` → `P0-6`, chạy kiểm thử ngay ở desktop/tablet/mobile.
   - **Đợt 2 (Nhóm P1 — Shared View Transitions, FLIP Journal, Craft Thread, Dragon Mist, Smooth FAQ & Adaptive Motion Tier):** Thực hiện `P1-1` → `P1-8`, kiểm thử đầy đủ.
   - **Đợt 3 (Tùy chọn P2 & Tối ưu file `dragon-teaser.mp4`):** Chỉ thực hiện nếu benchmark Đợt 1 & 2 giữ vững 60fps & LCP `<= 2.2s`.
4. **Phase 8 & 9 (Regression Testing + Final Review Before Deploy):** Chạy kiểm thử 19 hạng mục, chụp ảnh Before/After và báo cáo benchmark; chỉ đẩy lên VPS sau khi bạn xác nhận bản local hoàn hảo.

---

## 16. Kế hoạch bảo vệ logic

| Thành phần logic cốt lõi | Cơ chế / API hiện tại | Rủi ro khi thêm motion | Biện pháp bảo vệ tuyệt đối (Presentation-only) |
|---|---|---|---|
| **Chọn sản phẩm & CMS** (`DIORAMAS`, `initCmsContent`) | `applyCmsContent()` đọc `/api/content` & cập nhật tab/spec | Animation bọc DOM bị ghi đè khi CMS hydrat lại | Không bọc lại cấu trúc ID bên trong `#creations`; chỉ CSS/class trên wrapper; `renderGallery` giữ nguyên signature & CMS fields. |
| **Song ngữ EN ↔ VI** (`applyLanguage`) | Thay toàn bộ text từ `PEACHY_I18N` | Animation tách từ DOM làm sai chính tả hoặc hỏng reflow | Chỉ giữ `split` từ ở `#manifesto-text` (đã có `setupManifestoReveal`); tiêu đề khác dùng `editorialMaskReveal` không tách DOM con. |
| **Daylight / Night Glow** (`applyTheme`, `toggleTheme`) | Đổi `html[data-theme]`, lưu `localStorage` | Ripple/Ignition timer bị trễ khi click nhanh | Dùng CSS transition ngắt được + `galleryRenderSeq` pattern; `applyTheme()` cập nhật DOM và state ngay trong tick 0ms. |
| **Kính lúp 2× & Hotspots** | `setLoupeMode`, `positionHotspotCard`, `openLightbox` | Overlay spotlight/gradient chặn mất pointer click | Mọi lớp ánh sáng/tether/spotlight bắt buộc có `pointer-events: none; z-index` thấp hơn `.hotspot-pin`. |
| **Cá nhân hóa bảng gỗ** (`#custom`) | `input` `maxlength=22`, `copy-custom-brief`, `#custom-inquiry-form` | Tilt 3D / glow làm rung khi gõ hoặc che nút | Tilt chỉ áp vào thẻ trưng bày `#plaque-arch-mock`, tuyệt đối không đặt transform lên form hoặc `#custom-name-input`. |
| **Studio Journal** (`initStudioJournal`) | `/api/journal`, filter `all/image/video`, `visibleLimit`, `#journal-modal` | FLIP tính sai tọa độ khi filter hoặc bài ghim từ CMS | Đặt `data-post-id` không đổi dữ liệu; chạy FLIP sau khi filter chuẩn xong; fallback an toàn khi danh sách rỗng. |
| **Contact & Commission Form** | `submitStudioInquiry()` → `POST /api/inquiries` | Animation submit gây double-submit | Giữ nguyên `submitBtn.disabled = true` hiện có; không thay đổi validation HTML5 hoặc payload JSON. |

---

## 17. Kế hoạch kiểm thử (Phase 8 Regression Checklist)

Sau mỗi đợt triển khai, kiểm thử tự động + thủ công trên `1280×800`, `820×1180`, `390×844` gồm đủ **19 hạng mục**:
1. Navigation pill active scroll-spy & anchor scroll mượt không sai offset.
2. Language switching EN ↔ VI (kiểm tra font tiếng Việt, không rớt dòng, re-hydrate CMS).
3. Daylight ↔ Night Glow chuyển mượt cả 3 nút (Header, Hero, Mobile Drawer) khi bấm đơn & bấm liên tiếp.
4. Product selection (`Moonlit Cat Shrine`, `Secret Garden Cottage`, tác phẩm CMS).
5. Product gallery góc ảnh 1–4 + counter badge + không chớp ảnh.
6. Product zoom: Loupe `2×` desktop & ngón tay mobile + click mở Lightbox mọi góc + vuốt xuống đóng.
7. Video playback: Clip `Meet the Cat` trong Gallery & `Dragon Teaser` mute/unmute/replay.
8. Custom personalization: Chọn 3 sản phẩm, 3 swatch gỗ, 4 preset chips.
9. Live preview: Gõ tiếng Việt có dấu / dài 22 ký tự / xóa trắng.
10. Copy order note: Kiểm tra nội dung clipboard khớp EN/VI + thông báo thành công.
11. Journal filtering (`All`, `Photos`, `Videos`) + FLIP layout mượt.
12. Load More button (test với dữ liệu >6 bài ở local preview).
13. Etsy & Social links (`target="_blank"`, `rel="noopener noreferrer"`).
14. Contact form & Custom commission modal validation + submit trên **local mock server** (tuyệt đối không bắn test lên production!).
15. Modals (`craft`, `custom`, `journal`, `lightbox`): mở bằng click/keyboard, đóng bằng `×` / backdrop / `ESC` / swipe mobile.
16. FAQ `<details>` mở/đóng mượt không giật scroll trang.
17. Responsive & kiểm tra dứt điểm lỗi Mobile Hero không còn bị lệch trái/cắt chữ hay hở mép phải.
18. Keyboard accessibility (Tab order qua các nút, `Enter`/`Space` mở slide & card Journal).
19. `prefers-reduced-motion: reduce` emulation + Chrome DevTools Performance đo `FPS`, `Frame Time`, `LCP`, `CLS`, `0 console errors`.

---

## 18. Các giới hạn chưa thể xác minh

1. **Lighthouse / Chrome DevTools Trace chính thức trên máy thật đa cấu hình:** Trong phạm vi kiểm thử tự động hiện tại mới xác minh bằng trình duyệt Playwright (`navigation timing 1566ms`, DOM count `647`, request count `30`, bounding rect từng phần tử). Chỉ số `INP` trên điện thoại Android tầm trung và `FPS` thực tế khi kéo cuộn cần đo trực tiếp bằng Chrome DevTools Performance ở Phase 6/8.
2. **Đo runtime trực tiếp 26 website tham khảo:** Các dự án tham khảo trong Mục 4 được tổng hợp thông qua `search_web` và tài liệu kỹ thuật chính thức; chúng tôi không truy cập để chạy profiler trên từng trang bên thứ 3.
3. **Nén video `dragon-teaser.mp4` (`11.99 MB`):** Cần kiểm tra xem bạn muốn tự nén lại file MP4 giữ chất lượng cao nhất từ file gốc hay dùng `ffmpeg` xử lý từ file hiện tại ở giai đoạn triển khai (Phase 6).
4. **Hiệu quả thực tế của Đề xuất #15 (P2 WebGL Depth Map):** Mức độ trung thực quang học khi tách lớp đèn lồng chỉ có thể khẳng định sau khi dựng thử Prototype và đối chiếu trực tiếp cạnh ảnh gốc trên màn hình Retina/Desktop.

---

**Bước tiếp theo (Phase 5 Approval):** Bạn hãy xem qua bản đề xuất trên và cho biết:
1. Bạn phê duyệt triển khai **trọn bộ Nhóm P0 + Nhóm P1** không (hay muốn thêm/bớt ý tưởng nào)?
2. Bạn có muốn thử nghiệm **Prototype P2-1 (Depth-Map Hero 2.5D)** và cho phép tối ưu dung lượng video `dragon-teaser.mp4`?
3. Có hiệu ứng nào trong **10 Signature Interactions** bạn muốn đẩy thành điểm nhấn mạnh hơn nữa không?
