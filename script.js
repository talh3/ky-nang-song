/* =========================================================================
   CẨM NANG KỸ NĂNG SỐNG – KHỐI 1
   Nội dung (tên nhóm, bài học, audio...) vẫn sửa trong data.js.
   ========================================================================= */

const STORE_CHECKS = "kns_grade1_checks";   // giữ nguyên key cũ để không mất dấu tích đã lưu
const STORE_FONT = "kns_font_step";
const STORE_CONTRAST = "kns_contrast";

let currentLessonIdx = 0;
let currentPage = 0;
let currentPart = "theory";      // "theory" | "book"
let currentRate = 1.0;
let isPlaying = false;
let playToken = 0;               // tăng mỗi lần dừng/phát để huỷ các callback cũ
let synthTimer = null;
let firstRoute = true;

const $ = (id) => document.getElementById(id);
const audioEl = $("realAudioPlayer");

/* ---------------- Tiện ích ---------------- */
function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function safeUrl(url) {
  return /^https?:\/\//i.test(String(url || "").trim()) ? String(url).trim() : "";
}

// Nội dung dạng "[Khung chờ ...]" là chỗ trống chưa điền
function isPlaceholder(text) {
  return /^\s*\[[\s\S]*\]\s*$/.test(String(text || ""));
}

// Bỏ nhãn "[Khung lời thoại ...]" ở đầu câu, giữ phần chữ thật phía sau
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
  catch (e) { /* trình duyệt chặn lưu: bỏ qua */ }
}

let checklistDoneMap = readJSON(STORE_CHECKS, {});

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
  const total = lesson.checklist.length;
  const done = lesson.checklist.filter((_, i) => checklistDoneMap[checkKey(lesson, i)]).length;
  return { done, total };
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

  const qaUrl = safeUrl(cfg.formQaEmbedUrl);
  $("qaDynamicArea").innerHTML = qaUrl ? `
    <div class="embed-frame-box tall">
      <iframe src="${esc(qaUrl)}" title="Biểu mẫu hỏi đáp và góp ý" loading="lazy"></iframe>
    </div>
    <p class="embed-note"><a href="${esc(qaUrl)}" target="_blank" rel="noopener">Mở biểu mẫu trong tab mới</a> nếu khung bên trên hiển thị chưa tốt.</p>` : `
    <div class="empty-state">
      <div class="empty-ico" aria-hidden="true">💬</div>
      <h3>Mục hỏi đáp sắp mở</h3>
      <p>Nhóm đang chuẩn bị biểu mẫu để nhận câu hỏi và góp ý. Bạn vui lòng quay lại sau nhé.</p>
    </div>`;
}

