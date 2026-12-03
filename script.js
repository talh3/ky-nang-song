let currentPage = 0;
let isPlaying = false;
let isFlipping = false;
let currentRate = 1.0;
let synthTimer = null;

const audioEl = document.getElementById("realAudioPlayer");
const leafEl = document.getElementById("flippingLeaf");

function applySiteConfig() {
  if (SITE_CONFIG.siteTitle) {
    document.getElementById("siteTitleDisplay").textContent = SITE_CONFIG.siteTitle;
  }
  if (SITE_CONFIG.bookTitle) {
    document.getElementById("bookTitleDisplay").textContent = SITE_CONFIG.bookTitle;
  }

  if (SITE_CONFIG.driveLessonsEmbedUrl) {
    document.getElementById("lessonsDynamicArea").innerHTML = `
      <div class="embed-frame-box">
        <iframe src="${SITE_CONFIG.driveLessonsEmbedUrl}" width="100%" height="520" frameborder="0"></iframe>
      </div>
    `;
  }

  if (SITE_CONFIG.formChecklistEmbedUrl) {
    document.getElementById("practiceDynamicArea").innerHTML = `
      <div class="placeholder-slot">
        <span class="placeholder-badge">Khung chờ 1</span>
        <h4>Phiếu hoạt động &amp; Trò chơi ôn tập</h4>
        <p>Nơi gắn các gợi ý đóng vai, câu hỏi gợi mở và bài tập thực hành từ giáo án của team Sách tương tác.</p>
      </div>
      <div class="embed-frame-box">
        <iframe src="${SITE_CONFIG.formChecklistEmbedUrl}" width="100%" height="520" frameborder="0"></iframe>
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

function toggleMobileMenu() {
  document.getElementById("navMenu").classList.toggle("open");
}

function openTab(tabName) {
  stopVoice();
  document.querySelectorAll(".tab-section").forEach(s => s.classList.remove("active"));
  document.getElementById("sec-" + tabName).classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.tab === tabName);
  });
  document.getElementById("navMenu").classList.remove("open");
}

function buildLeftPageHTML(pageIdx) {
  const total = FLIPBOOK_PAGES.length;
  const p = FLIPBOOK_PAGES[pageIdx];

  const visualContent = p.imageUrl
    ? `<img src="${p.imageUrl}" alt="${p.leftTitle}" class="media-real-img" />
       <strong style="font-size:13px; color:var(--primary-dark); text-align:center;">${p.leftTitle}</strong>`
    : `<div class="media-placeholder">
         <div style="font-size:40px; margin-bottom:6px;">${p.icon}</div>
         <strong style="font-size:13px; color:var(--primary-dark);">${p.leftTitle}</strong>
         <span style="font-size:11.5px; color:var(--text-sub); margin-top:4px;">Team nội dung &amp; thiết kế chèn hình hoặc hướng dẫn tay tại đây</span>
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
  const total = FLIPBOOK_PAGES.length;
  const p = FLIPBOOK_PAGES[pageIdx];
  return `
    <div class="page-right">
      <div>
        <h3 style="font-size:16px; color:var(--primary-dark);">${p.rightTitle}</h3>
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
  const total = FLIPBOOK_PAGES.length;
  document.getElementById("baseLeft").innerHTML = buildLeftPageHTML(pageIdx);
  document.getElementById("baseRight").innerHTML = buildRightPageHTML(pageIdx);

  document.getElementById("prevBtn").disabled = pageIdx === 0;
  document.getElementById("nextBtn").disabled = pageIdx === total - 1;

  const dotsWrap = document.getElementById("dotsContainer");
  dotsWrap.innerHTML = "";
  FLIPBOOK_PAGES.forEach((_, idx) => {
    const d = document.createElement("button");
    d.className = "dot" + (idx === pageIdx ? " active" : "");
    d.onclick = () => goToPage(idx);
    dotsWrap.appendChild(d);
  });

  updatePlayButton();
}

function changePage(delta) {
  const target = currentPage + delta;
  if (target >= 0 && target < FLIPBOOK_PAGES.length) {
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
  const autoFlip = document.getElementById("autoFlipCheck").checked;
  if (autoFlip && currentPage < FLIPBOOK_PAGES.length - 1) {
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
  const page = FLIPBOOK_PAGES[currentPage];
  const fileUrl = page.audioUrl ? page.audioUrl.trim() : "";
  isPlaying = true;
  updatePlayButton();

  if (fileUrl) {
    audioEl.src = fileUrl;
    audioEl.playbackRate = currentRate;
    audioEl.onended = onVoiceComplete;
    // Nếu file trong thư mục audio/ chưa tồn tại, tự động phát âm thanh test thay thế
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

document.addEventListener("keydown", (e) => {
  if (!document.getElementById("sec-flipbook").classList.contains("active")) return;
  if (e.key === "ArrowRight") changePage(1);
  if (e.key === "ArrowLeft") changePage(-1);
});

applySiteConfig();
renderStaticPages(0);
