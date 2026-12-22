/* =========================================================================
   CẨM NANG ĐI ĐƯỜNG AN TOÀN – LỚP 4–5
   Chuẩn Luật TTATGTĐB số 36/2024/QH15 & QCVN 41:2024/BGTVT
   - Bộ 12 tranh SVG Xúc giác 3D khổ ngang A4 (480×340) + 12 biển báo QCVN 41:2024
   - Hỗ trợ xuất ảnh PNG độ phân giải cao (1440×1020) & SVG vector trực tiếp
   - Tích hợp 18 kịch bản âm thanh NFC + mô phỏng SFX hiện trường + định tuyến URL thẻ NFC
   - Bảng theo dõi tiến độ học tập (Teacher/Parent Dashboard) & In Braille trọn bộ 12 trang
   ========================================================================= */

const STORE_CHECKS = "atgt_grade45_checks";
const STORE_FONT = "kns_font_step";
const STORE_CONTRAST = "kns_contrast";
const STORE_NFC_LOGS = "atgt_grade45_nfc_logs";
const STORE_DEVICE_ID = "atgt_grade45_device_id";

let currentLessonIdx = 0;
let currentPage = 0;
let currentPart = "theory";
let currentRate = 1.0;
let isPlaying = false;
let playToken = 0;
let synthTimer = null;
let firstRoute = true;
let practiceTimerId = null;
let practiceTimerLeft = 30;
let quizAnswers = {};
let bookChallengeAnswers = {};
let pedLightMode = "red"; // "red" | "green" | "blink" (cho thanh trượt Trang 7)
let lastModalTrigger = null;
let currentModalSvg = "";
let currentModalTitle = "";
let pendingNfcAction = null;

const $ = (id) => document.getElementById(id);
const audioEl = $("realAudioPlayer");

/* =========================================================================
   PHẦN 1: BỘ VẼ VECTOR SVG XÚC GIÁC 3D (480×340) & 12 BIỂN BÁO QCVN 41:2024
   ========================================================================= */
