let currentLessonIdx = 0;
let currentPage = 0;
let isPlaying = false;
let isFlipping = false;
let currentRate = 1.0;
let synthTimer = null;

let checklistDoneMap = JSON.parse(localStorage.getItem("kns_grade1_checks") || "{}");

const audioEl = document.getElementById("realAudioPlayer");
const leafEl = document.getElementById("flippingLeaf");

// Dữ liệu dự phòng mặc định nếu data.js chưa tải kịp
const FALLBACK_LESSONS = [
  {
    id: 0,
    grade: "Khối 1",
    number: 1,
    shortTitle: "Bài 1: Tự gấp quần áo",
    title: "Bài 1: Tự gấp quần áo và nhận biết mặt trái/phải",
    activities: "Gấp áo thun, sờ nhãn mác cổ áo, trò chơi chiếc túi bí mật",
    drivePdfUrl: "",
    pages: [
      { icon: "👕", imageUrl: "", leftTitle: "[Khung minh họa Bài 1 - Trang 1]", rightTitle: "Trang 1: Làm quen với chiếc áo", script: "[Khung lời thoại Trang 1]", audioUrl: "audio/trang1.mp3", testNotes: [523.25, 659.25, 783.99] },
      { icon: "🏷️", imageUrl: "", leftTitle: "[Khung minh họa Bài 1 - Trang 2]", rightTitle: "Trang 2: Tìm nhãn mác sau cổ áo", script: "[Khung lời thoại Trang 2]", audioUrl: "audio/trang2.mp3", testNotes: [587.33, 739.99, 880.00] }
    ],
    theory: [{ heading: "1. Nội dung giáo án Bài 1", content: "[Khung chờ nội dung từ team giáo án]" }],
    practiceActivity: "[Khung chờ hoạt động ôn tập Bài 1]",
    checklist: ["Tự sờ tìm được nhãn mác sau cổ áo", "Phân biệt được mặt trái và mặt phải của áo", "Gấp gọn được chiếc áo vuông vắn"]
  },
  {
    id: 1,
    grade: "Khối 1",
    number: 2,
    shortTitle: "Bài 2: Định hướng bàn học",
    title: "Bài 2: Định hướng vị trí đồ dùng trên bàn học",
    activities: "Sắp xếp góc học tập, nhận biết bút qua dây chun, trò chơi 60 giây",
    drivePdfUrl: "",
    pages: [
      { icon: "📚", imageUrl: "", leftTitle: "[Khung minh họa Bài 2 - Trang 1]", rightTitle: "Trang 1: Bản đồ góc học tập", script: "[Khung lời thoại Bài 2 - Trang 1]", audioUrl: "audio/bai2-trang1.mp3", testNotes: [523.25, 659.25, 783.99] }
    ],
    theory: [{ heading: "1. Nội dung giáo án Bài 2", content: "[Khung chờ nội dung từ team giáo án]" }],
    practiceActivity: "[Khung chờ hoạt động ôn tập Bài 2]",
    checklist: ["Xác định đúng vị trí sách và hộp bút", "Phân biệt được các loại bút qua dây chun", "Tự cất đồ dùng về đúng chỗ"]
  },
  {
    id: 2,
    grade: "Khối 1",
    number: 3,
    shortTitle: "Bài 3: An toàn khi ở nhà",
    title: "Bài 3: Lắng nghe âm thanh & An toàn khi ở nhà",
    activities: "Phân biệt âm thanh cảnh báo, gõ cửa, gọi điện thoại cầu cứu",
    drivePdfUrl: "",
    pages: [
      { icon: "👂", imageUrl: "", leftTitle: "[Khung minh họa Bài 3 - Trang 1]", rightTitle: "Trang 1: Đôi tai tinh tường", script: "[Khung lời thoại Bài 3 - Trang 1]", audioUrl: "audio/bai3-trang1.mp3", testNotes: [659.25, 783.99, 987.77] }
    ],
    theory: [{ heading: "1. Nội dung giáo án Bài 3", content: "[Khung chờ nội dung từ team giáo án]" }],
    practiceActivity: "[Khung chờ hoạt động ôn tập Bài 3]",
    checklist: ["Nhận biết được âm thanh cảnh báo nguy hiểm", "Hỏi rõ người bên ngoài khi có tiếng gõ cửa", "Nhớ vị trí phím gọi nhanh cho ba mẹ"]
  },
  {
    id: 3,
    grade: "Khối 1",
    number: 4,
    shortTitle: "Bài 4: Dùng gậy dò đường",
    title: "Bài 4: Sử dụng gậy dò đường và di chuyển trong nhà",
    activities: "Tư thế cầm gậy chuẩn, quét gậy theo nhịp bước, nhận biết vật cản",
    drivePdfUrl: "",
    pages: [
      { icon: "🦯", imageUrl: "", leftTitle: "[Khung minh họa Bài 4 - Trang 1]", rightTitle: "Trang 1: Làm quen với cây gậy", script: "[Khung lời thoại Bài 4 - Trang 1]", audioUrl: "audio/bai4-trang1.mp3", testNotes: [523.25, 659.25, 783.99] }
    ],
    theory: [{ heading: "1. Nội dung giáo án Bài 4", content: "[Khung chờ nội dung từ team giáo án]" }],
    practiceActivity: "[Khung chờ hoạt động ôn tập Bài 4]",
    checklist: ["Cầm đúng tư thế ngón trỏ duỗi dọc thân gậy", "Quét gậy nhịp nhàng theo bước chân", "Dừng lại kịp thời khi gặp vật cản"]
  }
];