/* ---------------- Cỡ chữ & tương phản ---------------- */
function applyFontStep(step) {
  step = Math.min(Math.max(step, 0), 4);
  document.documentElement.style.fontSize = (100 + step * 12.5) + "%";
  document.documentElement.dataset.fontStep = step;
  writeStore(STORE_FONT, String(step));
  $("fontDownBtn").disabled = step === 0;
  $("fontUpBtn").disabled = step === 4;
}
function applyContrast(on) {
  document.body.classList.toggle("hc", on);
  const btn = $("contrastBtn");
  btn.setAttribute("aria-pressed", String(on));
  btn.setAttribute("aria-label", on ? "Tắt chế độ tương phản cao" : "Bật chế độ tương phản cao");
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

/* ---------------- Điều hướng bằng hash (#home, #lesson/0/book, #practice/1, #qa) ---------------- */
const TAB_TITLES = {
  home: "Trang chủ",
  lesson: "Giáo án & Sách nói",
  practice: "Thực hành và ôn tập",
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

  stopVoice();

  if (tab === "lesson") {
    const idx = parts[1] !== undefined ? clampIdx(parts[1]) : currentLessonIdx;
    renderLesson(idx);
    setPart(parts[2] === "book" ? "book" : "theory", false);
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
  document.title = tab === "home" ? `${siteName} - Khối 1` : `${TAB_TITLES[tab]} • ${siteName}`;

  window.scrollTo({ top: 0, behavior: "auto" });

  // Chuyển focus vào tiêu đề để trình đọc màn hình đọc đúng trang mới (bỏ qua lần tải đầu)
  if (!firstRoute) {
    const headingId = { lesson: "currentLessonHeading", practice: "practiceHeading", qa: "qaHeading" }[tab];
    const target = headingId ? $(headingId) : $("main");
    if (target) target.focus({ preventScroll: true });
  }
  firstRoute = false;
}

/* ---------------- Trang chủ ---------------- */
function filteredLessons() {
  const kw = normalize($("keywordSearchInput").value.trim());
  const lessons = getLessons();
  if (!kw) return lessons;
  return lessons.filter(l =>
    normalize(l.grade).includes(kw) ||
    normalize(l.title).includes(kw) ||
    normalize(l.activities).includes(kw) ||
    normalize(`bai ${l.number}`).includes(kw)
  );
}

function renderLessonList(list) {
  const el = $("grade1LessonList");
  $("lessonCountText").textContent = `${list.length} bài học`;

  if (getLessons().length === 0) {
    el.innerHTML = `<div class="empty-state"><h3>Chưa có bài học</h3><p>Không đọc được file data.js. Kiểm tra lại file này trên GitHub nhé.</p></div>`;
    return;
  }
  if (list.length === 0) {
    el.innerHTML = `
      <div class="empty-state wide">
        <div class="empty-ico" aria-hidden="true">🔎</div>
        <h3>Không tìm thấy bài phù hợp</h3>
        <p>Thử từ khóa ngắn hơn, ví dụ "gấp áo" hoặc "gậy".</p>
        <button type="button" class="btn-outline" id="emptyClearBtn">Xem tất cả bài</button>
      </div>`;
    $("emptyClearBtn").addEventListener("click", clearSearch);
    return;
  }

  el.innerHTML = list.map(lesson => {
    const { done, total } = lessonProgress(lesson);
    const pct = total ? Math.round(done / total * 100) : 0;
    const status = done === 0 ? "Chưa bắt đầu" : (done === total ? "Đã hoàn thành" : `Đã làm ${done}/${total} việc`);
    return `
      <a class="lesson-card" href="#lesson/${lesson.id}">
        <span class="lesson-num-circle" aria-hidden="true">${esc(lesson.number)}</span>
        <span class="lesson-card-body">
          <span class="lesson-card-title">${esc(lesson.title)}</span>
          <span class="lesson-card-sub">${esc(lesson.activities)}</span>
          <span class="mini-progress" aria-hidden="true"><span style="width:${pct}%"></span></span>
          <span class="lesson-card-status">${status}</span>
        </span>
        <span class="lesson-card-cta" aria-hidden="true">${done > 0 && done < total ? "Học tiếp" : "Mở bài"} →</span>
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

/* ---------------- Thanh chọn bài (dùng chung cho Giáo án và Thực hành) ---------------- */
function renderPills(containerId, activeIdx, hashPrefix) {
  $(containerId).innerHTML = getLessons().map(l => `
    <button type="button" class="pill ${l.id === activeIdx ? "active" : ""}" data-id="${l.id}"
            ${l.id === activeIdx ? 'aria-current="true"' : ""}>
      <span class="pill-num">${esc(l.number)}</span>
      <span class="pill-text">${esc(l.shortTitle || ("Bài " + l.number))}</span>
    </button>`).join("");

  $(containerId).querySelectorAll(".pill").forEach(btn => {
    btn.addEventListener("click", () => {
      const suffix = hashPrefix === "lesson" && currentPart === "book" ? "/book" : "";
      go(`${hashPrefix}/${btn.dataset.id}${suffix}`);
    });
  });

  const active = $(containerId).querySelector(".pill.active");
  if (active && active.scrollIntoView) {
    // Chỉ cuộn ngang trong thanh chọn bài, không cuộn cả trang
    const wrap = $(containerId);
    wrap.scrollLeft = active.offsetLeft - (wrap.clientWidth - active.clientWidth) / 2;
  }
}

/* ---------------- Giáo án & Sách nói ---------------- */
function renderLesson(idx) {
  const lessons = getLessons();
  if (!lessons.length) return;
  currentLessonIdx = idx;
  currentPage = 0;
  const lesson = lessons[idx];

  renderPills("lessonPills", idx, "lesson");

  $("currentLessonTag").textContent = `${lesson.grade} • Bài ${lesson.number}`;
  $("currentLessonHeading").textContent = lesson.title;
  $("currentLessonActivityTag").textContent = `Hoạt động: ${lesson.activities}`;
  $("bookTitleDisplay").textContent = `Sách nói (${lesson.pages.length} trang)`;

  const pdf = safeUrl(lesson.drivePdfUrl);
  $("theoryDriveBtnArea").innerHTML = pdf
    ? `<a href="${esc(pdf)}" target="_blank" rel="noopener" class="btn-outline">📥 Tải giáo án PDF</a>`
    : "";

  $("theoryContentArea").innerHTML = lesson.theory.map(sec => `
    <article class="theory-block-card">
      <h4>${esc(sec.heading)}</h4>
      ${isPlaceholder(sec.content)
        ? `<p class="muted-note">Nội dung đang được cập nhật.</p>`
        : `<p>${esc(sec.content)}</p>`}
    </article>`).join("");

  renderPage(0);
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

  if (!isBook) stopVoice();

  if (updateHash) {
    history.replaceState(null, "", `#lesson/${currentLessonIdx}${isBook ? "/book" : ""}`);
  }
}

function renderPage(idx, direction = 0) {
  const lesson = getLessons()[currentLessonIdx];
  const pages = lesson.pages;
  const total = pages.length;
  const p = pages[idx];
  currentPage = idx;

  const caption = p.leftTitle && !isPlaceholder(p.leftTitle) ? `<span class="art-caption">${esc(p.leftTitle)}</span>` : "";
  $("bookArt").innerHTML = p.imageUrl
    ? `<img src="${esc(p.imageUrl)}" alt="${esc(p.rightTitle)}" class="media-real-img" />${caption}`
    : `<span class="art-icon" aria-hidden="true">${esc(p.icon || "📘")}</span>${caption}`;

  const scriptText = stripTag(p.script);
  $("pageTag").textContent = `Trang ${idx + 1} / ${total}`;
  $("pageTitle").textContent = p.rightTitle;
  $("pageScript").textContent = scriptText || "Nội dung trang này đang được cập nhật.";
  $("pageScript").classList.toggle("muted-note", !scriptText);

  const card = $("bookCard");
  card.classList.remove("swap-next", "swap-prev");
  if (direction !== 0) {
    void card.offsetWidth;
    card.classList.add(direction > 0 ? "swap-next" : "swap-prev");
  }

  $("prevBtn").disabled = idx === 0;
  $("nextBtn").disabled = idx === total - 1;

  $("dotsContainer").innerHTML = pages.map((_, i) => `
    <button type="button" class="dot ${i === idx ? "active" : ""}" data-idx="${i}"
            aria-label="Trang ${i + 1}" ${i === idx ? 'aria-current="true"' : ""}></button>`).join("");
  $("dotsContainer").querySelectorAll(".dot").forEach(d =>
    d.addEventListener("click", () => goToPage(parseInt(d.dataset.idx, 10))));

  updatePlayButton();
}

function goToPage(target, autoPlay = false) {
  const total = getLessons()[currentLessonIdx].pages.length;
  if (target < 0 || target >= total || target === currentPage) return;
  const dir = target > currentPage ? 1 : -1;
  stopVoice();
  renderPage(target, dir);
  if (autoPlay) playPageVoice();
}
function changePage(delta) { goToPage(currentPage + delta); }

/* ---------------- Âm thanh ---------------- */
function updatePlayButton() {
  $("playIcon").textContent = isPlaying ? "⏸" : "▶";
  const label = isPlaying ? `Dừng trang ${currentPage + 1}` : `Nghe trang ${currentPage + 1}`;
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
  updatePlayButton();
}

function onVoiceComplete(token) {
  if (token !== playToken) return;
  isPlaying = false;
  updatePlayButton();
  const total = getLessons()[currentLessonIdx].pages.length;
  if ($("autoFlipCheck").checked && currentPage < total - 1) {
    setTimeout(() => {
      if (token !== playToken) return;
      goToPage(currentPage + 1, true);
    }, 500);
  }
}

// Phương án 2: trình duyệt tự đọc lời thoại bằng giọng tiếng Việt (khi chưa có file mp3)
function playSpeech(page, token) {
  const text = stripTag(page.script);
  if (!("speechSynthesis" in window) || !text) {
    playBeep(page.testNotes || [523.25, 659.25], token);
    return;
  }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "vi-VN";
  u.rate = currentRate;
  const viVoice = window.speechSynthesis.getVoices().find(v => /^vi/i.test(v.lang));
  if (viVoice) u.voice = viVoice;
  u.onend = () => onVoiceComplete(token);
  u.onerror = () => {
    if (token !== playToken) return;
    playBeep(page.testNotes || [523.25, 659.25], token);
  };
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

// Phương án 3 (cuối cùng): phát vài nốt nhạc báo hiệu
function playBeep(notes, token) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const step = 0.42 / currentRate;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * step;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.18, t0 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + step);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(t0); osc.stop(t0 + step);
    });
    synthTimer = setTimeout(() => onVoiceComplete(token), notes.length * step * 1000 + 400);
  } catch (e) {
    onVoiceComplete(token);
  }
}