const TACTILE_ART = (() => {
  const FONT = "'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif";

  function sharedDefs(p) {
    return `
    <defs>
      <filter id="${p}_sh" x="-12%" y="-12%" width="128%" height="132%">
        <feDropShadow dx="0" dy="3.5" stdDeviation="2.4" flood-color="#0F172A" flood-opacity="0.24"/>
      </filter>
      <filter id="${p}_lift" x="-15%" y="-15%" width="135%" height="140%">
        <feDropShadow dx="0" dy="5" stdDeviation="3" flood-color="#0F172A" flood-opacity="0.32"/>
      </filter>
      <linearGradient id="${p}_ring" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F8FAFC"/>
        <stop offset="45%" stop-color="#94A3B8"/>
        <stop offset="100%" stop-color="#475569"/>
      </linearGradient>
      <linearGradient id="${p}_board" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FFFDF6"/>
        <stop offset="100%" stop-color="#F6F0DC"/>
      </linearGradient>
      <linearGradient id="${p}_navy" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0B2239"/>
        <stop offset="60%" stop-color="#133458"/>
        <stop offset="100%" stop-color="#0F2944"/>
      </linearGradient>
      <linearGradient id="${p}_gold" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FEF08A"/>
        <stop offset="100%" stop-color="#EAB308"/>
      </linearGradient>
      <linearGradient id="${p}_felt" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FEF08A"/>
        <stop offset="100%" stop-color="#FDE047"/>
      </linearGradient>
      <linearGradient id="${p}_asphalt" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#3B4758"/>
        <stop offset="100%" stop-color="#1E293B"/>
      </linearGradient>
      <pattern id="${p}_grit" width="16" height="16" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="4" r="1" fill="#94A3B8" opacity="0.28"/>
        <circle cx="11" cy="3" r="0.8" fill="#0F172A" opacity="0.45"/>
        <circle cx="7" cy="10" r="1.1" fill="#CBD5E1" opacity="0.22"/>
        <circle cx="14" cy="13" r="0.9" fill="#0F172A" opacity="0.4"/>
        <circle cx="2" cy="14" r="0.7" fill="#E2E8F0" opacity="0.2"/>
      </pattern>
      <pattern id="${p}_feltpat" width="14" height="14" patternUnits="userSpaceOnUse">
        <path d="M2 3 L5 6 M9 2 L12 4 M4 11 L7 9 M10 12 L13 10" stroke="#CA8A04" stroke-width="0.9" stroke-linecap="round" opacity="0.22"/>
      </pattern>
      <pattern id="${p}_ribbon" width="8" height="8" patternUnits="userSpaceOnUse">
        <line x1="0" y1="2" x2="8" y2="2" stroke="#CBD5E1" stroke-width="1"/>
        <line x1="0" y1="6" x2="8" y2="6" stroke="#E2E8F0" stroke-width="1"/>
      </pattern>
    </defs>`;
  }

  /* 3 khoen còng sắt D-ring bên gáy trái sách mẫu */
  function binderRings(p, dark = false) {
    const holeFill = dark ? "#061220" : "#CBD5E1";
    const holeStroke = dark ? "#38BDF8" : "#64748B";
    return [76, 170, 264].map(y => `
      <g>
        <circle cx="25" cy="${y}" r="7.5" fill="${holeFill}" stroke="${holeStroke}" stroke-width="1.6"/>
        <path d="M5 ${y - 7} C14 ${y - 12}, 25 ${y - 9}, 25 ${y} C25 ${y + 9}, 14 ${y + 12}, 5 ${y + 7}" fill="none" stroke="url(#${p}_ring)" stroke-width="5.2" stroke-linecap="round"/>
        <path d="M6 ${y - 6.5} C14 ${y - 10.5}, 23 ${y - 8}, 23 ${y}" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" opacity="0.75"/>
      </g>`).join("");
  }

  /* Dải chấm Braille trang trí mô phỏng decal PVC trong suốt phía trên trang */
  function brailleStrip(x, y, w, dark = false) {
    const bg = dark ? "rgba(255,255,255,0.09)" : "rgba(30,95,148,0.07)";
    const stroke = dark ? "rgba(253,224,71,0.35)" : "rgba(30,95,148,0.22)";
    const dot = dark ? "#FDE047" : "#1E5F94";
    let dots = "";
    const count = Math.floor((w - 20) / 14);
    for (let i = 0; i < count; i++) {
      if (i % 6 === 4) continue;
      const dx = x + 12 + i * 14;
      dots += `<circle cx="${dx}" cy="${y + 6}" r="1.5" fill="${dot}" opacity="0.85"/>`;
      if (i % 2 === 0) dots += `<circle cx="${dx + 4}" cy="${y + 6}" r="1.5" fill="${dot}" opacity="0.65"/>`;
      if (i % 3 !== 1) dots += `<circle cx="${dx}" cy="${y + 11}" r="1.5" fill="${dot}" opacity="0.8"/>`;
      if (i % 4 === 0) dots += `<circle cx="${dx + 4}" cy="${y + 11}" r="1.5" fill="${dot}" opacity="0.7"/>`;
    }
    return `<g>
      <rect x="${x}" y="${y}" width="${w}" height="17" rx="5" fill="${bg}" stroke="${stroke}" stroke-width="1" stroke-dasharray="4,2"/>
      ${dots}
    </g>`;
  }

  /* Nút tròn nổi NFC góc dưới phải mỗi trang */
  function nfcRoundBadge(p, code, cx = 438, cy = 300) {
    return `
    <g filter="url(#${p}_sh)">
      <circle cx="${cx}" cy="${cy + 3}" r="22" fill="#0F2942"/>
      <circle cx="${cx}" cy="${cy}" r="22" fill="#0284C7" stroke="#FFFFFF" stroke-width="2.5"/>
      <circle cx="${cx}" cy="${cy}" r="16.5" fill="#0F2942" stroke="#7DD3FC" stroke-width="1.2"/>
      <path d="M${cx - 5} ${cy - 4} A7 7 0 0 1 ${cx - 5} ${cy + 4}" fill="none" stroke="#FDE047" stroke-width="2" stroke-linecap="round"/>
      <path d="M${cx - 1} ${cy - 7} A11 11 0 0 1 ${cx - 1} ${cy + 7}" fill="none" stroke="#FDE047" stroke-width="2" stroke-linecap="round"/>
      <path d="M${cx + 3.5} ${cy - 10} A15 15 0 0 1 ${cx + 3.5} ${cy + 10}" fill="none" stroke="#38BDF8" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="${cx - 8.5}" cy="${cy}" r="2.2" fill="#FDE047"/>
      <rect x="${cx - 24}" y="${cy + 17}" width="48" height="14" rx="7" fill="#0F2942" stroke="#FDE047" stroke-width="1.2"/>
      <text x="${cx}" y="${cy + 27}" font-family="${FONT}" font-size="8.2" font-weight="800" fill="#FDE047" text-anchor="middle">${code}</text>
    </g>`;
  }

  /* 2 Ô Xúc giác Thử thách A (Vuông) & B (Tam giác) ở Trang 4, 6, 10 */
  function nfcChallengePads(p, y = 278, codeA = "A", codeB = "B") {
    return `
    <g filter="url(#${p}_sh)">
      <!-- Ô Vuông A -->
      <rect x="64" y="${y + 3}" width="142" height="36" rx="10" fill="#991B1B"/>
      <rect x="64" y="${y}" width="142" height="36" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="2.2"/>
      <rect x="75" y="${y + 7}" width="22" height="22" rx="4" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.6"/>
      <text x="86" y="${y + 22}" font-family="${FONT}" font-size="11" font-weight="800" fill="#FFFFFF" text-anchor="middle">A</text>
      <text x="150" y="${y + 16}" font-family="${FONT}" font-size="9.5" font-weight="800" fill="#991B1B" text-anchor="middle">Ô VUÔNG (${codeA})</text>
      <text x="150" y="${y + 28}" font-family="${FONT}" font-size="8" font-weight="700" fill="#7F1D1D" text-anchor="middle">Chạm thẻ NFC A</text>

      <!-- Ô Tam giác B -->
      <rect x="222" y="${y + 3}" width="154" height="36" rx="10" fill="#14532D"/>
      <rect x="222" y="${y}" width="154" height="36" rx="10" fill="#ECFDF5" stroke="#16A34A" stroke-width="2.2"/>
      <polygon points="244,${y + 6} 257,${y + 29} 231,${y + 29}" fill="#16A34A" stroke="#FFFFFF" stroke-width="1.6" stroke-linejoin="round"/>
      <text x="244" y="${y + 26}" font-family="${FONT}" font-size="9.5" font-weight="800" fill="#FFFFFF" text-anchor="middle">B</text>
      <text x="314" y="${y + 16}" font-family="${FONT}" font-size="9.5" font-weight="800" fill="#14532D" text-anchor="middle">TAM GIÁC (${codeB})</text>
      <text x="314" y="${y + 28}" font-family="${FONT}" font-size="8" font-weight="700" fill="#166534" text-anchor="middle">Chạm thẻ NFC B</text>
    </g>`;
  }

  /* Khung bìa carton lạnh A4 ngang bo góc R=18 */
  function pageFrame(p, opts) {
    const dark = !!opts.dark;
    const bgFill = dark ? `url(#${p}_navy)` : `url(#${p}_board)`;
    const edgeFill = dark ? "#05111F" : "#D6CCB2";
    const borderCol = dark ? "#FDE047" : "#D5C7A3";
    const titleBg = dark ? "rgba(253,224,71,0.14)" : "#FFFFFF";
    const titleStroke = dark ? "#FDE047" : "#CBD5E1";
    const titleColor = dark ? "#FDE047" : "#0F2942";
    return `
      <!-- Độ dày bìa carton lạnh 2.5mm bo tròn 4 góc -->
      <rect x="4" y="8" width="472" height="328" rx="22" fill="${edgeFill}"/>
      <rect x="4" y="4" width="472" height="328" rx="22" fill="${bgFill}" stroke="${borderCol}" stroke-width="2.5"/>
      <rect x="14" y="12" width="452" height="312" rx="16" fill="none" stroke="${dark ? "rgba(255,255,255,0.18)" : "rgba(30,95,148,0.14)"}" stroke-width="1.2" stroke-dasharray="6,4"/>
      ${binderRings(p, dark)}
      ${opts.header ? `
        <g>
          <rect x="42" y="16" width="${opts.pageNum ? 364 : 412}" height="46" rx="11" fill="${titleBg}" stroke="${titleStroke}" stroke-width="1.6"/>
          <text x="54" y="34" font-family="${FONT}" font-size="12.2" font-weight="800" fill="${titleColor}">${escAttr(opts.header)}</text>
          ${brailleStrip(52, 40, opts.pageNum ? 344 : 392, dark)}
        </g>
      ` : ""}
      ${opts.pageNum ? `
        <g filter="url(#${p}_sh)">
          <circle cx="436" cy="39" r="21" fill="#FFFFFF"/>
          <circle cx="436" cy="39" r="17.5" fill="${opts.badgeColor || "#1E5F94"}"/>
          <text x="436" y="44.5" font-family="${FONT}" font-size="15" font-weight="800" fill="#FFFFFF" text-anchor="middle">${opts.pageNum}</text>
        </g>
      ` : ""}
      ${opts.body || ""}
      ${opts.nfcCode ? nfcRoundBadge(p, opts.nfcCode, opts.nfcX || 436, opts.nfcY || 294) : ""}
    `;
  }

  /* Cúc nhựa tròn 4 lỗ khâu chỉ dù chữ X (gạch chấm cảnh báo dừng) */
  function button4Hole(cx, cy, r = 10.5) {
    const hr = Math.max(1.3, r * 0.16);
    const off = r * 0.34;
    return `
      <g>
        <circle cx="${cx}" cy="${cy + 2}" r="${r}" fill="#92400E" opacity="0.55"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#F59E0B" stroke="#78350F" stroke-width="1.8"/>
        <circle cx="${cx}" cy="${cy}" r="${r * 0.7}" fill="#FBBF24" stroke="#B45309" stroke-width="1.1"/>
        <circle cx="${cx - off}" cy="${cy - off}" r="${hr}" fill="#451A03"/>
        <circle cx="${cx + off}" cy="${cy - off}" r="${hr}" fill="#451A03"/>
        <circle cx="${cx - off}" cy="${cy + off}" r="${hr}" fill="#451A03"/>
        <circle cx="${cx + off}" cy="${cy + off}" r="${hr}" fill="#451A03"/>
        <line x1="${cx - off}" y1="${cy - off}" x2="${cx + off}" y2="${cy + off}" stroke="#FEFCE8" stroke-width="1.6" stroke-linecap="round"/>
        <line x1="${cx + off}" y1="${cy - off}" x2="${cx - off}" y2="${cy + off}" stroke="#FEFCE8" stroke-width="1.6" stroke-linecap="round"/>
      </g>`;
  }

  /* Học sinh Lớp 4-5 đeo khăn quàng đỏ cầm gậy trắng đầu đỏ */
  function studentCane(x, y, scale = 1, flip = false) {
    const sx = flip ? -scale : scale;
    return `
    <g transform="translate(${x},${y}) scale(${sx},${scale})">
      <ellipse cx="2" cy="56" rx="22" ry="6" fill="#0F172A" opacity="0.18"/>
      <!-- Chân & giày -->
      <path d="M-7 26 L-11 50" stroke="#1E3A8A" stroke-width="8.5" stroke-linecap="round"/>
      <path d="M7 26 L12 50" stroke="#1E3A8A" stroke-width="8.5" stroke-linecap="round"/>
      <rect x="-17" y="47" width="13" height="7" rx="3.5" fill="#0F172A" stroke="#FFFFFF" stroke-width="1.2"/>
      <rect x="6" y="47" width="14" height="7" rx="3.5" fill="#0F172A" stroke="#FFFFFF" stroke-width="1.2"/>
      <!-- Áo đồng phục trắng & quần xanh -->
      <rect x="-14" y="-6" width="28" height="33" rx="9" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
      <rect x="-13" y="18" width="26" height="12" rx="4" fill="#1E3A8A"/>
      <!-- Khăn quàng đỏ -->
      <polygon points="-11,-5 11,-5 3,12 -3,12" fill="#DC2626"/>
      <polygon points="0,7 6,18 0,16 -5,18" fill="#EF4444"/>
      <!-- Tay trái & Tay phải cầm gậy dò đường -->
      <path d="M-13 0 L-21 15" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>
      <circle cx="-21" cy="17" r="4" fill="#FDBA74" stroke="#9A3412" stroke-width="1.2"/>
      <path d="M13 0 L24 12" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>
      <circle cx="25" cy="13" r="4.2" fill="#FDBA74" stroke="#9A3412" stroke-width="1.2"/>
      <!-- Gậy trắng khiếm thị có đoạn phản quang đỏ & đầu bi lăn -->
      <line x1="25" y1="13" x2="56" y2="53" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="25" y1="13" x2="47" y2="41.5" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round"/>
      <line x1="47" y1="41.5" x2="56" y2="53" stroke="#EF4444" stroke-width="3.8" stroke-linecap="round"/>
      <circle cx="57" cy="54" r="3.6" fill="#F8FAFC" stroke="#DC2626" stroke-width="1.6"/>
      <!-- Đầu, tóc & kính bảo vệ -->
      <circle cx="0" cy="-21" r="14.5" fill="#FED7AA" stroke="#7C2D12" stroke-width="1.8"/>
      <path d="M-14.5 -22 C-15 -36, 15 -36, 14.5 -22 C10 -27, -8 -27, -14.5 -22 Z" fill="#1E293B"/>
      <rect x="-10" y="-24" width="8.5" height="5.5" rx="2" fill="#0F172A"/>
      <rect x="1.5" y="-24" width="8.5" height="5.5" rx="2" fill="#0F172A"/>
      <line x1="-1.5" y1="-21.5" x2="1.5" y2="-21.5" stroke="#0F172A" stroke-width="1.8"/>
      <path d="M-4 -13 Q0 -10 4 -13" fill="none" stroke="#7C2D12" stroke-width="1.8" stroke-linecap="round"/>
    </g>`;
  }

  /* Ô tô nhìn từ trên cao (Trang 1, Trang 3) */
  function carTopDown(x, y, bodyCol = "#EF4444", dir = "down") {
    const rot = dir === "up" ? 180 : 0;
    return `
    <g transform="translate(${x},${y}) rotate(${rot})">
      <rect x="-23" y="-37" width="46" height="78" rx="14" fill="#0F172A" opacity="0.32"/>
      <!-- 4 bánh xe -->
      <rect x="-25" y="-27" width="6" height="15" rx="2.5" fill="#0F172A"/>
      <rect x="19" y="-27" width="6" height="15" rx="2.5" fill="#0F172A"/>
      <rect x="-25" y="12" width="6" height="15" rx="2.5" fill="#0F172A"/>
      <rect x="19" y="12" width="6" height="15" rx="2.5" fill="#0F172A"/>
      <!-- Thân xe -->
      <rect x="-21" y="-38" width="42" height="76" rx="13" fill="${bodyCol}" stroke="#FFFFFF" stroke-width="2"/>
      <!-- Kính chắn gió & nóc xe -->
      <path d="M-15 -16 L15 -16 L13 -2 L-13 -2 Z" fill="#BAE6FD" stroke="#0F172A" stroke-width="1.4"/>
      <rect x="-14" y="-19" width="28" height="22" rx="5" fill="rgba(255,255,255,0.22)"/>
      <path d="M-13 10 L13 10 L15 21 L-15 21 Z" fill="#7DD3FC" stroke="#0F172A" stroke-width="1.4"/>
      <!-- Đèn pha trước (hướng xuống khi dir=down) -->
      <rect x="-17" y="32" width="9" height="5" rx="2" fill="#FEF08A"/>
      <rect x="8" y="32" width="9" height="5" rx="2" fill="#FEF08A"/>
      <rect x="-16" y="-37" width="8" height="4" rx="1.5" fill="#FCA5A5"/>
      <rect x="8" y="-37" width="8" height="4" rx="1.5" fill="#FCA5A5"/>
    </g>`;
  }

  /* Xe máy nhìn ngang (Trang 4 xe đậu chắn vỉa hè, Trang 8 xe đang chạy) */
  function scooterSide(x, y, scale = 1, col = "#0284C7", flip = false) {
    const sx = flip ? -scale : scale;
    return `
    <g transform="translate(${x},${y}) scale(${sx},${scale})">
      <ellipse cx="0" cy="24" rx="44" ry="6" fill="#0F172A" opacity="0.25"/>
      <!-- Bánh sau & Bánh trước -->
      <circle cx="-27" cy="14" r="12" fill="#1E293B" stroke="#0F172A" stroke-width="2.5"/>
      <circle cx="-27" cy="14" r="5.5" fill="#CBD5E1"/>
      <circle cx="28" cy="14" r="12" fill="#1E293B" stroke="#0F172A" stroke-width="2.5"/>
      <circle cx="28" cy="14" r="5.5" fill="#CBD5E1"/>
      <!-- Thân xe & yếm trước -->
      <path d="M-34 8 C-34 -5, -18 -7, -6 -5 L10 6 L19 -14 L27 -12 L23 10 L-30 12 Z" fill="${col}" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"/>
      <!-- Yên xe -->
      <rect x="-28" y="-11" width="25" height="8" rx="4" fill="#0F172A" stroke="#475569" stroke-width="1.2"/>
      <!-- Tay lái, gương & đèn pha -->
      <line x1="15" y1="-14" x2="25" y2="-21" stroke="#0F172A" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="20" y1="-18" x2="18" y2="-28" stroke="#475569" stroke-width="2"/>
      <ellipse cx="17" cy="-30" rx="4" ry="2.8" fill="#BAE6FD" stroke="#0F172A" stroke-width="1.3"/>
      <circle cx="28" cy="-12" r="4.5" fill="#FEF08A" stroke="#CA8A04" stroke-width="1.3"/>
    </g>`;
  }

  /* Ô tô nhìn ngang (Trang 8) */
  function carSide(x, y, scale = 1, col = "#DC2626", flip = false) {
    const sx = flip ? -scale : scale;
    return `
    <g transform="translate(${x},${y}) scale(${sx},${scale})">
      <ellipse cx="0" cy="22" rx="48" ry="6" fill="#0F172A" opacity="0.22"/>
      <path d="M-44 12 L-44 0 C-44 -4, -38 -6, -30 -7 L-18 -20 C-14 -24, 10 -24, 16 -18 L28 -6 L42 -3 C46 -2, 48 2, 48 12 Z" fill="${col}" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
      <path d="M-24 -6 L-15 -17 L1 -17 L1 -6 Z" fill="#BAE6FD" stroke="#0F172A" stroke-width="1.3"/>
      <path d="M5 -6 L5 -17 L14 -16 L23 -6 Z" fill="#BAE6FD" stroke="#0F172A" stroke-width="1.3"/>
      <circle cx="-26" cy="14" r="10.5" fill="#0F172A" stroke="#FFFFFF" stroke-width="1.6"/>
      <circle cx="-26" cy="14" r="4.5" fill="#CBD5E1"/>
      <circle cx="27" cy="14" r="10.5" fill="#0F172A" stroke="#FFFFFF" stroke-width="1.6"/>
      <circle cx="27" cy="14" r="4.5" fill="#CBD5E1"/>
      <rect x="42" y="0" width="6" height="6" rx="2" fill="#FEF08A"/>
    </g>`;
  }

  /* Bàn tay mở 5 ngón giơ cao xin qua đường (Trang 3) */
  function raisedOpenHand(cx, cy, scale = 1) {
    return `
    <g transform="translate(${cx},${cy}) scale(${scale})">
      <!-- Tia chú ý xung quanh -->
      <line x1="-30" y1="-24" x2="-38" y2="-30" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
      <line x1="0" y1="-42" x2="0" y2="-51" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
      <line x1="30" y1="-24" x2="38" y2="-30" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
      <!-- Lòng bàn tay & 5 ngón rõ ràng -->
      <path d="M-16 8 L-16 -8 C-16 -12, 16 -12, 16 -8 L16 10 C16 21, -16 21, -16 8 Z" fill="#FDBA74" stroke="#7C2D12" stroke-width="2.2"/>
      <!-- Ngón cái -->
      <path d="M-15 6 L-28 -4 C-31 -7, -27 -13, -23 -10 L-14 -1" fill="#FDBA74" stroke="#7C2D12" stroke-width="2.2" stroke-linecap="round"/>
      <!-- 4 ngón giơ cao -->
      <rect x="-15.5" y="-31" width="6.8" height="24" rx="3.4" fill="#FDBA74" stroke="#7C2D12" stroke-width="2"/>
      <rect x="-7" y="-36" width="7" height="29" rx="3.5" fill="#FDBA74" stroke="#7C2D12" stroke-width="2"/>
      <rect x="1.8" y="-34" width="6.8" height="27" rx="3.4" fill="#FDBA74" stroke="#7C2D12" stroke-width="2"/>
      <rect x="10" y="-27" width="6.4" height="20" rx="3.2" fill="#FDBA74" stroke="#7C2D12" stroke-width="2"/>
      <!-- Lòng bàn tay phủ mượt gốc ngón -->
      <rect x="-14.5" y="-8" width="29" height="19" rx="7" fill="#FDBA74"/>
      <path d="M-10 3 Q0 8 10 1" fill="none" stroke="#9A3412" stroke-width="1.5" opacity="0.45" stroke-linecap="round"/>
      <!-- Cổ tay áo đồng phục -->
      <rect x="-13" y="18" width="26" height="14" rx="4" fill="#1D4ED8" stroke="#0F172A" stroke-width="1.8"/>
    </g>`;
  }

  /* Hình người đi bộ chuẩn QCVN 41:2024 (dùng cho biển báo & đèn đi bộ) */
  function pedSilhouette(cx, cy, scale = 1, color = "#FFFFFF", walking = true) {
    if (!walking) {
      return `
      <g transform="translate(${cx},${cy}) scale(${scale})">
        <circle cx="0" cy="-18" r="5.5" fill="${color}"/>
        <rect x="-5.5" y="-11" width="11" height="15" rx="4" fill="${color}"/>
        <line x1="-6.5" y1="-8" x2="-9.5" y2="3" stroke="${color}" stroke-width="3.6" stroke-linecap="round"/>
        <line x1="6.5" y1="-8" x2="9.5" y2="3" stroke="${color}" stroke-width="3.6" stroke-linecap="round"/>
        <line x1="-3" y1="3" x2="-3" y2="18" stroke="${color}" stroke-width="4" stroke-linecap="round"/>
        <line x1="3" y1="3" x2="3" y2="18" stroke="${color}" stroke-width="4" stroke-linecap="round"/>
      </g>`;
    }
    return `
    <g transform="translate(${cx},${cy}) scale(${scale})">
      <circle cx="1" cy="-18" r="5.5" fill="${color}"/>
      <path d="M0 -11 L-2 2" stroke="${color}" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M-1 -9 L-10 -1 L-13 4" fill="none" stroke="${color}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M1 -9 L10 -2 L13 2" fill="none" stroke="${color}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-2 2 L-10 17" stroke="${color}" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M-1 2 L7 10 L10 18" fill="none" stroke="${color}" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`;
  }

  /* Vành tai vải nỉ mềm (Trang 8 & Trang 9) */
  function feltEarIcon(cx, cy, scale = 1) {
    return `
    <g transform="translate(${cx},${cy}) scale(${scale})">
      <circle cx="0" cy="0" r="24" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/>
      <path d="M-5 -11 C-5 -21, 13 -20, 13 -6 C13 4, 5 6, 4 12 C3 16, -4 17, -6 12" fill="none" stroke="#9A3412" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M-1 -6 C1 -12, 7 -11, 7 -5 C7 -1, 2 1, 1 5" fill="none" stroke="#D97706" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M-14 -7 A11 11 0 0 0 -14 7" fill="none" stroke="#0284C7" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M-19 -12 A17 17 0 0 0 -19 12" fill="none" stroke="#0284C7" stroke-width="2.2" stroke-linecap="round"/>
    </g>`;
  }

  /* Dấu giày bước chân nổi (Trang 8 & Trang 9) */
  function shoePrints(cx, cy, scale = 1, col = "#15803D") {
    return `
    <g transform="translate(${cx},${cy}) scale(${scale})">
      <g transform="translate(-9, 4)">
        <ellipse cx="0" cy="-7" rx="5.5" ry="8.5" fill="${col}"/>
        <ellipse cx="0" cy="6" rx="4.2" ry="4" fill="${col}"/>
      </g>
      <g transform="translate(9, -4)">
        <ellipse cx="0" cy="-7" rx="5.5" ry="8.5" fill="${col}"/>
        <ellipse cx="0" cy="6" rx="4.2" ry="4" fill="${col}"/>
      </g>
    </g>`;
  }

  /* Vẽ chuẩn 12 Biển báo giao thông QCVN 41:2024 có hiệu ứng nổi 3D xốp EVA */
  function renderSignGraphic(key, cx = 0, cy = 0, r = 34) {
    const s = r / 34;
    let inner = "";
    switch (key) {
      case "P112": // Cấm người đi bộ
        inner = `
          <circle cx="0" cy="3" r="33" fill="#7F1D1D" opacity="0.35"/>
          <circle cx="0" cy="0" r="32" fill="#FFFFFF" stroke="#DC2626" stroke-width="7.5"/>
          ${pedSilhouette(0, 2, 0.95, "#0F172A", true)}
          <line x1="-21" y1="-21" x2="21" y2="21" stroke="#DC2626" stroke-width="6.5" stroke-linecap="round"/>`;
        break;
      case "P102": // Cấm đi ngược chiều
        inner = `
          <circle cx="0" cy="3" r="33" fill="#7F1D1D" opacity="0.35"/>
          <circle cx="0" cy="0" r="32" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.5"/>
          <rect x="-21" y="-6.5" width="42" height="13" rx="2.5" fill="#FFFFFF"/>`;
        break;
      case "P101": // Đường cấm
        inner = `
          <circle cx="0" cy="3" r="33" fill="#7F1D1D" opacity="0.35"/>
          <circle cx="0" cy="0" r="31" fill="#FFFFFF" stroke="#DC2626" stroke-width="9"/>`;
        break;
      case "P130": // Cấm dừng và đỗ xe
        inner = `
          <circle cx="0" cy="3" r="33" fill="#1E3A8A" opacity="0.35"/>
          <circle cx="0" cy="0" r="32" fill="#1D4ED8" stroke="#DC2626" stroke-width="7.5"/>
          <line x1="-20" y1="-20" x2="20" y2="20" stroke="#DC2626" stroke-width="6.5"/>
          <line x1="20" y1="-20" x2="-20" y2="20" stroke="#DC2626" stroke-width="6.5"/>`;
        break;
      case "W209": // Giao nhau có tín hiệu đèn
        inner = `
          <polygon points="0,-30 33,27 -33,27" fill="#78350F" opacity="0.3" transform="translate(0,3.5)"/>
          <polygon points="0,-30 33,27 -33,27" fill="#FDE047" stroke="#DC2626" stroke-width="6.5" stroke-linejoin="round"/>
          <rect x="-7.5" y="-11" width="15" height="33" rx="4" fill="#0F172A"/>
          <circle cx="0" cy="-4" r="4" fill="#EF4444"/>
          <circle cx="0" cy="5.5" r="4" fill="#FACC15"/>
          <circle cx="0" cy="15" r="4" fill="#22C55E"/>`;
        break;
      case "W225": // Trẻ em / Người đi bộ cắt ngang
        inner = `
          <polygon points="0,-30 33,27 -33,27" fill="#78350F" opacity="0.3" transform="translate(0,3.5)"/>
          <polygon points="0,-30 33,27 -33,27" fill="#FDE047" stroke="#DC2626" stroke-width="6.5" stroke-linejoin="round"/>
          ${pedSilhouette(-7, 8, 0.62, "#0F172A", true)}
          ${pedSilhouette(8, 10, 0.5, "#0F172A", true)}`;
        break;
      case "W227": // Công trường đang thi công
        inner = `
          <polygon points="0,-30 33,27 -33,27" fill="#78350F" opacity="0.3" transform="translate(0,3.5)"/>
          <polygon points="0,-30 33,27 -33,27" fill="#FDE047" stroke="#DC2626" stroke-width="6.5" stroke-linejoin="round"/>
          <circle cx="-6" cy="-4" r="4" fill="#0F172A"/>
          <path d="M-6 1 L-9 12 L-14 21 M-9 12 L-2 21 M-6 3 L4 10" stroke="#0F172A" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          <line x1="-12" y1="1" x2="9" y2="16" stroke="#0F172A" stroke-width="2.5"/>
          <polygon points="5,22 14,12 22,22" fill="#0F172A"/>`;
        break;
      case "W210": // Giao nhau với đường sắt có rào chắn
        inner = `
          <polygon points="0,-30 33,27 -33,27" fill="#78350F" opacity="0.3" transform="translate(0,3.5)"/>
          <polygon points="0,-30 33,27 -33,27" fill="#FDE047" stroke="#DC2626" stroke-width="6.5" stroke-linejoin="round"/>
          <line x1="-17" y1="9" x2="17" y2="9" stroke="#0F172A" stroke-width="3"/>
          <line x1="-17" y1="17" x2="17" y2="17" stroke="#0F172A" stroke-width="3"/>
          <line x1="-12" y1="3" x2="-12" y2="22" stroke="#0F172A" stroke-width="3.2"/>
          <line x1="0" y1="3" x2="0" y2="22" stroke="#0F172A" stroke-width="3.2"/>
          <line x1="12" y1="3" x2="12" y2="22" stroke="#0F172A" stroke-width="3.2"/>`;
        break;
      case "R305": // Đường dành riêng cho người đi bộ
        inner = `
          <circle cx="0" cy="3" r="33" fill="#1E3A8A" opacity="0.35"/>
          <circle cx="0" cy="0" r="32" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="2.5"/>
          ${pedSilhouette(0, 2, 1.0, "#FFFFFF", true)}`;
        break;
      case "I423": // Vị trí người đi bộ sang ngang
        inner = `
          <rect x="-32" y="-29" width="64" height="64" rx="8" fill="#1E3A8A" opacity="0.35"/>
          <rect x="-32" y="-32" width="64" height="64" rx="8" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="2.5"/>
          <polygon points="0,-23 26,22 -26,22" fill="#FFFFFF" stroke-linejoin="round"/>
          ${pedSilhouette(0, 2, 0.72, "#0F172A", true)}
          <line x1="-17" y1="18" x2="17" y2="18" stroke="#0F172A" stroke-width="3" stroke-dasharray="4,3"/>`;
        break;
      case "I424": // Cầu vượt bộ hành
        inner = `
          <rect x="-32" y="-29" width="64" height="64" rx="8" fill="#1E3A8A" opacity="0.35"/>
          <rect x="-32" y="-32" width="64" height="64" rx="8" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="2.5"/>
          <path d="M-22 20 H-12 V11 H-2 V2 H8 V-7 H20" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"/>
          ${pedSilhouette(-3, -6, 0.58, "#FFFFFF", true)}`;
        break;
      case "I434": // Bến xe buýt / Đường một chiều
        inner = `
          <rect x="-32" y="-29" width="64" height="64" rx="8" fill="#1E3A8A" opacity="0.35"/>
          <rect x="-32" y="-32" width="64" height="64" rx="8" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="2.5"/>
          <rect x="-20" y="-12" width="40" height="22" rx="5" fill="#FFFFFF"/>
          <rect x="-16" y="-8" width="13" height="8" rx="1.5" fill="#1D4ED8"/>
          <rect x="1" y="-8" width="15" height="8" rx="1.5" fill="#1D4ED8"/>
          <circle cx="-11" cy="13" r="4.5" fill="#FFFFFF"/>
          <circle cx="11" cy="13" r="4.5" fill="#FFFFFF"/>`;
        break;
      default:
        inner = `<circle cx="0" cy="0" r="30" fill="#1D4ED8"/>`;
    }
    return `<g transform="translate(${cx},${cy}) scale(${s})">${inner}</g>`;
  }

  function standaloneSignSvg(signKey, title) {
    return `<svg viewBox="0 0 84 84" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escAttr(title)}">
      ${renderSignGraphic(signKey, 42, 41, 36)}
    </svg>`;
  }

  /* ================== 12 TRANH SÁCH XÚC GIÁC 480×340 ================== */
  function buildScene(key, opts = {}) {
    const p = "sc_" + key.replace("-", "_");
    let content = "";

    if (key === "0-0") {
      // BÌA TRƯỚC: Nền xanh navy đậm chống lóa + chữ vàng chanh huỳnh quang + quy ước NFC
      content = pageFrame(p, {
        dark: true,
        body: `
          <!-- Tiêu đề lớn vàng chanh tương phản cực đại -->
          <rect x="44" y="20" width="406" height="72" rx="14" fill="rgba(253,224,71,0.1)" stroke="#FDE047" stroke-width="2"/>
          <text x="247" y="47" font-family="${FONT}" font-size="19" font-weight="800" fill="#FDE047" text-anchor="middle">CẨM NANG ĐI ĐƯỜNG AN TOÀN</text>
          <text x="247" y="66" font-family="${FONT}" font-size="11" font-weight="700" fill="#E0F2FE" text-anchor="middle">Sách xúc giác 3D &amp; NFC cho học sinh khiếm thị Lớp 4–5</text>
          ${brailleStrip(64, 71, 366, true)}

          <!-- Mô hình trung tâm: Ngã tư an toàn & Vỉa hè gạch dẫn hướng -->
          <g transform="translate(44, 104)">
            <rect x="0" y="0" width="236" height="176" rx="14" fill="#163A5F" stroke="#38BDF8" stroke-width="1.8"/>
            <!-- Lòng đường & vạch kẻ trắng -->
            <rect x="12" y="92" width="212" height="72" rx="8" fill="url(#${p}_asphalt)"/>
            <rect x="26" y="102" width="22" height="52" rx="3" fill="#FFFFFF"/>
            <rect x="62" y="102" width="22" height="52" rx="3" fill="#FFFFFF"/>
            <rect x="98" y="102" width="22" height="52" rx="3" fill="#FFFFFF"/>
            <rect x="134" y="102" width="22" height="52" rx="3" fill="#FFFFFF"/>
            <!-- Vỉa hè vàng nổi có gạch dẫn hướng -->
            <rect x="12" y="54" width="212" height="36" rx="6" fill="url(#${p}_felt)" stroke="#CA8A04" stroke-width="2"/>
            <line x1="24" y1="66" x2="148" y2="66" stroke="#A16207" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="24" y1="76" x2="148" y2="76" stroke="#A16207" stroke-width="3.5" stroke-linecap="round"/>
            ${button4Hole(168, 66, 5)} ${button4Hole(182, 66, 5)}
            ${button4Hole(168, 78, 5)} ${button4Hole(182, 78, 5)}
            <!-- Cột đèn 3 màu & Biển R.305 -->
            <rect x="26" y="10" width="22" height="48" rx="6" fill="#0F172A" stroke="#FDE047" stroke-width="1.5"/>
            <circle cx="37" cy="20" r="4.8" fill="#EF4444"/>
            <circle cx="37" cy="33" r="4.8" fill="#FACC15"/>
            <circle cx="37" cy="46" r="4.8" fill="#22C55E"/>
            ${renderSignGraphic("R305", 200, 32, 18)}
            <!-- Học sinh cầm gậy trắng -->
            ${studentCane(112, 46, 0.78)}
          </g>

          <!-- Hộp quy ước xúc giác NFC góc dưới phải bìa -->
          <g transform="translate(292, 104)" filter="url(#${p}_sh)">
            <rect x="0" y="0" width="158" height="176" rx="14" fill="#0B2239" stroke="#FDE047" stroke-width="2"/>
            <text x="79" y="22" font-family="${FONT}" font-size="10.5" font-weight="800" fill="#FDE047" text-anchor="middle">QUY ƯỚC KÝ HIỆU NỔI</text>
            <line x1="14" y1="30" x2="144" y2="30" stroke="#334155" stroke-width="1.2"/>
            <!-- Nút tròn mẫu -->
            <circle cx="34" cy="58" r="15" fill="#0284C7" stroke="#FFFFFF" stroke-width="2"/>
            <circle cx="34" cy="58" r="5" fill="#FDE047"/>
            <text x="58" y="54" font-family="${FONT}" font-size="9.5" font-weight="800" fill="#FFFFFF">Nút tròn nổi</text>
            <text x="58" y="67" font-family="${FONT}" font-size="8.2" font-weight="600" fill="#BAE6FD">Nghe hướng dẫn</text>
            <!-- Cụm Vuông A - Tam giác B mẫu -->
            <rect x="19" y="96" width="24" height="24" rx="4" fill="#FEF08A" stroke="#CA8A04" stroke-width="2"/>
            <text x="31" y="112" font-family="${FONT}" font-size="11" font-weight="800" fill="#0F2942" text-anchor="middle">A</text>
            <polygon points="31,128 45,152 17,152" fill="#4ADE80" stroke="#15803D" stroke-width="1.8" stroke-linejoin="round"/>
            <text x="31" y="148" font-family="${FONT}" font-size="10" font-weight="800" fill="#0F2942" text-anchor="middle">B</text>
            <text x="56" y="116" font-family="${FONT}" font-size="9.5" font-weight="800" fill="#FFFFFF">Vuông A /</text>
            <text x="56" y="130" font-family="${FONT}" font-size="9.5" font-weight="800" fill="#FFFFFF">Tam giác B</text>
            <text x="56" y="144" font-family="${FONT}" font-size="8.2" font-weight="600" fill="#BAE6FD">Chọn đáp án</text>
            <text x="56" y="156" font-family="${FONT}" font-size="8.2" font-weight="600" fill="#BAE6FD">Trang 4, 6, 10</text>
          </g>

          <rect x="44" y="292" width="348" height="26" rx="13" fill="#FDE047"/>
          <text x="218" y="309" font-family="${FONT}" font-size="10.5" font-weight="800" fill="#0B2239" text-anchor="middle">CHUẨN LUẬT 36/2024/QH15 &amp; QCVN 41:2024/BGTVT</text>
        `,
        nfcCode: "NFC 00",
        nfcX: 432,
        nfcY: 298
      });
    }

    else if (key === "0-1") {
      // TRANG 1: So sánh Lòng đường giấy nhám P60 (trái) vs Vỉa hè vải nỉ vàng nâng cao +5mm (phải)
      content = pageFrame(p, {
        header: "1. Lề đường bình thường (Vỉa hè) và Lòng đường",
        pageNum: "1",
        badgeColor: "#1E5F94",
        nfcCode: "NFC 01",
        body: `
          <!-- Bên trái: Lòng đường giấy nhám P60 xám đen -->
          <rect x="44" y="72" width="184" height="206" rx="12" fill="url(#${p}_asphalt)" stroke="#1E293B" stroke-width="2"/>
          <rect x="44" y="72" width="184" height="206" rx="12" fill="url(#${p}_grit)"/>
          <line x1="136" y1="84" x2="136" y2="246" stroke="#FDE047" stroke-width="3.5" stroke-dasharray="14,10"/>
          ${carTopDown(90, 146, "#EF4444", "down")}
          <!-- Xe máy chạy làn bên phải lòng đường -->
          <g transform="translate(178, 174)">
            <rect x="-13" y="-26" width="26" height="54" rx="10" fill="#38BDF8" stroke="#FFFFFF" stroke-width="1.8"/>
            <line x1="-17" y1="-12" x2="17" y2="-12" stroke="#0F172A" stroke-width="3.5" stroke-linecap="round"/>
            <circle cx="0" cy="-2" r="9" fill="#FDE047" stroke="#0F172A" stroke-width="1.8"/>
            <rect x="-8" y="8" width="16" height="14" rx="4" fill="#0F172A"/>
          </g>
          <rect x="56" y="248" width="160" height="22" rx="8" fill="#0F172A" opacity="0.88"/>
          <text x="136" y="263" font-family="${FONT}" font-size="9.8" font-weight="800" fill="#F8FAFC" text-anchor="middle">LÒNG ĐƯỜNG (GIẤY NHÁM P60)</text>

          <!-- Bậc bó vỉa hè xốp EVA dày +5mm tạo gờ nổi 3D rõ nét -->
          <rect x="226" y="72" width="18" height="206" rx="4" fill="#64748B" stroke="#0F172A" stroke-width="1.8"/>
          <rect x="231" y="72" width="13" height="206" rx="3" fill="#CBD5E1"/>
          <line x1="237" y1="80" x2="237" y2="270" stroke="#475569" stroke-width="2" stroke-dasharray="14,10"/>

          <!-- Bên phải: Vỉa hè vải nỉ vàng mịn nâng cao -->
          <g filter="url(#${p}_sh)">
            <rect x="244" y="70" width="204" height="208" rx="12" fill="url(#${p}_felt)" stroke="#CA8A04" stroke-width="2.5"/>
            <rect x="244" y="70" width="204" height="208" rx="12" fill="url(#${p}_feltpat)"/>
          </g>
          <rect x="205" y="82" width="64" height="19" rx="9.5" fill="#0F2942" stroke="#FDE047" stroke-width="1.2"/>
          <text x="237" y="94.5" font-family="${FONT}" font-size="8.2" font-weight="800" fill="#FDE047" text-anchor="middle">CAO +5mm</text>
          <!-- Hàng cây xanh sát mép trong vỉa hè -->
          <circle cx="420" cy="108" r="18" fill="#22C55E" stroke="#15803D" stroke-width="2"/>
          <circle cx="414" cy="102" r="7" fill="#86EFAC" opacity="0.6"/>
          <circle cx="420" cy="198" r="18" fill="#22C55E" stroke="#15803D" stroke-width="2"/>
          <!-- Học sinh đi sâu phía trong vỉa hè -->
          ${studentCane(334, 152, 1.0)}
          <rect x="260" y="248" width="172" height="22" rx="8" fill="#713F12"/>
          <text x="346" y="263" font-family="${FONT}" font-size="9.8" font-weight="800" fill="#FEF08A" text-anchor="middle">VỈA HÈ (VẢI NỈ MỊN • AN TOÀN)</text>

          <!-- Quy tắc chân trang -->
          <rect x="44" y="288" width="356" height="28" rx="14" fill="#0F2942"/>
          <text x="222" y="306" font-family="${FONT}" font-size="10.2" font-weight="800" fill="#FDE047" text-anchor="middle">ĐI TRÊN VỈA HÈ • KHÔNG CÓ VỈA HÈ: ĐI SÁT MÉP PHẢI</text>
        `
      });
    }

    else if (key === "0-2") {
      // TRANG 2: Gạch sọc DỌC (4 que gỗ dọc song song) vs Gạch chấm tròn 3×3 (9 cúc nhựa 4 lỗ khâu chỉ dù)
      let buttons3x3 = "";
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          buttons3x3 += button4Hole(298 + c * 34, 166 + r * 32, 11);
        }
      }
      content = pageFrame(p, {
        header: "2. Lề đường cho người khiếm thị (Gạch dẫn hướng)",
        pageNum: "2",
        badgeColor: "#B45309",
        nfcCode: "NFC 02",
        body: `
          <!-- Nửa trên: Lề đường trơn phẳng bình thường để so sánh xúc giác -->
          <rect x="44" y="70" width="404" height="44" rx="10" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.8"/>
          <text x="246" y="96" font-family="${FONT}" font-size="11.5" font-weight="700" fill="#334155" text-anchor="middle">Vùng đối chiếu: Mặt lề đường trơn phẳng bình thường</text>

          <!-- Ô trái: Viên gạch sọc DỌC (4 thanh que gỗ dọc song song theo hướng tiến tới) -->
          <g filter="url(#${p}_lift)">
            <rect x="52" y="126" width="166" height="146" rx="14" fill="url(#${p}_felt)" stroke="#A16207" stroke-width="2.6"/>
            ${[82, 116, 150, 184].map(x => `
              <rect x="${x + 2}" y="142" width="13" height="114" rx="6.5" fill="#78350F" opacity="0.45"/>
              <rect x="${x}" y="140" width="13" height="114" rx="6.5" fill="#D97706" stroke="#78350F" stroke-width="1.6"/>
              <line x1="${x + 4}" y1="146" x2="${x + 4}" y2="248" stroke="#FEF08A" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
            `).join("")}
            <!-- Đầu gậy trắng trượt dọc theo rãnh gạch sọc -->
            <line x1="42" y1="238" x2="102" y2="188" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
            <line x1="80" y1="206" x2="102" y2="188" stroke="#DC2626" stroke-width="6" stroke-linecap="round"/>
            <circle cx="104" cy="186" r="5.5" fill="#FFFFFF" stroke="#DC2626" stroke-width="2.2"/>
          </g>
          <!-- Mũi tên đi thẳng dọc -->
          <path d="M236 226 V164 M225 176 L236 161 L247 176" fill="none" stroke="#15803D" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="236" y="244" font-family="${FONT}" font-size="9" font-weight="800" fill="#15803D" text-anchor="middle">ĐI TIẾP</text>

          <!-- Ô phải: Viên gạch chấm tròn nổi (lưới 3×3 cúc nhựa 4 lỗ khâu chỉ dù) -->
          <g filter="url(#${p}_lift)">
            <rect x="256" y="126" width="160" height="146" rx="14" fill="#FEF08A" stroke="#DC2626" stroke-width="2.8"/>
            ${buttons3x3}
          </g>
          <g transform="translate(425, 152)">
            <circle cx="0" cy="0" r="16" fill="#DC2626" stroke="#FFFFFF" stroke-width="2"/>
            <rect x="-7" y="-2.2" width="14" height="4.4" rx="1.5" fill="#FFFFFF"/>
          </g>

          <!-- Nhãn chốt 2 loại gạch -->
          <rect x="52" y="286" width="168" height="28" rx="14" fill="#15803D"/>
          <text x="136" y="304" font-family="${FONT}" font-size="10.2" font-weight="800" fill="#FFFFFF" text-anchor="middle">GẠCH SỌC DỌC: ĐI THẲNG</text>
          <rect x="236" y="286" width="168" height="28" rx="14" fill="#DC2626"/>
          <text x="320" y="304" font-family="${FONT}" font-size="10.2" font-weight="800" fill="#FFFFFF" text-anchor="middle">CHẤM TRÒN 3×3: DỪNG LẠI</text>
        `
      });
    }

    else if (key === "0-3") {
      // TRANG 3: 5 dải vạch trắng ruy-băng gân + Cầu vượt xốp nổi + Bàn tay mở 5 ngón giơ cao xin đường
      const stripes = [96, 128, 160, 192, 224].map(y => `
        <g>
          <rect x="172" y="${y + 3}" width="136" height="20" rx="4" fill="#0F172A" opacity="0.4"/>
          <rect x="172" y="${y}" width="136" height="20" rx="4" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.2"/>
          <rect x="172" y="${y}" width="136" height="20" rx="4" fill="url(#${p}_ribbon)"/>
        </g>`).join("");
      const curbDotsL = [104, 136, 168, 200, 232].map(y => button4Hole(146, y, 6)).join("");
      const curbDotsR = [104, 136, 168, 200, 232].map(y => button4Hole(334, y, 6)).join("");

      content = pageFrame(p, {
        header: "3. Lối sang đường đúng luật & Tín hiệu xin đường",
        pageNum: "3",
        badgeColor: "#1E5F94",
        nfcCode: "NFC 03",
        body: `
          <!-- Mặt đường nhựa ở giữa + 5 dải ruy-băng trắng nổi + gạch chấm 2 đầu -->
          <rect x="132" y="72" width="216" height="204" rx="12" fill="url(#${p}_asphalt)" stroke="#0F172A" stroke-width="2"/>
          <rect x="132" y="72" width="216" height="204" rx="12" fill="url(#${p}_grit)"/>
          <rect x="132" y="72" width="26" height="204" rx="6" fill="url(#${p}_felt)" stroke="#CA8A04" stroke-width="1.5"/>
          <rect x="322" y="72" width="26" height="204" rx="6" fill="url(#${p}_felt)" stroke="#CA8A04" stroke-width="1.5"/>
          ${curbDotsL}
          ${curbDotsR}
          ${stripes}
          <!-- Ký hiệu đứng vuông góc 90 độ ở mép vỉa hè -->
          <path d="M158 170 H176 V156 H158" fill="none" stroke="#38BDF8" stroke-width="2.2"/>
          <path d="M164 170 H296 M284 160 L298 170 L284 180" fill="none" stroke="#22C55E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- Góc trái: Mô hình bậc thang Cầu vượt bộ hành xốp nổi -->
          <g filter="url(#${p}_sh)">
            <rect x="42" y="74" width="80" height="198" rx="12" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2"/>
            <text x="82" y="95" font-family="${FONT}" font-size="9.5" font-weight="800" fill="#1E3A8A" text-anchor="middle">CẦU VƯỢT</text>
            <text x="82" y="108" font-family="${FONT}" font-size="8.5" font-weight="700" fill="#1E40AF" text-anchor="middle">/ HẦM ĐI BỘ</text>
            <path d="M52 214 H66 V196 H80 V178 H94 V160 H112" fill="none" stroke="#1D4ED8" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"/>
            <path d="M52 196 L96 142 H112" fill="none" stroke="#60A5FA" stroke-width="2.5" stroke-linecap="round"/>
            ${pedSilhouette(84, 152, 0.65, "#0F2942", true)}
            <text x="82" y="244" font-family="${FONT}" font-size="8.2" font-weight="700" fill="#1E3A8A" text-anchor="middle">Tách biệt xe</text>
            <text x="82" y="256" font-family="${FONT}" font-size="8.2" font-weight="800" fill="#15803D" text-anchor="middle">An toàn 100%</text>
          </g>

          <!-- Góc phải: Biểu tượng BÀN TAY MỞ 5 NGÓN GIƠ CAO xin qua đường -->
          <g filter="url(#${p}_sh)">
            <rect x="358" y="74" width="92" height="198" rx="12" fill="#FFFBEB" stroke="#D97706" stroke-width="2.2"/>
            <circle cx="404" cy="148" r="36" fill="#0F2942"/>
            ${raisedOpenHand(404, 152, 0.85)}
            <text x="404" y="208" font-family="${FONT}" font-size="10" font-weight="800" fill="#92400E" text-anchor="middle">GIƠ CAO TAY</text>
            <text x="404" y="222" font-family="${FONT}" font-size="8.5" font-weight="700" fill="#78350F" text-anchor="middle">Xin qua đường</text>
            <text x="404" y="242" font-family="${FONT}" font-size="7.8" font-weight="600" fill="#92400E" text-anchor="middle">(Nơi chưa có</text>
            <text x="404" y="253" font-family="${FONT}" font-size="7.8" font-weight="600" fill="#92400E" text-anchor="middle">đèn / vạch kẻ)</text>
          </g>

          <rect x="44" y="288" width="350" height="28" rx="14" fill="#1E5F94"/>
          <text x="219" y="306" font-family="${FONT}" font-size="9.3" font-weight="800" fill="#FFFFFF" text-anchor="middle">ĐỨNG VUÔNG GÓC • QUA ĐÚNG VẠCH • GIƠ TAY XIN ĐƯỜNG</text>
        `
      });
    }

    else if (key === "0-4") {
      // TRANG 4: Xe máy đậu chắn ngang gạch dẫn hướng + Dải phân cách + Thử thách NFC A / B
      content = pageFrame(p, {
        header: "4. Xử lý vật cản vỉa hè & Không vượt dải phân cách",
        pageNum: "4",
        badgeColor: "#DC2626",
        nfcCode: "NFC 04",
        body: `
          <!-- Bên trái: Lòng đường & Dải phân cách cứng cấm trèo -->
          <rect x="44" y="70" width="136" height="196" rx="12" fill="url(#${p}_asphalt)" stroke="#1E293B" stroke-width="2"/>
          <rect x="44" y="70" width="136" height="196" rx="12" fill="url(#${p}_grit)"/>
          <!-- Dải phân cách bê tông đỏ-trắng -->
          <rect x="52" y="82" width="14" height="172" rx="3" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.2"/>
          ${[86, 122, 158, 194, 230].map(y => `<rect x="53" y="${y}" width="12" height="18" fill="#DC2626"/>`).join("")}
          ${carTopDown(118, 134, "#EF4444", "down")}
          <!-- Mũi tên sai màu đỏ bước xuống lòng đường (Phương án A) -->
          <path d="M250 228 Q154 228 130 194" fill="none" stroke="#EF4444" stroke-width="4" stroke-dasharray="6,4" stroke-linecap="round"/>
          <circle cx="122" cy="214" r="17" fill="#DC2626" stroke="#FFFFFF" stroke-width="2"/>
          <path d="M115 207 L129 221 M129 207 L115 221" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>
          <text x="122" y="252" font-family="${FONT}" font-size="9" font-weight="800" fill="#FCA5A5" text-anchor="middle">CẤM XUỐNG (A)</text>

          <!-- Bên phải: Vỉa hè + gạch dẫn hướng bị chiếc xe máy đậu chắn ngang -->
          <rect x="188" y="70" width="258" height="196" rx="12" fill="#FEF9C3" stroke="#CA8A04" stroke-width="2.4"/>
          <!-- Bức tường nhà mép trong bên phải -->
          <rect x="430" y="74" width="14" height="188" rx="4" fill="#94A3B8" stroke="#475569" stroke-width="1.5"/>
          <!-- Dải gạch sọc vàng dẫn hướng -->
          <rect x="242" y="76" width="44" height="184" rx="6" fill="#FDE047" stroke="#CA8A04" stroke-width="1.5"/>
          <line x1="255" y1="82" x2="255" y2="254" stroke="#A16207" stroke-width="3.5"/>
          <line x1="273" y1="82" x2="273" y2="254" stroke="#A16207" stroke-width="3.5"/>

          <!-- Chiếc xe máy dựng chắn ngang giữa dải gạch dẫn hướng -->
          <g filter="url(#${p}_lift)">
            ${scooterSide(264, 150, 1.05, "#334155")}
            <rect x="218" y="110" width="94" height="18" rx="9" fill="#DC2626"/>
            <text x="265" y="122.5" font-family="${FONT}" font-size="8.8" font-weight="800" fill="#FFFFFF" text-anchor="middle">XE ĐẬU CHẮN LỐI</text>
          </g>

          <!-- Cung quét gậy ngang vai & Lối đi vòng an toàn phía trong vỉa hè (Phương án B) -->
          <path d="M236 206 A34 22 0 0 1 294 206" fill="none" stroke="#0284C7" stroke-width="2.6" stroke-dasharray="4,3"/>
          ${studentCane(256, 220, 0.66)}
          <path d="M286 232 C386 230, 396 160, 392 122 C388 94, 326 90, 292 92" fill="none" stroke="#16A34A" stroke-width="4.8" stroke-dasharray="8,5" stroke-linecap="round"/>
          <polygon points="298,84 282,92 298,100" fill="#16A34A"/>
          <rect x="336" y="142" width="86" height="36" rx="9" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.8"/>
          <text x="379" y="157" font-family="${FONT}" font-size="8.8" font-weight="800" fill="#14532D" text-anchor="middle">VÒNG PHÍA</text>
          <text x="379" y="170" font-family="${FONT}" font-size="8.8" font-weight="800" fill="#14532D" text-anchor="middle">TRONG (B ✓)</text>

          ${nfcChallengePads(p, 276, "04A", "04B")}
        `
      });
    }

    else if (key === "1-0") {
      // TRANG 5: Phân biệt 4 nhóm biển báo chính bằng Hình khối & Màu sắc (QCVN 41:2024)
      content = pageFrame(p, {
        header: "5. Bốn nhóm biển báo chính theo Hình dáng & Màu sắc",
        pageNum: "5",
        badgeColor: "#1E40AF",
        nfcCode: "NFC 05",
        body: `
          <!-- Lưới 2×2 trên nền mờ chống lóa -->
          <!-- (1) Biển báo cấm -->
          <g filter="url(#${p}_sh)">
            <rect x="44" y="70" width="194" height="100" rx="13" fill="#FFFFFF" stroke="#FECACA" stroke-width="2"/>
            <circle cx="88" cy="122" r="30" fill="#7F1D1D" opacity="0.28"/>
            <circle cx="88" cy="119" r="29" fill="#FFFFFF" stroke="#DC2626" stroke-width="7.5"/>
            <line x1="68" y1="99" x2="108" y2="139" stroke="#DC2626" stroke-width="6.5"/>
            <text x="176" y="96" font-family="${FONT}" font-size="11.5" font-weight="800" fill="#991B1B" text-anchor="middle">1. BIỂN BÁO CẤM</text>
            <text x="176" y="113" font-family="${FONT}" font-size="9.2" font-weight="700" fill="#334155" text-anchor="middle">Tròn • Viền đỏ • Nền trắng</text>
            <text x="176" y="128" font-family="${FONT}" font-size="8.6" font-weight="700" fill="#DC2626" text-anchor="middle">Mã P, DP (Điều cấm làm)</text>
            ${brailleStrip(126, 138, 100, false)}
          </g>

          <!-- (2) Biển báo nguy hiểm & cảnh báo -->
          <g filter="url(#${p}_sh)">
            <rect x="250" y="70" width="198" height="100" rx="13" fill="#FFFFFF" stroke="#FDE68A" stroke-width="2"/>
            <polygon points="294,91 325,146 263,146" fill="#78350F" opacity="0.25" transform="translate(0,3)"/>
            <polygon points="294,91 325,146 263,146" fill="#FDE047" stroke="#DC2626" stroke-width="6.5" stroke-linejoin="round"/>
            <rect x="291" y="110" width="6" height="17" rx="3" fill="#0F172A"/>
            <circle cx="294" cy="135" r="3.5" fill="#0F172A"/>
            <text x="382" y="96" font-family="${FONT}" font-size="11.2" font-weight="800" fill="#B45309" text-anchor="middle">2. NGUY HIỂM</text>
            <text x="382" y="113" font-family="${FONT}" font-size="9.2" font-weight="700" fill="#334155" text-anchor="middle">Tam giác vàng • Viền đỏ</text>
            <text x="382" y="128" font-family="${FONT}" font-size="8.5" font-weight="700" fill="#B45309" text-anchor="middle">Mã W (Báo trước nguy cơ)</text>
            ${brailleStrip(332, 138, 104, false)}
          </g>

          <!-- (3) Biển hiệu lệnh -->
          <g filter="url(#${p}_sh)">
            <rect x="44" y="180" width="194" height="100" rx="13" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2"/>
            <circle cx="88" cy="232" r="30" fill="#1E3A8A" opacity="0.3"/>
            <circle cx="88" cy="229" r="29" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="2.5"/>
            <path d="M88 245 V212 M76 224 L88 211 L100 224" fill="none" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="176" y="206" font-family="${FONT}" font-size="11.5" font-weight="800" fill="#1E40AF" text-anchor="middle">3. HIỆU LỆNH</text>
            <text x="176" y="223" font-family="${FONT}" font-size="9.2" font-weight="700" fill="#334155" text-anchor="middle">Tròn • Nền xanh lam</text>
            <text x="176" y="238" font-family="${FONT}" font-size="8.5" font-weight="700" fill="#1D4ED8" text-anchor="middle">Mã R, R.E (Phải thi hành)</text>
            ${brailleStrip(126, 248, 100, false)}
          </g>

          <!-- (4) Biển chỉ dẫn -->
          <g filter="url(#${p}_sh)">
            <rect x="250" y="180" width="198" height="100" rx="13" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2"/>
            <rect x="265" y="203" width="56" height="56" rx="8" fill="#1E3A8A" opacity="0.3"/>
            <rect x="265" y="200" width="56" height="56" rx="8" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="2.5"/>
            <path d="M279 228 H307 M297 218 L309 228 L297 238" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="382" y="206" font-family="${FONT}" font-size="11.5" font-weight="800" fill="#1E40AF" text-anchor="middle">4. BIỂN CHỈ DẪN</text>
            <text x="382" y="223" font-family="${FONT}" font-size="9.2" font-weight="700" fill="#334155" text-anchor="middle">Vuông / CN • Xanh lam</text>
            <text x="382" y="238" font-family="${FONT}" font-size="8.5" font-weight="700" fill="#1D4ED8" text-anchor="middle">Mã I (Định hướng đi đường)</text>
            ${brailleStrip(332, 248, 104, false)}
          </g>

          <!-- Quy tắc 3 bước Low Vision -->
          <rect x="44" y="290" width="356" height="26" rx="13" fill="#0F2942"/>
          <text x="222" y="307" font-family="${FONT}" font-size="9.8" font-weight="800" fill="#FDE047" text-anchor="middle">3 BƯỚC NHÌN KÉM: ① HÌNH KHỐI → ② MÀU NỀN/VIỀN → ③ BIỂU TƯỢNG</text>
        `
      });
    }

    else if (key === "1-1") {
      // TRANG 6: 4 Biển báo phổ biến đại diện (P.112, W.209, R.305, I.423) + Thử thách NFC A / B
      content = pageFrame(p, {
        header: "6. Bốn biển báo phổ biến thường gặp & Tình huống 2",
        pageNum: "6",
        badgeColor: "#1E40AF",
        nfcCode: "NFC 06",
        body: `
          <!-- P.112 -->
          <g filter="url(#${p}_sh)">
            <rect x="44" y="70" width="194" height="94" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.8"/>
            ${renderSignGraphic("P112", 86, 117, 30)}
            <text x="176" y="102" font-family="${FONT}" font-size="13" font-weight="800" fill="#991B1B" text-anchor="middle">Biển P.112</text>
            <text x="176" y="120" font-family="${FONT}" font-size="9.6" font-weight="700" fill="#1E293B" text-anchor="middle">Cấm người đi bộ</text>
            <text x="176" y="136" font-family="${FONT}" font-size="8.2" font-weight="600" fill="#DC2626" text-anchor="middle">Tuyệt đối không đi vào</text>
          </g>

          <!-- W.209 -->
          <g filter="url(#${p}_sh)">
            <rect x="250" y="70" width="198" height="94" rx="12" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2.2"/>
            ${renderSignGraphic("W209", 294, 119, 30)}
            <text x="384" y="102" font-family="${FONT}" font-size="13" font-weight="800" fill="#B45309" text-anchor="middle">Biển W.209 ★</text>
            <text x="384" y="120" font-family="${FONT}" font-size="9.6" font-weight="700" fill="#1E293B" text-anchor="middle">Giao lộ có đèn</text>
            <text x="384" y="136" font-family="${FONT}" font-size="8.2" font-weight="700" fill="#B45309" text-anchor="middle">Chuẩn bị dừng lắng nghe</text>
          </g>

          <!-- R.305 -->
          <g filter="url(#${p}_sh)">
            <rect x="44" y="172" width="194" height="94" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.8"/>
            ${renderSignGraphic("R305", 86, 219, 30)}
            <text x="176" y="204" font-family="${FONT}" font-size="13" font-weight="800" fill="#1E40AF" text-anchor="middle">Biển R.305</text>
            <text x="176" y="222" font-family="${FONT}" font-size="9.5" font-weight="700" fill="#1E293B" text-anchor="middle">Đường người đi bộ</text>
            <text x="176" y="238" font-family="${FONT}" font-size="8.2" font-weight="600" fill="#15803D" text-anchor="middle">Lối đi riêng an toàn</text>
          </g>

          <!-- I.423 -->
          <g filter="url(#${p}_sh)">
            <rect x="250" y="172" width="198" height="94" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.8"/>
            ${renderSignGraphic("I423", 294, 219, 29)}
            <text x="384" y="204" font-family="${FONT}" font-size="13" font-weight="800" fill="#1E40AF" text-anchor="middle">Biển I.423</text>
            <text x="384" y="222" font-family="${FONT}" font-size="9.5" font-weight="700" fill="#1E293B" text-anchor="middle">Vị trí sang ngang</text>
            <text x="384" y="238" font-family="${FONT}" font-size="8.2" font-weight="600" fill="#1D4ED8" text-anchor="middle">Chỗ có vạch ngựa vằn</text>
          </g>

          ${nfcChallengePads(p, 276, "06A", "06B")}
        `
      });
    }

    else if (key === "2-0") {
      // TRANG 7: Đèn xe 3 màu trục dọc & Hộp đèn đi bộ có thanh trượt cơ học 2 nấc (hỗ trợ tương tác trực tiếp)
      const mode = opts.pedLightMode || "red";
      const redActive = mode === "red";
      const greenActive = mode === "green" || mode === "blink";
      const blinkCls = mode === "blink" ? ' class="svg-ped-blink"' : "";
      const sliderKnobY = redActive ? 124 : 188;
      const shutterY = redActive ? 158 : 92; // Tấm bìa trượt che ô không sáng!
      const statusPillCol = mode === "red" ? "#DC2626" : (mode === "green" ? "#15803D" : "#D97706");
      const statusText = mode === "red"
        ? "NẤC 1 (ĐÈN ĐỎ): HÌNH NGƯỜI ĐỨNG YÊN — DỪNG LẠI!"
        : (mode === "green"
          ? "NẤC 2 (ĐÈN XANH): HÌNH NGƯỜI BƯỚC ĐI — ĐƯỢC QUA ĐƯỜNG"
          : "⚠️ ĐÈN XANH NHẤP NHÁY: TUYỆT ĐỐI KHÔNG BẮT ĐẦU ĐI!");

      content = pageFrame(p, {
        header: "7. Đèn giao thông xe cơ giới & Thanh trượt đèn người đi bộ",
        pageNum: "7",
        badgeColor: "#DC2626",
        nfcCode: "NFC 07",
        body: `
          <!-- Bên trái: Cột đèn xe 3 màu cố định theo trục dọc -->
          <g filter="url(#${p}_sh)">
            <rect x="44" y="70" width="168" height="206" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
            <rect x="64" y="80" width="62" height="158" rx="16" fill="#1E293B" stroke="#0F172A" stroke-width="2.5"/>
            <!-- Mái che nắng & 3 thấu kính nổi -->
            <path d="M74 102 A21 16 0 0 1 116 102" fill="#0F172A"/>
            <circle cx="95" cy="108" r="18" fill="#EF4444" stroke="#FFFFFF" stroke-width="2.2"/>
            <text x="136" y="112" font-family="${FONT}" font-size="10.5" font-weight="800" fill="#DC2626">1. ĐỎ</text>

            <path d="M74 153 A21 16 0 0 1 116 153" fill="#0F172A"/>
            <circle cx="95" cy="159" r="18" fill="#FACC15" stroke="#FFFFFF" stroke-width="2.2"/>
            <text x="136" y="163" font-family="${FONT}" font-size="10.5" font-weight="800" fill="#B45309">2. VÀNG</text>

            <path d="M74 204 A21 16 0 0 1 116 204" fill="#0F172A"/>
            <circle cx="95" cy="210" r="18" fill="#22C55E" stroke="#FFFFFF" stroke-width="2.2"/>
            <text x="136" y="214" font-family="${FONT}" font-size="10.5" font-weight="800" fill="#15803D">3. XANH</text>

            <text x="128" y="261" font-family="${FONT}" font-size="10" font-weight="800" fill="#0F2942" text-anchor="middle">ĐÈN XE CƠ GIỚI (TRỤC DỌC)</text>
          </g>

          <!-- Bên phải: Hộp đèn người đi bộ có thanh bìa kéo trượt cơ học -->
          <g filter="url(#${p}_sh)">
            <rect x="224" y="70" width="224" height="206" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
            <!-- Hộp đèn 2 ô -->
            <rect x="244" y="82" width="86" height="154" rx="14" fill="#0F172A" stroke="#334155" stroke-width="2.5"/>
            <!-- Ô trên: Đèn Đỏ người đứng yên -->
            <circle cx="287" cy="122" r="27" fill="${redActive ? "#EF4444" : "#3F1D1D"}" stroke="${redActive ? "#FECACA" : "#475569"}" stroke-width="2"/>
            ${pedSilhouette(287, 124, 0.92, redActive ? "#FFFFFF" : "#7F1D1D", false)}

            <!-- Ô dưới: Đèn Xanh người bước đi -->
            <g${blinkCls}>
              <circle cx="287" cy="194" r="27" fill="${greenActive ? "#22C55E" : "#143326"}" stroke="${greenActive ? "#BBF7D0" : "#475569"}" stroke-width="2"/>
              ${pedSilhouette(287, 196, 0.92, greenActive ? "#FFFFFF" : "#166534", true)}
            </g>

            <!-- Tấm bìa duplex mờ chắn 1 ô + Tay nắm thanh trượt dọc -->
            <rect x="252" y="${shutterY}" width="70" height="66" rx="10" fill="#334155" fill-opacity="0.72" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4,3"/>
            <rect x="356" y="96" width="18" height="126" rx="9" fill="#E2E8F0" stroke="#64748B" stroke-width="2"/>
            <line x1="322" y1="${sliderKnobY}" x2="356" y2="${sliderKnobY}" stroke="#64748B" stroke-width="4"/>
            <rect x="344" y="${sliderKnobY - 14}" width="42" height="28" rx="9" fill="${statusPillCol}" stroke="#FFFFFF" stroke-width="2"/>
            <text x="365" y="${sliderKnobY + 4}" font-family="${FONT}" font-size="9" font-weight="800" fill="#FFFFFF" text-anchor="middle">KÉO</text>

            <text x="414" y="124" font-family="${FONT}" font-size="9.5" font-weight="800" fill="#DC2626" text-anchor="middle">NẤC 1</text>
            <text x="414" y="136" font-family="${FONT}" font-size="8.5" font-weight="700" fill="#991B1B" text-anchor="middle">Đứng yên</text>
            <text x="414" y="190" font-family="${FONT}" font-size="9.5" font-weight="800" fill="#15803D" text-anchor="middle">NẤC 2</text>
            <text x="414" y="202" font-family="${FONT}" font-size="8.5" font-weight="700" fill="#166534" text-anchor="middle">Bước đi</text>

            <text x="336" y="261" font-family="${FONT}" font-size="10" font-weight="800" fill="#0F2942" text-anchor="middle">HỘP ĐÈN ĐI BỘ (THANH TRƯỢT)</text>
          </g>

          <rect x="44" y="288" width="356" height="28" rx="14" fill="${statusPillCol}"/>
          <text x="222" y="306" font-family="${FONT}" font-size="9.6" font-weight="800" fill="#FFFFFF" text-anchor="middle">${statusText}</text>
        `
      });
    }

    else if (key === "2-1") {
      // TRANG 8: Lắng nghe tín hiệu âm thanh ngã tư (Sóng âm len xe chạy vs Vành tai nỉ & bước chân)
      content = pageFrame(p, {
        header: "8. Lắng nghe tín hiệu âm thanh để qua đường",
        pageNum: "8",
        badgeColor: "#0284C7",
        nfcCode: "NFC 08",
        body: `
          <!-- Nửa trái: Xe cắt ngang đang chạy ầm ầm (Sợi len gợn sóng dày + dấu X đỏ nổi) -->
          <g filter="url(#${p}_sh)">
            <rect x="44" y="70" width="194" height="206" rx="14" fill="#FEF2F2" stroke="#DC2626" stroke-width="2.4"/>
            <text x="141" y="92" font-family="${FONT}" font-size="11" font-weight="800" fill="#991B1B" text-anchor="middle">XE ĐANG CHẠY ẦM ẦM</text>
            <!-- Sợi len gợn sóng âm thanh ồn ào -->
            <path d="M58 114 Q74 96 90 114 T122 114 T154 114 T186 114 T218 114" fill="none" stroke="#DC2626" stroke-width="4.5" stroke-linecap="round"/>
            <path d="M62 129 Q78 113 94 129 T126 129 T158 129 T190 129 T222 129" fill="none" stroke="#F97316" stroke-width="3.8" stroke-linecap="round"/>
            <!-- Ô tô phóng nhanh kèm vệt gió -->
            <line x1="54" y1="166" x2="78" y2="166" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
            <line x1="50" y1="178" x2="74" y2="178" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
            ${carSide(132, 174, 0.92, "#334155")}
            <!-- Dấu X đỏ nổi -->
            <circle cx="206" cy="170" r="18" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.2"/>
            <path d="M198 162 L214 178 M214 162 L198 178" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
            <rect x="62" y="242" width="158" height="24" rx="12" fill="#DC2626"/>
            <text x="141" y="258" font-family="${FONT}" font-size="9.8" font-weight="800" fill="#FFFFFF" text-anchor="middle">ĐỨNG YÊN TRÊN VỈA HÈ</text>
          </g>

          <!-- Nửa phải: Xe cắt ngang đã dừng sau vạch + Vành tai vải nỉ + Bước chân song song -->
          <g filter="url(#${p}_sh)">
            <rect x="250" y="70" width="198" height="206" rx="14" fill="#ECFDF5" stroke="#16A34A" stroke-width="2.4"/>
            <text x="349" y="92" font-family="${FONT}" font-size="11" font-weight="800" fill="#14532D" text-anchor="middle">XE ĐÃ DỪNG • CÙNG BƯỚC</text>
            <!-- Vành tai vải nỉ lắng nghe 2 hướng + Còi CSGT -->
            ${feltEarIcon(312, 130, 0.95)}
            <g transform="translate(392, 130)">
              <circle cx="0" cy="0" r="22" fill="#EFF6FF" stroke="#0284C7" stroke-width="2"/>
              <!-- Hình chiếc còi CSGT -->
              <path d="M-12 -3 H4 A8 8 0 1 1 -3 10 L-4 3 H-12 Z" fill="#0284C7"/>
              <circle cx="3" cy="2" r="2.8" fill="#FFFFFF"/>
              <text x="0" y="34" font-family="${FONT}" font-size="8" font-weight="800" fill="#0369A1" text-anchor="middle">CÒI CSGT</text>
            </g>
            <!-- Xe dừng trước vạch + dấu giày bước qua vạch trắng -->
            <rect x="264" y="182" width="52" height="44" rx="8" fill="#CBD5E1"/>
            ${carSide(286, 198, 0.45, "#64748B")}
            <line x1="322" y1="180" x2="322" y2="228" stroke="#DC2626" stroke-width="3.5"/>
            ${shoePrints(354, 204, 1.0, "#15803D")}
            <path d="M382 204 H426 M414 193 L428 204 L414 215" fill="none" stroke="#15803D" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
            <rect x="268" y="242" width="162" height="24" rx="12" fill="#15803D"/>
            <text x="349" y="258" font-family="${FONT}" font-size="9.8" font-weight="800" fill="#FFFFFF" text-anchor="middle">KIỂM TRA KỸ • QUA ĐƯỜNG</text>
          </g>

          <rect x="44" y="288" width="350" height="28" rx="14" fill="#0F2942"/>
          <text x="219" y="306" font-family="${FONT}" font-size="9.4" font-weight="800" fill="#FDE047" text-anchor="middle">ƯU TIÊN SỐ 1: HIỆU LỆNH &amp; TIẾNG CÒI CẢNH SÁT GIAO THÔNG</text>
        `
      });
    }

    else if (key === "2-2") {
      // TRANG 9: Sơ đồ 4 trạm qua đường liên kết bằng đường rãnh nổi + số Braille 1-2-3-4 + hình minh họa thật
      content = pageFrame(p, {
        header: "9. Quy trình 4 bước qua đường an toàn",
        pageNum: "9",
        badgeColor: "#15803D",
        nfcCode: "NFC 09",
        body: `
          <!-- Đường rãnh nổi liên kết ngang qua 4 trạm -->
          <rect x="64" y="166" width="360" height="12" rx="6" fill="#CBD5E1" stroke="#64748B" stroke-width="2"/>
          <line x1="72" y1="172" x2="416" y2="172" stroke="#0F2942" stroke-width="3" stroke-dasharray="8,5"/>

          <!-- TRẠM 1: Dừng hẳn sau gạch chấm tròn -->
          <g filter="url(#${p}_sh)">
            <rect x="44" y="76" width="92" height="198" rx="14" fill="#FFFFFF" stroke="#DC2626" stroke-width="2.4"/>
            <circle cx="72" cy="102" r="16" fill="#DC2626"/>
            <text x="72" y="107.5" font-family="${FONT}" font-size="15" font-weight="800" fill="#FFFFFF" text-anchor="middle">1</text>
            <text x="110" y="107" font-family="${FONT}" font-size="14" font-weight="700" fill="#991B1B" text-anchor="middle">⠼⠁</text>
            <!-- Đôi bàn chân đứng trước hàng cúc tròn -->
            ${shoePrints(90, 146, 0.95, "#0F2942")}
            <rect x="56" y="176" width="68" height="28" rx="6" fill="#FEF08A" stroke="#CA8A04" stroke-width="1.5"/>
            ${button4Hole(70, 190, 5.5)} ${button4Hole(90, 190, 5.5)} ${button4Hole(110, 190, 5.5)}
            <text x="90" y="232" font-family="${FONT}" font-size="10.2" font-weight="800" fill="#991B1B" text-anchor="middle">DỪNG HẲN</text>
            <text x="90" y="248" font-family="${FONT}" font-size="8.4" font-weight="600" fill="#475569" text-anchor="middle">Sau gạch chấm</text>
          </g>

          <!-- TRẠM 2: Lắng nghe 2 phía & còi CSGT -->
          <g filter="url(#${p}_sh)">
            <rect x="146" y="76" width="92" height="198" rx="14" fill="#FFFFFF" stroke="#0284C7" stroke-width="2.4"/>
            <circle cx="174" cy="102" r="16" fill="#0284C7"/>
            <text x="174" y="107.5" font-family="${FONT}" font-size="15" font-weight="800" fill="#FFFFFF" text-anchor="middle">2</text>
            <text x="212" y="107" font-family="${FONT}" font-size="14" font-weight="700" fill="#0369A1" text-anchor="middle">⠼⠃</text>
            ${feltEarIcon(192, 154, 0.88)}
            <path d="M162 194 H222 M170 188 L160 194 L170 200 M214 188 L224 194 L214 200" fill="none" stroke="#0284C7" stroke-width="2.6" stroke-linecap="round"/>
            <text x="192" y="232" font-family="${FONT}" font-size="10.2" font-weight="800" fill="#0369A1" text-anchor="middle">LẮNG NGHE</text>
            <text x="192" y="248" font-family="${FONT}" font-size="8.4" font-weight="600" fill="#475569" text-anchor="middle">2 hướng &amp; CSGT</text>
          </g>

          <!-- TRẠM 3: Chờ đèn xanh & xe dừng hẳn -->
          <g filter="url(#${p}_sh)">
            <rect x="248" y="76" width="92" height="198" rx="14" fill="#FFFFFF" stroke="#16A34A" stroke-width="2.4"/>
            <circle cx="276" cy="102" r="16" fill="#16A34A"/>
            <text x="276" y="107.5" font-family="${FONT}" font-size="15" font-weight="800" fill="#FFFFFF" text-anchor="middle">3</text>
            <text x="314" y="107" font-family="${FONT}" font-size="14" font-weight="700" fill="#15803D" text-anchor="middle">⠼⠉</text>
            <circle cx="294" cy="156" r="24" fill="#0F172A"/>
            <circle cx="294" cy="156" r="20" fill="#22C55E"/>
            ${pedSilhouette(294, 158, 0.78, "#FFFFFF", true)}
            <text x="294" y="200" font-family="${FONT}" font-size="8.5" font-weight="800" fill="#15803D" text-anchor="middle">✓ Xe đã dừng</text>
            <text x="294" y="232" font-family="${FONT}" font-size="10.2" font-weight="800" fill="#14532D" text-anchor="middle">CHỜ ĐÈN XANH</text>
            <text x="294" y="248" font-family="${FONT}" font-size="8.4" font-weight="600" fill="#475569" text-anchor="middle">&amp; Xe dừng hẳn</text>
          </g>

          <!-- TRẠM 4: Bước thẳng dứt khoát theo vạch kẻ trắng -->
          <g filter="url(#${p}_sh)">
            <rect x="350" y="76" width="96" height="198" rx="14" fill="#FFFFFF" stroke="#1E40AF" stroke-width="2.4"/>
            <circle cx="378" cy="102" r="16" fill="#1E40AF"/>
            <text x="378" y="107.5" font-family="${FONT}" font-size="15" font-weight="800" fill="#FFFFFF" text-anchor="middle">4</text>
            <text x="418" y="107" font-family="${FONT}" font-size="14" font-weight="700" fill="#1E40AF" text-anchor="middle">⠼⠙</text>
            <rect x="364" y="130" width="68" height="72" rx="8" fill="#334155"/>
            <rect x="372" y="138" width="52" height="9" rx="2" fill="#FFFFFF"/>
            <rect x="372" y="155" width="52" height="9" rx="2" fill="#FFFFFF"/>
            <rect x="372" y="172" width="52" height="9" rx="2" fill="#FFFFFF"/>
            <rect x="372" y="189" width="52" height="9" rx="2" fill="#FFFFFF"/>
            <path d="M398 196 V142 M389 152 L398 140 L407 152" fill="none" stroke="#4ADE80" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="398" y="232" font-family="${FONT}" font-size="10.2" font-weight="800" fill="#1E3A8A" text-anchor="middle">BƯỚC THẲNG</text>
            <text x="398" y="248" font-family="${FONT}" font-size="8.4" font-weight="600" fill="#475569" text-anchor="middle">Theo vạch trắng</text>
          </g>

          <rect x="44" y="288" width="350" height="28" rx="14" fill="#0F2942"/>
          <text x="219" y="306" font-family="${FONT}" font-size="9.1" font-weight="800" fill="#FDE047" text-anchor="middle">RÃNH NỔI 4 TRẠM: ① DỪNG → ② NGHE → ③ CHỜ ĐÈN → ④ ĐI THẲNG</text>
        `
      });
    }

    else if (key === "2-3") {
      // TRANG 10: Kỹ năng nhờ người hỗ trợ qua đường (Nắm vòng nhung nổi phía trên khuỷu tay, đi sau 1/2 bước) + Thử thách A/B
      content = pageFrame(p, {
        header: "10. Kỹ năng nhờ người hỗ trợ qua đường & Tình huống 3",
        pageNum: "10",
        badgeColor: "#0F766E",
        nfcCode: "NFC 10",
        body: `
          <!-- Khung trái: Tư thế chuẩn O&M Người dẫn đi trước 1/2 bước, Học sinh nắm nhẹ trên khuỷu tay -->
          <g filter="url(#${p}_sh)">
            <rect x="44" y="70" width="246" height="196" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
            <!-- Lời nhờ lịch sự -->
            <rect x="56" y="78" width="222" height="24" rx="12" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.4"/>
            <text x="167" y="94" font-family="${FONT}" font-size="8.8" font-weight="700" fill="#0C4A6E" text-anchor="middle">“Cô/chú ơi, cho con nhờ dẫn qua đường ạ!”</text>

            <!-- Vỉa hè & Thước đo khoảng cách bước sau 1/2 bước chân -->
            <rect x="56" y="222" width="222" height="10" rx="5" fill="#FDE047" stroke="#CA8A04" stroke-width="1.4"/>
            <!-- Người dẫn đường (bên phải, đi trước 1/2 bước) -->
            <g transform="translate(198, 166)">
              <circle cx="0" cy="-38" r="14" fill="#FED7AA" stroke="#7C2D12" stroke-width="1.8"/>
              <path d="M-14 -40 C-14 -54, 14 -54, 14 -40 Z" fill="#1E293B"/>
              <rect x="-15" y="-22" width="30" height="44" rx="9" fill="#93C5FD" stroke="#1E3A8A" stroke-width="2"/>
              <path d="M-8 22 L-14 52 M8 22 L15 52" stroke="#1E293B" stroke-width="8.5" stroke-linecap="round"/>
              <!-- Cánh tay áo sơ mi co nhẹ + vòng dây nhung nổi phía trên khuỷu tay -->
              <path d="M-14 -14 L-26 6 L-18 22" fill="none" stroke="#60A5FA" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
              <line x1="-25" y1="-1" x2="-17" y2="2" stroke="#B45309" stroke-width="5.5" stroke-linecap="round"/>
            </g>

            <!-- Học sinh đi sau 1/2 bước bên trái, tay phải nắm nhẹ trên khuỷu tay người dẫn -->
            ${studentCane(112, 170, 0.88)}
            <path d="M124 166 L172 166" stroke="#FFFFFF" stroke-width="7.5" stroke-linecap="round"/>
            <circle cx="174" cy="166" r="5" fill="#FDBA74" stroke="#7C2D12" stroke-width="1.5"/>

            <!-- Nhãn khoảng cách 1/2 bước -->
            <path d="M112 242 H198 M112 237 V247 M198 237 V247" stroke="#0F766E" stroke-width="2"/>
            <text x="155" y="258" font-family="${FONT}" font-size="9" font-weight="800" fill="#0F766E" text-anchor="middle">ĐI SAU ½ BƯỚC CHÂN</text>
          </g>

          <!-- Khung phải: Phóng to mô hình xúc giác Cánh tay bọc vải sơ mi + Vòng dây nhung nổi -->
          <g filter="url(#${p}_sh)">
            <rect x="300" y="70" width="148" height="196" rx="14" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2.2"/>
            <text x="374" y="90" font-family="${FONT}" font-size="9.5" font-weight="800" fill="#92400E" text-anchor="middle">MÔ HÌNH TAY ÁO NỔI</text>
            <!-- Ống tay áo sơ mi cotton thật gấp khuỷu -->
            <path d="M352 104 L366 164 L408 192" fill="none" stroke="#1E3A8A" stroke-width="32" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M352 104 L366 164 L408 192" fill="none" stroke="#BFDBFE" stroke-width="27" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="416" cy="197" r="10" fill="#FDBA74" stroke="#7C2D12" stroke-width="1.8"/>
            <!-- Vòng dây nhung nổi phía trên khớp khuỷu tay -->
            <rect x="342" y="132" width="38" height="12" rx="6" transform="rotate(-12 361 138)" fill="#B45309" stroke="#FEF08A" stroke-width="2"/>
            <circle cx="362" cy="138" r="24" fill="none" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="5,3"/>
            <!-- Bàn tay học sinh nắm nhẹ -->
            <path d="M322 146 L348 140" stroke="#0F766E" stroke-width="9" stroke-linecap="round"/>
            <circle cx="351" cy="139" r="6.5" fill="#FDBA74" stroke="#7C2D12" stroke-width="1.6"/>
            <text x="374" y="228" font-family="${FONT}" font-size="9.2" font-weight="800" fill="#92400E" text-anchor="middle">Vòng dây nhung nổi</text>
            <text x="374" y="242" font-family="${FONT}" font-size="8.4" font-weight="700" fill="#14532D" text-anchor="middle">Nắm nhẹ TRÊN khuỷu tay</text>
            <text x="374" y="255" font-family="${FONT}" font-size="7.8" font-weight="700" fill="#DC2626" text-anchor="middle">(Không nắm cổ tay/áo)</text>
          </g>

          ${nfcChallengePads(p, 276, "10A", "10B")}
        `
      });
    }

    else if (key === "2-4") {
      // BÌA SAU: Ngôi sao NFC tổng kết + 4 Quy tắc vàng + Túi nhựa PVC trong suốt đựng thẻ thông tin Braille
      content = pageFrame(p, {
        header: "Bìa sau • 4 Quy tắc vàng & Túi thẻ thông tin cá nhân Braille",
        nfcCode: "NFC 11",
        body: `
          <!-- Bên trái: Ngôi sao 5 cánh nổi gắn thẻ NFC tổng kết & 4 Quy tắc vàng -->
          <g filter="url(#${p}_lift)">
            <polygon points="116,74 130,108 167,111 139,135 147,171 116,151 85,171 93,135 65,111 102,108" fill="url(#${p}_gold)" stroke="#B45309" stroke-width="3" stroke-linejoin="round"/>
            <circle cx="116" cy="127" r="17" fill="#0F2942" stroke="#FFFFFF" stroke-width="1.8"/>
            <text x="116" y="131" font-family="${FONT}" font-size="10.5" font-weight="800" fill="#FDE047" text-anchor="middle">NFC</text>
          </g>

          <!-- 4 Quy tắc vàng -->
          <g transform="translate(44, 182)">
            <rect x="0" y="0" width="160" height="28" rx="14" fill="#1E5F94"/>
            <text x="80" y="18" font-family="${FONT}" font-size="9.5" font-weight="800" fill="#FFFFFF" text-anchor="middle">1. Đi đúng vỉa hè</text>

            <rect x="0" y="34" width="160" height="28" rx="14" fill="#1D4ED8"/>
            <text x="80" y="52" font-family="${FONT}" font-size="9.5" font-weight="800" fill="#FFFFFF" text-anchor="middle">2. Đọc đúng hình biển</text>

            <rect x="0" y="68" width="160" height="28" rx="14" fill="#0F766E"/>
            <text x="80" y="86" font-family="${FONT}" font-size="9.5" font-weight="800" fill="#FFFFFF" text-anchor="middle">3. Nghe kỹ nhịp đèn</text>

            <rect x="0" y="102" width="160" height="28" rx="14" fill="#DC2626"/>
            <text x="80" y="120" font-family="${FONT}" font-size="9.5" font-weight="800" fill="#FFFFFF" text-anchor="middle">4. Hết xe mới bước!</text>
          </g>

          <!-- Bên phải: Túi nhựa PVC dẻo trong suốt may đính bìa sau chứa Thẻ thông tin cá nhân Braille -->
          <g filter="url(#${p}_sh)">
            <!-- Thẻ cứng bên trong túi -->
            <rect x="220" y="80" width="188" height="172" rx="12" fill="#FFFFFF" stroke="#1E5F94" stroke-width="2.2"/>
            <rect x="220" y="80" width="188" height="32" rx="11" fill="#1E5F94"/>
            <text x="314" y="100" font-family="${FONT}" font-size="10.5" font-weight="800" fill="#FDE047" text-anchor="middle">THẺ THÔNG TIN CÁ NHÂN</text>
            <text x="234" y="132" font-family="${FONT}" font-size="9.5" font-weight="700" fill="#1E293B">• Họ tên học sinh &amp; Lớp 4–5</text>
            <text x="234" y="151" font-family="${FONT}" font-size="9.5" font-weight="700" fill="#1E293B">• Trường / Địa chỉ liên hệ</text>
            <text x="234" y="170" font-family="${FONT}" font-size="9.5" font-weight="800" fill="#DC2626">• SĐT Phụ huynh (In + Braille):</text>
            <rect x="232" y="180" width="164" height="54" rx="8" fill="#EFF6FF" stroke="#60A5FA" stroke-width="1.4" stroke-dasharray="4,2"/>
            <text x="314" y="201" font-family="${FONT}" font-size="13.5" font-weight="700" fill="#1E40AF" text-anchor="middle">⠎⠔⠹ ⠮⠊⠠⠣⠝ ⠞⠓⠕⠠⠁⠊</text>
            <text x="314" y="223" font-family="${FONT}" font-size="12.5" font-weight="700" fill="#0F2942" text-anchor="middle">⠼⠚⠊⠚ ⠼⠁⠃⠉ ⠼⠙⠑⠋⠛</text>

            <!-- Lớp màng túi nhựa PVC trong suốt có đường may chỉ đứt nét & khe khuyết rút thẻ -->
            <path d="M210 92 H288 A24 15 0 0 0 340 92 H418 V260 A12 12 0 0 1 406 272 H222 A12 12 0 0 1 210 260 Z" fill="rgba(186,230,253,0.16)" stroke="#0284C7" stroke-width="2" stroke-dasharray="6,4"/>
            <polygon points="224,258 294,98 324,98 254,258" fill="#FFFFFF" opacity="0.22"/>
            <text x="314" y="266" font-family="${FONT}" font-size="8" font-weight="800" fill="#0369A1" text-anchor="middle">TÚI NHỰA PVC TRONG SUỐT ĐÍNH BÌA SAU</text>
          </g>
        `
      });
    }

    return `<svg viewBox="0 0 480 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escAttr(opts.ariaLabel || "Hình minh họa sách xúc giác")}">
      ${sharedDefs(p)}
      ${content}
    </svg>`;
  }

  function escAttr(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  return { buildScene, standaloneSignSvg };
})();