function getLessonsData() {
  if (typeof GRADE1_LESSONS !== "undefined" && Array.isArray(GRADE1_LESSONS) && GRADE1_LESSONS.length > 0) {
    return GRADE1_LESSONS;
  }
  return FALLBACK_LESSONS;
}

// ================= KHỞI TẠO THÔNG TIN NHÓM & NHÚNG FORM =================
function initSiteInfo() {
  if (typeof SITE_CONFIG === "undefined") return;

  if (SITE_CONFIG.siteTitle) {
    document.getElementById("siteTitleDisplay").textContent = SITE_CONFIG.siteTitle;
  }

  const membersJoined = SITE_CONFIG.teamMembers.join(", ");
  document.getElementById("homeTeamTitle").textContent = SITE_CONFIG.teamName;
  document.getElementById("homeTeamMembersText").textContent =
    `Nhóm 1 có ${SITE_CONFIG.teamMembers.length} thành viên: ${membersJoined}.`;

  document.getElementById("footerTeamName").textContent = SITE_CONFIG.teamName;
  document.getElementById("footerMembersList").textContent =
    `Thành viên: ${SITE_CONFIG.teamMembers.join(" • ")}`;

  if (SITE_CONFIG.formPracticeEmbedUrl) {
    document.getElementById("practiceExtraFormArea").innerHTML = `
      <div class="embed-frame-box">
        <iframe src="${SITE_CONFIG.formPracticeEmbedUrl}" width="100%" height="520" frameborder="0"></iframe>
      </div>
    `;
  }

  if (SITE_CONFIG.formQaEmbedUrl) {
    document.getElementById("qaDynamicArea").innerHTML = `
      <div class="embed-frame-box">
        <iframe src="${SITE_CONFIG.formQaEmbedUrl}" width="100%" height="560" frameborder="0"></iframe>
      </div>
    `;
  }
}

// ================= ĐIỀU HƯỚNG TAB & TỰ ĐỘNG CUỘN TỚI KHỐI =================
function toggleMobileMenu() {
  document.getElementById("navMenu").classList.toggle("open");
}

function openTab(tabName) {
  stopVoice();
  document.querySelectorAll(".tab-section").forEach(sec => sec.classList.remove("active"));
  const targetSec = document.getElementById("sec-" + tabName);
  if (targetSec) targetSec.classList.add("active");

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });

  document.getElementById("navMenu").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function scrollToBlock(elementId) {
  const el = document.getElementById(elementId);
  if (!el) return;

  const yOffset = -72;
  const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
  window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });

  el.style.transition = "box-shadow 0.3s ease";
  el.style.boxShadow = "0 0 0 4px #FDE047";
  setTimeout(() => {
    el.style.boxShadow = "";
  }, 900);
}

function goToLessonPractice() {
  const selectEl = document.getElementById("practiceLessonSelect");
  if (selectEl) {
    selectEl.value = String(currentLessonIdx);
  }
  renderPracticeTab(currentLessonIdx);
  openTab("practice");
}

// ================= TAB 1: TRANG CHỦ (THANH THẢ + DANH SÁCH 4 BÀI) =================
function populateDropdowns() {
  const lessons = getLessonsData();

  const homeDropdown = document.getElementById("homeLessonDropdown");
  if (homeDropdown) {
    homeDropdown.innerHTML =
      `<option value="">-- Chọn nhanh bài học --</option>` +
      lessons.map(l => `<option value="${l.id}">${l.title}</option>`).join("");
  }

  const practiceSelect = document.getElementById("practiceLessonSelect");
  if (practiceSelect) {
    practiceSelect.innerHTML = lessons.map(l =>
      `<option value="${l.id}">${l.title}</option>`
    ).join("");
  }
}

