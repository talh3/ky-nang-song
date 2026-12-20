/* =========================================================================
   hands.js – Bộ vẽ hình SVG bàn tay (Bài 1: Bàn tay sạch xinh)
   Mỗi bàn tay được dựng từ các "ống tròn" (ngón tay) + lòng bàn tay bo góc,
   có viền đều nên nhìn gọn, không bị méo như vẽ tay từng đường.
   Cách dùng: file này nạp trước script.js, script.js sẽ ghi đè SVG_SCENES["0-1".."0-10"].
   ========================================================================= */
(function () {
  const EDGE = "#A9642F";
  const SKIN_A = "#FAD2AC";
  const SKIN_B = "#F1BC8E";
  const D2R = Math.PI / 180;

  const META = {
    1: { t: "Bước 1: Mở vòi nước và làm ướt tay", l: "MỞ VÒI • LÀM ƯỚT TAY", pill: "#0284C7", badge: "#0284C7", bg: ["#E0F2FE", "#F0F9FF"] },
    2: { t: "Bước 2: Lấy xà phòng", l: "LẤY XÀ PHÒNG", pill: "#059669", badge: "#059669", bg: ["#ECFDF5", "#F0F9FF"] },
    3: { t: "Bước 3: Chà hai lòng bàn tay", l: "XOA TRÒN HAI LÒNG TAY", pill: "#1E5F94", badge: "#0284C7", bg: ["#E0F2FE", "#F0F9FF"] },
    4: { t: "Bước 4: Chà mu bàn tay và kẽ ngoài", l: "CHÀ MU TAY &amp; KẼ NGOÀI", pill: "#1E5F94", badge: "#0284C7", bg: ["#E0F2FE", "#F0F9FF"] },
    5: { t: "Bước 5: Miết các kẽ trong ngón tay", l: "MIẾT CÁC KẼ TRONG NGÓN", pill: "#1E5F94", badge: "#0284C7", bg: ["#F0F9FF", "#E0F2FE"] },
    6: { t: "Bước 6: Chà mặt ngoài các ngón tay", l: "MÓC &amp; XOAY MẶT NGOÀI NGÓN", pill: "#1E5F94", badge: "#0284C7", bg: ["#E0F2FE", "#F0F9FF"] },
    7: { t: "Bước 7: Xoay ngón tay cái", l: "XOAY NGÓN TAY CÁI", pill: "#0F766E", badge: "#0D9488", bg: ["#ECFDF5", "#E0F2FE"] },
    8: { t: "Bước 8: Xoay các đầu ngón tay", l: "XOAY 5 ĐẦU NGÓN TAY", pill: "#0F766E", badge: "#0D9488", bg: ["#F0FDFA", "#E0F2FE"] },
    9: { t: "Bước 9: Chà cổ tay và xả sạch nước", l: "CHÀ CỔ TAY • XẢ SẠCH BỌT", pill: "#1E5F94", badge: "#0284C7", bg: ["#E0F2FE", "#F0F9FF"] },
    10: { t: "Bước 10: Tắt vòi nước và lau khô tay", l: "TẮT VÒI • LAU KHÔ TỪNG NGÓN", pill: "#059669", badge: "#059669", bg: ["#ECFDF5", "#F0F9FF"] }
  };

  const f1 = (n) => Math.round(n * 10) / 10;

  /* ---------- Một ngón tay: đường gấp khúc xuất phát từ gốc ngón ---------- */
  function fingerPts(bx, by, f) {
    const pts = [[bx, by]];
    let a = f.a * D2R;
    if (f.bend) {
      const l1 = f.l * 0.56, l2 = f.l * 0.5;
      let p = [bx + Math.sin(a) * l1, by - Math.cos(a) * l1];
      pts.push(p);
      a += f.bend * D2R;
      pts.push([p[0] + Math.sin(a) * l2, p[1] - Math.cos(a) * l2]);
    } else {
      pts.push([bx + Math.sin(a) * f.l, by - Math.cos(a) * f.l]);
    }
    return pts;
  }
  const ptsStr = (pts) => pts.map((p) => f1(p[0]) + "," + f1(p[1])).join(" ");

  const POSE = {
    flat: [{ a: -5, l: 46 }, { a: -1, l: 52 }, { a: 2, l: 48 }, { a: 6, l: 38 }],
    spread: [{ a: -15, l: 46 }, { a: -5, l: 52 }, { a: 5, l: 48 }, { a: 15, l: 38 }],
    close: [{ a: -2, l: 46 }, { a: 0, l: 52 }, { a: 1, l: 48 }, { a: 3, l: 38 }],
    bunch: [{ a: 12, l: 40, bend: -34 }, { a: 4, l: 46, bend: -24 }, { a: -4, l: 44, bend: 22 }, { a: -12, l: 36, bend: 32 }],
    hook: [{ a: -2, l: 46, bend: 105 }, { a: 0, l: 52, bend: 105 }, { a: 2, l: 48, bend: 105 }, { a: 4, l: 38, bend: 105 }]
  };
  const BASE = [[-21, -60, 13.5], [-7, -64, 14], [7, -62, 14], [20, -57, 12.5]];

  /* ---------- Một bàn tay hoàn chỉnh ---------- */
  function hand(o) {
    const x = o.x || 0, y = o.y || 0, rot = o.rot || 0, s = o.s || 1;
    const view = o.view || "palm";
    const skin = o.skin || SKIN_A;
    const cuff = o.cuff === undefined ? "#3B82F6" : o.cuff;
    const fingers = typeof o.fingers === "string" ? POSE[o.fingers] : (o.fingers || POSE.flat);
    const thumb = o.thumb || { a: -52, l: 36, bend: 28 };

    const palmPath = "M-24 -66 Q-31 -66 -31 -57 L-30 -14 Q-29 8 -12 9 L12 9 Q29 8 30 -14 L31 -57 Q31 -66 24 -66 Z";
    let g = "";

    // 1) viền lòng bàn tay
    g += `<path d="${palmPath}" fill="${skin}" stroke="${EDGE}" stroke-width="2.4" stroke-linejoin="round"/>`;

    // 2) ngón cái (nằm dưới lòng bàn tay một chút)
    if (thumb !== false) {
      const tp = fingerPts(-26, -20, thumb);
      g += `<polyline points="${ptsStr(tp)}" fill="none" stroke="${EDGE}" stroke-width="19.5" stroke-linecap="round" stroke-linejoin="round"/>`;
      g += `<polyline points="${ptsStr(tp)}" fill="none" stroke="${skin}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>`;
      if (view === "back") g += nail(tp, 15);
    }

    // 3) bốn ngón (vẽ từ út tới trỏ)
    for (let i = 3; i >= 0; i--) {
      const b = BASE[i], fp = fingerPts(b[0], b[1], fingers[i]);
      g += `<polyline points="${ptsStr(fp)}" fill="none" stroke="${EDGE}" stroke-width="${b[2] + 4.2}" stroke-linecap="round" stroke-linejoin="round"/>`;
      g += `<polyline points="${ptsStr(fp)}" fill="none" stroke="${skin}" stroke-width="${b[2]}" stroke-linecap="round" stroke-linejoin="round"/>`;
      if (view === "back") g += nail(fp, b[2]);
    }

    // 4) phủ lại lòng bàn tay (che gốc ngón, không viền)
    g += `<path d="${palmPath}" fill="${skin}"/>`;

    // 5) đường chỉ tay / khớp ngón
    if (view === "palm") {
      g += `<path d="M-19 -22 Q-2 -14 17 -30" fill="none" stroke="${EDGE}" stroke-width="1.8" stroke-linecap="round" opacity="0.38"/>`;
      g += `<path d="M-15 -42 Q0 -35 18 -46" fill="none" stroke="${EDGE}" stroke-width="1.8" stroke-linecap="round" opacity="0.3"/>`;
    } else {
      g += `<path d="M-19 -52 Q-14 -56 -9 -52 M-5 -55 Q0 -59 5 -55 M9 -54 Q14 -58 19 -54" fill="none" stroke="${EDGE}" stroke-width="1.6" stroke-linecap="round" opacity="0.4"/>`;
    }

    // 6) tay áo
    if (cuff) g += `<rect x="-25" y="3" width="50" height="27" rx="8" fill="${cuff}" stroke="#1E293B" stroke-width="2"/><rect x="-25" y="9" width="50" height="4" fill="#fff" opacity="0.28"/>`;

    const sx = o.flip ? -s : s;
    return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${f1(sx)},${s})">${g}</g>`;
  }
  function nail(pts, w) {
    const e = pts[pts.length - 1], p = pts[pts.length - 2];
    const dx = e[0] - p[0], dy = e[1] - p[1], L = Math.hypot(dx, dy) || 1;
    const ux = dx / L, uy = dy / L;
    const a = [e[0] - ux * 7, e[1] - uy * 7];
    return `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(e[0] - ux * 1.5)}" y2="${f1(e[1] - uy * 1.5)}" stroke="#FFE9D6" stroke-width="${f1(w * 0.55)}" stroke-linecap="round" opacity="0.95"/>`;
  }

  /* ---------- Vật dụng ---------- */
  function bubble(id, cx, cy, r) {
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id}_bub)" stroke="#38BDF8" stroke-width="${f1(Math.max(1, r / 11))}"/><ellipse cx="${f1(cx - r * 0.32)}" cy="${f1(cy - r * 0.34)}" rx="${f1(r * 0.28)}" ry="${f1(r * 0.17)}" transform="rotate(-35 ${f1(cx - r * 0.32)} ${f1(cy - r * 0.34)})" fill="#fff" opacity="0.95"/>`;
  }
  function bubbles(id, list) { return list.map((b) => bubble(id, b[0], b[1], b[2])).join(""); }

  function circArrow(cx, cy, r, a0, a1, color, w) {
    // cung tròn từ a0 → a1 (độ, theo chiều kim đồng hồ) có mũi tên ở cuối
    const p = (a) => [cx + r * Math.cos(a * D2R), cy + r * Math.sin(a * D2R)];
    const s = p(a0), e = p(a1), large = ((a1 - a0 + 360) % 360) > 180 ? 1 : 0;
    const ta = (a1 + 90) * D2R, hx = e[0], hy = e[1], k = 9;
    const t1 = [hx + Math.cos(ta) * k + Math.cos(ta + 2.5) * 0, hy + Math.sin(ta) * k];
    const n = [Math.cos(ta + Math.PI / 2), Math.sin(ta + Math.PI / 2)];
    const tip = [hx + Math.cos(ta) * k, hy + Math.sin(ta) * k];
    const b1 = [hx + n[0] * 7, hy + n[1] * 7], b2 = [hx - n[0] * 7, hy - n[1] * 7];
    return `<path d="M${f1(s[0])} ${f1(s[1])} A${r} ${r} 0 ${large} 1 ${f1(e[0])} ${f1(e[1])}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${f1(tip[0])},${f1(tip[1])} ${f1(b1[0])},${f1(b1[1])} ${f1(b2[0])},${f1(b2[1])}" fill="${color}"/>`;
  }
  function arrowLR(x1, x2, y, color) {
    return `<path d="M${x1 + 4} ${y} H${x2 - 4}" stroke="${color}" stroke-width="4.5" stroke-linecap="round"/><polygon points="${x1 + 10},${y - 9} ${x1 - 6},${y} ${x1 + 10},${y + 9}" fill="${color}"/><polygon points="${x2 - 10},${y - 9} ${x2 + 6},${y} ${x2 - 10},${y + 9}" fill="${color}"/>`;
  }
  function tap(id, x, y, o) {
    o = o || {};
    // x,y = vị trí vòi nước (miệng vòi hướng xuống). Thân đứng bên trái, cong sang phải.
    const body = `M${x - 34} ${y + 96} V${y + 18} Q${x - 34} ${y - 6} ${x - 10} ${y - 6} H${x + 16} Q${x + 34} ${y - 6} ${x + 34} ${y + 12} V${y + 18}`;
    let s = `<path d="${body}" fill="none" stroke="#64748B" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<path d="${body}" fill="none" stroke="#CBD5E1" stroke-width="13.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<path d="${body}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.85" transform="translate(-2.5,-2.5)"/>`;
    s += `<rect x="${x + 22}" y="${y + 16}" width="24" height="12" rx="4" fill="#94A3B8" stroke="#475569" stroke-width="2"/>`;
    // tay gạt
    if (o.off) {
      s += `<rect x="${x - 40}" y="${y - 24}" width="44" height="11" rx="5" fill="#EF4444" stroke="#7F1D1D" stroke-width="2" transform="rotate(-8 ${x - 18} ${y - 18})"/>`;
    } else {
      s += `<rect x="${x - 54}" y="${y - 22}" width="46" height="11" rx="5" fill="#3B82F6" stroke="#1E3A8A" stroke-width="2" transform="rotate(-28 ${x - 31} ${y - 16})"/>`;
    }
    s += `<rect x="${x - 17}" y="${y - 14}" width="14" height="10" rx="3" fill="#94A3B8" stroke="#475569" stroke-width="2"/>`;
    return s;
  }
  function water(id, x, y1, y2, w) {
    return `<rect x="${f1(x - w / 2)}" y="${y1}" width="${w}" height="${y2 - y1}" rx="${f1(w / 2)}" fill="url(#${id}_water)" opacity="0.92"/><rect x="${f1(x - w / 4)}" y="${y1 + 4}" width="${f1(w / 5)}" height="${y2 - y1 - 14}" rx="1.5" fill="#fff" opacity="0.7"/>`;
  }
  function drops(list, color) {
    return list.map((d) => `<path d="M${d[0]} ${d[1] - d[2]} Q${d[0] + d[2] * 0.9} ${d[1] + d[2] * 0.2} ${d[0]} ${d[1] + d[2] * 0.8} Q${d[0] - d[2] * 0.9} ${d[1] + d[2] * 0.2} ${d[0]} ${d[1] - d[2]} Z" fill="${color || "#38BDF8"}" opacity="0.9"/>`).join("");
  }
  function sparkle(x, y, r, c) {
    return `<path d="M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r} Z" fill="${c || "#FACC15"}"/>`;
  }
  function pill(text, x, y, w, fill, color) {
    return `<rect x="${x}" y="${y}" width="${w}" height="20" rx="10" fill="${fill}" stroke="#fff" stroke-width="2"/><text x="${x + w / 2}" y="${y + 13.6}" font-family="Be Vietnam Pro,Arial,sans-serif" font-size="10" font-weight="700" fill="${color || "#1E293B"}" text-anchor="middle">${text}</text>`;
  }

  /* ---------- Khung chung cho mỗi hình ---------- */
  function frame(n, inner) {
    const m = META[n], id = "h" + n;
    let grid = "";
    for (let i = 1; i <= 7; i++) grid += `<line x1="${i * 45}" y1="0" x2="${i * 45}" y2="200" stroke="#BAE6FD" stroke-width="1" opacity="0.5"/>`;
    for (let j = 1; j <= 4; j++) grid += `<line x1="0" y1="${j * 40}" x2="360" y2="${j * 40}" stroke="#BAE6FD" stroke-width="1" opacity="0.5"/>`;
    const plainLen = m.l.replace(/&amp;/g, "&").length;
    const pw = Math.min(330, Math.max(120, Math.round(plainLen * 8.4 + 34)));
    return `<svg viewBox="0 0 360 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${m.t}"><defs>`
      + `<linearGradient id="${id}_bg" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="${m.bg[0]}"/><stop offset="100%" stop-color="${m.bg[1]}"/></linearGradient>`
      + `<linearGradient id="${id}_water" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#7DD3FC"/><stop offset="100%" stop-color="#0284C7"/></linearGradient>`
      + `<radialGradient id="${id}_bub" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#fff" stop-opacity="0.96"/><stop offset="65%" stop-color="#E0F2FE" stop-opacity="0.84"/><stop offset="100%" stop-color="#38BDF8" stop-opacity="0.65"/></radialGradient>`
      + `</defs><rect width="360" height="260" rx="18" fill="url(#${id}_bg)"/>${grid}`
      + `<rect x="0" y="200" width="360" height="60" fill="#CBD5E1" opacity="0.45"/><rect x="0" y="196" width="360" height="8" fill="#fff" opacity="0.82"/>`
      + inner
      + `<circle cx="322" cy="36" r="22" fill="#fff" opacity="0.9"/><circle cx="322" cy="36" r="18" fill="${m.badge}"/><text x="322" y="${n > 9 ? 41.2 : 41.8}" font-family="Be Vietnam Pro,Arial,sans-serif" font-size="${n > 9 ? 15 : 16}" font-weight="800" fill="#fff" text-anchor="middle">${n}</text>`
      + `<rect x="${(360 - pw) / 2}" y="222" width="${pw}" height="24" rx="12" fill="${m.pill}" stroke="#fff" stroke-width="2"/><text x="180" y="238" font-family="Be Vietnam Pro,Arial,sans-serif" font-size="11" font-weight="700" fill="#fff" text-anchor="middle">${m.l}</text>`
      + `<rect x="1.5" y="1.5" width="357" height="257" rx="16.5" fill="none" stroke="#fff" stroke-opacity="0.72" stroke-width="2"/></svg>`;
  }

  /* =====================  10 CẢNH  ===================== */
  const S = {};

  // 1. Mở vòi – làm ướt tay
  S[1] = () => {
    const id = "h1";
    let g = `<ellipse cx="180" cy="188" rx="118" ry="20" fill="#F8FAFC" stroke="#94A3B8" stroke-width="3"/><ellipse cx="180" cy="188" rx="96" ry="13" fill="#DBEAFE"/>`;
    g += tap(id, 205, 36);
    g += hand({ x: 150, y: 192, rot: 24, s: 0.8, skin: SKIN_A, cuff: "#3B82F6" });
    g += hand({ x: 222, y: 192, rot: -24, s: 0.8, flip: true, skin: SKIN_B, cuff: "#F59E0B" });
    g += water(id, 239, 64, 128, 11);
    g += drops([[232, 140, 6], [248, 142, 5], [221, 128, 4.5], [258, 128, 4]]);
    g += bubble(id, 96, 70, 10) + bubble(id, 76, 112, 7) + bubble(id, 298, 126, 9);
    g += sparkle(88, 150, 7);
    return g;
  };

  // 2. Lấy xà phòng
  S[2] = () => {
    const id = "h2";
    let g = `<ellipse cx="128" cy="196" rx="52" ry="7" fill="#94A3B8" opacity="0.3"/>`;
    // chai xà phòng
    g += `<rect x="92" y="104" width="72" height="92" rx="16" fill="#38BDF8" stroke="#0C4A6E" stroke-width="2.6"/>`;
    g += `<rect x="100" y="112" width="10" height="70" rx="5" fill="#fff" opacity="0.4"/>`;
    g += `<rect x="108" y="128" width="40" height="38" rx="8" fill="#fff" stroke="#0C4A6E" stroke-width="2"/><circle cx="128" cy="146" r="9" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>`;
    g += `<rect x="116" y="88" width="24" height="18" rx="4" fill="#0284C7" stroke="#0C4A6E" stroke-width="2.4"/>`;
    g += `<rect x="124" y="64" width="8" height="26" rx="3" fill="#CBD5E1" stroke="#475569" stroke-width="2"/>`;
    g += `<path d="M110 62 H164 Q176 62 176 74 V80" fill="none" stroke="#475569" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M110 62 H164 Q176 62 176 74 V80" fill="none" stroke="#CBD5E1" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    g += `<path d="M128 22 V46" stroke="#F97316" stroke-width="5" stroke-linecap="round"/><polygon points="118,44 138,44 128,58" fill="#F97316"/>`;
    g += pill("Ấn 1–2 lần", 62, 24, 70, "#FDE047");
    // bàn tay hứng xà phòng
    g += hand({ x: 252, y: 190, rot: -14, s: 0.8, skin: SKIN_A, cuff: "#F59E0B", thumb: { a: -60, l: 34, bend: 30 } });
    g += `<path d="M176 86 Q176 118 214 156" fill="none" stroke="#38BDF8" stroke-width="0"/>`;
    g += drops([[176, 100, 7]], "#38BDF8");
    g += `<ellipse cx="236" cy="168" rx="17" ry="9" fill="#fff" stroke="#38BDF8" stroke-width="2.2" transform="rotate(-14 236 168)"/><ellipse cx="231" cy="165" rx="6" ry="3" fill="#BAE6FD" transform="rotate(-14 231 165)"/>`;
    g += bubble(id, 280, 120, 9) + bubble(id, 300, 92, 7) + bubble(id, 220, 128, 6);
    g += sparkle(318, 140, 7);
    return g;
  };

  // 3. Chà hai lòng bàn tay
  S[3] = () => {
    const id = "h3";
    let g = `<circle cx="180" cy="130" r="82" fill="#BAE6FD" opacity="0.4"/>`;
    g += hand({ x: 158, y: 188, rot: 16, s: 0.84, skin: SKIN_A, cuff: "#3B82F6", fingers: "close", thumb: { a: -30, l: 30, bend: 18 } });
    g += hand({ x: 202, y: 188, rot: -16, s: 0.84, flip: true, skin: SKIN_B, cuff: "#F59E0B", fingers: "close", thumb: { a: -30, l: 30, bend: 18 } });
    g += circArrow(180, 118, 56, 200, 330, "#0284C7", 5);
    g += circArrow(180, 148, 56, 20, 150, "#0284C7", 5);
    g += bubbles(id, [[180, 116, 20], [160, 100, 13], [204, 104, 14], [176, 140, 12], [100, 70, 10], [262, 76, 11], [90, 160, 8], [270, 160, 8]]);
    g += sparkle(70, 118, 8) + sparkle(292, 116, 8, "#38BDF8");
    return g;
  };

  // 4. Chà mu bàn tay + kẽ ngoài
  S[4] = () => {
    const id = "h4";
    let g = "";
    // tay dưới: úp, nhìn thấy mu bàn tay, chỉ về bên phải
    g += hand({ x: 86, y: 150, rot: 90, s: 0.88, view: "back", skin: SKIN_A, cuff: "#3B82F6", fingers: "close", thumb: { a: -48, l: 34, bend: 26 } });
    // tay trên: lòng bàn tay áp lên mu, các ngón xòe luồn vào kẽ
    g += hand({ x: 100, y: 118, rot: 80, s: 0.86, view: "palm", skin: SKIN_B, cuff: "#F59E0B", fingers: "spread", thumb: { a: -40, l: 30, bend: 20 } });
    g += bubbles(id, [[172, 140, 12], [208, 128, 14], [236, 148, 9], [150, 168, 8], [272, 96, 9], [64, 80, 8]]);
    g += arrowLR(90, 270, 52, "#0284C7");
    g += pill("Đổi bên tay", 125, 184, 110, "#FDE047");
    g += sparkle(300, 150, 8);
    return g;
  };

  // 5. Miết các kẽ trong (lòng bàn tay áp nhau, các ngón đan chéo)
  S[5] = () => {
    const id = "h5";
    let g = `<circle cx="190" cy="120" r="70" fill="#BAE6FD" opacity="0.35"/>`;
    const A = { x: 144, y: 188, rot: 26, s: 0.84, skin: SKIN_A, cuff: "#3B82F6", fingers: "spread", thumb: { a: -24, l: 28, bend: 14 } };
    const B = { x: 224, y: 188, rot: -26, s: 0.84, flip: true, skin: SKIN_B, cuff: "#F59E0B", fingers: "spread", thumb: { a: -24, l: 28, bend: 14 } };
    g += hand(A) + hand(B);
    g += bubbles(id, [[186, 96, 11], [180, 130, 14], [210, 118, 9], [150, 120, 8], [250, 80, 9]]);
    g += `<path d="M62 86 V148" stroke="#0284C7" stroke-width="4.5" stroke-linecap="round"/><polygon points="52,96 62,78 72,96" fill="#0284C7"/><polygon points="52,138 62,156 72,138" fill="#0284C7"/>`;
    g += sparkle(300, 150, 8);
    return g;
  };

  // 6. Móc ngón tay + chà mặt ngoài ngón
  S[6] = () => {
    const id = "h6";
    let g = `<circle cx="180" cy="128" r="72" fill="#BAE6FD" opacity="0.35"/>`;
    g += hand({ x: 94, y: 130, rot: 90, s: 0.86, skin: SKIN_A, cuff: "#3B82F6", fingers: "hook", thumb: { a: -50, l: 32, bend: 20 } });
    g += hand({ x: 266, y: 128, rot: -90, s: 0.86, skin: SKIN_B, cuff: "#F59E0B", fingers: "hook", thumb: { a: 50, l: 32, bend: -20 } });
    g += bubbles(id, [[180, 118, 13], [164, 160, 9], [200, 98, 9], [132, 176, 8], [236, 172, 8]]);
    g += arrowLR(120, 240, 52, "#0284C7");
    g += sparkle(60, 70, 8) + sparkle(300, 170, 7, "#38BDF8");
    return g;
  };

  // 7. Xoay ngón tay cái
  S[7] = () => {
    const id = "h7";
    let g = `<circle cx="180" cy="120" r="70" fill="#BAE6FD" opacity="0.35"/>`;
    const sk = SKIN_A, sk2 = SKIN_B;
    const capsule = (x1, y1, x2, y2, w, fill) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${EDGE}" stroke-width="${w + 4.2}" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${fill}" stroke-width="${w}" stroke-linecap="round"/>`;
    // tay trái: nắm tay có ngón cái dựng lên
    g += `<rect x="146" y="128" width="64" height="56" rx="18" fill="${sk}" stroke="${EDGE}" stroke-width="2.4"/>`;
    g += capsule(180, 130, 180, 64, 22, sk);
    g += `<path d="M172 80 Q180 74 188 80" fill="none" stroke="#FFE9D6" stroke-width="6" stroke-linecap="round"/>`;
    // cổ tay áo trái
    g += `<rect x="150" y="176" width="56" height="30" rx="8" fill="#3B82F6" stroke="#1E293B" stroke-width="2"/>`;
    // tay phải: nắm quanh ngón cái
    g += capsule(210, 104, 236, 104, 16, sk2) + capsule(150, 104, 212, 104, 16, sk2);
    g += capsule(146, 120, 214, 120, 16, sk2) + capsule(148, 136, 212, 136, 16, sk2);
    g += `<rect x="212" y="96" width="46" height="52" rx="14" fill="${sk2}" stroke="${EDGE}" stroke-width="2.4"/>`;
    g += `<rect x="248" y="104" width="38" height="46" rx="8" fill="#F59E0B" stroke="#1E293B" stroke-width="2"/>`;
    g += capsule(150, 104, 212, 104, 16, sk2) + capsule(146, 120, 214, 120, 16, sk2) + capsule(148, 136, 212, 136, 16, sk2);
    g += circArrow(180, 98, 52, 205, 335, "#0D9488", 5);
    g += bubbles(id, [[180, 102, 12], [168, 126, 9], [196, 132, 8], [110, 70, 9], [262, 62, 10], [100, 150, 7]]);
    g += pill("Đổi bên ngón cái", 112, 180, 136, "#FDE047");
    g += sparkle(300, 150, 8);
    return g;
  };

  // 8. Xoay đầu ngón tay trong lòng bàn tay
  S[8] = () => {
    const id = "h8";
    let g = "";
    g += hand({ x: 62, y: 178, rot: 90, s: 0.9, skin: SKIN_A, cuff: "#3B82F6", fingers: "close", thumb: { a: -46, l: 32, bend: 22 } });
    g += hand({ x: 128, y: 66, rot: 180, s: 0.82, flip: true, skin: SKIN_B, cuff: "#F59E0B", fingers: "bunch", thumb: { a: -38, l: 30, bend: 40 } });
    g += circArrow(124, 176, 34, 210, 340, "#0D9488", 5);
    g += bubbles(id, [[128, 168, 10], [100, 188, 8], [226, 120, 10], [270, 80, 9], [250, 170, 8]]);
    g += sparkle(300, 130, 8) + sparkle(220, 60, 8, "#38BDF8");
    return g;
  };

  // 9. Chà cổ tay + xả sạch bọt
  S[9] = () => {
    const id = "h9";
    let g = `<rect x="86" y="18" width="188" height="14" rx="7" fill="#94A3B8" stroke="#475569" stroke-width="2.4"/>`;
    for (let i = 0; i < 6; i++) g += `<rect x="${104 + i * 30}" y="34" width="5" height="90" rx="2.5" fill="url(#h9_water)" opacity="0.6"/>`;
    // tay trái duỗi ngang, mu bàn tay hướng lên
    g += hand({ x: 112, y: 136, rot: 90, s: 0.86, view: "back", skin: SKIN_A, cuff: "#3B82F6", fingers: "close", thumb: { a: -48, l: 32, bend: 24 } });
    // tay phải nắm cổ tay từ bên dưới
    const sk2 = SKIN_B;
    const cap = (x, y1, y2, w) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${EDGE}" stroke-width="${w + 4.2}" stroke-linecap="round"/><line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${sk2}" stroke-width="${w}" stroke-linecap="round"/>`;
    g += `<rect x="96" y="162" width="46" height="30" rx="12" fill="#F59E0B" stroke="#1E293B" stroke-width="2"/>`;
    g += `<rect x="94" y="144" width="50" height="30" rx="13" fill="${sk2}" stroke="${EDGE}" stroke-width="2.4"/>`;
    g += cap(102, 176, 114, 11) + cap(114, 178, 110, 11) + cap(126, 178, 110, 11) + cap(137, 176, 114, 10);
    g += `<rect x="94" y="150" width="50" height="22" rx="10" fill="${sk2}"/>`;
    g += drops([[190, 150, 6], [236, 160, 5], [262, 152, 5], [76, 108, 4.5]]);
    g += bubbles(id, [[180, 176, 9], [232, 186, 8], [284, 100, 8], [50, 80, 7], [150, 100, 8]]);
    g += sparkle(318, 100, 7);
    return g;
  };

  // 10. Tắt vòi + lau khô
  S[10] = () => {
    const id = "h10";
    let g = tap(id, 84, 60, { off: true });
    g += `<circle cx="84" cy="116" r="0" fill="none"/>`;
    g += `<circle cx="118" cy="52" r="13" fill="#DC2626" stroke="#fff" stroke-width="2"/><path d="M112 46 L124 58 M124 46 L112 58" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>`;
    // khăn
    g += `<rect x="176" y="86" width="150" height="106" rx="16" fill="#fff" stroke="#10B981" stroke-width="3"/><rect x="176" y="86" width="150" height="14" rx="7" fill="#6EE7B7"/><rect x="176" y="176" width="150" height="14" rx="7" fill="#6EE7B7"/>`;
    for (let i = 0; i < 6; i++) g += `<line x1="${192 + i * 24}" y1="102" x2="${192 + i * 24}" y2="174" stroke="#D1FAE5" stroke-width="2"/>`;
    // hai bàn tay ép lên khăn
    g += hand({ x: 226, y: 190, rot: 10, s: 0.62, skin: SKIN_A, cuff: null, fingers: "close", thumb: { a: -38, l: 30, bend: 20 } });
    g += hand({ x: 276, y: 190, rot: -10, s: 0.62, flip: true, skin: SKIN_B, cuff: null, fingers: "close", thumb: { a: -38, l: 30, bend: 20 } });
    g += sparkle(150, 100, 9) + sparkle(344, 96, 8, "#38BDF8") + sparkle(60, 170, 7);
    g += pill("KHÓA VÒI", 40, 160, 90, "#DC2626", "#fff");
    return g;
  };

  window.HAND_SCENES = {};
  Object.keys(S).forEach((n) => { window.HAND_SCENES["0-" + n] = frame(+n, S[n]()); });
})();