/* =========================================================================
   PHẦN 2: TIỆN ÍCH DỮ LIỆU & LƯU TRỮ
   ========================================================================= */
function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function safeUrl(url) {
  return /^https?:\/\//i.test(String(url || "").trim()) ? String(url).trim() : "";
}

function isPlaceholder(text) {
  return /^\s*\[[\s\S]*\]\s*$/.test(String(text || ""));
}

function stripTag(text) {
  return String(text || "").replace(/^\s*\[[^\]]*\]\s*/, "").trim();
}

function normalize(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

function readJSON(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch (e) { return fallback; }
}

function writeStore(key, value) {
  try { localStorage.setItem(key, typeof value === "string" ? value : JSON.stringify(value)); }
  catch (e) { /* bỏ qua nếu trình duyệt chặn localStorage */ }
}

function getDeviceId() {
  let id = "";
  try { id = localStorage.getItem(STORE_DEVICE_ID) || ""; } catch (e) {}
  if (!id) {
    id = "HS-" + Math.random().toString(36).slice(2, 7).toUpperCase();
    writeStore(STORE_DEVICE_ID, id);
  }
  return id;
}

let checklistDoneMap = readJSON(STORE_CHECKS, {});
let nfcLogs = readJSON(STORE_NFC_LOGS, []);

function getLessons() {
  return (typeof GRADE1_LESSONS !== "undefined" && Array.isArray(GRADE1_LESSONS)) ? GRADE1_LESSONS : [];
}

function clampIdx(i) {
  const n = getLessons().length;
  const v = parseInt(i, 10);
  if (isNaN(v) || n === 0) return 0;
  return Math.min(Math.max(v, 0), n - 1);
}

function checkKey(lesson, idx) { return `g1_b${lesson.id}_s${idx}`; }

function lessonProgress(lesson) {
  const total = Array.isArray(lesson.checklist) ? lesson.checklist.length : 0;
  const done = total ? lesson.checklist.filter((_, i) => checklistDoneMap[checkKey(lesson, i)]).length : 0;
  return { done, total };
}

function setAudioStatus(msg) {
  const el = $("audioStatus");
  if (el) el.textContent = msg || "";
}

/* =========================================================================
   PHẦN 3: HỘP PHÓNG TO & XUẤT ẢNH PNG ĐỘ PHÂN GIẢI CAO (1440×1020) / SVG
   ========================================================================= */
function openArtModal(title, svgHtml, triggerEl = null) {
  const modal = $("artModal");
  if (!modal) return;
  lastModalTrigger = triggerEl || document.activeElement;
  currentModalSvg = svgHtml;
  currentModalTitle = title || "Hinh-minh-hoa-ATGT";
  $("artModalTitle").textContent = title || "Hình minh họa";
  $("artModalBody").innerHTML = svgHtml;
  modal.hidden = false;
  $("artModalClose").focus();
}

function closeArtModal() {
  const modal = $("artModal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  $("artModalBody").innerHTML = "";
  if (lastModalTrigger && typeof lastModalTrigger.focus === "function") {
    lastModalTrigger.focus();
  }
  lastModalTrigger = null;
}

function slugFileName(title) {
  const s = normalize(title || "minh-hoa-atgt").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return s || "minh-hoa-atgt";
}

function downloadCurrentSvg() {
  if (!currentModalSvg) return;
  const blob = new Blob([currentModalSvg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${slugFileName(currentModalTitle)}.svg`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadCurrentPng() {
  if (!currentModalSvg) return;
  const width = 1440;
  const height = 1020;
  const svgWithSize = currentModalSvg.replace(
    "<svg ",
    `<svg width="${width}" height="${height}" `
  );
  const blob = new Blob([svgWithSize], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);
    URL.revokeObjectURL(url);
    canvas.toBlob((pngBlob) => {
      if (!pngBlob) return;
      const pngUrl = URL.createObjectURL(pngBlob);
      const a = document.createElement("a");
      a.href = pngUrl;
      a.download = `${slugFileName(currentModalTitle)}-1440x1020.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(pngUrl), 1000);
    }, "image/png");
  };
  img.onerror = () => {
    URL.revokeObjectURL(url);
    downloadCurrentSvg();
  };
  img.src = url;
}