function handleHomeDropdownSelect(val) {
  if (val === "") return;
  const lessonId = parseInt(val, 10);
  document.getElementById("homeLessonDropdown").value = "";
  openLessonDetail(lessonId, true);
}

function renderGrade1List(lessonsArray) {
  const listEl = document.getElementById("grade1LessonList");
  const countEl = document.getElementById("lessonCountText");

  countEl.textContent = `${lessonsArray.length} bài học`;

  if (lessonsArray.length === 0) {
    listEl.innerHTML = `
      <div class="placeholder-slot" style="margin-top:0;">
        <h4>Không tìm thấy bài học phù hợp</h4>
        <p>Bạn thử nhập từ khóa khác như "Khối 1", "Bài 1", "gấp áo" hoặc bấm nút ✕ để xem toàn bộ danh sách.</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = lessonsArray.map(lesson => `
    <div class="lesson-row-card" onclick="openLessonDetail(${lesson.id}, true)">
      <div class="lesson-row-left">
        <span class="lesson-num-circle">${lesson.number}</span>
        <div class="lesson-row-info">
          <h3>${lesson.title}</h3>
          <span>Hoạt động: ${lesson.activities}</span>
        </div>
      </div>
      <button type="button" class="lesson-arrow-btn" aria-label="Mở ${lesson.title}" onclick="event.stopPropagation(); openLessonDetail(${lesson.id}, true)">→</button>
    </div>
  `).join("");
}

function filterGrade1Lessons() {
  const lessons = getLessonsData();
  const inputEl = document.getElementById("keywordSearchInput");
  const clearBtn = document.getElementById("clearSearchBtn");
  const kw = inputEl.value.trim().toLowerCase();

  clearBtn.classList.toggle("visible", kw.length > 0);

  if (!kw) {
    renderGrade1List(lessons);
    return;
  }

  const matched = lessons.filter(item =>
    item.grade.toLowerCase().includes(kw) ||
    item.title.toLowerCase().includes(kw) ||
    item.activities.toLowerCase().includes(kw) ||
    `bài ${item.number}`.includes(kw)
  );

  renderGrade1List(matched);
}

function clearKeywordSearch() {
  document.getElementById("keywordSearchInput").value = "";
  document.getElementById("clearSearchBtn").classList.remove("visible");
  renderGrade1List(getLessonsData());
}

// ================= TAB 2: GIÁO ÁN VÀ SÁCH NÓI =================
function openLessonDetail(lessonId, focusFlipbook = false) {
  const lessons = getLessonsData();
  if (lessons.length === 0) return;

  stopVoice();
  currentLessonIdx = parseInt(lessonId, 10) || 0;
  currentPage = 0;

  const lesson = lessons[currentLessonIdx] || lessons[0];

  // Cập nhật danh sách 4 bài ở cột bên trái
  document.getElementById("sidebarLessonList").innerHTML = lessons.map(item => `
    <button type="button" class="sidebar-item ${item.id === currentLessonIdx ? 'active' : ''}" onclick="openLessonDetail(${item.id}, true)">
      <span class="sidebar-num">${item.number}</span>
      <span class="sidebar-text">${item.shortTitle || ('Bài ' + item.number)}</span>
    </button>
  `).join("");

  document.getElementById("currentLessonTag").textContent = `${lesson.grade} • Bài ${lesson.number}`;
  document.getElementById("currentLessonHeading").textContent = lesson.title;
  document.getElementById("currentLessonActivityTag").textContent = `Hoạt động: ${lesson.activities}`;
  document.getElementById("bookTitleDisplay").textContent = `Sách nói: ${lesson.title} (${lesson.pages.length} trang)`;

  renderStaticPages(0);

  const driveBtnArea = document.getElementById("theoryDriveBtnArea");
  driveBtnArea.innerHTML = lesson.drivePdfUrl
    ? `<a href="${lesson.drivePdfUrl}" target="_blank" class="btn-outline">📥 Tải giáo án PDF</a>`
    : `<span class="badge-pill" style="margin-bottom:0;">Khung giáo án lý thuyết</span>`;

  document.getElementById("theoryContentArea").innerHTML = lesson.theory.map(sec => `
    <div class="theory-block-card">
      <h4>${sec.heading}</h4>
      <p>${sec.content}</p>
    </div>
  `).join("");

  openTab("lesson");

  if (focusFlipbook) {
    setTimeout(() => scrollToBlock("flipbookBlock"), 120);
  }
}

function buildLeftPageHTML(pageIdx) {
  const pages = getLessonsData()[currentLessonIdx].pages;
  const total = pages.length;
  const p = pages[pageIdx];

  const visualContent = p.imageUrl
    ? `<img src="${p.imageUrl}" alt="${p.leftTitle}" class="media-real-img" />
       <strong style="font-size:13px; color:var(--primary-dark); text-align:center;">${p.leftTitle}</strong>`
    : `<div class="media-placeholder">
         <div style="font-size:38px; margin-bottom:6px;">${p.icon}</div>
         <strong style="font-size:13px; color:var(--primary-dark);">${p.leftTitle}</strong>
         <span style="font-size:11.5px; color:var(--text-sub); margin-top:4px;">Khung hình minh họa / gợi ý xúc giác</span>
       </div>`;

  return `
    <div class="page-left">
      <span class="page-tag">Trang ${pageIdx + 1} / ${total}</span>
      ${visualContent}
      <div class="page-hint-foot">
        ${pageIdx > 0 ? "← Bấm trang trái để lật lùi" : "Trang đầu tiên"}
      </div>
    </div>
  `;
}

function buildRightPageHTML(pageIdx) {
  const pages = getLessonsData()[currentLessonIdx].pages;
  const total = pages.length;
  const p = pages[pageIdx];

  return `
    <div class="page-right">
      <div>
        <h3 style="font-size:15.5px; color:var(--primary-dark);">${p.rightTitle}</h3>
        <div class="script-box">${p.script}</div>
      </div>
      <div style="display:flex; justify-content:flex-end; align-items:center;">
        <span class="page-hint-foot">
          ${pageIdx < total - 1 ? "Bấm trang phải để lật tiếp →" : "Trang cuối"}
        </span>
      </div>
    </div>
  `;
}

function renderStaticPages(pageIdx) {
  const pages = getLessonsData()[currentLessonIdx].pages;
  const total = pages.length;

  document.getElementById("baseLeft").innerHTML = buildLeftPageHTML(pageIdx);
  document.getElementById("baseRight").innerHTML = buildRightPageHTML(pageIdx);

  document.getElementById("prevBtn").disabled = pageIdx === 0;
  document.getElementById("nextBtn").disabled = pageIdx === total - 1;

  const dotsWrap = document.getElementById("dotsContainer");
  dotsWrap.innerHTML = "";
  pages.forEach((_, idx) => {
    const d = document.createElement("button");
    d.type = "button";
    d.className = "dot" + (idx === pageIdx ? " active" : "");
    d.onclick = () => goToPage(idx);
    dotsWrap.appendChild(d);
  });

  updatePlayButton();
}

function changePage(delta) {
  const pages = getLessonsData()[currentLessonIdx].pages;
  const target = currentPage + delta;
  if (target >= 0 && target < pages.length) {
    goToPage(target);
  }
}

function goToPage(targetIdx, autoPlay = false) {
  if (targetIdx === currentPage || isFlipping) return;

  const isForward = targetIdx > currentPage;
  const fromIdx = currentPage;
  stopVoice();

  if (window.innerWidth <= 760) {
    currentPage = targetIdx;
    renderStaticPages(currentPage);
    if (autoPlay) playPageVoice();
    return;
  }

  isFlipping = true;
  currentPage = targetIdx;
  updatePlayButton();

  if (isForward) {
    document.getElementById("baseLeft").innerHTML = buildLeftPageHTML(fromIdx);
    document.getElementById("baseRight").innerHTML = buildRightPageHTML(targetIdx);

    document.getElementById("leafFrontContent").innerHTML = buildRightPageHTML(fromIdx);
    document.getElementById("leafBackContent").innerHTML = buildLeftPageHTML(targetIdx);

    leafEl.classList.remove("animating");
    leafEl.style.transform = "rotateY(0deg)";
    leafEl.classList.add("visible");

    void leafEl.offsetWidth;
    leafEl.classList.add("animating");
    leafEl.style.transform = "rotateY(-180deg)";
  } else {
    document.getElementById("baseLeft").innerHTML = buildLeftPageHTML(targetIdx);
    document.getElementById("baseRight").innerHTML = buildRightPageHTML(fromIdx);

    document.getElementById("leafFrontContent").innerHTML = buildRightPageHTML(targetIdx);
    document.getElementById("leafBackContent").innerHTML = buildLeftPageHTML(fromIdx);

    leafEl.classList.remove("animating");
    leafEl.style.transform = "rotateY(-180deg)";
    leafEl.classList.add("visible");

    void leafEl.offsetWidth;
    leafEl.classList.add("animating");
    leafEl.style.transform = "rotateY(0deg)";
  }

  setTimeout(() => {
    leafEl.classList.remove("animating", "visible");
    renderStaticPages(currentPage);
    isFlipping = false;
    if (autoPlay) playPageVoice();
  }, 690);
}

function updatePlayButton() {
  document.getElementById("playIcon").textContent = isPlaying ? "⏸" : "▶";
  document.getElementById("playBtnText").textContent = isPlaying
    ? `Dừng voice trang ${currentPage + 1}`
    : `Nghe voice trang ${currentPage + 1}`;
}

function stopVoice() {
  isPlaying = false;
  audioEl.pause();
  audioEl.currentTime = 0;
  if (synthTimer) {
    clearTimeout(synthTimer);
    synthTimer = null;
  }
  updatePlayButton();
}

function onVoiceComplete() {
  isPlaying = false;
  updatePlayButton();
  const pages = getLessonsData()[currentLessonIdx].pages;
  const autoFlip = document.getElementById("autoFlipCheck").checked;
  if (autoFlip && currentPage < pages.length - 1) {
    setTimeout(() => goToPage(currentPage + 1, true), 400);
  }
}

function playBuiltInTestAudio(notes) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const stepDuration = 0.42 / currentRate;

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;

      const startTime = ctx.currentTime + idx * stepDuration;
      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.exponentialRampToValueAtTime(0.18, startTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + stepDuration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + stepDuration);
    });

    const totalMs = (notes.length * stepDuration * 1000) + 400;
    synthTimer = setTimeout(() => {
      onVoiceComplete();
    }, totalMs);
  } catch (e) {
    onVoiceComplete();
  }
}

function playPageVoice() {
  const page = getLessonsData()[currentLessonIdx].pages[currentPage];
  const fileUrl = page.audioUrl ? page.audioUrl.trim() : "";
  isPlaying = true;
  updatePlayButton();

  if (fileUrl) {
    audioEl.src = fileUrl;
    audioEl.playbackRate = currentRate;
    audioEl.onended = onVoiceComplete;
    audioEl.onerror = () => playBuiltInTestAudio(page.testNotes);
    audioEl.play().catch(() => playBuiltInTestAudio(page.testNotes));
    return;
  }

  playBuiltInTestAudio(page.testNotes);
}

function togglePageVoice() {
  if (isPlaying) stopVoice();
  else playPageVoice();
}

function setPlaybackRate(rate, btn) {
  currentRate = rate;
  document.querySelectorAll(".speed-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  if (isPlaying) {
    stopVoice();
    playPageVoice();
  }
}

// ================= TAB 3: THỰC HÀNH VÀ ÔN TẬP =================
function selectLessonForPractice(lessonId) {
  currentLessonIdx = parseInt(lessonId, 10) || 0;
  renderPracticeTab(currentLessonIdx);
}

function renderPracticeTab(lessonId) {
  const lessons = getLessonsData();
  if (lessons.length === 0) return;

  const lesson = lessons[lessonId] || lessons[0];

  document.getElementById("practiceActivityBox").innerHTML = `
    <h4>Hoạt động thực hành &amp; ôn tập (${lesson.title})</h4>
    <p>${lesson.practiceActivity}</p>
  `;

  const rowsContainer = document.getElementById("practiceChecklistRows");
  let checkedCount = 0;

  rowsContainer.innerHTML = lesson.checklist.map((itemText, idx) => {
    const key = `g1_b${lesson.id}_s${idx}`;
    const isChecked = !!checklistDoneMap[key];
    if (isChecked) checkedCount++;

    return `
      <div class="check-row-item ${isChecked ? 'checked' : ''}" onclick="togglePracticeCheck('${key}', ${lesson.id})">
        <span class="check-square">${isChecked ? '✓' : ''}</span>
        <span class="check-row-text">${itemText}</span>
      </div>
    `;
  }).join("");

  document.getElementById("checklistProgressBadge").textContent =
    `Đã hoàn thành: ${checkedCount}/${lesson.checklist.length}`;
}

function togglePracticeCheck(key, lessonId) {
  checklistDoneMap[key] = !checklistDoneMap[key];
  localStorage.setItem("kns_grade1_checks", JSON.stringify(checklistDoneMap));
  renderPracticeTab(lessonId);
}

document.addEventListener("keydown", (e) => {
  if (!document.getElementById("sec-lesson").classList.contains("active")) return;
  if (e.key === "ArrowRight") changePage(1);
  if (e.key === "ArrowLeft") changePage(-1);
});

// ================= KHỞI CHẠY BAN ĐẦU =================
initSiteInfo();
populateDropdowns();
renderGrade1List(getLessonsData());
renderPracticeTab(0);
openLessonDetail(0, false);
openTab("home");
