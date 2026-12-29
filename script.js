/* =========================================================================
   CẨM NANG ĐI ĐƯỜNG AN TOÀN – LỚP 4–5
   ========================================================================= */

const STORE_FONT = "kns_font_step";
const STORE_CONTRAST = "kns_contrast";

let currentLessonIdx = 0;
let currentPage = 0;
let currentPart = "theory";
let currentRate = 1.0;
let isPlaying = false;
let playToken = 0;
let firstRoute = true;
let practiceTimerId = null;
let practiceTimerLeft = 30;
let quizAnswers = {};

const $ = (id) => document.getElementById(id);
const audioEl = $("realAudioPlayer");

/* ---------------- Hình minh họa (art.js: PAGE_ART & QUIZ_ART, không chứa chữ) ---------------- */
const PAGE_SCENES = (typeof PAGE_ART !== "undefined") ? PAGE_ART : {};
const QUIZ_SCENES = (typeof QUIZ_ART !== "undefined") ? QUIZ_ART : {};

function openArtModal(title, svgHtml) {
  const modal = $("artModal");
  if (!modal) return;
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
  const svgHtml = PAGE_SCENES[key] || PAGE_SCENES["0-0"] || "";

  container.innerHTML = `
    <div class="svg-art-wrap">
      <button type="button" class="svg-zoom-trigger" id="svgZoomTrigger" aria-label="Phóng to hình minh họa: ${esc(p.rightTitle)}">
        ${svgHtml}
      </button>
      <button type="button" class="svg-zoom-btn" id="svgZoomBtn">🔍 Xem hình lớn</button>
    </div>
    ${captionHtml}
  `;

  const openFn = () => openArtModal(p.rightTitle || captionText, svgHtml);
  $("svgZoomTrigger").addEventListener("click", openFn);
  $("svgZoomBtn").addEventListener("click", openFn);
}

/* ---------------- Tiện ích ---------------- */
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

function writeStore(key, value) {
  try { localStorage.setItem(key, typeof value === "string" ? value : JSON.stringify(value)); }
  catch (e) { /* bỏ qua nếu trình duyệt chặn localStorage */ }
}

function getLessons() {
  return (typeof GRADE1_LESSONS !== "undefined" && Array.isArray(GRADE1_LESSONS)) ? GRADE1_LESSONS : [];
}
function clampIdx(i) {
  const n = getLessons().length;
  const v = parseInt(i, 10);
  if (isNaN(v) || n === 0) return 0;
  return Math.min(Math.max(v, 0), n - 1);
}
function setAudioStatus(msg) {
  const el = $("audioStatus");
  if (el) el.textContent = msg || "";
}

/* ---------------- Thông tin nhóm & form nhúng ---------------- */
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
    const ytMatch = rawGuideUrl.match(
      /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtube-nocookie\.com\/embed\/|youtu\.be\/)([A-Za-z0-9_-]{11})/i
    );
    if (!rawGuideUrl) {
      guideArea.innerHTML = `
        <div class="video-placeholder-box">
          <div class="video-placeholder-ico" aria-hidden="true">🎬</div>
          <h3>Chưa có video hướng dẫn</h3>
          <p>Khu vực này để trống sẵn để nhóm đăng video hướng dẫn sau. Khi có video, chỉ cần dán đường dẫn vào biến <code>guideVideoUrl</code> trong <strong>data.js</strong>.</p>
        </div>`;
    } else if (ytMatch) {
      const ytId = ytMatch[1];
      const ytEmbedUrl = `https://www.youtube.com/embed/${ytId}`;
      const ytWatchUrl = `https://www.youtube.com/watch?v=${ytId}`;
      guideArea.innerHTML = `
        <div class="video-frame-box">
          <iframe
            src="${esc(ytEmbedUrl)}"
            title="Video hướng dẫn sử dụng sản phẩm"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
            loading="lazy"></iframe>
        </div>
        <p class="embed-note"><a href="${esc(ytWatchUrl)}" target="_blank" rel="noopener">Mở video trực tiếp trên YouTube</a> nếu trình duyệt chặn phát trong khung nhúng.</p>`;
    } else if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(rawGuideUrl)) {
      guideArea.innerHTML = `
        <div class="video-frame-box">
          <video controls preload="metadata" src="${esc(rawGuideUrl)}">Trình duyệt không hỗ trợ phát video.</video>
        </div>`;
    } else if (safeUrl(rawGuideUrl)) {
      guideArea.innerHTML = `
        <div class="video-frame-box">
          <iframe src="${esc(safeUrl(rawGuideUrl))}" title="Video hướng dẫn sử dụng" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>
        </div>`;
    }
  }

  const qaUrl = safeUrl(cfg.formQaEmbedUrl);
  const isShortFormsLink = /^https?:\/\/forms\.gle\//i.test(qaUrl);
  const isGoogleFormFull = /^https?:\/\/docs\.google\.com\/forms\/.*\/viewform/i.test(qaUrl);
  const qaEmbedUrl = (isGoogleFormFull && !/[?&]embedded=true\b/i.test(qaUrl))
    ? `${qaUrl}${qaUrl.includes("?") ? "&" : "?"}embedded=true`
    : qaUrl;

  $("qaDynamicArea").innerHTML = !qaUrl ? `
    <div class="empty-state">
      <div class="empty-ico" aria-hidden="true">💬</div>
      <h3>Mục hỏi đáp sắp mở</h3>
      <p>Nhóm đang chuẩn bị biểu mẫu để nhận câu hỏi và góp ý. Bạn có thể dán link Google Form hoặc Padlet vào biến <code>formQaEmbedUrl</code> trong <strong>data.js</strong>.</p>
    </div>` : isShortFormsLink ? `
    <div class="empty-state">
      <div class="empty-ico" aria-hidden="true">📝</div>
      <h3>Biểu mẫu hỏi đáp &amp; góp ý</h3>
      <p>Thầy cô và phụ huynh bấm nút bên dưới để mở biểu mẫu góp ý cho sản phẩm.</p>
      <a class="btn-blue" href="${esc(qaUrl)}" target="_blank" rel="noopener" style="margin-top:6px;">Mở biểu mẫu góp ý →</a>
    </div>` : `
    <div class="embed-frame-box tall">
      <iframe src="${esc(qaEmbedUrl)}" title="Biểu mẫu hỏi đáp và góp ý" loading="lazy"></iframe>
    </div>
    <p class="embed-note"><a href="${esc(qaUrl)}" target="_blank" rel="noopener">Mở biểu mẫu trong tab mới</a> nếu khung bên trên hiển thị chưa tốt.</p>`;
}

