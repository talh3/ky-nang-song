/* =========================================================================
   CẨM NANG KỸ NĂNG SỐNG – KHỐI 1
   Bộ 1 (Cách 1): Tự tạo ảnh minh họa bằng Pollinations AI Classic qua URL.
   Giữ nguyên data.js. Đổi tên 3 file này thành index.html, style.css, script.js.
   ========================================================================= */

const STORE_CHECKS = "kns_grade1_checks";
const STORE_FONT = "kns_font_step";
const STORE_CONTRAST = "kns_contrast";

let currentLessonIdx = 0;
let currentPage = 0;
let currentPart = "theory";
let currentRate = 1.0;
let isPlaying = false;
let playToken = 0;
let synthTimer = null;
let firstRoute = true;
let artToken = 0;
const aiLoadedUrls = new Map();

const $ = (id) => document.getElementById(id);
const audioEl = $("realAudioPlayer");

/* ---------------- Cách 1: Tạo ảnh minh họa bằng Pollinations AI ---------------- */
const PAGE_AI_PROMPTS = {
  "0-0": "happy Vietnamese child showing clean sparkling hands with soap bubbles, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "0-1": "child hands turning on a water faucet to wet both hands under running water, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "0-2": "child hand pressing pump soap dispenser bottle to get liquid soap foam, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "0-3": "two hands rubbing palms together gently in circles with white soap bubbles, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "0-4": "washing back of one hand with the palm of the other hand and interlaced fingers with soap foam, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "0-5": "two hands palms together with fingers interlaced washing between fingers with soap bubbles, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "0-6": "washing the backs of fingers by interlocking fingers in opposite palm with soap bubbles, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "0-7": "rotational rubbing of left thumb clasped in right palm with soap bubbles, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "0-8": "scrubbing fingertips in circles inside the palm of the other hand with bubbles, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "0-9": "rinsing soapy wrists and hands thoroughly under clean running water stream, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "0-10": "closed faucet and child drying clean hands gently with a soft clean towel, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "0-11": "cheerful stopwatch showing 30 seconds next to golden star and sparkling clean hands, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-0": "happy child exploring the world with ears hands nose and gentle smile, surrounded by floating nature icons, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-1": "smiling child with glowing friendly icons of ear hand nose and heart around them, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-2": "cute child cupping ear listening happily to gentle colorful sound waves floating in air, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-3": "ticking desk clock close by and tiny singing bird far away on a tree branch in a sunny garden, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-4": "child tilting head happily listening to musical notes coming from left right front and back, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-5": "cute red car honking on city street with child standing safely on sidewalk listening carefully, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-6": "warm footsteps leading to smiling parent greeting child with speech bubble of music waves, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-7": "clean water dripping gently from faucet with sound ripples showing open and closed tap, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-8": "teacher kindly telling a story to listening child with glowing lightbulb above child head, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-9": "child gentle outstretched fingertips exploring soft shapes and textures floating nearby, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-10": "split card showing rough sandpaper texture on one side and smooth shiny glass marble on the other, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-11": "fluffy white cotton ball and teddy bear next to solid wooden building block, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-12": "colorful wooden geometric blocks circle square triangle arranged on a cozy desk, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-13": "large orange basketball placed beside a tiny smooth gray pebble on a table, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-14": "cool glass of iced water with snowflakes next to warm steaming cup of milk, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-15": "close-up of raised six-dot braille cell card with child fingertip gently reading, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-16": "cute child smelling sweet aroma swirls from a flower beside fresh orange slice, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-17": "steaming bowl of warm rice and soup with delicious aroma swirls rising on dining table, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-18": "fresh mint leaves jasmine flowers beside a clean soap bar with gentle fragrance bubbles, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-19": "cartoon gray smoke cloud with yellow warning triangle reminding child to alert parents, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-20": "plate with sweet ripe orange wedge sour yellow lemon slice and tiny salt shaker, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "1-21": "confident joyful child surrounded by sparkling stars ear hand nose and heart badges, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-0": "cheerful smiling child standing next to a friendly big blue protective shield with yellow checkmark, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-1": "cozy safe family house surrounded by soft protective glowing circle under blue sky, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-2": "child keeping safe distance away from hot cooking stove with glowing pot and warning sign, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-3": "steaming hot electric kettle and thermos bottle with parent carefully pouring warm water, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-4": "electrical wall socket with child safety cover and warning sign keeping dry hands away, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-5": "scissors and kitchen knife neatly locked away inside high cabinet safely out of children reach, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-6": "child walking slowly down stairs while holding securely onto the wooden handrail, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-7": "friendly home fan and rice cooker with clear raised colorful on off buttons, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-8": "locked wooden front door with child calmly standing inside calling parents on phone, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-9": "sunny safe city street with clear wide sidewalk green trees and painted crosswalk, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-10": "child holding white cane walking safely along wide clean sidewalk beside green hedge, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-11": "child stopping at edge of sidewalk tilting head carefully to listen for traffic sounds, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-12": "child holding parent hand crossing zebra pedestrian crosswalk under green traffic light, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-13": "bright friendly phone contact card showing smiling parent faces and emergency phone icon, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-14": "child standing calmly near friendly security desk in bright store waiting for parents, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-15": "confident child standing tall with friendly pink shield badge learning to say No, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-16": "educational simple swimsuit outline with protective golden lock shield icon on clean light background, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-17": "warm loving hug from smiling parents to happy child in sunny living room, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-18": "kind adult guide walking gently with child lightly holding the adult elbow in proper orientation technique, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-19": "red stop hand sign inside warning circle reminding child to stay alert and tell trusted adults, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-20": "brave child holding megaphone shouting loudly and running toward group of caring teachers and parents, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text",
  "2-21": "three cheerful safety badges representing avoiding fire electricity listening on road and saying no, cute children book illustration, flat vector cartoon style, soft friendly pastel colors, simple clean composition, no text"
};