function renderBookArt(lesson, p, idx) {
  const container = $("bookArt");
  if (!container) return;

  const captionText = p.leftTitle && !isPlaceholder(p.leftTitle) ? p.leftTitle : "";
  const captionHtml = captionText ? `<span class="art-caption">${esc(captionText)}</span>` : "";

  if (p.imageUrl && String(p.imageUrl).trim()) {
    container.innerHTML = `<img src="${esc(p.imageUrl)}" alt="${esc(p.rightTitle)}" class="media-real-img" />${captionHtml}`;
    return;
  }

  const key = `${lesson.id}-${idx}`;
  const svgHtml = TACTILE_ART.buildScene(key, {
    ariaLabel: p.rightTitle || captionText,
    pedLightMode
  });

  container.innerHTML = `
    <div class="svg-art-wrap">
      <button type="button" class="svg-zoom-trigger" id="svgZoomTrigger" aria-label="Phóng to hoặc tải hình minh họa: ${esc(p.rightTitle)}">
        ${svgHtml}
      </button>
      <button type="button" class="svg-zoom-btn" id="svgZoomBtn">🔍 Phóng to &amp; Tải ảnh PNG/SVG</button>
    </div>
    ${captionHtml}
  `;

  $("svgZoomTrigger").addEventListener("click", (e) => openArtModal(p.rightTitle || captionText, svgHtml, e.currentTarget));
  $("svgZoomBtn").addEventListener("click", (e) => openArtModal(p.rightTitle || captionText, svgHtml, e.currentTarget));
}