/* ---------------- Cỡ chữ & Dark Mode ---------------- */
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

/* ---------------- Điều hướng bằng hash ---------------- */
const TAB_TITLES = {
  home: "Trang chủ",
  lesson: "Giáo án & Sách nói",
  practice: "Thực hành và ôn tập",
  guide: "Hướng dẫn sử dụng",
  qa: "Hỏi đáp & Góp ý"
};

function go(hash) {
  if (location.hash === "#" + hash) route();
  else location.hash = hash;
}

function route() {
  const parts = location.hash.replace(/^#/, "").split("/");
  let tab = parts[0] || "home";
  if (!TAB_TITLES[tab]) tab = "home";

  stopVoice(); stopPracticeTimer(null);

  if (tab === "lesson") {
    const idx = parts[1] !== undefined ? clampIdx(parts[1]) : currentLessonIdx;
    const targetPart = parts[2] === "book" ? "book" : "theory";
    renderLesson(idx, false);
    setPart(targetPart, false);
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

  const siteName = (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.siteTitle) || "Cẩm Nang Kỹ Năng Sống";
  document.title = tab === "home" ? `${siteName} - Lớp 4–5` : `${TAB_TITLES[tab]} • ${siteName}`;

  window.scrollTo({ top: 0, behavior: "auto" });

  if (!firstRoute) {
    const headingId = { lesson: "currentLessonHeading", practice: "practiceHeading", guide: "guideHeading", qa: "qaHeading" }[tab];
    const target = headingId ? $(headingId) : $("main");
    if (target) target.focus({ preventScroll: true });
  }
  firstRoute = false;
}

/* ---------------- Trang chủ ---------------- */
function lessonMatches(l, kw) {
  if (normalize(l.grade).includes(kw)) return true;
  if (normalize(l.title).includes(kw)) return true;
  if (normalize(l.shortTitle).includes(kw)) return true;
  if (normalize(l.activities).includes(kw)) return true;
  if (normalize(`bai ${l.number}`).includes(kw)) return true;
  if (normalize(l.materials).includes(kw)) return true;
  if (Array.isArray(l.pages) && l.pages.some(p => normalize(p.rightTitle + " " + p.script).includes(kw))) return true;
  if (Array.isArray(l.theory) && l.theory.some(sec => {
    if (normalize(sec.heading).includes(kw)) return true;
    if (sec.content && normalize(sec.content).includes(kw)) return true;
    if (Array.isArray(sec.items) && sec.items.some(it => normalize(it).includes(kw))) return true;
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
        <h3>Không tìm thấy bài phù hợp</h3>
        <p>Thử từ khóa khác như "vỉa hè", "gạch dẫn hướng", "P.112", "W.209" hoặc "đèn tín hiệu".</p>
        <button type="button" class="btn-outline" id="emptyClearBtn">Xem tất cả bài</button>
      </div>`;
    $("emptyClearBtn").addEventListener("click", clearSearch);
    return;
  }

  el.innerHTML = list.map(lesson => {
    const pageCount = Array.isArray(lesson.pages) ? lesson.pages.length : 0;
    const quizCount = (LESSON_QUIZZES[lesson.id] || []).length;
    const dur = lesson.duration ? ` • ${esc(lesson.duration)}` : "";
    return `
      <a class="lesson-card" href="#lesson/${lesson.id}">
        <span class="lesson-num-circle" aria-hidden="true">${esc(lesson.number)}</span>
        <span class="lesson-card-body">
          <span class="lesson-card-title">${esc(lesson.title)}</span>
          <span class="lesson-card-sub">${esc(lesson.activities)}</span>
          <span class="lesson-card-meta">${pageCount} trang sách (có Braille) • ${quizCount} câu hỏi${dur}</span>
        </span>
        <span class="lesson-card-cta" aria-hidden="true">Mở bài →</span>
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

/* ---------------- Thanh chọn bài ---------------- */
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

/* ---------------- Giáo án & Sách nói ---------------- */
function renderTheorySection(sec) {
  let inner = "";
  if (Array.isArray(sec.items) && sec.items.length) {
    inner += `<ul class="theory-list">${sec.items.map(it => `<li>${esc(it)}</li>`).join("")}</ul>`;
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
  if (sec.table && Array.isArray(sec.table.headers) && Array.isArray(sec.table.rows)) {
    const ths = sec.table.headers.map(h => `<th>${esc(h)}</th>`).join("");
    const trs = sec.table.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("");
    inner += `<div class="theory-table-wrap"><table class="theory-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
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
  $("currentLessonActivityTag").textContent = `Hoạt động: ${lesson.activities}`;
  $("bookTitleDisplay").textContent = "Sách nói";

  const pdf = safeUrl(lesson.drivePdfUrl);
  $("theoryDriveBtnArea").innerHTML = pdf
    ? `<a href="${esc(pdf)}" target="_blank" rel="noopener" class="btn-outline">📥 Tải giáo án PDF</a>`
    : "";

  const metaCards = [];
  if (lesson.audience) metaCards.push(`<div class="meta-card"><span class="meta-label">Đối tượng</span>${esc(lesson.audience)}</div>`);
  if (lesson.duration) metaCards.push(`<div class="meta-card"><span class="meta-label">Thời lượng</span>${esc(lesson.duration)}</div>`);
  if (lesson.materials) metaCards.push(`<div class="meta-card wide"><span class="meta-label">Đồ dùng chuẩn bị</span>${esc(lesson.materials)}</div>`);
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

/* Nút nghe thử đáp án A / B trên các trang có tình huống (Trang 4, Trang 10...) */
function renderPageChoiceAudio(p) {
  let box = $("pageChoiceAudioArea");
  if (!box) {
    box = document.createElement("div");
    box.id = "pageChoiceAudioArea";
    box.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;margin-top:4px;";
    const scriptEl = $("pageScript");
    if (scriptEl && scriptEl.parentNode) {
      scriptEl.insertAdjacentElement("afterend", box);
    }
  }
  const hasA = p.audioA && String(p.audioA).trim();
  const hasB = p.audioB && String(p.audioB).trim();
  if (!hasA && !hasB) {
    box.hidden = true;
    box.innerHTML = "";
    return;
  }
  box.hidden = false;
  box.innerHTML =
    (hasA ? `<button type="button" class="btn-mini secondary page-ab-btn" data-url="${esc(p.audioA)}" data-lbl="Ô Vuông A">🟦 Nghe nút A</button>` : "") +
    (hasB ? `<button type="button" class="btn-mini secondary page-ab-btn" data-url="${esc(p.audioB)}" data-lbl="Ô Tam giác B">🔺 Nghe nút B</button>` : "");

  box.querySelectorAll(".page-ab-btn").forEach(btn => {
    btn.addEventListener("click", () => playExtraPageAudio(btn));
  });
}

function playExtraPageAudio(btn) {
  const wasPlaying = btn.classList.contains("playing");
  stopVoice();
  if (wasPlaying) return;

  const url = btn.dataset.url;
  const lbl = btn.dataset.lbl;
  const token = ++playToken;
  btn.classList.add("playing");
  btn.style.background = "var(--primary-dark)";
  btn.style.color = "#fff";
  setAudioStatus(`Đang phát âm thanh ${lbl}...`);
  audioEl.src = url;
  audioEl.playbackRate = currentRate;
  audioEl.onended = () => {
    if (token !== playToken) return;
    resetPageChoiceBtns();
    setAudioStatus("");
  };
  audioEl.onerror = () => {
    if (token !== playToken) return;
    resetPageChoiceBtns();
    setAudioStatus(`Chưa mở được file thu âm ${lbl} (${url}).`);
  };
  const p = audioEl.play();
  if (p && p.catch) p.catch(() => {
    if (token !== playToken) return;
    resetPageChoiceBtns();
    setAudioStatus(`Chưa mở được file thu âm ${lbl} (${url}).`);
  });
}

function resetPageChoiceBtns() {
  document.querySelectorAll(".page-ab-btn").forEach(b => {
    b.classList.remove("playing");
    b.style.background = "";
    b.style.color = "";
  });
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
  $("pageTitle").textContent = p.rightTitle;
  $("pageScript").textContent = scriptText || "Nội dung trang này đang được cập nhật.";
  $("pageScript").classList.toggle("muted-note", !scriptText);

  renderPageChoiceAudio(p);

  const brailleText = String(p.braille || "").trim();
  $("brailleWrap").hidden = !brailleText;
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

/* ---------------- Sao chép & In bản Braille cả cuốn ---------------- */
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

function printFullBrailleBook() {
  const lesson = getLessons()[currentLessonIdx];
  const win = window.open("", "_blank");
  if (!win) {
    alert("Trình duyệt đang chặn cửa sổ bật lên. Bạn hãy cho phép pop-up rồi bấm lại nhé.");
    return;
  }
  const rows = lesson.pages.map(pg => `
    <section class="pg">
      <div class="lbl">${esc(pg.label || "")}</div>
      <h2>${esc(pg.rightTitle)}</h2>
      <p class="plain">${esc(pg.script)}</p>
      <p class="brl">${esc(pg.braille || "")}</p>
    </section>
  `).join("");
  win.document.write(`<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8" />
    <title>Bản in Braille – ${esc(lesson.title)}</title>
    <style>
      body { font-family: Arial, sans-serif; color: #000; padding: 20px; max-width: 820px; margin: 0 auto; }
      h1 { font-size: 20px; margin-bottom: 4px; }
      .sub { font-size: 13px; color: #444; margin-bottom: 18px; }
      .pg { border: 1px solid #999; border-radius: 8px; padding: 14px 16px; margin-bottom: 14px; page-break-inside: avoid; }
      .lbl { font-size: 12px; font-weight: bold; text-transform: uppercase; color: #1E5F94; }
      h2 { font-size: 16px; margin: 4px 0 6px; }
      .plain { font-size: 14px; white-space: pre-line; margin: 0 0 10px; }
      .brl { font-size: 24px; line-height: 1.85; letter-spacing: 0.06em; white-space: pre-line; background: #f4f7fb; padding: 10px 12px; border-radius: 6px; margin: 0; }
      @media print { .no-print { display: none; } .pg { border-color: #000; } .brl { background: none; border: 1px dashed #666; } }
    </style></head><body>
    <button class="no-print" onclick="window.print()" style="margin-bottom:14px;padding:8px 16px;font-weight:bold;cursor:pointer;">🖨️ In / Lưu PDF</button>
    <h1>${esc(lesson.title)}</h1>
    <p class="sub">Chữ in thường kèm mã Unicode Braille tiếng Việt bậc 0 (Thông tư 15/2019/TT-BGDĐT). Kiểm tra lại trước khi xuất in dập nổi.</p>
    ${rows}
  </body></html>`);
  win.document.close();
}

/* ---------------- Âm thanh ---------------- */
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
  stopQuizAudio();
  resetPageChoiceBtns();
  setAudioStatus("");
  updatePlayButton();
}

function onVoiceComplete(token) {
  if (token !== playToken) return;
  isPlaying = false;
  setAudioStatus("");
  updatePlayButton();
  const total = getLessons()[currentLessonIdx].pages.length;
  if ($("autoFlipCheck").checked && currentPage < total - 1) {
    setTimeout(() => {
      if (token !== playToken) return;
      goToPage(currentPage + 1, true);
    }, 500);
  }
}

/* Chỉ phát file thu âm có sẵn trong thư mục audio/. Chưa có file thì báo rõ, KHÔNG đọc bằng giọng máy. */
function playPageVoice() {
  resetPageChoiceBtns();
  const page = getLessons()[currentLessonIdx].pages[currentPage];
  const url = page.audioUrl ? page.audioUrl.trim() : "";
  const token = ++playToken;

  const missing = () => {
    if (token !== playToken) return;
    isPlaying = false;
    updatePlayButton();
    setAudioStatus(url ? `Chưa có file thu âm cho trang này (${url}).` : "Trang này chưa được gắn file thu âm.");
  };

  if (!url) { missing(); return; }

  isPlaying = true;
  updatePlayButton();
  setAudioStatus("Đang phát file thu âm...");
  audioEl.src = url;
  audioEl.playbackRate = currentRate;
  audioEl.onended = () => onVoiceComplete(token);
  audioEl.onerror = missing;
  const p = audioEl.play();
  if (p && p.catch) p.catch(missing);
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
  audioEl.playbackRate = rate;
  quizAudio.playbackRate = rate;
}

/* ---------------- Âm thanh câu hỏi thực hành (.m4a trong thư mục audio/) ---------------- */
const quizAudio = new Audio();
quizAudio.preload = "none";

function quizAudioUrl(lesson, qIdx, optIdx) {
  const base = `audio/CH_P${lesson.id + 1}_C${qIdx + 1}`;
  return optIdx === undefined ? `${base}.m4a` : `${base}_${"ABC"[optIdx]}.m4a`;
}

function stopQuizAudio() {
  quizAudio.onended = null;
  quizAudio.onerror = null;
  try { quizAudio.pause(); quizAudio.currentTime = 0; } catch (e) {}
  document.querySelectorAll(".quiz-audio-btn.playing").forEach(b => {
    b.classList.remove("playing");
    b.textContent = "🔊 Nghe câu hỏi";
  });
}

function toggleQuizQuestionAudio(btn) {
  if (btn.classList.contains("playing")) { stopVoice(); return; }
  const lesson = getLessons()[currentLessonIdx];
  const qIdx = parseInt(btn.dataset.q, 10);
  const item = (LESSON_QUIZZES[lesson.id] || [])[qIdx];
  const url = (item && item.audio) || quizAudioUrl(lesson, qIdx);
  const status = btn.parentElement.querySelector(".quiz-audio-status");
  stopVoice();
  status.textContent = "";
  const missing = () => {
    btn.classList.remove("playing");
    btn.textContent = "🔊 Nghe câu hỏi";
    status.textContent = `Chưa có file thu âm (${url}).`;
  };
  btn.classList.add("playing");
  btn.textContent = "⏹ Dừng";
  quizAudio.src = url;
  quizAudio.playbackRate = currentRate;
  quizAudio.onended = () => stopQuizAudio();
  quizAudio.onerror = missing;
  const p = quizAudio.play();
  if (p && p.catch) p.catch(missing);
}

/* Lời phản hồi sau khi chọn đáp án: dùng file audio/CH_Dung.m4a & audio/CH_Sai.m4a */
const FEEDBACK_TEXT = {
  right: "Chính xác! Chúc mừng em đã trả lời đúng.",
  wrong: "Chưa đúng rồi. Em hãy chọn lại nhé."
};
const feedbackFileExists = {};

function probeFeedbackFile(url) {
  if (!url || url in feedbackFileExists) return;
  feedbackFileExists[url] = false;
  try {
    fetch(url, { method: "HEAD" })
      .then(r => { feedbackFileExists[url] = r.ok; })
      .catch(() => {});
  } catch (e) {}
}

function speakFallback(text) {
  if (!("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "vi-VN";
  u.rate = currentRate;
  const v = window.speechSynthesis.getVoices().find(x => /^vi/i.test(x.lang));
  if (v) u.voice = v;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

function playQuizFeedback(lesson, qIdx, ok) {
  const item = (LESSON_QUIZZES[lesson.id] || [])[qIdx] || {};
  const url = ok ? (item.audioRight || "audio/CH_Dung.m4a") : (item.audioWrong || "audio/CH_Sai.m4a");
  stopVoice();
  if (feedbackFileExists[url]) {
    quizAudio.src = url;
    quizAudio.playbackRate = currentRate;
    const p = quizAudio.play();
    if (p && p.catch) p.catch(() => speakFallback(ok ? FEEDBACK_TEXT.right : FEEDBACK_TEXT.wrong));
  } else {
    speakFallback(ok ? FEEDBACK_TEXT.right : FEEDBACK_TEXT.wrong);
  }
}

/* ---------------- Thực hành & ôn tập ---------------- */
function renderPractice(idx) {
  const lessons = getLessons();
  if (!lessons.length) return;
  currentLessonIdx = idx;
  const lesson = lessons[idx];

  stopVoice();
  renderPills("practicePills", idx, "practice");

  $("practiceActivityBox").innerHTML = `
    <h3>Hoạt động cùng bé: ${esc(lesson.title)}</h3>
    ${isPlaceholder(lesson.practiceActivity)
      ? `<p class="muted-note">Nội dung hoạt động đang được cập nhật.</p>`
      : `<p>${esc(lesson.practiceActivity)}</p>`}`;

  stopPracticeTimer(30);
  probeFeedbackFile("audio/CH_Dung.m4a");
  probeFeedbackFile("audio/CH_Sai.m4a");
  (LESSON_QUIZZES[lesson.id] || []).forEach(q => { probeFeedbackFile(q.audioRight); probeFeedbackFile(q.audioWrong); });
  renderPracticeQuiz(lesson);
  const isLast = idx >= lessons.length - 1;
  $("nextLessonBtn").textContent = isLast ? "Về Trang chủ →" : "Bài tiếp theo →";
}

/* ---------------- Công cụ thực hành: đếm giờ & câu hỏi tình huống A/B ---------------- */
const LESSON_QUIZZES = {
  0: [
    {
      q: "Câu 1: Khi thấy xe máy đậu chắn ngang vỉa hè, bé nên làm gì?",
      opts: [
        "A. Bước xuống lòng đường đi vòng qua xe",
        "B. Dừng lại, dò lối vòng phía trong vỉa hè hoặc nhờ người hỗ trợ"
      ],
      ans: 1,
      tip: "Luôn ưu tiên đi phía trong vỉa hè hoặc nhờ hỗ trợ, tránh bước đột ngột xuống lòng đường."
    },
    {
      q: "Câu 2: Trên đường không có vỉa hè, người đi bộ phải đi ở đâu?",
      opts: [
        "A. Đi ở giữa đường cho rộng rãi",
        "B. Đi sát mép đường bên phải theo chiều đi của mình",
        "C. Đi ngược chiều tùy thích sát mép nào cũng được"
      ],
      ans: 1,
      tip: "Nếu đường không có vỉa hè hoặc lề đường thì phải đi sát mép đường bên phải theo chiều đi của mình."
    },
    {
      q: "Câu 3: Trên vỉa hè có gạch dẫn hướng màu vàng, gạch sọc dọc báo hiệu điều gì?",
      opts: [
        "A. Lối đi thẳng an toàn",
        "B. Sắp tới ngã tư cần dừng lại ngay",
        "C. Khu vực cấm người đi bộ"
      ],
      ans: 0,
      tip: "Gạch sọc dọc là hướng dẫn đi thẳng an toàn; gạch chấm tròn nổi mới báo dừng lại."
    },
    {
      q: "Câu 4: Gạch dẫn hướng chấm tròn nổi trên vỉa hè nhắc bé điều gì?",
      opts: [
        "A. Có thể đi nhanh hơn bình thường",
        "B. Dừng lại để cảnh giác vì sắp rẽ, tới ngã tư hoặc có chướng ngại vật",
        "C. Đã sang tới vỉa hè bên kia"
      ],
      ans: 1,
      tip: "Khi chạm dải gạch chấm tròn nổi, bé cần dừng hẳn lại và chú ý lắng nghe."
    },
    {
      q: "Câu 5: Trước khi bước sang vạch kẻ trắng qua đường, bé nên đứng như thế nào?",
      opts: [
        "A. Đứng chéo sang bên trái để chạy cho nhanh",
        "B. Đứng quay lưng lại với lòng đường",
        "C. Đứng vuông góc với mép vỉa hè để giữ hướng đi thẳng"
      ],
      ans: 2,
      tip: "Đứng vuông góc với mép vỉa hè giúp bé đi thẳng trong phạm vi vạch kẻ trắng."
    },
    {
      q: "Câu 6: Nếu phải qua đường ở nơi không có vạch kẻ hoặc đèn tín hiệu, bé cần làm gì?",
      opts: [
        "A. Chạy thẳng qua thật nhanh",
        "B. Lắng nghe kỹ phương tiện đang tới và giơ tay ra tín hiệu xin qua đường",
        "C. Đi dọc theo dải phân cách ở giữa đường"
      ],
      ans: 1,
      tip: "Ở nơi không có đèn, vạch kẻ, cầu vượt hay hầm đi bộ, phải quan sát kỹ xe đang tới và giơ tay xin đường."
    }
  ],
  1: [
    {
      q: "Câu 1: Biển hình tam giác đều nền vàng viền đỏ có cột đèn 3 màu W.209 báo hiệu điều gì?",
      opts: [
        "A. Cấm người đi bộ đi qua",
        "B. Cảnh báo phía trước có giao lộ gắn đèn tín hiệu"
      ],
      ans: 1,
      tip: "Biển hình tam giác nền vàng viền đỏ thuộc nhóm nguy hiểm và cảnh báo; W.209 báo trước có giao lộ đèn tín hiệu."
    },
    {
      q: "Câu 2: Biển hình tròn viền đỏ nền trắng thuộc nhóm biển nào?",
      opts: [
        "A. Biển báo cấm",
        "B. Biển hiệu lệnh",
        "C. Biển chỉ dẫn"
      ],
      ans: 0,
      tip: "Biển báo cấm thường có hình tròn, viền đỏ, nền trắng và hình vẽ màu đen bên trong."
    },
    {
      q: "Câu 3: Khi thấy biển P.112 hình tròn viền đỏ có hình người đi bộ bị gạch chéo đỏ, bé nên làm gì?",
      opts: [
        "A. Đi nhanh qua cho kịp",
        "B. Tuyệt đối không đi vào khu vực đó",
        "C. Vẫn đi vào sát mép đường"
      ],
      ans: 1,
      tip: "P.112 là biển cấm người đi bộ, thường đặt ở nơi nguy hiểm như đường cao tốc hoặc cầu vượt xe cơ giới."
    },
    {
      q: "Câu 4: Biển hình tròn nền xanh lam có hình người đi bộ màu trắng R.305 là biển gì?",
      opts: [
        "A. Đường dành riêng cho người đi bộ",
        "B. Cấm người đi bộ",
        "C. Công trường đang thi công"
      ],
      ans: 0,
      tip: "Biển R.305 thuộc nhóm hiệu lệnh, chỉ đường dành riêng cho người đi bộ."
    },
    {
      q: "Câu 5: Biển hình vuông nền xanh lam I.423 có hình người bước trên vạch trắng cho biết điều gì?",
      opts: [
        "A. Cấm dừng và đỗ xe",
        "B. Giao nhau với đường sắt",
        "C. Vị trí người đi bộ sang ngang hợp pháp"
      ],
      ans: 2,
      tip: "Biển chỉ dẫn I.423 đánh dấu đúng chỗ có vạch kẻ dành cho người đi bộ sang đường."
    },
    {
      q: "Câu 6: Khi giúp học sinh nhìn kém nhận diện biển báo, nên hướng dẫn theo thứ tự nào?",
      opts: [
        "A. Đọc chữ nhỏ trước rồi mới nhìn màu nền",
        "B. Nhìn hình khối khung ngoài trước, rồi màu sắc, sau đó mới đến biểu tượng nổi",
        "C. Đoán tên biển qua kích thước cột treo"
      ],
      ans: 1,
      tip: "Thứ tự 3 bước hình khối → màu sắc → biểu tượng giúp học sinh nhìn kém nhận ra biển báo nhanh và ít mỏi mắt."
    }
  ],
  2: [
    {
      q: "Câu 1: Dòng xe trước mặt đã dừng, nhưng bên trái vẫn nghe tiếng xe máy tăng ga lao tới. Bé nên làm gì?",
      opts: [
        "A. Qua đường ngay vì đèn đã chuyển xanh",
        "B. Đứng yên chờ xe đi qua hoặc dừng hẳn rồi mới di chuyển"
      ],
      ans: 1,
      tip: "Luôn đề phòng xe vượt đèn đỏ hoặc chưa dừng kịp; chỉ bước đi khi các phương tiện đã dừng hẳn."
    },
    {
      q: "Câu 2: Trên cột đèn xe cơ giới xếp dọc, thứ tự 3 màu từ trên xuống dưới là gì?",
      opts: [
        "A. Xanh – Vàng – Đỏ",
        "B. Đỏ – Vàng – Xanh",
        "C. Vàng – Đỏ – Xanh"
      ],
      ans: 1,
      tip: "Đèn giao thông xếp dọc luôn theo thứ tự Đỏ ở trên cùng, Vàng ở giữa và Xanh ở dưới cùng."
    },
    {
      q: "Câu 3: Khi đèn xanh người đi bộ đang nhấp nháy mà bé chưa bước xuống lòng đường, bé phải làm gì?",
      opts: [
        "A. Chạy nhanh qua đường cho kịp",
        "B. Không bắt đầu sang đường, chờ lượt đèn xanh tiếp theo",
        "C. Đi chậm ra giữa đường rồi đứng chờ"
      ],
      ans: 1,
      tip: "Khi đèn xanh nhấp nháy, người đi bộ chưa bước xuống đường tuyệt đối không bắt đầu qua đường."
    },
    {
      q: "Câu 4: Thứ tự đúng của 4 bước qua đường an toàn là gì?",
      opts: [
        "A. Dừng hẳn → Lắng nghe hai phía → Chờ đèn xanh và xe dừng hẳn → Bước thẳng theo vạch trắng",
        "B. Bước xuống đường → Lắng nghe xe → Nhìn biển báo → Chạy nhanh",
        "C. Chờ đèn xanh → Dừng lại → Vòng ra sau xe → Sang đường"
      ],
      ans: 0,
      tip: "Bé cần dừng ở gạch chấm tròn, nghe kỹ hai phía, chờ xe dừng hẳn cùng đèn xanh rồi mới đi thẳng."
    },
    {
      q: "Câu 5: Khi nhờ người lớn dẫn qua đường, bé nên nắm ở đâu và bước như thế nào?",
      opts: [
        "A. Nắm chặt cổ tay người dẫn và bước vượt lên trước",
        "B. Nắm nhẹ phía trên khuỷu tay người dẫn và bước sau nửa bước chân",
        "C. Ôm ngang eo người dẫn khi đi qua vạch kẻ"
      ],
      ans: 1,
      tip: "Nắm nhẹ phía trên khuỷu tay và bước sau nửa bước chân giúp bé cảm nhận nhịp đi an toàn."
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
  if ($("timerStartBtn")) $("timerStartBtn").textContent = "⏱ Bấm giờ 30 giây";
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
    }
  }, 1000);
}

function quizArtHtml(lesson, item, qIdx) {
  if (item.img && String(item.img).trim()) {
    return `<img src="${esc(item.img)}" alt="${esc(item.q)}" class="quiz-real-img" />`;
  }
  return QUIZ_SCENES[`${lesson.id}-${qIdx}`] || "";
}

function renderPracticeQuiz(lesson) {
  const items = LESSON_QUIZZES[lesson.id] || [];
  const listEl = $("practiceQuizList");
  if (!listEl) return;
  let correctCount = 0;
  let answeredCount = 0;

  listEl.innerHTML = items.map((item, qIdx) => {
    const key = `${lesson.id}_${qIdx}`;
    const st = quizAnswers[key] || { wrong: [], done: false };
    if (st.done) { answeredCount++; if (st.wrong.length === 0) correctCount++; }

    const optsHtml = item.opts.map((opt, oIdx) => {
      let cls = "quiz-opt-btn";
      let disabled = false;
      if (st.done) {
        disabled = true;
        cls += oIdx === item.ans ? " correct" : (st.wrong.includes(oIdx) ? " wrong" : " muted");
      } else if (st.wrong.includes(oIdx)) {
        disabled = true;
        cls += " wrong";
      }
      return `<button type="button" class="${cls}" data-q="${qIdx}" data-o="${oIdx}" ${disabled ? 'disabled aria-disabled="true"' : ""}>${esc(opt)}</button>`;
    }).join("");

    let fb = "Chọn 1 đáp án đúng nhất.";
    if (st.done) fb = `🎉 Chính xác, chúc mừng em! ${item.tip}`;
    else if (st.wrong.length) fb = "✗ Chưa đúng rồi, em chọn lại nhé.";

    const art = quizArtHtml(lesson, item, qIdx);
    return `
      <div class="quiz-item">
        ${art ? `<button type="button" class="quiz-art" data-q="${qIdx}" aria-label="Phóng to hình minh họa câu ${qIdx + 1}">${art}</button>` : ""}
        <div class="quiz-q">${esc(item.q)}</div>
        <div class="quiz-voice">
          <button type="button" class="btn-mini secondary quiz-audio-btn" data-q="${qIdx}">🔊 Nghe câu hỏi</button>
          <span class="quiz-audio-status" aria-live="polite"></span>
        </div>
        <div class="quiz-opts">${optsHtml}</div>
        <div class="quiz-feedback ${st.done ? "ok" : (st.wrong.length ? "no" : "")}" id="quizFb${qIdx}" role="status" aria-live="polite" tabindex="-1">${esc(fb)}</div>
      </div>`;
  }).join("");

  $("quizScoreBadge").textContent = answeredCount === 0
    ? `0/${items.length} câu đã làm`
    : `Đã làm ${answeredCount}/${items.length} • ${correctCount} câu đúng ngay lần đầu`;

  listEl.querySelectorAll(".quiz-opt-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const qIdx = parseInt(btn.dataset.q, 10);
      const oIdx = parseInt(btn.dataset.o, 10);
      const key = `${lesson.id}_${qIdx}`;
      const st = quizAnswers[key] || { wrong: [], done: false };
      if (st.done) return;
      const ok = oIdx === items[qIdx].ans;
      if (ok) st.done = true; else if (!st.wrong.includes(oIdx)) st.wrong.push(oIdx);
      quizAnswers[key] = st;
      renderPracticeQuiz(lesson);
      const area = $("practiceQuizList").querySelectorAll(".quiz-item")[qIdx];
      const next = !ok && area ? area.querySelector(".quiz-opt-btn:not([disabled])") : null;
      if (next) next.focus({ preventScroll: true });
      else if (area) area.querySelector(".quiz-feedback").focus({ preventScroll: true });
      playQuizFeedback(lesson, qIdx, ok);
    });
  });
  listEl.querySelectorAll(".quiz-audio-btn").forEach(btn =>
    btn.addEventListener("click", () => toggleQuizQuestionAudio(btn)));
  listEl.querySelectorAll(".quiz-art").forEach(btn =>
    btn.addEventListener("click", () => {
      const qIdx = parseInt(btn.dataset.q, 10);
      openArtModal(items[qIdx].q, quizArtHtml(lesson, items[qIdx], qIdx));
    }));
}

function resetPracticeQuiz() {
  const lesson = getLessons()[currentLessonIdx];
  if (!lesson) return;
  const items = LESSON_QUIZZES[lesson.id] || [];
  items.forEach((_, qIdx) => { delete quizAnswers[`${lesson.id}_${qIdx}`]; });
  stopVoice();
  renderPracticeQuiz(lesson);
}

/* ---------------- Gắn sự kiện ---------------- */
function bindEvents() {
  if ("speechSynthesis" in window) { window.speechSynthesis.getVoices(); window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices(); }
  document.querySelectorAll(".nav-btn").forEach(btn =>
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      if (tab === "lesson" || tab === "practice") go(`${tab}/${currentLessonIdx}${tab === "lesson" && currentPart === "book" ? "/book" : ""}`);
      else go(tab);
    }));

  $("keywordSearchInput").addEventListener("input", onSearchInput);
  $("clearSearchBtn").addEventListener("click", clearSearch);

  $("segTheory").addEventListener("click", () => setPart("theory"));
  $("segBook").addEventListener("click", () => setPart("book"));
  document.querySelectorAll("[data-goto-part]").forEach(b =>
    b.addEventListener("click", () => { setPart(b.dataset.gotoPart); window.scrollTo({ top: 0, behavior: "smooth" }); }));

  $("brailleToggleBtn").addEventListener("click", () => {
    const panel = $("braillePanel");
    const isHidden = panel.hidden;
    panel.hidden = !isHidden;
    $("brailleToggleBtn").setAttribute("aria-expanded", String(isHidden));
    $("brailleToggleBtn").textContent = isHidden ? "⠃ Ẩn chữ Braille" : "⠃ Hiện chữ Braille";
  });
  $("copyBrailleBtn").addEventListener("click", copyCurrentBraille);
  $("printBrailleBtn").addEventListener("click", printFullBrailleBook);

  $("prevBtn").addEventListener("click", () => changePage(-1));
  $("nextBtn").addEventListener("click", () => changePage(1));
  $("playBtn").addEventListener("click", togglePageVoice);
  document.querySelectorAll(".speed-btn").forEach(b =>
    b.addEventListener("click", () => setPlaybackRate(parseFloat(b.dataset.rate))));

  $("toPracticeBtn").addEventListener("click", () => go(`practice/${currentLessonIdx}`));
  $("backToLessonBtn").addEventListener("click", () => go(`lesson/${currentLessonIdx}`));
  $("nextLessonBtn").addEventListener("click", () => {
    const next = currentLessonIdx + 1;
    if (next < getLessons().length) go(`practice/${next}`);
    else go("home");
  });

  if ($("resetQuizBtn")) $("resetQuizBtn").addEventListener("click", resetPracticeQuiz);
  $("timerStartBtn").addEventListener("click", togglePracticeTimer30);
  $("timerResetBtn").addEventListener("click", () => stopPracticeTimer(30));

  document.addEventListener("keydown", (e) => {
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
  $("artModal").addEventListener("click", (e) => {
    if (e.target === $("artModal")) closeArtModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeArtModal();
  });
  window.addEventListener("hashchange", () => { closeArtModal(); route(); });
  window.addEventListener("pagehide", stopVoice);
}

/* ---------------- Khởi chạy ---------------- */
initSiteInfo();
initA11yTools();
bindEvents();
route();
