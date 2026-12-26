/* =========================================================================
   art.js – Hình minh họa SVG tối giản, KHÔNG CHỮ
   • PAGE_ART["bài-trang"]  : 12 trang sách nói (Bìa trước, Trang 1–10, Bìa sau)
   • QUIZ_ART["bài-câu"]    : 18 hình cho câu hỏi thực hành
   Phong cách theo ảnh mẫu: giấy kem, nhựa/nỉ vàng xúc giác, nền navy, ô NFC đỏ.
   Muốn thay bằng ảnh thật: điền đường dẫn vào imageUrl (trang sách) hoặc img (câu hỏi) trong data.js / script.js.
   ========================================================================= */
(function () {
  const C = {
    navy: "#1B3B7A", navyD: "#122A59", navyL: "#2C5299",
    yel: "#F9C623", yelD: "#D9A410", yelL: "#FCE48A",
    asp: "#4A4F57", aspD: "#363B42", aspL: "#6A707A",
    wht: "#F7F5EE", cream: "#FBF3DC", creamD: "#E8DBB2",
    red: "#DF3B2F", redD: "#B52A20", blue: "#2B64C9", blueD: "#1D4A9C",
    grn: "#25A55A", grnD: "#187A41", ink: "#23272E", gray: "#B8BCC2", grayL: "#DADDE1",
    nfc: "#E8573F", skin: "#F2C59B", shirt: "#EFE6D2", shirtD: "#D6C9AD"
  };
  const n1 = (n) => Math.round(n * 10) / 10;

  /* ---------- Khung chung ---------- */
  function wrap(id, w, h, label, defs, inner) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}"><defs>`
      + `<filter id="${id}s" x="-10%" y="-10%" width="125%" height="135%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#1b2433" flood-opacity="0.22"/></filter>`
      + (defs || "") + `</defs>${inner}</svg>`;
  }
  const paper = (w, h, fill) => `<rect width="${w}" height="${h}" rx="18" fill="${fill || C.cream}"/><rect x="5" y="5" width="${w - 10}" height="${h - 10}" rx="14" fill="none" stroke="${C.creamD}" stroke-width="2"/>`;
  const navyBg = (w, h) => `<rect width="${w}" height="${h}" rx="18" fill="${C.navy}"/><rect x="8" y="8" width="${w - 16}" height="${h - 16}" rx="12" fill="none" stroke="${C.navyL}" stroke-width="2"/>`;

  /* ---------- Hình người (pictogram) ---------- */
  function person(x, y, s, col, pose, o) {
    o = o || {};
    const w = o.w || 5.4;
    let g = `<g transform="translate(${x},${y}) scale(${s})" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none">`;
    g += `<circle cx="0" cy="-54" r="7.2" fill="${col}" stroke="none"/>`;
    g += `<line x1="0" y1="-44" x2="0" y2="-21"/>`;
    if (pose === "walk" || pose === "cane") {
      g += `<polyline points="0,-21 10,-9 11,0"/><polyline points="0,-21 -9,-9 -12,-1"/>`;
      g += `<polyline points="0,-41 9,-30 15,-31"/><polyline points="0,-41 -8,-31 -11,-24"/>`;
    } else if (pose === "raise") {
      g += `<polyline points="0,-21 5,-10 5,0"/><polyline points="0,-21 -5,-10 -5,0"/>`;
      g += `<polyline points="0,-41 11,-51 12,-65"/><polyline points="0,-41 -7,-31 -8,-24"/>`;
    } else {
      g += `<polyline points="0,-21 5,-10 5,0"/><polyline points="0,-21 -5,-10 -5,0"/>`;
      g += `<polyline points="0,-41 7,-30 8,-23"/><polyline points="0,-41 -7,-30 -8,-23"/>`;
    }
    if (pose === "cane" || o.cane) {
      const cc = o.caneCol || "#fff";
      g += `<line x1="15" y1="-31" x2="34" y2="0" stroke="${cc}" stroke-width="2.8"/>`;
    }
    return g + `</g>`;
  }

  /* ---------- Phương tiện (nhìn ngang, quay sang phải) ---------- */
  function moto(x, y, s, col, hole) {
    return `<g transform="translate(${x},${y}) scale(${s})" fill="${col}">`
      + `<circle cx="0" cy="-11" r="11"/><circle cx="50" cy="-11" r="11"/>`
      + `<circle cx="0" cy="-11" r="4.4" fill="${hole}"/><circle cx="50" cy="-11" r="4.4" fill="${hole}"/>`
      + `<path d="M-9 -17 Q-6 -33 10 -34 L30 -34 L36 -25 L28 -17 L10 -17 Z"/>`
      + `<rect x="2" y="-42" width="28" height="8" rx="4"/>`
      + `<rect x="18" y="-23" width="30" height="7" rx="3.5"/>`
      + `<path d="M50 -11 L42 -47" fill="none" stroke="${col}" stroke-width="5.4" stroke-linecap="round"/>`
      + `<path d="M34 -26 Q38 -44 44 -46 L48 -44 Q44 -30 42 -24 Z"/>`
      + `<path d="M36 -50 L50 -52" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`
      + `<circle cx="47" cy="-39" r="3.6" fill="${C.yelL}"/></g>`;
  }
  function car(x, y, s, col, hole, win) {
    return `<g transform="translate(${x},${y}) scale(${s})" fill="${col}">`
      + `<path d="M0 -12 L0 -22 Q0 -27 6 -28 L18 -30 Q24 -44 38 -44 L58 -44 Q69 -44 75 -31 L88 -29 Q94 -28 94 -22 L94 -12 Z"/>`
      + `<path d="M26 -30 Q30 -40 39 -40 L47 -40 L47 -30 Z M52 -40 L58 -40 Q65 -40 69 -30 L52 -30 Z" fill="${win}"/>`
      + `<circle cx="22" cy="-10" r="11"/><circle cx="72" cy="-10" r="11"/>`
      + `<circle cx="22" cy="-10" r="4.6" fill="${hole}"/><circle cx="72" cy="-10" r="4.6" fill="${hole}"/></g>`;
  }

  /* ---------- Ký hiệu & vật dụng ---------- */
  function nfc(x, y, r) {
    r = r || 16;
    const a = (k) => `<path d="M${n1(x - r * 0.12)} ${n1(y + r * 0.28)} m0 0 a${n1(r * k)} ${n1(r * k)} 0 0 1 ${n1(r * k * 0.9)} ${n1(-r * k * 0.9)}" fill="none" stroke="#fff" stroke-width="${n1(r * 0.12)}" stroke-linecap="round"/>`;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.nfc}" stroke="#fff" stroke-width="2"/>` + a(0.36) + a(0.62) + a(0.88)
      + `<circle cx="${n1(x - r * 0.3)}" cy="${n1(y + r * 0.42)}" r="${n1(r * 0.1)}" fill="#fff"/>`;
  }
  function ab(x, y, s) { // ô vuông (A) + tam giác (B), không chữ
    s = s || 1;
    return `<g transform="translate(${x},${y}) scale(${s})">`
      + `<rect x="0" y="0" width="30" height="30" rx="6" fill="${C.blue}" stroke="${C.blueD}" stroke-width="2.4"/>`
      + `<path d="M52 0 L80 0 Z" fill="none"/><path d="M58 29 L74 1 L90 29 Z" fill="${C.yel}" stroke="${C.yelD}" stroke-width="2.4" stroke-linejoin="round"/></g>`;
  }
  function tileStripes(x, y, w, h, id) {
    let g = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${C.yel}" stroke="${C.yelD}" stroke-width="2"/>`;
    const n = 4, gap = h / (n + 1);
    for (let i = 1; i <= n; i++) g += `<rect x="${x + 6}" y="${n1(y + i * gap - 2.6)}" width="${w - 12}" height="5.2" rx="2.6" fill="${C.yelD}"/><rect x="${x + 6}" y="${n1(y + i * gap - 3.4)}" width="${w - 12}" height="2.2" rx="1.1" fill="${C.yelL}"/>`;
    return g;
  }
  function tileDots(x, y, w, h) {
    let g = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${C.yel}" stroke="${C.yelD}" stroke-width="2"/>`;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const cx = x + w * (0.22 + 0.28 * i), cy = y + h * (0.2 + 0.3 * j);
      g += `<circle cx="${n1(cx)}" cy="${n1(cy + 1.4)}" r="4.6" fill="${C.yelD}"/><circle cx="${n1(cx)}" cy="${n1(cy)}" r="4.2" fill="${C.yelL}"/>`;
    }
    return g;
  }
  function zebra(x, y, w, h, n, col) {
    const bh = h / (n * 2 - 1);
    let g = "";
    for (let i = 0; i < n; i++) g += `<rect x="${x}" y="${n1(y + i * 2 * bh)}" width="${w}" height="${n1(bh)}" rx="2" fill="${col || C.wht}"/>`;
    return g;
  }
  function trafficLight(x, y, s, lit) { // cột đèn 3 màu xếp dọc
    const lamp = (cy, col, dim, on) => `<circle cx="0" cy="${cy}" r="11" fill="${on ? col : dim}"/>` + (on ? `<circle cx="0" cy="${cy}" r="15" fill="none" stroke="${col}" stroke-opacity="0.35" stroke-width="3"/>` : "");
    return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-19" y="-48" width="38" height="96" rx="12" fill="${C.ink}"/>`
      + lamp(-26, C.red, "#5A2A28", lit === "r" || lit === "all") + lamp(0, C.yel, "#5C4E1C", lit === "y" || lit === "all") + lamp(26, C.grn, "#1E4A30", lit === "g" || lit === "all")
      + `<rect x="-4" y="48" width="8" height="40" fill="${C.ink}"/></g>`;
  }
  function pedPanel(x, y, s, kind) { // hộp đèn người đi bộ: "r" đứng đỏ, "g" bước xanh
    const col = kind === "r" ? C.red : C.grn;
    return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-22" y="-22" width="44" height="44" rx="8" fill="${C.ink}"/>`
      + `<rect x="-17" y="-17" width="34" height="34" rx="5" fill="#101319"/>`
      + person(0, 17, 0.5, col, kind === "r" ? "stand" : "walk", { w: 6.6 }) + `</g>`;
  }
  function ear(x, y, s, col, w) {
    return `<g transform="translate(${x},${y}) scale(${s})" fill="none" stroke="${col}" stroke-width="${w || 6}" stroke-linecap="round" stroke-linejoin="round">`
      + `<path d="M-6 6 C-6 -22 -2 -34 12 -34 C26 -34 32 -22 28 -8 C25 2 14 6 14 18 C14 30 4 36 -4 30"/>`
      + `<path d="M8 -20 C14 -24 20 -18 18 -10 C17 -5 10 -2 8 6"/></g>`;
  }
  function foot(x, y, s, col, rot) {
    return `<g transform="translate(${x},${y}) rotate(${rot || 0}) scale(${s})" fill="${col}"><ellipse cx="0" cy="-8" rx="6.4" ry="10"/><ellipse cx="0" cy="9" rx="5" ry="5.6"/></g>`;
  }
  function footprints(x, y, s, col) { return foot(x - 8 * s, y, s, col, -6) + foot(x + 8 * s, y - 14 * s, s, col, 6); }
  function arrow(x1, y1, x2, y2, col, w) {
    w = w || 5;
    const a = Math.atan2(y2 - y1, x2 - x1), L = w * 3, hx = x2 - Math.cos(a) * L * 0.6, hy = y2 - Math.sin(a) * L * 0.6;
    const p = (ang, k) => [n1(x2 - Math.cos(a + ang) * k), n1(y2 - Math.sin(a + ang) * k)];
    const b1 = p(0.5, L), b2 = p(-0.5, L);
    return `<line x1="${x1}" y1="${y1}" x2="${n1(hx)}" y2="${n1(hy)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${b1[0]},${b1[1]} ${b2[0]},${b2[1]}" fill="${col}" stroke="${col}" stroke-width="1.5" stroke-linejoin="round"/>`;
  }
  function wave(x, y, dir, col, n) { // sóng âm
    let g = "";
    for (let i = 0; i < (n || 3); i++) {
      const r = 8 + i * 8;
      g += `<path d="M${x} ${y - r} Q${x + dir * r * 0.9} ${y} ${x} ${y + r}" fill="none" stroke="${col}" stroke-width="3.4" stroke-linecap="round" opacity="${1 - i * 0.22}"/>`;
    }
    return g;
  }
  function crossMark(x, y, r, col) {
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/><path d="M${x - r * 0.42} ${y - r * 0.42} L${x + r * 0.42} ${y + r * 0.42} M${x + r * 0.42} ${y - r * 0.42} L${x - r * 0.42} ${y + r * 0.42}" stroke="#fff" stroke-width="${n1(r * 0.28)}" stroke-linecap="round"/>`;
  }
  function checkMark(x, y, r, col) {
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/><path d="M${x - r * 0.45} ${y} L${x - r * 0.1} ${y + r * 0.38} L${x + r * 0.5} ${y - r * 0.36}" fill="none" stroke="#fff" stroke-width="${n1(r * 0.28)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  function stairsIcon(x, y, s, col) {
    return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-17" y="-17" width="34" height="34" rx="7" fill="${C.cream}" stroke="${C.creamD}" stroke-width="2"/><path d="M-11 11 H-4 V4 H3 V-3 H10 V-10" fill="none" stroke="${col}" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  }
  function handIcon(x, y, s, col) {
    return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-17" y="-17" width="34" height="34" rx="7" fill="${C.cream}" stroke="${C.creamD}" stroke-width="2"/>`
      + `<g stroke="${col}" stroke-width="4.2" stroke-linecap="round" fill="none"><line x1="-7" y1="-1" x2="-7" y2="-11"/><line x1="-2" y1="-3" x2="-2" y2="-13"/><line x1="3" y1="-3" x2="3" y2="-12"/><line x1="8" y1="-1" x2="8" y2="-9"/><path d="M-9 0 Q-9 12 0 12 Q9 12 10 2"/></g></g>`;
  }
  function pauseIcon(x, y, r) {
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.red}" stroke="#fff" stroke-width="2"/><rect x="${n1(x - r * 0.42)}" y="${n1(y - r * 0.45)}" width="${n1(r * 0.28)}" height="${n1(r * 0.9)}" rx="1.5" fill="#fff"/><rect x="${n1(x + r * 0.14)}" y="${n1(y - r * 0.45)}" width="${n1(r * 0.28)}" height="${n1(r * 0.9)}" rx="1.5" fill="#fff"/>`;
  }

  /* ---------- Biển báo ---------- */
  function signP(cx, cy, r, kind, id) {
    let g = `<g filter="url(#${id}s)"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.wht}" stroke="${C.red}" stroke-width="${n1(r * 0.2)}"/></g>`;
    if (kind === "ped") {
      g += person(cx, cy + r * 0.52, r / 46, C.ink, "walk", { w: 6 });
      g += `<line x1="${n1(cx - r * 0.62)}" y1="${n1(cy - r * 0.62)}" x2="${n1(cx + r * 0.62)}" y2="${n1(cy + r * 0.62)}" stroke="${C.red}" stroke-width="${n1(r * 0.16)}" stroke-linecap="round"/>`;
    }
    return g;
  }
  function signW(cx, cy, r, inner, id) {
    const pts = `${cx},${n1(cy - r)} ${n1(cx - r * 0.98)},${n1(cy + r * 0.64)} ${n1(cx + r * 0.98)},${n1(cy + r * 0.64)}`;
    let g = `<g filter="url(#${id}s)"><polygon points="${pts}" fill="#FFD21F" stroke="${C.red}" stroke-width="${n1(r * 0.2)}" stroke-linejoin="round"/></g>`;
    if (inner === "light") {
      g += `<rect x="${n1(cx - r * 0.2)}" y="${n1(cy - r * 0.4)}" width="${n1(r * 0.4)}" height="${n1(r * 0.86)}" rx="${n1(r * 0.12)}" fill="${C.ink}"/>`
        + `<circle cx="${cx}" cy="${n1(cy - r * 0.24)}" r="${n1(r * 0.1)}" fill="${C.red}"/><circle cx="${cx}" cy="${n1(cy + r * 0.03)}" r="${n1(r * 0.1)}" fill="${C.yel}"/><circle cx="${cx}" cy="${n1(cy + r * 0.3)}" r="${n1(r * 0.1)}" fill="${C.grn}"/>`;
    } else if (inner === "kids") {
      g += person(cx - r * 0.22, cy + r * 0.5, r / 60, C.ink, "stand", { w: 7 }) + person(cx + r * 0.22, cy + r * 0.5, r / 78, C.ink, "stand", { w: 7 });
    } else if (inner === "work") {
      g += person(cx - r * 0.08, cy + r * 0.52, r / 56, C.ink, "stand", { w: 6.4 }) + `<path d="M${n1(cx + r * 0.1)} ${n1(cy + r * 0.5)} Q${n1(cx + r * 0.38)} ${n1(cy + r * 0.12)} ${n1(cx + r * 0.52)} ${n1(cy + r * 0.5)} Z" fill="${C.ink}"/>`;
    } else if (inner === "rail") {
      for (let i = 0; i < 5; i++) g += `<line x1="${n1(cx - r * 0.4 + i * r * 0.2)}" y1="${n1(cy - r * 0.05)}" x2="${n1(cx - r * 0.4 + i * r * 0.2)}" y2="${n1(cy + r * 0.45)}" stroke="${C.ink}" stroke-width="${n1(r * 0.08)}"/>`;
      g += `<line x1="${n1(cx - r * 0.5)}" y1="${n1(cy + r * 0.05)}" x2="${n1(cx + r * 0.5)}" y2="${n1(cy + r * 0.05)}" stroke="${C.ink}" stroke-width="${n1(r * 0.08)}"/><line x1="${n1(cx - r * 0.5)}" y1="${n1(cy + r * 0.32)}" x2="${n1(cx + r * 0.5)}" y2="${n1(cy + r * 0.32)}" stroke="${C.ink}" stroke-width="${n1(r * 0.08)}"/>`;
    }
    return g;
  }
  function signR(cx, cy, r, inner, id) { // tròn xanh
    let g = `<g filter="url(#${id}s)"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.blue}" stroke="${C.wht}" stroke-width="${n1(r * 0.08)}"/></g>`;
    if (inner === "ped") g += person(cx, cy + r * 0.5, r / 46, "#fff", "walk", { w: 6 });
    if (inner === "arrow") g += arrow(cx, n1(cy + r * 0.5), cx, n1(cy - r * 0.5), "#fff", r * 0.2);
    return g;
  }
  function signI(cx, cy, r, inner, id) { // vuông xanh
    const k = r * 0.92;
    let g = `<g filter="url(#${id}s)"><rect x="${n1(cx - k)}" y="${n1(cy - k)}" width="${n1(k * 2)}" height="${n1(k * 2)}" rx="${n1(r * 0.16)}" fill="${C.blue}" stroke="${C.wht}" stroke-width="${n1(r * 0.07)}"/></g>`;
    if (inner === "cross") {
      g += `<polygon points="${cx},${n1(cy - k * 0.72)} ${n1(cx - k * 0.68)},${n1(cy + k * 0.5)} ${n1(cx + k * 0.68)},${n1(cy + k * 0.5)}" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`;
      g += person(cx, cy + k * 0.3, r / 78, C.blue, "walk", { w: 7 });
      for (let i = 0; i < 3; i++) g += `<rect x="${n1(cx - k * 0.5 + i * k * 0.36)}" y="${n1(cy + k * 0.56)}" width="${n1(k * 0.2)}" height="${n1(k * 0.2)}" rx="2" fill="#fff"/>`;
    } else if (inner === "stairs") {
      g += `<path d="M${n1(cx - k * 0.55)} ${n1(cy + k * 0.5)} H${n1(cx - k * 0.2)} V${n1(cy + k * 0.2)} H${n1(cx + k * 0.15)} V${n1(cy - k * 0.1)} H${n1(cx + k * 0.5)} V${n1(cy - k * 0.4)}" fill="none" stroke="#fff" stroke-width="${n1(r * 0.16)}" stroke-linecap="round" stroke-linejoin="round"/>`;
      g += person(cx - k * 0.2, cy + k * 0.05, r / 120, "#fff", "stand", { w: 7 });
    } else if (inner === "bus") {
      g += `<rect x="${n1(cx - k * 0.55)}" y="${n1(cy - k * 0.4)}" width="${n1(k * 1.1)}" height="${n1(k * 0.78)}" rx="${n1(k * 0.14)}" fill="#fff"/><rect x="${n1(cx - k * 0.42)}" y="${n1(cy - k * 0.28)}" width="${n1(k * 0.84)}" height="${n1(k * 0.3)}" rx="3" fill="${C.blue}"/><circle cx="${n1(cx - k * 0.28)}" cy="${n1(cy + k * 0.46)}" r="${n1(k * 0.11)}" fill="#fff"/><circle cx="${n1(cx + k * 0.28)}" cy="${n1(cy + k * 0.46)}" r="${n1(k * 0.11)}" fill="#fff"/>`;
    }
    return g;
  }


  /* Cánh tay người dẫn (áo sơ mi) + bàn tay học sinh nắm nhẹ phía trên khuỷu tay */
  function guideArm(x, y, s, id) {
    const tube = (x1, y1, x2, y2, w) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.shirtD}" stroke-width="${w + 5}" stroke-linecap="round"/>`
      + `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.shirt}" stroke-width="${w}" stroke-linecap="round"/>`;
    let g = `<g transform="translate(${x},${y}) scale(${s})"><g filter="url(#${id}s)">`;
    g += tube(-110, -70, 70, 56, 44) + tube(70, 56, 190, 2, 40);
    g += `</g>`;
    // bàn tay người dẫn
    g += `<circle cx="196" cy="-2" r="20" fill="${C.skin}" stroke="#C99B6B" stroke-width="3"/>`;
    // nếp áo ở khuỷu
    g += `<path d="M52 36 Q64 44 76 34" fill="none" stroke="${C.shirtD}" stroke-width="2.6" stroke-linecap="round"/>`;
    // dây nhung đánh dấu vị trí nắm (phía trên khuỷu)
    g += `<g transform="translate(-10,-2) rotate(35.5)"><rect x="-4.5" y="-29" width="9" height="58" rx="4.5" fill="${C.navy}"/><line x1="0" y1="-26" x2="0" y2="26" stroke="${C.navyL}" stroke-width="2.4" stroke-dasharray="1 5" stroke-linecap="round"/></g>`;
    // bàn tay học sinh: 4 ngón vòng qua cánh tay, lòng bàn tay phía trên
    const fing = (px) => `<line x1="${px}" y1="-34" x2="${px}" y2="22" stroke="#C99B6B" stroke-width="13.5" stroke-linecap="round"/><line x1="${px}" y1="-34" x2="${px}" y2="22" stroke="${C.skin}" stroke-width="10" stroke-linecap="round"/>`;
    g += `<g transform="translate(-10,-2) rotate(35.5)">` + [-17, -6, 5, 16].map(fing).join("")
      + `<rect x="-24" y="-62" width="50" height="34" rx="14" fill="${C.skin}" stroke="#C99B6B" stroke-width="3"/>`
      + `<line x1="-22" y1="-27" x2="-30" y2="-8" stroke="#C99B6B" stroke-width="13" stroke-linecap="round"/><line x1="-22" y1="-27" x2="-30" y2="-8" stroke="${C.skin}" stroke-width="9.6" stroke-linecap="round"/></g>`;
    return g + `</g>`;
  }

  /* ======================  12 TRANG SÁCH  ====================== */
  const P = {};
  const W = 360, H = 260;

  // Bìa trước
  P["0-0"] = () => {
    const id = "a00";
    let g = navyBg(W, H);
    g += `<circle cx="180" cy="56" r="36" fill="${C.yel}" stroke="${C.yelD}" stroke-width="3"/>`;
    g += person(176, 76, 0.92, C.navy, "cane", { caneCol: C.navy, w: 6 });
    const Y0 = 108, Y1 = 196, k = 1.1;
    const xl = (y) => 150 - (y - Y0) * k, xr = (y) => 210 + (y - Y0) * k;
    g += `<polygon points="${xl(Y0)},${Y0} ${xr(Y0)},${Y0} ${xr(Y1)},${Y1} ${xl(Y1)},${Y1}" fill="${C.navyD}"/>`;
    [[184, 196], [168, 178], [154, 164], [142, 151], [132, 140], [122, 129]].forEach(([a, b]) => {
      const ia = 0.2, la = xl(a) + (xr(a) - xl(a)) * ia, ra = xr(a) - (xr(a) - xl(a)) * ia, lb = xl(b) + (xr(b) - xl(b)) * ia, rb = xr(b) - (xr(b) - xl(b)) * ia;
      g += `<polygon points="${n1(la)},${a} ${n1(ra)},${a} ${n1(rb)},${b} ${n1(lb)},${b}" fill="${C.wht}"/>`;
    });
    [-1, 1].forEach((d) => {
      const edge = (y) => d < 0 ? xl(y) : xr(y);
      g += `<polygon points="${n1(edge(Y0))},${Y0} ${n1(edge(Y0) + d * 7)},${Y0} ${n1(edge(Y1) + d * 24)},${Y1} ${n1(edge(Y1))},${Y1}" fill="${C.yel}"/>`;
      for (let y = 122; y <= 190; y += 17) g += `<circle cx="${n1(edge(y) + d * (3.5 + (y - Y0) * 0.1))}" cy="${y}" r="${n1(1.5 + (y - Y0) * 0.025)}" fill="${C.yelD}"/>`;
    });
    g += person(268, 196, 1.15, C.yel, "cane", { caneCol: C.yel, w: 6 });
    g += `<rect x="204" y="206" width="136" height="36" rx="8" fill="none" stroke="${C.yelL}" stroke-width="2" stroke-dasharray="5 4"/>`;
    g += `<circle cx="228" cy="224" r="10" fill="${C.yel}"/><path d="M243 217 q5 7 0 14 M249 213 q8 11 0 22" fill="none" stroke="${C.yel}" stroke-width="3" stroke-linecap="round"/>`;
    g += `<rect x="272" y="214" width="19" height="19" rx="4" fill="${C.yel}"/><polygon points="299,233 310,214 321,233" fill="${C.yel}"/>`;
    return wrap(id, W, H, "Bìa trước: Cẩm nang đi đường an toàn", "", g);
  };

  // Trang 1: vỉa hè & lòng đường
  P["0-1"] = () => {
    const id = "a01";
    let g = paper(W, H);
    g += `<g filter="url(#${id}s)"><rect x="18" y="20" width="148" height="188" rx="10" fill="${C.asp}"/></g>`;
    g += `<rect x="18" y="20" width="148" height="188" rx="10" fill="${C.asp}"/>`;
    for (let i = 0; i < 26; i++) g += `<circle cx="${28 + (i * 37) % 128}" cy="${30 + (i * 53) % 168}" r="1.5" fill="${C.aspL}" opacity="0.7"/>`;
    g += car(34, 100, 1.05, C.aspD, C.asp, C.aspL);
    g += moto(64, 176, 1.0, C.aspD, C.asp);
    // bó vỉa
    g += `<rect x="160" y="20" width="24" height="188" fill="${C.grayL}"/><rect x="160" y="20" width="6" height="188" fill="#fff" opacity="0.7"/><rect x="178" y="20" width="6" height="188" fill="${C.gray}"/>`;
    // vỉa hè vàng
    g += `<g filter="url(#${id}s)"><rect x="184" y="20" width="156" height="188" rx="10" fill="${C.yel}"/></g><rect x="184" y="20" width="156" height="188" rx="10" fill="${C.yel}"/><rect x="184" y="20" width="10" height="188" fill="${C.yel}"/>`;
    g += footprints(236, 80, 1.0, C.yelD) + footprints(290, 138, 1.0, C.yelD) + footprints(246, 186, 1.0, C.yelD);
    g += nfc(326, 232, 16);
    return wrap(id, W, H, "Trang 1: Vỉa hè nổi mịn và lòng đường nhám", "", g);
  };

  // Trang 2: gạch dẫn hướng
  P["0-2"] = () => {
    const id = "a02";
    let g = paper(W, H);
    // nửa trên: lề đường trơn
    g += `<rect x="18" y="22" width="324" height="82" rx="8" fill="${C.grayL}"/>`;
    for (let i = 1; i < 5; i++) g += `<line x1="${18 + i * 64.8}" y1="22" x2="${18 + i * 64.8}" y2="104" stroke="${C.gray}" stroke-width="2"/>`;
    g += `<line x1="18" y1="63" x2="342" y2="63" stroke="${C.gray}" stroke-width="2"/>`;
    // nửa dưới: gạch vàng
    const y0 = 114, h = 86;
    g += `<g filter="url(#${id}s)">`;
    g += tileStripes(18, y0, 64, h) + tileStripes(86, y0, 64, h) + tileStripes(154, y0, 64, h) + tileDots(222, y0, 58, h) + tileDots(284, y0, 58, h);
    g += `</g>`;
    g += arrow(34, 214, 142, 214, C.ink, 5);
    g += pauseIcon(274, 214, 12);
    g += nfc(326, 232, 16);
    return wrap(id, W, H, "Trang 2: Gạch sọc đi thẳng, gạch chấm tròn dừng lại", "", g);
  };

  // Trang 3: lối sang đường
  P["0-3"] = () => {
    const id = "a03";
    let g = paper(W, H);
    g += `<rect x="18" y="22" width="324" height="190" rx="8" fill="${C.asp}"/>`;
    for (let i = 0; i < 30; i++) g += `<circle cx="${28 + (i * 61) % 304}" cy="${36 + (i * 47) % 160}" r="1.4" fill="${C.aspL}" opacity="0.6"/>`;
    // gạch vàng cảnh báo hai đầu
    g += `<rect x="102" y="26" width="156" height="16" rx="3" fill="${C.yel}"/><rect x="102" y="192" width="156" height="16" rx="3" fill="${C.yel}"/>`;
    for (let i = 0; i < 7; i++) g += `<circle cx="${116 + i * 21}" cy="34" r="3" fill="${C.yelD}"/><circle cx="${116 + i * 21}" cy="200" r="3" fill="${C.yelD}"/>`;
    // 5 vạch trắng
    g += zebra(112, 54, 136, 124, 5);
    g += stairsIcon(310, 52, 1.0, C.aspD) + handIcon(50, 52, 1.0, C.aspD);
    g += nfc(326, 232, 16);
    return wrap(id, W, H, "Trang 3: Vạch qua đường, cầu vượt và giơ tay xin đường", "", g);
  };

  // Trang 4: vật cản + A/B
  P["0-4"] = () => {
    const id = "a04";
    let g = paper(W, H);
    g += `<g filter="url(#${id}s)">` + tileStripes(18, 40, 70, 84) + tileDots(92, 40, 56, 84) + tileDots(212, 40, 56, 84) + tileStripes(272, 40, 70, 84) + `<rect x="148" y="40" width="64" height="84" rx="4" fill="${C.yel}" stroke="${C.yelD}" stroke-width="2"/></g>`;
    g += moto(150, 118, 1.15, C.ink, C.yel);
    // đường vòng
    g += `<path d="M96 138 Q96 160 130 160 L232 160 Q264 160 264 138" fill="none" stroke="${C.grn}" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 9"/>`;
    g += arrow(236, 160, 276, 138, C.grn, 5);
    g += ab(40, 184, 1.0);
    g += nfc(326, 232, 16);
    return wrap(id, W, H, "Trang 4: Xe máy chắn lối trên gạch dẫn hướng", "", g);
  };

  // Trang 5: 4 nhóm biển báo
  P["1-0"] = () => {
    const id = "a05";
    let g = paper(W, H);
    g += signP(100, 78, 44, "", id) + signW(250, 82, 50, "", id);
    g += signR(100, 176, 40, "arrow", id) + signI(250, 176, 38, "cross", id);
    g += nfc(326, 232, 16);
    return wrap(id, W, H, "Trang 5: Bốn nhóm biển báo chính theo hình dáng và màu sắc", "", g);
  };

  // Trang 6: 4 biển phổ biến + A/B
  P["1-1"] = () => {
    const id = "a06";
    let g = paper(W, H);
    g += signP(96, 66, 36, "ped", id) + signW(250, 70, 42, "light", id);
    g += signR(96, 150, 34, "ped", id) + signI(250, 152, 33, "cross", id);
    g += ab(100, 206, 0.75);
    g += nfc(326, 232, 16);
    return wrap(id, W, H, "Trang 6: Bốn biển báo thường gặp", "", g);
  };

  // Trang 7: đèn xe + đèn đi bộ
  P["2-0"] = () => {
    const id = "a07";
    let g = paper(W, H);
    g += `<g filter="url(#${id}s)">` + trafficLight(100, 100, 1.25, "all") + `</g>`;
    g += `<g filter="url(#${id}s)"><rect x="196" y="40" width="96" height="158" rx="12" fill="${C.cream}" stroke="${C.creamD}" stroke-width="2"/></g>`;
    g += pedPanel(244, 82, 1.2, "r") + pedPanel(244, 156, 1.2, "g");
    g += arrow(318, 150, 318, 96, C.navy, 5) + arrow(318, 106, 318, 160, C.navy, 5).replace("</g>", "");
    g += nfc(326, 232, 16);
    return wrap(id, W, H, "Trang 7: Đèn giao thông xe cộ 3 màu và đèn người đi bộ 2 màu", "", g);
  };

  // Trang 8: lắng nghe tín hiệu
  P["2-1"] = () => {
    const id = "a08";
    let g = paper(W, H);
    // nửa trái: xe đang chạy -> dừng lại
    g += `<rect x="16" y="22" width="156" height="190" rx="10" fill="#EFE4C4"/><rect x="188" y="22" width="156" height="190" rx="10" fill="#E3F1DF"/>`;
    g += car(30, 96, 0.85, C.ink, "#EFE4C4", "#EFE4C4") + moto(70, 160, 0.95, C.ink, "#EFE4C4");
    g += wave(22, 96, 1, C.red, 3) + wave(30, 158, 1, C.red, 2);
    g += crossMark(140, 52, 16, C.red);
    // nửa phải: xe đã dừng, lắng nghe, bước đi
    g += `<rect x="196" y="116" width="40" height="3" fill="${C.wht}"/>` + zebra(260, 40, 70, 140, 4, C.wht).replace(/rx="2"/g, 'rx="2" opacity="0.9"');
    g += car(198, 98, 0.62, C.aspD, "#E3F1DF", "#E3F1DF");
    g += ear(222, 164, 0.85, C.navy, 6);
    g += footprints(274, 196, 0.8, C.grnD) + footprints(310, 196, 0.8, C.grnD);
    g += arrow(250, 62, 322, 62, C.grn, 6);
    g += nfc(326, 232, 16);
    return wrap(id, W, H, "Trang 8: Tiếng xe chạy thì đứng yên, xe dừng thì kiểm tra rồi qua đường", "", g);
  };

  // Trang 9: 4 bước qua đường
  P["2-2"] = () => {
    const id = "a09";
    let g = paper(W, H);
    const xs = [60, 140, 220, 300], y = 112;
    g += `<path d="M${xs[0]} ${y} H${xs[3]}" stroke="${C.creamD}" stroke-width="10" stroke-linecap="round"/>`;
    xs.forEach((x, i) => { g += `<g filter="url(#${id}s)"><circle cx="${x}" cy="${y}" r="35" fill="${C.wht}" stroke="${C.navy}" stroke-width="3.4"/></g>`; });
    // 1: dừng trên gạch chấm
    g += `<clipPath id="${id}c"><circle cx="${xs[0]}" cy="${y}" r="32"/></clipPath><g clip-path="url(#${id}c)"><rect x="${xs[0] - 35}" y="${y + 6}" width="70" height="30" fill="${C.yel}"/>` + [0, 1, 2, 3].map((i) => `<circle cx="${xs[0] - 22 + i * 15}" cy="${y + 22}" r="3.4" fill="${C.yelD}"/>`).join("") + `</g>` + footprints(xs[0], y + 6, 0.95, C.navy);
    // 2: nghe hai phía
    g += ear(xs[1], y - 6, 0.6, C.navy, 6.4) + arrow(xs[1] - 6, y + 22, xs[1] - 26, y + 22, C.navy, 4) + arrow(xs[1] + 6, y + 22, xs[1] + 26, y + 22, C.navy, 4);
    // 3: chờ đèn xanh
    g += trafficLight(xs[2], y - 2, 0.55, "g");
    // 4: qua đường
    g += `<clipPath id="${id}d"><circle cx="${xs[3]}" cy="${y}" r="32"/></clipPath><g clip-path="url(#${id}d)"><rect x="${xs[3] - 35}" y="${y - 35}" width="70" height="70" fill="${C.asp}"/>` + zebra(xs[3] - 28, y - 30, 56, 62, 4, C.wht) + `</g>`;
    g += `<polygon points="${xs[0]},62 ${xs[0] + 5},52 ${xs[0] - 5},52" fill="none"/>`;
    // chấm số (không chữ): 1-4 chấm nổi
    xs.forEach((x, i) => { for (let k = 0; k <= i; k++) g += `<circle cx="${n1(x - i * 6 + k * 12)}" cy="${y + 56}" r="4.4" fill="${C.navy}"/>`; });
    g += nfc(326, 232, 16);
    return wrap(id, W, H, "Trang 9: Bốn bước qua đường: dừng, nghe, chờ đèn xanh, đi thẳng", "", g);
  };

  // Trang 10: nhờ hỗ trợ
  P["2-3"] = () => {
    const id = "a10";
    let g = paper(W, H);
    g += guideArm(120, 108, 0.82, id);
    g += footprints(96, 232, 0.8, C.navy).replace(/<g /g, "<g ") + arrow(132, 232, 196, 232, C.grn, 5);
    g += nfc(326, 232, 16);
    return wrap(id, W, H, "Trang 10: Nắm nhẹ phía trên khuỷu tay người dẫn", "", g);
  };

  // Bìa sau
  P["2-4"] = () => {
    const id = "a11";
    let g = navyBg(W, H);
    const tile = (x, y) => `<rect x="${x}" y="${y}" width="72" height="72" rx="14" fill="${C.navyL}" stroke="${C.yel}" stroke-width="2.4"/>`;
    g += tile(28, 30) + tile(112, 30) + tile(28, 114) + tile(112, 114);
    g += `<rect x="42" y="52" width="44" height="30" rx="6" fill="${C.yel}"/>` + footprints(64, 76, 0.7, C.yelD);
    g += `<polygon points="148,50 124,92 172,92" fill="none" stroke="${C.yel}" stroke-width="5.4" stroke-linejoin="round"/>`;
    g += trafficLight(64, 146, 0.46, "all");
    g += person(148, 184, 0.62, C.yel, "walk", { w: 6.4 }) + `<rect x="126" y="188" width="44" height="3.6" rx="1.8" fill="${C.yel}"/>`;
    const star = (cx, cy, R, r) => { let p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; p.push(`${n1(cx + Math.cos(a) * rr)},${n1(cy + Math.sin(a) * rr)}`); } return p.join(" "); };
    g += `<polygon points="${star(282, 76, 50, 21)}" fill="${C.yel}" stroke="${C.yelD}" stroke-width="3" stroke-linejoin="round"/>`;
    g += `<circle cx="282" cy="78" r="15" fill="${C.nfc}" stroke="#fff" stroke-width="2"/><path d="M277 85 q5 -6 12 -3 M276 78 q8 -10 21 -4" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>`;
    g += `<rect x="212" y="146" width="122" height="78" rx="10" fill="#fff" opacity="0.92"/><rect x="220" y="154" width="106" height="62" rx="6" fill="#EAF0FA" stroke="#BFD0EC" stroke-width="2"/>`;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) g += `<circle cx="${232 + c * 14}" cy="${170 + r * 16}" r="2.7" fill="${(r + c) % 3 === 0 ? "#9DB4DA" : "#D6E1F3"}"/>`;
    return wrap(id, W, H, "Bìa sau: 4 quy tắc vàng khi ra đường", "", g);
  };

  /* ======================  18 HÌNH CÂU HỎI  ====================== */
  const QW = 360, QH = 190;
  const Q = {};
  const qbg = (fill) => `<rect width="${QW}" height="${QH}" rx="16" fill="${fill || "#F4EEDC"}"/>`;
  const road = (y, h) => `<rect x="0" y="${y}" width="${QW}" height="${h}" fill="${C.asp}"/>`;

  // ---------- Phần 1 ----------
  Q["0-0"] = () => { // xe máy đậu chắn vỉa hè
    const id = "q00";
    let g = qbg();
    g += road(120, 70) + `<rect x="0" y="108" width="${QW}" height="14" fill="${C.grayL}"/><rect x="0" y="40" width="${QW}" height="68" fill="${C.yel}"/>`;
    for (let i = 0; i < 9; i++) g += `<rect x="${i * 44}" y="40" width="3" height="68" fill="${C.yelD}" opacity="0.5"/>`;
    g += moto(150, 104, 1.5, C.ink, C.yel);
    g += person(60, 100, 1.2, C.navy, "cane", { caneCol: "#fff" });
    g += `<g>${pauseIcon(104, 54, 12)}</g>`;
    return wrap(id, QW, QH, "Xe máy đậu chắn ngang vỉa hè", "", g);
  };
  Q["0-1"] = () => { // đường không vỉa hè
    const id = "q01";
    let g = qbg("#EAF1E4");
    g += road(30, 150) + `<line x1="0" y1="78" x2="${QW}" y2="78" stroke="${C.wht}" stroke-width="3" stroke-dasharray="14 12"/>`;
    g += `<rect x="0" y="166" width="${QW}" height="4" fill="${C.wht}"/>`;
    g += person(140, 162, 1.2, C.yel, "cane", { caneCol: "#fff" });
    g += arrow(190, 156, 280, 156, C.grn, 5);
    g += car(210, 74, 0.8, C.ink, C.asp, C.aspL);
    return wrap(id, QW, QH, "Đường không có vỉa hè: đi sát mép đường bên phải", "", g);
  };
  Q["0-2"] = () => { // gạch sọc dọc
    const id = "q02";
    let g = qbg();
    g += `<g filter="url(#${id}s)">` + tileStripes(20, 50, 100, 90) + tileStripes(130, 50, 100, 90) + tileStripes(240, 50, 100, 90) + `</g>`;
    g += arrow(60, 164, 300, 164, C.grn, 6);
    return wrap(id, QW, QH, "Gạch sọc dọc: lối đi thẳng an toàn", "", g);
  };
  Q["0-3"] = () => { // gạch chấm tròn
    const id = "q03";
    let g = qbg();
    g += `<g filter="url(#${id}s)">` + tileStripes(20, 50, 90, 90) + tileDots(122, 50, 100, 90) + tileDots(234, 50, 100, 90) + `</g>`;
    g += pauseIcon(180, 164, 14);
    return wrap(id, QW, QH, "Gạch chấm tròn nổi: dừng lại, cảnh giác", "", g);
  };
  Q["0-4"] = () => { // đứng vuông góc mép vỉa hè
    const id = "q04";
    let g = qbg();
    g += `<rect x="0" y="108" width="${QW}" height="82" fill="${C.asp}"/>` + zebra(110, 116, 140, 68, 3);
    g += `<rect x="0" y="0" width="${QW}" height="100" fill="${C.yel}"/><rect x="0" y="94" width="${QW}" height="14" fill="${C.grayL}"/>`;
    g += `<line x1="120" y1="98" x2="240" y2="98" stroke="${C.navy}" stroke-width="3.4" stroke-dasharray="7 6"/>`;
    g += person(180, 92, 1.3, C.navy, "stand");
    g += arrow(236, 70, 236, 150, C.grn, 5);
    return wrap(id, QW, QH, "Đứng vuông góc với mép vỉa hè trước vạch kẻ", "", g);
  };
  Q["0-5"] = () => { // không có vạch/đèn: giơ tay
    const id = "q05";
    let g = qbg("#EAF1E4");
    g += road(100, 90) + `<line x1="0" y1="146" x2="${QW}" y2="146" stroke="${C.wht}" stroke-width="3" stroke-dasharray="14 12"/>`;
    g += `<rect x="0" y="90" width="${QW}" height="14" fill="${C.grayL}"/>`;
    g += person(90, 90, 1.3, C.navy, "raise");
    g += car(210, 136, 0.8, C.ink, C.asp, C.aspL);
    g += wave(212, 120, -1, C.red, 2);
    return wrap(id, QW, QH, "Nơi không có vạch kẻ: lắng nghe xe và giơ tay xin qua đường", "", g);
  };

  // ---------- Phần 2 ----------
  const bigSign = (maker, label) => () => {
    const id = "q" + label;
    return wrap(id, QW, QH, label, "", qbg() + maker(id));
  };
  Q["1-0"] = () => wrap("q10", QW, QH, "Biển tam giác vàng W.209: giao nhau có tín hiệu đèn", "", qbg() + signW(180, 96, 76, "light", "q10"));
  Q["1-1"] = () => wrap("q11", QW, QH, "Biển tròn viền đỏ nền trắng: biển cấm", "", qbg() + signP(180, 96, 72, "", "q11"));
  Q["1-2"] = () => wrap("q12", QW, QH, "Biển P.112: cấm người đi bộ", "", qbg() + signP(180, 96, 72, "ped", "q12"));
  Q["1-3"] = () => wrap("q13", QW, QH, "Biển R.305: đường dành riêng cho người đi bộ", "", qbg() + signR(180, 96, 72, "ped", "q13"));
  Q["1-4"] = () => wrap("q14", QW, QH, "Biển I.423: vị trí người đi bộ sang ngang", "", qbg() + signI(180, 96, 70, "cross", "q14"));
  Q["1-5"] = () => { // 3 bước: hình khối -> màu sắc -> biểu tượng
    const id = "q15";
    let g = qbg();
    g += `<g filter="url(#${id}s)"><circle cx="70" cy="90" r="40" fill="none" stroke="${C.navy}" stroke-width="7" stroke-dasharray="3 0"/></g>`;
    g += `<g filter="url(#${id}s)"><circle cx="180" cy="90" r="40" fill="${C.yel}"/><path d="M180 50 A40 40 0 0 1 180 130 Z" fill="${C.red}"/></g>`;
    g += `<g filter="url(#${id}s)"><circle cx="290" cy="90" r="40" fill="${C.wht}" stroke="${C.red}" stroke-width="7"/></g>` + person(290, 114, 0.9, C.ink, "walk", { w: 6 });
    g += arrow(116, 90, 134, 90, C.grn, 5) + arrow(226, 90, 244, 90, C.grn, 5);
    // 3 chấm đánh số 1,2,3
    [70, 180, 290].forEach((x, i) => { for (let k = 0; k <= i; k++) g += `<circle cx="${n1(x - i * 7 + k * 14)}" cy="156" r="5" fill="${C.navy}"/>`; });
    return wrap(id, QW, QH, "Ba bước nhận biển: hình khối, màu sắc, biểu tượng", "", g);
  };

  // ---------- Phần 3 ----------
  Q["2-0"] = () => { // xe dừng nhưng xe máy lao tới
    const id = "q20";
    let g = qbg("#EAF1E4");
    g += road(110, 80) + zebra(150, 120, 60, 62, 3).replace(/<rect/g, "<rect opacity='0.55'");
    g += `<rect x="0" y="100" width="${QW}" height="14" fill="${C.grayL}"/>`;
    g += person(168, 100, 1.2, C.navy, "stand") + trafficLight(250, 54, 0.55, "g");
    g += car(210, 160, 0.7, C.aspD, C.asp, C.aspL);
    g += moto(20, 168, 0.95, C.ink, C.asp) + wave(84, 150, 1, C.red, 3);
    return wrap(id, QW, QH, "Xe phía trước đã dừng nhưng vẫn có xe máy lao tới từ bên trái", "", g);
  };
  Q["2-1"] = () => { // thứ tự đèn dọc
    const id = "q21";
    let g = qbg();
    g += `<g filter="url(#${id}s)">` + trafficLight(180, 82, 1.35, "all") + `</g>`;
    return wrap(id, QW, QH, "Đèn xe cơ giới xếp dọc: đỏ, vàng, xanh", "", g);
  };
  Q["2-2"] = () => { // đèn xanh nhấp nháy
    const id = "q22";
    let g = qbg("#EAF1E4");
    g += `<rect x="0" y="130" width="${QW}" height="60" fill="${C.asp}"/>` + `<rect x="0" y="118" width="${QW}" height="14" fill="${C.grayL}"/>`;
    g += pedPanel(250, 62, 1.5, "g");
    // tia nhấp nháy
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.2, x1 = 250 + Math.cos(a) * 46, y1 = 62 + Math.sin(a) * 46, x2 = 250 + Math.cos(a) * 58, y2 = 62 + Math.sin(a) * 58; g += `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" stroke="${C.grn}" stroke-width="4" stroke-linecap="round"/>`; }
    g += person(110, 118, 1.3, C.navy, "stand") + pauseIcon(166, 54, 13);
    return wrap(id, QW, QH, "Đèn xanh người đi bộ nhấp nháy: không bắt đầu qua đường", "", g);
  };
  Q["2-3"] = () => { // thứ tự ưu tiên: CSGT > đèn > biển > vạch
    const id = "q23";
    let g = qbg();
    const xs = [48, 136, 224, 312];
    // CSGT (giơ tay)
    g += `<g filter="url(#${id}s)"><circle cx="${xs[0]}" cy="84" r="34" fill="${C.wht}"/></g>` + person(xs[0], 112, 1.0, C.navy, "raise") + `<rect x="${xs[0] - 12}" y="${48}" width="24" height="5" rx="2" fill="${C.red}"/>`;
    g += `<g filter="url(#${id}s)"><circle cx="${xs[1]}" cy="84" r="34" fill="${C.wht}"/></g>` + trafficLight(xs[1], 84, 0.5, "all");
    g += `<g filter="url(#${id}s)"><circle cx="${xs[2]}" cy="84" r="34" fill="${C.wht}"/></g>` + signW(xs[2], 86, 21, "", id);
    g += `<g filter="url(#${id}s)"><circle cx="${xs[3]}" cy="84" r="34" fill="${C.wht}"/></g><rect x="${xs[3] - 22}" y="58" width="44" height="52" fill="${C.asp}" rx="4"/>` + zebra(xs[3] - 16, 64, 32, 40, 3);
    [0, 1, 2].forEach((i) => { g += arrow(xs[i] + 38, 84, xs[i + 1] - 38, 84, C.grn, 4); });
    [0, 1, 2, 3].forEach((i) => { for (let k = 0; k <= i; k++) g += `<circle cx="${n1(xs[i] - i * 6 + k * 12)}" cy="148" r="4.4" fill="${C.navy}"/>`; });
    return wrap(id, QW, QH, "Thứ tự ưu tiên: Cảnh sát giao thông, đèn, biển báo, vạch kẻ", "", g);
  };
  Q["2-4"] = () => { // 4 bước (rút gọn)
    const id = "q24";
    let g = qbg();
    const xs = [54, 140, 226, 312], y = 90;
    g += `<path d="M${xs[0]} ${y} H${xs[3]}" stroke="${C.creamD}" stroke-width="8" stroke-linecap="round"/>`;
    xs.forEach((x) => { g += `<g filter="url(#${id}s)"><circle cx="${x}" cy="${y}" r="32" fill="${C.wht}" stroke="${C.navy}" stroke-width="3.2"/></g>`; });
    g += footprints(xs[0], y + 12, 0.9, C.navy) + ear(xs[1] - 2, y + 2, 0.62, C.navy, 6.4) + trafficLight(xs[2], y - 2, 0.5, "g");
    g += `<clipPath id="${id}c"><circle cx="${xs[3]}" cy="${y}" r="29"/></clipPath><g clip-path="url(#${id}c)"><rect x="${xs[3] - 32}" y="${y - 32}" width="64" height="64" fill="${C.asp}"/>` + zebra(xs[3] - 26, y - 28, 52, 58, 4) + `</g>`;
    [0, 1, 2, 3].forEach((i) => { for (let k = 0; k <= i; k++) g += `<circle cx="${n1(xs[i] - i * 6 + k * 12)}" cy="156" r="4.6" fill="${C.navy}"/>`; });
    return wrap(id, QW, QH, "Bốn bước qua đường: dừng, nghe, chờ đèn xanh, đi thẳng", "", g);
  };
  Q["2-5"] = () => { // nắm trên khuỷu tay người dẫn
    const id = "q25";
    let g = qbg();
    g += guideArm(140, 98, 0.72, id);
    g += footprints(250, 160, 0.75, C.navy);
    return wrap(id, QW, QH, "Nắm nhẹ phía trên khuỷu tay và bước sau nửa bước chân", "", g);
  };

  window.PAGE_ART = {};
  Object.keys(P).forEach((k) => { window.PAGE_ART[k] = P[k](); });
  window.QUIZ_ART = {};
  Object.keys(Q).forEach((k) => { window.QUIZ_ART[k] = Q[k](); });
})();