/* =========================================================================
   PHẦN 4: THÔNG TIN NHÓM & TÙY CHỈNH HIỂN THỊ (A11Y)
   ========================================================================= */
function initSiteInfo() {
  if (typeof SITE_CONFIG === "undefined") return;
  const cfg = SITE_CONFIG;

  if (cfg.siteTitle) $("siteTitleDisplay").textContent = cfg.siteTitle;
  if (cfg.teamName) {
    $("homeTeamTitle").textContent = cfg.teamName;
    $("footerTeamName").textContent = cfg.teamName;
  }
  const members = Array.isArray(cfg.teamMembers) ? cfg.teamMembers : [];
  $("homeMembersChips").innerHTML = members.map(m => `<li>${esc(m)}</li>`).join("");
  $("footerMembersList").textContent = members.length ? `Thành viên: ${members.join(" • ")}` : "";

  const practiceUrl = safeUrl(cfg.formPracticeEmbedUrl);
  $("practiceExtraFormArea").innerHTML = practiceUrl ? `
    <div class="embed-frame-box">
      <iframe src="${esc(practiceUrl)}" title="Biểu mẫu thực hành" loading="lazy"></iframe>
    </div>` : "";

  const rawGuideUrl = String(cfg.guideVideoUrl || "").trim();
  const guideArea = $("guideDynamicArea");
  if (guideArea) {
    if (!rawGuideUrl) {
      guideArea.innerHTML = `
        <div class="video-placeholder-box">
          <div class="video-placeholder-ico" aria-hidden="true">🎬</div>
          <h3>Video hướng dẫn sử dụng đang được chuẩn bị</h3>
          <p>Khu vực này để trống sẵn để nhóm đăng tải video HDSD cho giáo viên, phụ huynh và học sinh. Khi có video, chỉ cần điền đường dẫn file (ví dụ <code>video/hdsd.mp4</code>) hoặc link nhúng YouTube/Drive vào biến <code>guideVideoUrl</code> trong <strong>data.js</strong>.</p>
        </div>`;
    } else if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(rawGuideUrl)) {
      guideArea.innerHTML = `
        <div class="video-frame-box">
          <video controls preload="metadata" src="${esc(rawGuideUrl)}">Trình duyệt không hỗ trợ phát video.</video>
        </div>`;
    } else if (safeUrl(rawGuideUrl)) {
      guideArea.innerHTML = `
        <div class="video-frame-box">
          <iframe src="${esc(safeUrl(rawGuideUrl))}" title="Video hướng dẫn sử dụng" allowfullscreen loading="lazy"></iframe>
        </div>`;
    }
  }

  const qaUrl = safeUrl(cfg.formQaEmbedUrl);
  $("qaDynamicArea").innerHTML = qaUrl ? `
    <div class="embed-frame-box tall">
      <iframe src="${esc(qaUrl)}" title="Biểu mẫu hỏi đáp và góp ý" loading="lazy"></iframe>
    </div>
    <p class="embed-note"><a href="${esc(qaUrl)}" target="_blank" rel="noopener">Mở biểu mẫu trong tab mới</a> nếu khung bên trên hiển thị chưa tốt.</p>` : `
    <div class="empty-state">
      <div class="empty-ico" aria-hidden="true">💬</div>
      <h3>Mục hỏi đáp sắp mở</h3>
      <p>Nhóm đang chuẩn bị biểu mẫu để nhận câu hỏi và góp ý. Bạn có thể dán link Google Form hoặc Padlet vào biến <code>formQaEmbedUrl</code> trong <strong>data.js</strong>.</p>
    </div>`;
}