function buildPollinationsUrl(prompt, seed, bust = false) {
  const q = new URLSearchParams({ width: "512", height: "384", seed: String(seed) });
  if (bust) q.set("t", String(Date.now()));
  // Endpoint Classic không cần API key (theo gen.pollinations.ai/docs: 1 ảnh / 45 giây / IP)
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?${q.toString()}`;
}

function showAIFallback(container, p, captionHtml, lesson, idx, reasonText) {
  container.innerHTML = `
    <div class="ai-art-wrap">
      <div class="ai-frame">
        <div class="ai-fallback-box">
          <span class="ai-fallback-emoji" aria-hidden="true">${esc(p.icon || "📘")}</span>
          <span class="ai-fallback-text">${esc(reasonText)}</span>
        </div>
      </div>
      <div class="ai-status-row">
        <button type="button" class="ai-retry-btn" id="aiRetryBtn">↻ Thử tải AI lại</button>
      </div>
    </div>
    ${captionHtml}
  `;
  const retryBtn = $("aiRetryBtn");
  if (retryBtn) retryBtn.addEventListener("click", () => renderBookArt(lesson, p, idx, true));
}

function renderBookArt(lesson, p, idx, forceRetryAI = false) {
  const container = $("bookArt");
  if (!container) return;
  const myToken = ++artToken;

  const captionText = p.leftTitle && !isPlaceholder(p.leftTitle) ? p.leftTitle : "";
  const captionHtml = captionText ? `<span class="art-caption">${esc(captionText)}</span>` : "";

  if (p.imageUrl && String(p.imageUrl).trim()) {
    container.innerHTML = `<img src="${esc(p.imageUrl)}" alt="${esc(p.rightTitle)}" class="media-real-img" />${captionHtml}`;
    return;
  }

  const cacheKey = `${lesson.id}-${idx}`;
  const prompt = PAGE_AI_PROMPTS[cacheKey] ||
    `cute children book illustration, flat vector cartoon style, soft friendly colors, ${p.rightTitle || "safety lesson"}, no text`;
  const seed = (lesson.id + 1) * 100 + idx + 7;
  const cachedUrl = !forceRetryAI ? aiLoadedUrls.get(cacheKey) : null;
  const targetUrl = cachedUrl || buildPollinationsUrl(prompt, seed, forceRetryAI);

  if (cachedUrl) {
    container.innerHTML = `
      <div class="ai-art-wrap">
        <div class="ai-frame">
          <img src="${esc(cachedUrl)}" alt="${esc(p.rightTitle)}" class="ai-img" />
        </div>
        <div class="ai-status-row">
          <button type="button" class="ai-retry-btn" id="aiRetryBtn">↻ Vẽ lại</button>
        </div>
      </div>
      ${captionHtml}
    `;
    $("aiRetryBtn").addEventListener("click", () => renderBookArt(lesson, p, idx, true));
    return;
  }

  container.innerHTML = `
    <div class="ai-art-wrap">
      <div class="ai-frame" id="aiFrame">
        <div class="ai-loading">
          <span class="ai-spinner" aria-hidden="true"></span>
          <span>Đang vẽ ảnh AI...</span>
          <span style="font-weight:500;font-size:0.72rem;">(Bản miễn phí giới hạn 1 ảnh / 45 giây / IP)</span>
        </div>
      </div>
      <div class="ai-status-row" id="aiStatusRow"></div>
    </div>
    ${captionHtml}
  `;

  const img = new Image();
  let settled = false;
  const timeoutId = setTimeout(() => {
    if (settled || myToken !== artToken) return;
    settled = true;
    showAIFallback(container, p, captionHtml, lesson, idx,
      "AI phản hồi lâu (có thể đang bị giới hạn 1 ảnh / 45s / IP).");
  }, 18000);

  img.onload = () => {
    if (settled || myToken !== artToken) return;
    settled = true;
    clearTimeout(timeoutId);
    aiLoadedUrls.set(cacheKey, targetUrl);
    const frame = $("aiFrame");
    const statusRow = $("aiStatusRow");
    if (!frame || !statusRow) return;
    img.alt = p.rightTitle || "Ảnh minh họa AI";
    img.className = "ai-img";
    frame.innerHTML = "";
    frame.appendChild(img);
    statusRow.innerHTML = `<button type="button" class="ai-retry-btn" id="aiRetryBtn">↻ Vẽ lại</button>`;
    $("aiRetryBtn").addEventListener("click", () => renderBookArt(lesson, p, idx, true));
  };

  img.onerror = () => {
    if (settled || myToken !== artToken) return;
    settled = true;
    clearTimeout(timeoutId);
    showAIFallback(container, p, captionHtml, lesson, idx,
      "Chưa tải được ảnh AI (lỗi mạng hoặc giới hạn lượt miễn phí).");
  };

  img.src = targetUrl;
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

function readJSON(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch (e) { return fallback; }
}
function writeStore(key, value) {
  try { localStorage.setItem(key, typeof value === "string" ? value : JSON.stringify(value)); }
  catch (e) { /* bỏ qua nếu trình duyệt chặn localStorage */ }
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
  const total = Array.isArray(lesson.checklist) ? lesson.checklist.length : 0;
  const done = total ? lesson.checklist.filter((_, i) => checklistDoneMap[checkKey(lesson, i)]).length : 0;
  return { done, total };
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
  document.title = tab === "home" ? `${siteName} - Khối 1` : `${TAB_TITLES[tab]} • ${siteName}`;

  window.scrollTo({ top: 0, behavior: "auto" });

  if (!firstRoute) {
    const headingId = { lesson: "currentLessonHeading", practice: "practiceHeading", qa: "qaHeading" }[tab];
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
        <p>Thử từ khóa khác như "rửa tay", "braille", "ổ điện" hoặc "chiếc hộp bí mật".</p>
        <button type="button" class="btn-outline" id="emptyClearBtn">Xem tất cả bài</button>
      </div>`;
    $("emptyClearBtn").addEventListener("click", clearSearch);
    return;
  }

  el.innerHTML = list.map(lesson => {
    const { done, total } = lessonProgress(lesson);
    const pct = total ? Math.round(done / total * 100) : 0;
    const status = done === 0 ? "Chưa bắt đầu" : (done === total ? "Đã hoàn thành" : `Đã làm ${done}/${total} việc`);
    const pageCount = Array.isArray(lesson.pages) ? lesson.pages.length : 0;
    const dur = lesson.duration ? ` • ${esc(lesson.duration)}` : "";
    return `
      <a class="lesson-card" href="#lesson/${lesson.id}">
        <span class="lesson-num-circle" aria-hidden="true">${esc(lesson.number)}</span>
        <span class="lesson-card-body">
          <span class="lesson-card-title">${esc(lesson.title)}</span>
          <span class="lesson-card-sub">${esc(lesson.activities)}</span>
          <span class="lesson-card-meta">${pageCount} trang sách (có Braille)${dur}</span>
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

/* ---------------- Thanh chọn bài ---------------- */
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
  return `<article class="theory-block-card"><h4>${esc(sec.heading)}</h4>${inner}</article>`;
}

function renderLesson(idx, renderArtNow = true) {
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
    artToken++;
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
  if (synthTimer) { clearTimeout(synthTimer); synthTimer = null; }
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

function playSpeech(page, token) {
  const body = stripTag(page.script).replace(/\n+/g, ". ");
  const text = [page.rightTitle, body].filter(Boolean).join(". ");
  if (!("speechSynthesis" in window) || !text) {
    setAudioStatus("Thiết bị chưa hỗ trợ đọc tự động – đang phát âm báo.");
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
  setAudioStatus("Chưa có file MP3 – đang đọc bằng giọng thiết bị.");
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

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

  setAudioStatus("Đang phát file thu âm...");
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

  $("practiceChecklistRows").addEventListener("change", onChecklistChange);
  $("resetChecklistBtn").addEventListener("click", resetChecklist);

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

  window.addEventListener("hashchange", route);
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