function playPageVoice() {
  const page = getLessons()[currentLessonIdx].pages[currentPage];
  const url = page.audioUrl ? page.audioUrl.trim() : "";
  const token = ++playToken;
  isPlaying = true;
  updatePlayButton();

  const fallback = () => { if (token === playToken) playSpeech(page, token); };

  if (!url) { fallback(); return; }

  audioEl.src = url;
  audioEl.playbackRate = currentRate;
  audioEl.onended = () => onVoiceComplete(token);
  audioEl.onerror = fallback;
  const p = audioEl.play();
  if (p && p.catch) p.catch(fallback);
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

/* ---------------- Thực hành & ôn tập ---------------- */
function renderPractice(idx) {
  const lessons = getLessons();
  if (!lessons.length) return;
  currentLessonIdx = idx;
  const lesson = lessons[idx];

  renderPills("practicePills", idx, "practice");

  $("practiceActivityBox").innerHTML = `
    <h3>Hoạt động cùng bé: ${esc(lesson.title)}</h3>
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

  const isLast = idx >= lessons.length - 1;
  $("nextLessonBtn").textContent = isLast ? "Về Trang chủ →" : "Bài tiếp theo →";
}

function updateChecklistProgress(lesson) {
  const { done, total } = lessonProgress(lesson);
  $("checklistProgressBadge").textContent = `${done}/${total} việc`;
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
  if (!window.confirm("Xóa các dấu tích của bài này để làm lại từ đầu?")) return;
  lesson.checklist.forEach((_, i) => { delete checklistDoneMap[checkKey(lesson, i)]; });
  writeStore(STORE_CHECKS, checklistDoneMap);
  renderPractice(currentLessonIdx);
}

/* ---------------- Gắn sự kiện ---------------- */
function bindEvents() {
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

  $("practiceChecklistRows").addEventListener("change", onChecklistChange);
  $("resetChecklistBtn").addEventListener("click", resetChecklist);

  // Phím mũi tên chuyển trang khi đang ở Sách nói
  document.addEventListener("keydown", (e) => {
    if (!$("sec-lesson").classList.contains("active") || currentPart !== "book") return;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (e.key === "ArrowRight") changePage(1);
    if (e.key === "ArrowLeft") changePage(-1);
  });

  // Vuốt ngang trên điện thoại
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

  window.addEventListener("hashchange", route);
  window.addEventListener("pagehide", stopVoice);

  // Giọng đọc của trình duyệt đôi khi nạp chậm
  if ("speechSynthesis" in window && window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = () => {};
  }
}

/* ---------------- Khởi chạy ---------------- */
initSiteInfo();
initA11yTools();
bindEvents();
route();