/* ---------------- Cỡ chữ & Chế độ nền tối tương phản cao ---------------- */
function applyFontStep(step) {
  step = Math.min(Math.max(step, 0), 4);
  const basePct = 93.75;
  document.documentElement.style.fontSize = (basePct + step * 12.5) + "%";
  document.documentElement.dataset.fontStep = step;
  writeStore(STORE_FONT, String(step));
  $("fontDownBtn").disabled = step === 0;
  $("fontUpBtn").disabled = step === 4;
}

function applyContrast(on) {
  document.body.classList.toggle("hc", on);
  const btn = $("contrastBtn");
  btn.setAttribute("aria-pressed", String(on));
  btn.setAttribute("aria-label", on ? "Tắt chế độ nền tối tương phản cao" : "Bật chế độ nền tối tương phản cao");
  writeStore(STORE_CONTRAST, on ? "1" : "0");
}

function initA11yTools() {
  const savedStep = parseInt(localStorage.getItem(STORE_FONT) || "0", 10) || 0;
  applyFontStep(savedStep);
  applyContrast(localStorage.getItem(STORE_CONTRAST) === "1");
  $("fontDownBtn").addEventListener("click", () => applyFontStep((parseInt(document.documentElement.dataset.fontStep, 10) || 0) - 1));
  $("fontUpBtn").addEventListener("click", () => applyFontStep((parseInt(document.documentElement.dataset.fontStep, 10) || 0) + 1));
  $("contrastBtn").addEventListener("click", () => applyContrast(!document.body.classList.contains("hc")));
}

/* =========================================================================
   PHẦN 5: ĐIỀU HƯỚNG HASH & ĐỊNH TUYẾN KHI QUÉT THẺ NFC VẬT LÝ
   ========================================================================= */
const TAB_TITLES = {
  home: "Trang chủ",
  lesson: "Giáo án & Sách xúc giác",
  practice: "Thực hành & Tiến độ NFC",
  guide: "Hướng dẫn sử dụng",
  qa: "Hỏi đáp & Góp ý"
};

function go(hash) {
  if (location.hash === "#" + hash) route();
  else location.hash = hash;
}

function findPageByCode(codeStr) {
  const clean = String(codeStr || "").trim().padStart(2, "0");
  const lessons = getLessons();
  for (let li = 0; li < lessons.length; li++) {
    const pages = lessons[li].pages || [];
    for (let pi = 0; pi < pages.length; pi++) {
      if (pages[pi].pageCode === clean) return { lessonIdx: li, pageIdx: pi, page: pages[pi] };
    }
  }
  return null;
}

function findChallengeById(idStr, questionNum, choiceLetter) {
  const up = String(idStr || "").trim().toUpperCase();
  const lessons = getLessons();
  for (let li = 0; li < lessons.length; li++) {
    const pages = lessons[li].pages || [];
    for (let pi = 0; pi < pages.length; pi++) {
      const ch = pages[pi].nfcChallenge;
      if (!ch) continue;
      if (up && (ch.A?.id === up || ch.B?.id === up)) {
        const choice = ch.A?.id === up ? "A" : "B";
        return { lessonIdx: li, pageIdx: pi, page: pages[pi], challenge: ch, choice };
      }
      if (questionNum && Number(ch.questionId) === Number(questionNum) && (choiceLetter === "A" || choiceLetter === "B")) {
        return { lessonIdx: li, pageIdx: pi, page: pages[pi], challenge: ch, choice: choiceLetter };
      }
    }
  }
  return null;
}

function showNfcBanner(codeLabel, titleText, actionFn) {
  const banner = $("nfcScanBanner");
  if (!banner) return;
  $("nfcScanCode").textContent = codeLabel;
  $("nfcScanTitle").textContent = titleText;
  pendingNfcAction = actionFn;
  banner.hidden = false;
}

function handleNfcParams(params, triggeredByUserClick = false) {
  const pageParam = params.get("page") || params.get("nfc");
  const idParam = params.get("id") || params.get("quiz");
  const qParam = params.get("question");
  const choiceParam = (params.get("choice") || "").toUpperCase();

  if (idParam || (qParam && (choiceParam === "A" || choiceParam === "B"))) {
    const found = findChallengeById(idParam, qParam, choiceParam);
    if (found) {
      renderLesson(found.lessonIdx, false);
      setPart("book", false);
      renderPage(found.pageIdx, 0, true);
      showTab("lesson");
      history.replaceState(null, "", `#lesson/${found.lessonIdx}/book`);
      const opt = found.challenge[found.choice];
      const runChallenge = () => triggerBookChallenge(found.choice, "NFC-URL");
      showNfcBanner(opt.nfcCode, `${found.page.label}: ${opt.label}`, runChallenge);
      if (triggeredByUserClick) {
        runChallenge();
      } else {
        // Ghi nhận kết quả ngay khi quét thẻ NFC vật lý & thử tự động phát
        runChallenge();
      }
      return true;
    }
  }

  if (pageParam !== null && pageParam !== "") {
    const numMatch = String(pageParam).match(/\d+/);
    const found = findPageByCode(numMatch ? numMatch[0] : pageParam);
    if (found) {
      renderLesson(found.lessonIdx, false);
      setPart("book", false);
      renderPage(found.pageIdx, 0, true);
      showTab("lesson");
      history.replaceState(null, "", `#lesson/${found.lessonIdx}/book`);
      const runVoice = () => playPageVoice();
      showNfcBanner(found.page.nfcCode || `NFC_${found.page.pageCode}`, `${found.page.label}: ${found.page.rightTitle}`, runVoice);
      runVoice();
      return true;
    }
  }
  return false;
}

function route() {
  if (firstRoute && location.search) {
    const params = new URLSearchParams(location.search);
    if (handleNfcParams(params, false)) {
      firstRoute = false;
      return;
    }
  }

  const parts = location.hash.replace(/^#/, "").split("/");
  let tab = parts[0] || "home";
  if (!TAB_TITLES[tab]) tab = "home";

  stopVoice();
  stopPracticeTimer(null);

  if (tab === "lesson") {
    const idx = parts[1] !== undefined ? clampIdx(parts[1]) : currentLessonIdx;
    const targetPart = parts[2] === "book" ? "book" : "theory";
    const pageFromHash = parts[3] !== undefined ? parseInt(parts[3], 10) : 0;
    renderLesson(idx, false);
    setPart(targetPart, false);
    if (targetPart === "book" && !isNaN(pageFromHash) && pageFromHash > 0) {
      const maxP = (getLessons()[idx]?.pages?.length || 1) - 1;
      renderPage(Math.min(pageFromHash, maxP), 0, true);
    }
  } else if (tab === "practice") {
    const idx = parts[1] !== undefined ? clampIdx(parts[1]) : currentLessonIdx;
    renderPractice(idx);
  } else if (tab === "home") {
    renderLessonList(filteredLessons());
  }
  showTab(tab);
}

function showTab(tab) {
  document.querySelectorAll(".tab-section").forEach(sec => {
    sec.classList.toggle("active", sec.id === "sec-" + tab);
  });
  document.querySelectorAll(".nav-btn").forEach(btn => {
    const active = btn.dataset.tab === tab;
    btn.classList.toggle("active", active);
    if (active) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });

  const siteName = (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.siteTitle) || "Cẩm Nang Đi Đường An Toàn";
  document.title = tab === "home" ? `${siteName} - Lớp 4–5` : `${TAB_TITLES[tab]} • ${siteName}`;

  window.scrollTo({ top: 0, behavior: "auto" });

  if (!firstRoute) {
    const headingId = { lesson: "currentLessonHeading", practice: "practiceHeading", guide: "guideHeading", qa: "qaHeading" }[tab];
    const target = headingId ? $(headingId) : $("main");
    if (target) target.focus({ preventScroll: true });
  }
  firstRoute = false;
}

/* =========================================================================
   PHẦN 6: TRANG CHỦ & TÌM KIẾM
   ========================================================================= */
function lessonMatches(l, kw) {
  if (normalize(l.grade).includes(kw)) return true;
  if (normalize(l.title).includes(kw)) return true;
  if (normalize(l.shortTitle).includes(kw)) return true;
  if (normalize(l.activities).includes(kw)) return true;
  if (normalize(`phan ${l.number}`).includes(kw) || normalize(`bai ${l.number}`).includes(kw)) return true;
  if (normalize(l.materials).includes(kw)) return true;
  if (Array.isArray(l.pages) && l.pages.some(p =>
    normalize([p.rightTitle, p.script, p.nfcVoiceScript, p.nfcCode].join(" ")).includes(kw)
  )) return true;
  if (Array.isArray(l.theory) && l.theory.some(sec => {
    if (normalize(sec.heading).includes(kw)) return true;
    if (sec.content && normalize(sec.content).includes(kw)) return true;
    if (Array.isArray(sec.items) && sec.items.some(it => normalize(it).includes(kw))) return true;
    if (Array.isArray(sec.signGallery) && sec.signGallery.some(sg => normalize(sg.name + " " + sg.meaning).includes(kw))) return true;
    if (Array.isArray(sec.stages) && sec.stages.some(st =>
      normalize(st.heading).includes(kw) || (Array.isArray(st.items) && st.items.some(it => normalize(it).includes(kw)))
    )) return true;
    return false;
  })) return true;
  return false;
}

function filteredLessons() {
  const kw = normalize($("keywordSearchInput").value.trim());
  const lessons = getLessons();
  if (!kw) return lessons;
  return lessons.filter(l => lessonMatches(l, kw));
}

function renderLessonList(list) {
  const el = $("grade1LessonList");
  $("lessonCountText").textContent = `${list.length} học phần`;

  if (getLessons().length === 0) {
    el.innerHTML = `<div class="empty-state"><h3>Chưa có bài học</h3><p>Không đọc được file data.js. Kiểm tra lại file này trên GitHub nhé.</p></div>`;
    return;
  }
  if (list.length === 0) {
    el.innerHTML = `
      <div class="empty-state wide">
        <div class="empty-ico" aria-hidden="true">🔎</div>
        <h3>Không tìm thấy nội dung phù hợp</h3>
        <p>Thử từ khóa khác như "vỉa hè", "gạch dẫn hướng", "P.112", "W.209", "R.305" hoặc "đèn tín hiệu".</p>
        <button type="button" class="btn-outline" id="emptyClearBtn">Xem tất cả 3 học phần</button>
      </div>`;
    $("emptyClearBtn").addEventListener("click", clearSearch);
    return;
  }

  el.innerHTML = list.map(lesson => {
    const { done, total } = lessonProgress(lesson);
    const pct = total ? Math.round(done / total * 100) : 0;
    const status = done === 0 ? "Chưa bắt đầu" : (done === total ? "Đã hoàn thành" : `Đã đạt ${done}/${total} tiêu chí`);
    const pageCount = Array.isArray(lesson.pages) ? lesson.pages.length : 0;
    const dur = lesson.duration ? ` • ${esc(lesson.duration)}` : "";
    return `
      <a class="lesson-card" href="#lesson/${lesson.id}">
        <span class="lesson-num-circle" aria-hidden="true">${esc(lesson.number)}</span>
        <span class="lesson-card-body">
          <span class="lesson-card-title">${esc(lesson.title)}</span>
          <span class="lesson-card-sub">${esc(lesson.activities)}</span>
          <span class="lesson-card-meta">${pageCount} trang xúc giác (Braille + NFC)${dur}</span>
          <span class="mini-progress" aria-hidden="true"><span style="width:${pct}%"></span></span>
          <span class="lesson-card-status">${status}</span>
        </span>
        <span class="lesson-card-cta" aria-hidden="true">${done > 0 && done < total ? "Học tiếp" : "Mở học phần"} →</span>
      </a>`;
  }).join("");
}

function onSearchInput() {
  $("clearSearchBtn").classList.toggle("visible", $("keywordSearchInput").value.trim().length > 0);
  renderLessonList(filteredLessons());
}

function clearSearch() {
  $("keywordSearchInput").value = "";
  $("clearSearchBtn").classList.remove("visible");
  renderLessonList(getLessons());
  $("keywordSearchInput").focus();
}

/* =========================================================================
   PHẦN 7: GIÁO ÁN, BẢNG 12 BIỂN BÁO, BẢNG BOM & SÁCH XÚC GIÁC (FLIPBOOK)
   ========================================================================= */
function renderPills(containerId, activeIdx, hashPrefix) {
  $(containerId).innerHTML = getLessons().map(l => `
    <button type="button" class="pill ${l.id === activeIdx ? "active" : ""}" data-id="${l.id}"
            ${l.id === activeIdx ? 'aria-current="true"' : ""}>
      <span class="pill-num">${esc(l.number)}</span>
      <span class="pill-text">${esc(l.shortTitle || ("Phần " + l.number))}</span>
    </button>`).join("");

  $(containerId).querySelectorAll(".pill").forEach(btn => {
    btn.addEventListener("click", () => {
      const suffix = hashPrefix === "lesson" && currentPart === "book" ? "/book" : "";
      go(`${hashPrefix}/${btn.dataset.id}${suffix}`);
    });
  });

  const active = $(containerId).querySelector(".pill.active");
  if (active) {
    const wrap = $(containerId);
    wrap.scrollLeft = active.offsetLeft - (wrap.clientWidth - active.clientWidth) / 2;
  }
}

function renderTheorySection(sec) {
  let inner = "";
  if (Array.isArray(sec.items) && sec.items.length) {
    inner += `<ul class="theory-list">${sec.items.map(it => `<li>${esc(it)}</li>`).join("")}</ul>`;
  }
  if (Array.isArray(sec.signGallery) && sec.signGallery.length) {
    inner += `<div class="sign-gallery-grid">${sec.signGallery.map(sg => `
      <div class="sign-ref-card">
        <div class="sign-ref-svg">${TACTILE_ART.standaloneSignSvg(sg.signKey, sg.name)}</div>
        <div>
          <span class="sign-ref-group">${esc(sg.group)}</span>
          <div class="sign-ref-title">${esc(sg.name)}</div>
          <div class="sign-ref-meta">${esc(sg.meaning)}</div>
          <div class="sign-ref-tip"><strong>Xúc giác:</strong> ${esc(sg.tactileTip)}</div>
        </div>
      </div>
    `).join("")}</div>`;
  }
  if (sec.table && Array.isArray(sec.table.headers) && Array.isArray(sec.table.rows)) {
    inner += `
      <div class="table-scroll-wrap">
        <table class="data-table">
          <thead><tr>${sec.table.headers.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead>
          <tbody>
            ${sec.table.rows.map(r => `<tr>${r.map((cell, ci) => `<td>${ci === 0 ? `<strong>${esc(cell)}</strong>` : esc(cell)}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </div>`;
  }
  if (Array.isArray(sec.stages) && sec.stages.length) {
    inner += `<div class="stage-list">${sec.stages.map(st => `
      <div class="stage-card">
        <div class="stage-head">
          <strong>${esc(st.heading)}</strong>
          ${st.time ? `<span class="stage-time">${esc(st.time)}</span>` : ""}
        </div>
        ${Array.isArray(st.items) && st.items.length
          ? `<ul class="theory-list">${st.items.map(it => `<li>${esc(it)}</li>`).join("")}</ul>`
          : ""}
      </div>`).join("")}</div>`;
  }
  if (sec.content) {
    inner += isPlaceholder(sec.content)
      ? `<p class="muted-note">Nội dung đang được cập nhật.</p>`
      : `<p>${esc(sec.content)}</p>`;
  }
  return `<article class="theory-block-card"><h4>${esc(sec.heading)}</h4>${inner}</article>`;
}

function renderLesson(idx, renderArtNow = true) {
  const lessons = getLessons();
  if (!lessons.length) return;
  currentLessonIdx = idx;
  currentPage = 0;
  const lesson = lessons[idx];

  renderPills("lessonPills", idx, "lesson");

  $("currentLessonTag").textContent = `${lesson.grade} • Phần ${lesson.number}`;
  $("currentLessonHeading").textContent = lesson.title;
  $("currentLessonActivityTag").textContent = `Trọng tâm: ${lesson.activities}`;
  $("bookTitleDisplay").textContent = `Sách xúc giác 3D & Âm thanh NFC (${lesson.pages.length} trang)`;

  const pdf = safeUrl(lesson.drivePdfUrl);
  $("theoryDriveBtnArea").innerHTML = pdf
    ? `<a href="${esc(pdf)}" target="_blank" rel="noopener" class="btn-outline">📥 Tải giáo án PDF</a>`
    : "";

  const metaCards = [];
  if (lesson.audience) metaCards.push(`<div class="meta-card"><span class="meta-label">Đối tượng thụ hưởng</span>${esc(lesson.audience)}</div>`);
  if (lesson.duration) metaCards.push(`<div class="meta-card"><span class="meta-label">Thời lượng</span>${esc(lesson.duration)}</div>`);
  if (lesson.materials) metaCards.push(`<div class="meta-card wide"><span class="meta-label">Học liệu xúc giác &amp; NFC chuẩn bị</span>${esc(lesson.materials)}</div>`);
  $("theoryMetaArea").innerHTML = metaCards.join("");
  $("theoryMetaArea").hidden = metaCards.length === 0;

  $("theoryContentArea").innerHTML = (lesson.theory || []).map(renderTheorySection).join("");

  renderPage(0, 0, renderArtNow);
}

function setPart(part, updateHash = true) {
  currentPart = part === "book" ? "book" : "theory";
  const isBook = currentPart === "book";

  $("segTheory").setAttribute("aria-selected", String(!isBook));
  $("segBook").setAttribute("aria-selected", String(isBook));
  $("segTheory").setAttribute("tabindex", !isBook ? "0" : "-1");
  $("segBook").setAttribute("tabindex", isBook ? "0" : "-1");
  $("segTheory").classList.toggle("active", !isBook);
  $("segBook").classList.toggle("active", isBook);
  $("theoryBlock").hidden = isBook;
  $("flipbookBlock").hidden = !isBook;

  if (!isBook) {
    stopVoice();
  } else {
    const lesson = getLessons()[currentLessonIdx];
    if (lesson && lesson.pages && lesson.pages[currentPage]) {
      renderBookArt(lesson, lesson.pages[currentPage], currentPage);
    }
  }

  if (updateHash) {
    history.replaceState(null, "", `#lesson/${currentLessonIdx}${isBook ? "/book" : ""}`);
  }
}

function updateLightSimButtons() {
  document.querySelectorAll(".light-sim-btn").forEach((btn) => {
    const m = btn.dataset.light;
    btn.classList.remove("active-red", "active-green", "active-blink");
    if (m === pedLightMode) {
      btn.classList.add(m === "red" ? "active-red" : (m === "green" ? "active-green" : "active-blink"));
    }
  });
}

function renderBookChallengeState(p) {
  const wrap = $("bookChallengeWrap");
  const fb = $("bookChallengeFeedback");
  if (!wrap) return;
  const ch = p.nfcChallenge;
  if (!ch) {
    wrap.hidden = true;
    return;
  }
  wrap.hidden = false;
  $("nfcPadAText").textContent = ch.A.label;
  $("nfcPadBText").textContent = ch.B.label;

  const chosen = bookChallengeAnswers[ch.questionId];
  $("nfcPadABtn").classList.remove("is-correct", "is-wrong");
  $("nfcPadBBtn").classList.remove("is-correct", "is-wrong");

  if (!chosen) {
    fb.hidden = true;
    fb.textContent = "";
    return;
  }
  const isOk = chosen === ch.correct;
  const btn = chosen === "A" ? $("nfcPadABtn") : $("nfcPadBBtn");
  btn.classList.add(isOk ? "is-correct" : "is-wrong");
  fb.hidden = false;
  fb.className = "book-nfc-feedback " + (isOk ? "ok" : "err");
  fb.textContent = `${isOk ? "✓" : "✗"} [${ch[chosen].nfcCode}] ${ch[chosen].voice}`;
}

function renderPage(idx, direction = 0, renderArtNow = true) {
  const lesson = getLessons()[currentLessonIdx];
  const pages = lesson.pages || [];
  if (!pages.length) return;
  const total = pages.length;
  const p = pages[idx];
  currentPage = idx;

  if (renderArtNow && currentPart === "book") {
    renderBookArt(lesson, p, idx);
  } else if (!renderArtNow) {
    $("bookArt").innerHTML = "";
  }

  const scriptText = stripTag(p.script);
  $("pageTag").textContent = p.label || `Trang ${idx + 1} / ${total}`;
  const nfcBadge = $("pageNfcBadge");
  if (p.nfcCode) {
    nfcBadge.hidden = false;
    nfcBadge.textContent = `📡 ${p.nfcCode}`;
  } else {
    nfcBadge.hidden = true;
  }

  $("pageTitle").textContent = p.rightTitle;
  $("pageScript").textContent = scriptText || "Nội dung trang này đang được cập nhật.";
  $("pageScript").classList.toggle("muted-note", !scriptText);

  // Thanh trượt đèn đi bộ Trang 7
  const lightWrap = $("lightSimWrap");
  if (lightWrap) {
    lightWrap.hidden = !p.interactiveLight;
    if (p.interactiveLight) updateLightSimButtons();
  }

  // Thử thách NFC A / B trên Trang 4, 6, 10
  renderBookChallengeState(p);

  // Lời thoại phòng thu NFC
  const hasNfcVoice = Boolean(p.nfcVoiceScript);
  $("nfcScriptToggleBtn").hidden = !hasNfcVoice;
  $("nfcScriptPanel").hidden = true;
  $("nfcScriptToggleBtn").setAttribute("aria-expanded", "false");
  $("nfcScriptToggleBtn").textContent = "🎙️ Lời thoại thu âm NFC";
  $("pageNfcSfx").textContent = p.nfcSfx || "Âm báo nhẹ";
  $("pageNfcVoice").textContent = p.nfcVoiceScript ? `“${p.nfcVoiceScript}”` : "";

  // Chữ nổi Braille
  const brailleText = String(p.braille || "").trim();
  $("brailleToggleBtn").hidden = !brailleText;
  $("pageBraille").textContent = brailleText;
  $("braillePanel").hidden = true;
  $("brailleToggleBtn").setAttribute("aria-expanded", "false");
  $("brailleToggleBtn").textContent = "⠃ Hiện chữ Braille";
  $("copyBrailleBtn").textContent = "📋 Chép mã Braille trang này";

  const card = $("bookCard");
  card.classList.remove("swap-next", "swap-prev");
  if (direction !== 0) {
    void card.offsetWidth;
    card.classList.add(direction > 0 ? "swap-next" : "swap-prev");
  }

  $("prevBtn").disabled = idx === 0;
  $("nextBtn").disabled = idx === total - 1;

  $("dotsContainer").innerHTML = pages.map((pg, i) => `
    <button type="button" class="dot ${i === idx ? "active" : ""}" data-idx="${i}"
            aria-label="${esc(pg.label || ("Trang " + (i + 1)))}" ${i === idx ? 'aria-current="true"' : ""}></button>`).join("");
  $("dotsContainer").querySelectorAll(".dot").forEach(d =>
    d.addEventListener("click", () => goToPage(parseInt(d.dataset.idx, 10))));

  setAudioStatus("");
  updatePlayButton();
}

function goToPage(target, autoPlay = false) {
  const total = getLessons()[currentLessonIdx].pages.length;
  if (target < 0 || target >= total || target === currentPage) return;
  const dir = target > currentPage ? 1 : -1;
  stopVoice();
  renderPage(target, dir, true);
  if (autoPlay) playPageVoice();
}

function changePage(delta) { goToPage(currentPage + delta); }

/* =========================================================================
   PHẦN 8: SAO CHÉP & IN BẢN BRAILLE (TRỌN BỘ 12 TRANG HOẶC RIÊNG HỌC PHẦN)
   ========================================================================= */
function copyCurrentBraille() {
  const text = $("pageBraille").textContent || "";
  if (!text) return;
  const done = () => {
    $("copyBrailleBtn").textContent = "✓ Đã chép mã Braille";
    setTimeout(() => { $("copyBrailleBtn").textContent = "📋 Chép mã Braille trang này"; }, 1800);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else {
    fallbackCopy(text, done);
  }
}

function fallbackCopy(text, cb) {
  const ta = document.createElement("textarea");
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); cb(); } catch (e) {}
  document.body.removeChild(ta);
}

function printBrailleBook(allLessons = true) {
  const lessons = allLessons ? getLessons() : [getLessons()[currentLessonIdx]];
  const win = window.open("", "_blank");
  if (!win) {
    alert("Trình duyệt đang chặn cửa sổ bật lên. Bạn hãy cho phép pop-up rồi bấm lại nhé.");
    return;
  }
  const titleText = allLessons
    ? "Cẩm Nang Đi Đường An Toàn – Trọn bộ 12 trang Braille (Lớp 4–5)"
    : `Bản in Braille – ${lessons[0].title}`;

  const sectionsHtml = lessons.map(lesson => `
    <h2 class="part-h">${esc(lesson.title)}</h2>
    ${(lesson.pages || []).map(pg => `
      <section class="pg">
        <div class="lbl">${esc(pg.label || "")} ${pg.nfcCode ? `• ${esc(pg.nfcCode)}` : ""}</div>
        <h3>${esc(pg.rightTitle)}</h3>
        <p class="plain">${esc(pg.script)}</p>
        <p class="brl">${esc(pg.braille || "")}</p>
      </section>
    `).join("")}
  `).join("");

  win.document.write(`<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8" />
    <title>${esc(titleText)}</title>
    <style>
      body { font-family: 'Be Vietnam Pro', Arial, sans-serif; color: #000; padding: 20px; max-width: 840px; margin: 0 auto; }
      h1 { font-size: 21px; margin-bottom: 4px; color: #0F2942; }
      .part-h { font-size: 17px; margin: 20px 0 10px; padding-bottom: 4px; border-bottom: 2px solid #1E5F94; color: #1E5F94; }
      .sub { font-size: 13px; color: #444; margin-bottom: 18px; }
      .pg { border: 1.5px solid #94A3B8; border-radius: 10px; padding: 14px 16px; margin-bottom: 14px; page-break-inside: avoid; }
      .lbl { font-size: 12px; font-weight: bold; text-transform: uppercase; color: #1E5F94; }
      h3 { font-size: 16px; margin: 4px 0 6px; }
      .plain { font-size: 14px; white-space: pre-line; margin: 0 0 10px; line-height: 1.5; }
      .brl { font-size: 23px; line-height: 1.85; letter-spacing: 0.06em; white-space: pre-line; background: #F1F5F9; padding: 10px 12px; border-radius: 6px; margin: 0; }
      @media print { .no-print { display: none; } .pg { border-color: #000; } .brl { background: none; border: 1px dashed #666; } }
    </style></head><body>
    <button class="no-print" onclick="window.print()" style="margin-bottom:14px;padding:8px 16px;font-weight:bold;cursor:pointer;">🖨️ In / Lưu PDF (${allLessons ? "12 trang" : "Học phần này"})</button>
    <h1>${esc(titleText)}</h1>
    <p class="sub">Chữ in khổ lớn kèm mã Unicode Braille tiếng Việt chuẩn 6 chấm (Thông tư 15/2019/TT-BGDĐT, Luật TTATGTĐB 36/2024/QH15 &amp; QCVN 41:2024/BGTVT).</p>
    ${sectionsHtml}
  </body></html>`);
  win.document.close();
}

/* =========================================================================
   PHẦN 9: ÂM THANH MP3, MÔ PHỎNG HIỆU ỨNG HIỆN TRƯỜNG (SFX) & ĐỌC LỜI THOẠI NFC
   ========================================================================= */
function updatePlayButton() {
  const pg = getLessons()[currentLessonIdx]?.pages?.[currentPage];
  const shortLbl = pg?.label ? pg.label.split("/")[0].trim().toLowerCase() : `trang ${currentPage + 1}`;
  $("playIcon").textContent = isPlaying ? "⏸" : "▶";
  const label = isPlaying ? `Dừng ${shortLbl}` : `Nghe ${shortLbl}`;
  $("playBtnText").textContent = label;
  $("playBtn").setAttribute("aria-label", label);
  $("playBtn").classList.toggle("playing", isPlaying);
}

function stopVoice() {
  playToken++;
  isPlaying = false;
  audioEl.onended = null;
  audioEl.onerror = null;
  try { audioEl.pause(); audioEl.currentTime = 0; } catch (e) {}
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  if (synthTimer) { clearTimeout(synthTimer); synthTimer = null; }
  setAudioStatus("");
  updatePlayButton();
}

function onVoiceComplete(token, allowAutoFlip = true) {
  if (token !== playToken) return;
  isPlaying = false;
  setAudioStatus("");
  updatePlayButton();
  const total = getLessons()[currentLessonIdx].pages.length;
  if (allowAutoFlip && $("autoFlipCheck").checked && currentPage < total - 1) {
    setTimeout(() => {
      if (token !== playToken) return;
      goToPage(currentPage + 1, true);
    }, 550);
  }
}

/* Mô phỏng SFX hiện trường 1.0–1.5s bằng Web Audio API theo đúng Phần III Giáo án */
function playSynthesizedSfx(sfxType, cb) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) { cb(); return; }
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    let durationMs = 950;

    const tone = (freq, tStart, dur, type = "sine", vol = 0.14, freqEnd = null) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + tStart);
      if (freqEnd !== null) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), now + tStart + dur);
      gain.gain.setValueAtTime(0.001, now + tStart);
      gain.gain.exponentialRampToValueAtTime(vol, now + tStart + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, now + tStart + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + tStart);
      osc.stop(now + tStart + dur + 0.02);
    };

    if (sfxType === "cane" || sfxType === "cane_hit") {
      // Tiếng đầu gậy gõ gạch đều nhịp (hoặc chạm vật cản cứng)
      [0, 0.24, 0.48, 0.72].forEach((t, i) => {
        const isHit = sfxType === "cane_hit" && i === 3;
        tone(isHit ? 240 : 920, t, isHit ? 0.18 : 0.07, isHit ? "square" : "triangle", isHit ? 0.2 : 0.15, isHit ? 120 : 620);
      });
      durationMs = 960;
    } else if (sfxType === "horn_brake") {
      // Tiếng còi xe gấp + phanh rít cảnh báo nguy hiểm (Phương án A sai)
      tone(440, 0, 0.26, "sawtooth", 0.16);
      tone(554, 0, 0.26, "sawtooth", 0.14);
      tone(440, 0.32, 0.38, "sawtooth", 0.18);
      tone(554, 0.32, 0.38, "sawtooth", 0.16);
      tone(1350, 0.45, 0.45, "triangle", 0.1, 680);
      durationMs = 980;
    } else if (sfxType === "wrong") {
      tone(260, 0, 0.24, "sawtooth", 0.14);
      tone(195, 0.28, 0.34, "sawtooth", 0.15);
      durationMs = 700;
    } else if (sfxType === "success" || sfxType === "fanfare") {
      const notes = sfxType === "fanfare" ? [523.25, 659.25, 783.99, 1046.5] : [587.33, 880];
      notes.forEach((f, i) => tone(f, i * 0.16, 0.24, "sine", 0.16));
      durationMs = notes.length * 165 + 220;
    } else if (sfxType === "steps") {
      [0, 0.26, 0.52, 0.78].forEach((t, i) => tone(i % 2 === 0 ? 190 : 220, t, 0.09, "sine", 0.16, 110));
      durationMs = 960;
    } else if (sfxType === "traffic" || sfxType === "pass_then_stop") {
      // Tiếng động cơ xe chạy ngang qua
      tone(130, 0, 0.65, "sawtooth", 0.09, 210);
      tone(210, 0.45, 0.45, "triangle", 0.08, 95);
      if (sfxType === "pass_then_stop") {
        tone(200, 0.95, 0.08, "sine", 0.15, 120);
        tone(220, 1.18, 0.08, "sine", 0.15, 120);
        durationMs = 1350;
      } else {
        durationMs = 950;
      }
    } else {
      // Âm báo khởi động nhẹ nhàng (chime)
      [523.25, 659.25, 783.99].forEach((f, i) => tone(f, i * 0.16, 0.24, "sine", 0.14));
      durationMs = 760;
    }

    synthTimer = setTimeout(() => {
      try { ctx.close(); } catch (e) {}
      cb();
    }, durationMs);
  } catch (e) {
    cb();
  }
}

function speakVietnameseText(text, sfxType, fallbackNotes, token, statusPrefix, allowAutoFlip = true) {
  setAudioStatus(`${statusPrefix} (SFX + Giọng đọc chuẩn kịch bản NFC)...`);
  playSynthesizedSfx(sfxType, () => {
    if (token !== playToken) return;
    if (!("speechSynthesis" in window) || !text) {
      playBeep(fallbackNotes || [523.25, 659.25], token, allowAutoFlip);
      return;
    }
    const cleanText = text.replace(/[■▲•|]/g, " ").replace(/\s+/g, " ").trim();
    const u = new SpeechSynthesisUtterance(cleanText);
    u.lang = "vi-VN";
    u.rate = currentRate;
    const viVoice = window.speechSynthesis.getVoices().find(v => /^vi/i.test(v.lang));
    if (viVoice) u.voice = viVoice;
    u.onend = () => onVoiceComplete(token, allowAutoFlip);
    u.onerror = () => {
      if (token !== playToken) return;
      onVoiceComplete(token, allowAutoFlip);
    };
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  });
}

function playBeep(notes, token, allowAutoFlip = true) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const step = 0.36 / currentRate;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * step;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.16, t0 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + step);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + step);
    });
    synthTimer = setTimeout(() => {
      try { ctx.close(); } catch (e) {}
      onVoiceComplete(token, allowAutoFlip);
    }, notes.length * step * 1000 + 350);
  } catch (e) {
    onVoiceComplete(token, allowAutoFlip);
  }
}

function playAudioFileOrFallback(url, voiceText, sfxType, notes, codeName, allowAutoFlip = true) {
  const token = ++playToken;
  isPlaying = true;
  updatePlayButton();

  const fallback = () => {
    if (token !== playToken) return;
    audioEl.onerror = null;
    speakVietnameseText(voiceText, sfxType, notes, token, `Đang phát ${codeName}`, allowAutoFlip);
  };

  if (!url) {
    fallback();
    return;
  }

  setAudioStatus(`Đang mở tệp âm thanh ${codeName}...`);
  audioEl.src = url;
  audioEl.playbackRate = currentRate;
  audioEl.onended = () => onVoiceComplete(token, allowAutoFlip);
  audioEl.onerror = fallback;
  const p = audioEl.play();
  if (p && p.catch) p.catch(fallback);
}

function playPageVoice() {
  const page = getLessons()[currentLessonIdx].pages[currentPage];
  const url = page.audioUrl ? page.audioUrl.trim() : "";
  const voiceText = page.nfcVoiceScript || [page.rightTitle, stripTag(page.script)].filter(Boolean).join(". ");
  playAudioFileOrFallback(url, voiceText, page.nfcSfxType || "chime", page.testNotes, page.nfcCode || page.label, true);
}

function togglePageVoice() {
  if (isPlaying) stopVoice();
  else playPageVoice();
}

function setPlaybackRate(rate) {
  currentRate = rate;
  document.querySelectorAll(".speed-btn").forEach(b => {
    const on = parseFloat(b.dataset.rate) === rate;
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", String(on));
  });
  if (isPlaying) { stopVoice(); playPageVoice(); }
}

/* =========================================================================
   PHẦN 10: XỬ LÝ CHẠM THẺ NFC THỬ THÁCH A/B & NHẬT KÝ TIẾN ĐỘ (DASHBOARD)
   ========================================================================= */
function recordNfcAttempt(questionId, partNum, promptText, choiceLetter, isCorrect, source = "Web-NFC") {
  const prevRetries = nfcLogs.filter(x => Number(x.questionId) === Number(questionId)).length;
  const entry = {
    timestamp: new Date().toISOString(),
    deviceId: getDeviceId(),
    part: partNum,
    questionId,
    prompt: promptText,
    choice: choiceLetter,
    status: isCorrect ? "correct" : "wrong",
    retries: prevRetries,
    source
  };
  nfcLogs.unshift(entry);
  if (nfcLogs.length > 60) nfcLogs = nfcLogs.slice(0, 60);
  writeStore(STORE_NFC_LOGS, nfcLogs);
  renderNfcLogTable();

  // Đồng bộ tự động lên Webhook Google Sheets / Firestore nếu được cấu hình trong data.js
  const hook = typeof SITE_CONFIG !== "undefined" ? safeUrl(SITE_CONFIG.nfcWebhookUrl) : "";
  if (hook && typeof fetch === "function") {
    fetch(hook, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry)
    }).catch(() => {});
  }
}

function triggerBookChallenge(choice, source = "Sách nói") {
  const page = getLessons()[currentLessonIdx]?.pages?.[currentPage];
  if (!page || !page.nfcChallenge) return;
  const ch = page.nfcChallenge;
  const item = ch[choice];
  if (!item) return;

  stopVoice();
  bookChallengeAnswers[ch.questionId] = choice;
  renderBookChallengeState(page);

  const isOk = choice === ch.correct;
  recordNfcAttempt(ch.questionId, ch.part, ch.prompt, choice, isOk, source);

  playAudioFileOrFallback(item.audioUrl, item.voice, item.sfxType, isOk ? [587.33, 880] : [260, 195], item.nfcCode, false);
}

function renderNfcLogTable() {
  const area = $("nfcLogTableArea");
  if (!area) return;
  if (!nfcLogs.length) {
    area.innerHTML = `<p class="muted-note">Chưa có lượt chạm thẻ thử thách NFC nào. Học sinh có thể chạm ô Vuông (A) / Tam giác (B) ở Trang 4, Trang 6, Trang 10 hoặc làm bài bên trên để hệ thống ghi nhận tự động.</p>`;
    return;
  }
  const correctTotal = nfcLogs.filter(x => x.status === "correct").length;
  area.innerHTML = `
    <p style="font-size:0.85rem;font-weight:700;margin-bottom:6px;color:var(--primary-ink);">
      Mã học sinh/thiết bị: <code>${esc(getDeviceId())}</code> • Tổng số lượt phản hồi: ${nfcLogs.length} (${correctTotal} lượt chính xác)
    </p>
    <div class="table-scroll-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>Thời gian</th>
            <th>Vị trí tình huống</th>
            <th>Thẻ đã chọn</th>
            <th>Kết quả</th>
            <th>Lần chọn lại</th>
          </tr>
        </thead>
        <tbody>
          ${nfcLogs.slice(0, 15).map(row => {
            const d = new Date(row.timestamp);
            const timeStr = isNaN(d.getTime()) ? row.timestamp : d.toLocaleString("vi-VN");
            const ok = row.status === "correct";
            return `
              <tr>
                <td>${esc(timeStr)}</td>
                <td>Trang ${esc(row.questionId)} (Phần ${esc(row.part)})</td>
                <td><strong>${row.choice === "A" ? "■ Ô Vuông (A)" : "▲ Tam giác (B)"}</strong></td>
                <td><span class="${ok ? "status-pill-ok" : "status-pill-err"}">${ok ? "✓ Chính xác" : "✗ Cần chọn lại"}</span></td>
                <td>${esc(row.retries)}</td>
              </tr>`;
          }).join("")}
        </tbody>
      </table>
    </div>`;
}

function exportNfcLogsCsv() {
  if (!nfcLogs.length) {
    alert("Chưa có dữ liệu nhật ký NFC để xuất file CSV.");
    return;
  }
  const header = ["Timestamp", "DeviceID", "Part", "PageQuestion", "Choice", "Status", "Retries", "Source"];
  const lines = [header.join(",")].concat(
    nfcLogs.map(r => [
      r.timestamp, r.deviceId, r.part, r.questionId, r.choice, r.status, r.retries, `"${String(r.source || "").replace(/"/g, '""')}"`
    ].join(","))
  );
  const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `nhat-ky-nfc-atgt-${getDeviceId()}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function clearNfcLogs() {
  if (!nfcLogs.length) return;
  if (!window.confirm("Xóa toàn bộ nhật ký phản hồi thẻ NFC trên thiết bị này?")) return;
  nfcLogs = [];
  writeStore(STORE_NFC_LOGS, nfcLogs);
  renderNfcLogTable();
}

/* =========================================================================
   PHẦN 11: THỰC HÀNH, BẢNG KIỂM & THỬ THÁCH PHÂN NHÁNH A / B
   ========================================================================= */
function renderPractice(idx) {
  const lessons = getLessons();
  if (!lessons.length) return;
  currentLessonIdx = idx;
  const lesson = lessons[idx];

  renderPills("practicePills", idx, "practice");

  $("practiceActivityBox").innerHTML = `
    <h3>Hoạt động thực hành: ${esc(lesson.title)}</h3>
    ${isPlaceholder(lesson.practiceActivity)
      ? `<p class="muted-note">Nội dung hoạt động đang được cập nhật.</p>`
      : `<p>${esc(lesson.practiceActivity)}</p>`}`;

  const rows = $("practiceChecklistRows");
  rows.innerHTML = lesson.checklist.map((text, i) => {
    const key = checkKey(lesson, i);
    const checked = !!checklistDoneMap[key];
    return `
      <label class="check-row-item ${checked ? "checked" : ""}">
        <input type="checkbox" data-key="${esc(key)}" ${checked ? "checked" : ""} />
        <span class="check-square" aria-hidden="true">${checked ? "✓" : ""}</span>
        <span class="check-row-text">${esc(text)}</span>
      </label>`;
  }).join("");

  updateChecklistProgress(lesson);
  stopPracticeTimer(30);
  renderPracticeQuiz(lesson);
  renderNfcLogTable();

  const isLast = idx >= lessons.length - 1;
  $("nextLessonBtn").textContent = isLast ? "Về Trang chủ →" : `Sang Học phần ${idx + 2} (Giáo án & Sách) →`;
}

function updateChecklistProgress(lesson) {
  const { done, total } = lessonProgress(lesson);
  $("checklistProgressBadge").textContent = `${done}/${total} tiêu chí`;
  $("progressFill").style.width = (total ? done / total * 100 : 0) + "%";
  $("doneMsg").hidden = !(total > 0 && done === total);
}

function onChecklistChange(e) {
  const input = e.target.closest("input[type=checkbox][data-key]");
  if (!input) return;
  checklistDoneMap[input.dataset.key] = input.checked;
  writeStore(STORE_CHECKS, checklistDoneMap);
  const row = input.closest(".check-row-item");
  row.classList.toggle("checked", input.checked);
  row.querySelector(".check-square").textContent = input.checked ? "✓" : "";
  updateChecklistProgress(getLessons()[currentLessonIdx]);
}

function resetChecklist() {
  const lesson = getLessons()[currentLessonIdx];
  if (!window.confirm("Xóa các dấu tích của học phần này để đánh giá lại từ đầu?")) return;
  lesson.checklist.forEach((_, i) => { delete checklistDoneMap[checkKey(lesson, i)]; });
  writeStore(STORE_CHECKS, checklistDoneMap);
  renderPractice(currentLessonIdx);
}

const LESSON_QUIZZES = {
  0: [
    {
      nfcQ: 4,
      part: 1,
      q: "Tình huống 1 (Trang 4 – Thẻ NFC 04A / 04B): Khi phát hiện xe máy đậu chắn ngang vỉa hè, em chọn phương án xử lý nào?",
      opts: [
        "■ Ô Vuông (A): Bước xuống lòng đường đi vòng qua xe",
        "▲ Ô Tam giác (B): Dừng lại, dò lối vòng phía trong vỉa hè hoặc đề nghị hỗ trợ"
      ],
      ans: 1,
      wrongSfx: "horn_brake",
      wrongVoice: "Chưa chính xác. Bước đột ngột xuống lòng đường dễ gây va chạm với phương tiện di chuyển từ phía sau. Vui lòng chọn lại phương án B.",
      tip: "Chính xác (NFC_04B): Khi gặp vật cản, luôn ưu tiên di chuyển phía trong phạm vi vỉa hè hoặc nhờ người hỗ trợ dẫn vòng an toàn."
    },
    {
      q: "Câu hỏi củng cố: Trên lề đường có gạch dẫn hướng màu vàng, gạch chấm tròn nổi (lưới 3×3) báo hiệu điều gì?",
      opts: [
        "■ Ô Vuông (A): Đường thẳng an toàn, đi nhanh hơn",
        "▲ Ô Tam giác (B): Cảnh báo dừng lại, sắp rẽ, tới ngã tư hoặc có chướng ngại vật"
      ],
      ans: 1,
      wrongSfx: "wrong",
      wrongVoice: "Chưa đúng. Gạch sọc dọc mới là hướng đi thẳng; gạch chấm tròn là tín hiệu cảnh báo dừng lại.",
      tip: "Gạch sọc dọc biểu thị hướng đi thẳng an toàn; gạch chấm tròn nổi là tín hiệu cảnh báo dừng lại."
    }
  ],
  1: [
    {
      nfcQ: 6,
      part: 2,
      q: "Tình huống 2 (Trang 6 – Thẻ NFC 06A / 06B): Biển hình tam giác đều nền vàng viền đỏ có cột đèn 3 màu (W.209) biểu thị nội dung gì?",
      opts: [
        "■ Ô Vuông (A): Cấm người đi bộ đi qua",
        "▲ Ô Tam giác (B): Cảnh báo phía trước có giao lộ gắn đèn tín hiệu"
      ],
      ans: 1,
      wrongSfx: "wrong",
      wrongVoice: "Chưa chính xác. Biển báo cấm có dạng hình tròn viền đỏ; hình tam giác nền vàng thuộc nhóm biển báo nguy hiểm và cảnh báo. Vui lòng chọn lại phương án B.",
      tip: "Chính xác (NFC_06B): Đây là biển cảnh báo W.209, báo hiệu sắp tới giao lộ có đèn tín hiệu để chủ động giảm tốc độ và dừng lắng nghe."
    },
    {
      q: "Câu hỏi củng cố: Biển hình tròn nền xanh lam có hình người đi bộ màu trắng (R.305) thuộc nhóm biển nào?",
      opts: [
        "■ Ô Vuông (A): Biển hiệu lệnh – Đường dành riêng cho người đi bộ",
        "▲ Ô Tam giác (B): Biển báo cấm người đi bộ"
      ],
      ans: 0,
      wrongSfx: "wrong",
      wrongVoice: "Chưa đúng. Hình tròn nền xanh lam hình trắng là nhóm biển hiệu lệnh R.305, đường dành riêng cho người đi bộ.",
      tip: "Nhóm biển hiệu lệnh (mã R) có dạng hình tròn nền xanh lam, hình vẽ màu trắng."
    }
  ],
  2: [
    {
      nfcQ: 10,
      part: 3,
      q: "Tình huống 3 (Trang 10 – Thẻ NFC 10A / 10B): Dòng xe trước mặt đã dừng, nhưng phía bên trái vẫn nghe tiếng xe máy tăng ga lao tới. Em làm gì?",
      opts: [
        "■ Ô Vuông (A): Qua đường ngay vì xe trước mặt đã dừng",
        "▲ Ô Tam giác (B): Đứng yên chờ xe đi qua hoặc dừng hẳn rồi mới di chuyển"
      ],
      ans: 1,
      wrongSfx: "horn_brake",
      wrongVoice: "Chưa chính xác. Cần đề phòng phương tiện vượt đèn đỏ hoặc không làm chủ tốc độ. Vui lòng chọn lại phương án B.",
      tip: "Chính xác (NFC_10B): Chỉ qua đường khi có tín hiệu an toàn và xác nhận mọi phương tiện đã dừng hẳn."
    },
    {
      q: "Câu hỏi củng cố: Khi đèn xanh người đi bộ đang nhấp nháy mà em chưa bước xuống lòng đường, em xử lý thế nào?",
      opts: [
        "■ Ô Vuông (A): Chạy thật nhanh qua đường cho kịp",
        "▲ Ô Tam giác (B): Tuyệt đối không bắt đầu qua đường, chờ lượt đèn xanh tiếp theo"
      ],
      ans: 1,
      wrongSfx: "wrong",
      wrongVoice: "Chưa đúng. Theo Quy chuẩn 41 năm 2024, khi đèn xanh nhấp nháy mà chưa bước xuống lòng đường thì tuyệt đối không được bắt đầu sang đường.",
      tip: "Theo Mục 6.5 QCVN 41:2024/BGTVT: Khi đèn xanh nhấp nháy, người đi bộ chưa xuống lòng đường tuyệt đối không được bắt đầu qua đường."
    }
  ]
};

function formatSeconds(sec) {
  const s = Math.max(0, sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
}

function stopPracticeTimer(resetTo = null) {
  if (practiceTimerId) { clearInterval(practiceTimerId); practiceTimerId = null; }
  if (resetTo !== null) practiceTimerLeft = resetTo;
  if ($("practiceTimerDisplay")) $("practiceTimerDisplay").textContent = formatSeconds(practiceTimerLeft);
  if ($("timerStartBtn")) $("timerStartBtn").textContent = "⏱ Đếm 30s thực hành";
}

function playSoftChime(freq = 660, times = 1) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    for (let i = 0; i < times; i++) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * 0.22;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.14, t0 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.18);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(t0); osc.stop(t0 + 0.19);
    }
  } catch (e) {}
}

function togglePracticeTimer30() {
  if (practiceTimerId) {
    stopPracticeTimer(null);
    return;
  }
  if (practiceTimerLeft <= 0) practiceTimerLeft = 30;
  $("timerStartBtn").textContent = "⏸ Tạm dừng";
  playSoftChime(587.33, 1);
  practiceTimerId = setInterval(() => {
    practiceTimerLeft--;
    $("practiceTimerDisplay").textContent = formatSeconds(practiceTimerLeft);
    if (practiceTimerLeft > 0 && practiceTimerLeft % 5 === 0) playSoftChime(523.25, 1);
    if (practiceTimerLeft <= 0) {
      stopPracticeTimer(30);
      playSoftChime(880, 3);
      if ("speechSynthesis" in window) {
        const u = new SpeechSynthesisUtterance("Đã hết 30 giây thực hành, tốt lắm!");
        u.lang = "vi-VN";
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(u);
      }
    }
  }, 1000);
}

function playFourStepsCrossing() {
  stopVoice();
  const token = ++playToken;
  speakVietnameseText(
    "Quy trình 4 bước qua đường an toàn. Bước 1: Dừng hẳn sau dải gạch chấm tròn. Bước 2: Lắng nghe dòng xe hai hướng và hiệu lệnh Cảnh sát giao thông. Bước 3: Xác nhận đèn xanh người đi bộ và dòng xe đã dừng hẳn. Bước 4: Bước thẳng, dứt khoát trong phạm vi vạch kẻ trắng.",
    "steps",
    [523.25, 659.25, 783.99],
    token,
    "Đang đọc 4 bước qua đường",
    false
  );
}

function readPracticeAloud() {
  const lesson = getLessons()[currentLessonIdx];
  if (!lesson) return;
  stopVoice();
  const parts = [
    lesson.title,
    stripTag(lesson.practiceActivity),
    "Bảng kiểm kỹ năng: " + (lesson.checklist || []).join(". ")
  ].filter(Boolean);
  if ("speechSynthesis" in window) {
    const u = new SpeechSynthesisUtterance(parts.join(". "));
    u.lang = "vi-VN";
    u.rate = currentRate;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }
}

function renderPracticeQuiz(lesson) {
  const items = LESSON_QUIZZES[lesson.id] || [];
  const listEl = $("practiceQuizList");
  if (!listEl) return;
  let correctCount = 0;

  listEl.innerHTML = items.map((item, qIdx) => {
    const key = `${lesson.id}_${qIdx}`;
    const chosen = quizAnswers[key];
    const hasAnswered = chosen !== undefined;
    if (chosen === item.ans) correctCount++;

    const optsHtml = item.opts.map((opt, oIdx) => {
      let cls = "quiz-opt-btn";
      if (hasAnswered) {
        if (oIdx === item.ans) cls += " correct";
        else if (oIdx === chosen) cls += " wrong";
      }
      return `<button type="button" class="${cls}" data-q="${qIdx}" data-o="${oIdx}">${esc(opt)}</button>`;
    }).join("");

    const fb = hasAnswered
      ? (chosen === item.ans ? `✓ ${item.tip}` : `✗ ${item.wrongVoice}`)
      : "Chạm chọn Ô Vuông (A) hoặc Ô Tam giác (B) để nghe âm thanh phản hồi mô phỏng thẻ NFC.";

    return `
      <div class="quiz-item">
        <div class="quiz-q">${esc(item.q)}</div>
        <div class="quiz-opts">${optsHtml}</div>
        <div class="quiz-feedback" aria-live="polite">${esc(fb)}</div>
      </div>`;
  }).join("");

  $("quizScoreBadge").textContent = `${correctCount}/${items.length} câu đúng`;

  listEl.querySelectorAll(".quiz-opt-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const qIdx = parseInt(btn.dataset.q, 10);
      const oIdx = parseInt(btn.dataset.o, 10);
      const item = items[qIdx];
      quizAnswers[`${lesson.id}_${qIdx}`] = oIdx;
      const isOk = oIdx === item.ans;

      if (item.nfcQ) {
        recordNfcAttempt(item.nfcQ, item.part, item.q, oIdx === 0 ? "A" : "B", isOk, "Thực hành");
      }
      renderPracticeQuiz(lesson);

      stopVoice();
      const token = ++playToken;
      speakVietnameseText(
        isOk ? item.tip : item.wrongVoice,
        isOk ? "success" : (item.wrongSfx || "wrong"),
        isOk ? [587.33, 880] : [260, 195],
        token,
        "Phản hồi thử thách",
        false
      );
    });
  });
}

/* =========================================================================
   PHẦN 12: GẮN SỰ KIỆN TƯƠNG TÁC & BÀN PHÍM / A11Y
   ========================================================================= */
function bindEvents() {
  document.querySelectorAll(".nav-btn").forEach(btn =>
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      if (tab === "lesson" || tab === "practice") {
        go(`${tab}/${currentLessonIdx}${tab === "lesson" && currentPart === "book" ? "/book" : ""}`);
      } else {
        go(tab);
      }
    }));

  $("keywordSearchInput").addEventListener("input", onSearchInput);
  $("clearSearchBtn").addEventListener("click", clearSearch);

  $("segTheory").addEventListener("click", () => setPart("theory"));
  $("segBook").addEventListener("click", () => setPart("book"));
  [$("segTheory"), $("segBook")].forEach((tabBtn) => {
    tabBtn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const nextPart = currentPart === "theory" ? "book" : "theory";
        setPart(nextPart);
        (nextPart === "book" ? $("segBook") : $("segTheory")).focus();
      }
    });
  });

  document.querySelectorAll("[data-goto-part]").forEach(b =>
    b.addEventListener("click", () => {
      setPart(b.dataset.gotoPart);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }));

  // Banner NFC 1-chạm
  $("nfcTapPlayBtn").addEventListener("click", () => {
    if (typeof pendingNfcAction === "function") pendingNfcAction();
  });
  $("nfcBannerCloseBtn").addEventListener("click", () => {
    $("nfcScanBanner").hidden = true;
  });

  // Thanh trượt cơ học Đèn đi bộ trên Trang 7
  document.querySelectorAll(".light-sim-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      pedLightMode = btn.dataset.light || "red";
      updateLightSimButtons();
      const lesson = getLessons()[currentLessonIdx];
      const p = lesson?.pages?.[currentPage];
      if (lesson && p) renderBookArt(lesson, p, currentPage);

      stopVoice();
      const token = ++playToken;
      const msg = pedLightMode === "red"
        ? "Nấc 1: Đèn đỏ hình người đứng yên. Dừng lại trên vỉa hè."
        : (pedLightMode === "green"
          ? "Nấc 2: Đèn xanh hình người bước đi. Kiểm tra xe đã dừng hẳn rồi bước thẳng qua vạch trắng."
          : "Cảnh báo: Đèn xanh đang nhấp nháy! Người đi bộ chưa bước xuống lòng đường tuyệt đối không được bắt đầu qua đường.");
      speakVietnameseText(
        msg,
        pedLightMode === "green" ? "success" : (pedLightMode === "blink" ? "wrong" : "chime"),
        [523.25, 659.25],
        token,
        "Thanh trượt đèn đi bộ",
        false
      );
    });
  });

  // 2 nút chạm NFC Thử thách A / B ngay trên trang sách nói
  $("nfcPadABtn").addEventListener("click", () => triggerBookChallenge("A", "Sách nói"));
  $("nfcPadBBtn").addEventListener("click", () => triggerBookChallenge("B", "Sách nói"));

  // Toggle lời thoại NFC & chữ nổi Braille
  $("nfcScriptToggleBtn").addEventListener("click", () => {
    const panel = $("nfcScriptPanel");
    const open = panel.hidden;
    panel.hidden = !open;
    $("nfcScriptToggleBtn").setAttribute("aria-expanded", String(open));
    $("nfcScriptToggleBtn").textContent = open ? "🎙️ Ẩn lời thoại NFC" : "🎙️ Lời thoại thu âm NFC";
  });

  $("brailleToggleBtn").addEventListener("click", () => {
    const panel = $("braillePanel");
    const isHidden = panel.hidden;
    panel.hidden = !isHidden;
    $("brailleToggleBtn").setAttribute("aria-expanded", String(isHidden));
    $("brailleToggleBtn").textContent = isHidden ? "⠃ Ẩn chữ Braille" : "⠃ Hiện chữ Braille";
  });
  $("copyBrailleBtn").addEventListener("click", copyCurrentBraille);
  $("printBrailleAllBtn").addEventListener("click", () => printBrailleBook(true));
  $("printBraillePartBtn").addEventListener("click", () => printBrailleBook(false));

  $("prevBtn").addEventListener("click", () => changePage(-1));
  $("nextBtn").addEventListener("click", () => changePage(1));
  $("playBtn").addEventListener("click", togglePageVoice);
  document.querySelectorAll(".speed-btn").forEach(b =>
    b.addEventListener("click", () => setPlaybackRate(parseFloat(b.dataset.rate))));

  $("toPracticeBtn").addEventListener("click", () => go(`practice/${currentLessonIdx}`));
  $("backToLessonBtn").addEventListener("click", () => go(`lesson/${currentLessonIdx}`));
  $("nextLessonBtn").addEventListener("click", () => {
    const next = currentLessonIdx + 1;
    if (next < getLessons().length) go(`lesson/${next}`);
    else go("home");
  });

  $("practiceChecklistRows").addEventListener("change", onChecklistChange);
  $("resetChecklistBtn").addEventListener("click", resetChecklist);
  $("timerStartBtn").addEventListener("click", togglePracticeTimer30);
  $("timerBeatBtn").addEventListener("click", playFourStepsCrossing);
  $("timerResetBtn").addEventListener("click", () => stopPracticeTimer(30));
  $("readPracticeBtn").addEventListener("click", readPracticeAloud);
  $("exportNfcCsvBtn").addEventListener("click", exportNfcLogsCsv);
  $("clearNfcLogBtn").addEventListener("click", clearNfcLogs);

  document.addEventListener("keydown", (e) => {
    if (!$("artModal").hidden) return;
    if (!$("sec-lesson").classList.contains("active") || currentPart !== "book") return;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (e.key === "ArrowRight") changePage(1);
    if (e.key === "ArrowLeft") changePage(-1);
  });

  let touchX = null, touchY = null;
  const card = $("bookCard");
  card.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; touchY = e.touches[0].clientY; }, { passive: true });
  card.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    touchX = touchY = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) changePage(dx < 0 ? 1 : -1);
  }, { passive: true });

  $("artModalClose").addEventListener("click", closeArtModal);
  $("downloadPngBtn").addEventListener("click", downloadCurrentPng);
  $("downloadSvgBtn").addEventListener("click", downloadCurrentSvg);
  $("artModal").addEventListener("click", (e) => {
    if (e.target === $("artModal")) closeArtModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeArtModal();
  });

  window.addEventListener("hashchange", () => { closeArtModal(); route(); });
  window.addEventListener("pagehide", stopVoice);

  if ("speechSynthesis" in window && window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = () => {};
  }
}

/* ---------------- Khởi chạy ---------------- */
initSiteInfo();
initA11yTools();
bindEvents();
route();
