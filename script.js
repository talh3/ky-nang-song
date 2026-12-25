/* =========================================================================
   CẨM NANG ĐI ĐƯỜNG AN TOÀN – LỚP 4–5
   - Ảnh minh họa SVG tối giản, không chữ (12 trang sách có nút tròn thẻ NFC góc dưới phải + 18 ảnh câu hỏi thực hành)
   - Đã gỡ toàn bộ giọng đọc trình duyệt (speechSynthesis); chỉ phát file ghi âm MP3 khi gắn đường dẫn vào data.js
   - Đã gỡ bảng kiểm thực hành; giữ phần câu hỏi A / B kèm ảnh & nút nghe riêng từng câu
   ========================================================================= */

const STORE_FONT = "kns_font_step";
const STORE_CONTRAST = "kns_contrast";

let currentLessonIdx = 0;
let currentPage = 0;
let currentPart = "theory";
let currentRate = 1.0;
let isPlaying = false;
let playToken = 0;
let playingQuizId = null;
let quizAudioNotice = {};
let firstRoute = true;
let quizAnswers = {};

const $ = (id) => document.getElementById(id);
const audioEl = $("realAudioPlayer");
const quizAudioEl = $("quizAudioPlayer");

/* ---------------- Hình minh họa sách nói (12 trang – tối giản, không chữ, nút tròn góc dưới phải tượng trưng thẻ NFC) ---------------- */
const SVG_SCENES = {
  "0-0": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Bìa trước sách Cẩm Nang Đi Đường An Toàn\"><defs><linearGradient id=\"c00_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#224470\"/><stop offset=\"100%\" stop-color=\"#152C4C\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#c00_bg)\"/><polygon points=\"72,184 288,184 222,42 138,42\" fill=\"#183254\"/><polygon points=\"56,184 74,184 140,42 126,42\" fill=\"#F2CA4C\"/><polygon points=\"304,184 286,184 220,42 234,42\" fill=\"#F2CA4C\"/><polygon points=\"175,56 185,56 187,82 173,82\" fill=\"#F2CA4C\"/><polygon points=\"172,98 188,98 191,132 169,132\" fill=\"#F2CA4C\"/><polygon points=\"88,150 108,150 100,184 76,184\" fill=\"#FFFFFF\"/><polygon points=\"124,150 146,150 142,184 118,184\" fill=\"#FFFFFF\"/><polygon points=\"164,150 196,150 196,184 164,184\" fill=\"#FFFFFF\"/><polygon points=\"214,150 236,150 242,184 218,184\" fill=\"#FFFFFF\"/><polygon points=\"252,150 272,150 284,184 260,184\" fill=\"#FFFFFF\"/><g transform=\"translate(218.0 72.0) scale(3.833)\"><circle cx=\"12.5\" cy=\"3.5\" r=\"2\" fill=\"#F2CA4C\"/><path fill=\"#F2CA4C\" d=\"M8.8 8.9L6 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C13.8 12 15.6 13 17.5 13v-2c-1.7 0-3.1-1-3.9-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L5 8.3V13h2V9.6l1.8-.7z\"/><line x1=\"17.3\" y1=\"12.2\" x2=\"22.8\" y2=\"22.5\" stroke=\"#FFFFFF\" stroke-width=\"1.35\" stroke-linecap=\"round\"/><line x1=\"21.0\" y1=\"19.1\" x2=\"22.8\" y2=\"22.5\" stroke=\"#E05A50\" stroke-width=\"1.35\" stroke-linecap=\"round\"/></g><rect x=\"194\" y=\"206\" width=\"26\" height=\"26\" rx=\"5\" fill=\"#3B82C4\"/><polygon points=\"248,205 264,232 232,232\" fill=\"#F2CA4C\" stroke=\"#F2CA4C\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"318\" cy=\"222\" r=\"19\" fill=\"#0F172A\" opacity=\"0.16\"/><circle cx=\"318\" cy=\"220\" r=\"19\" fill=\"#FFFFFF\"/><circle cx=\"318\" cy=\"220\" r=\"16.5\" fill=\"#F2CA4C\"/><circle cx=\"312.5\" cy=\"220\" r=\"2.2\" fill=\"#173052\"/><path d=\"M316.8 215.2 A6 6 0 0 1 316.8 224.8\" fill=\"none\" stroke=\"#173052\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M321 211.8 A10.5 10.5 0 0 1 321 228.2\" fill=\"none\" stroke=\"#173052\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#3B6496\" stroke-width=\"2\"/></svg>",
  "0-1": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trang 1: Lòng đường và vỉa hè nâng cao\"><defs><linearGradient id=\"c01_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#c01_bg)\"/><rect x=\"24\" y=\"24\" width=\"174\" height=\"212\" rx=\"10\" fill=\"#525864\"/><line x1=\"24\" y1=\"130\" x2=\"198\" y2=\"130\" stroke=\"#94A3B8\" stroke-width=\"3\" stroke-dasharray=\"12,10\"/><g transform=\"translate(40.0 52.0) scale(2.375)\"><path fill=\"#181C22\" stroke=\"#8E97A6\" stroke-width=\"0.7\" d=\"M6 17.5c-1.4 0-2.5-1.1-2.5-2.5v-2.2c0-1 .7-1.9 1.7-2.1l3.6-.8 4.4-5.2c.8-1 2.1-1.6 3.4-1.6h12.6c1.5 0 2.9.8 3.7 2l3.8 5.2 5.4 1.1c1.4.3 2.4 1.5 2.4 3v.6c0 1.4-1.1 2.5-2.5 2.5h-2.2c-.4-2.3-2.4-4-4.8-4s-4.4 1.7-4.8 4H17.8c-.4-2.3-2.4-4-4.8-4s-4.4 1.7-4.8 4H6z\"/><path fill=\"#CBD5E1\" d=\"M16.5 5.4h6.2v4.8h-10.3l3.1-3.8c.3-.6.6-1 1-1z\"/><path fill=\"#CBD5E1\" d=\"M24.6 5.4h4.6c.7 0 1.4.4 1.8 1l2.8 3.8h-9.2V5.4z\"/><circle cx=\"13\" cy=\"18.5\" r=\"3.6\" fill=\"#181C22\" stroke=\"#8E97A6\" stroke-width=\"0.7\"/><circle cx=\"13\" cy=\"18.5\" r=\"1.5\" fill=\"#CBD5E1\"/><circle cx=\"35\" cy=\"18.5\" r=\"3.6\" fill=\"#181C22\" stroke=\"#8E97A6\" stroke-width=\"0.7\"/><circle cx=\"35\" cy=\"18.5\" r=\"1.5\" fill=\"#CBD5E1\"/></g><g transform=\"translate(96.0 144.0) scale(3.250)\" fill=\"#181C22\" stroke=\"#8E97A6\" stroke-width=\"0.45\"><path d=\"M19 7c0-1.1-.9-2-2-2h-3v2h3v2.65L13.52 14H10V9H6c-2.21 0-4 1.79-4 4v3h2c0 1.66 1.34 3 3 3s3-1.34 3-3h4.48L19 10.35V7zM7 17c-.55 0-1-.45-1-1h2c0 .55-.45 1-1 1z\"/><rect x=\"5\" y=\"6\" width=\"5\" height=\"2\" rx=\"0.8\"/><path d=\"M19 13c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0 4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z\"/></g><rect x=\"198\" y=\"24\" width=\"14\" height=\"212\" fill=\"#94A3B8\"/><rect x=\"201\" y=\"24\" width=\"6\" height=\"212\" fill=\"#CBD5E1\"/><rect x=\"212\" y=\"24\" width=\"124\" height=\"212\" rx=\"10\" fill=\"#F5D050\"/><g transform=\"translate(254.0 62.0) rotate(-6) scale(0.950)\" fill=\"#B88A16\"><path d=\"M-5.5 -4 C-6 -12 -2 -16 1 -16 C4.5 -16 6.5 -11 5.5 -4 C5 0 3 2 0 2 C-3 2 -5 0 -5.5 -4 Z\"/><path d=\"M-4.2 5 C-4.2 4 -2.5 3.5 0 3.5 C2.5 3.5 4.2 4 4.2 5 L3.8 11 C3.6 13.5 2 15 0 15 C-2 15 -3.6 13.5 -3.8 11 Z\"/></g><g transform=\"translate(286.0 100.0) rotate(6) scale(0.950)\" fill=\"#B88A16\"><path d=\"M-5.5 -4 C-6 -12 -2 -16 1 -16 C4.5 -16 6.5 -11 5.5 -4 C5 0 3 2 0 2 C-3 2 -5 0 -5.5 -4 Z\"/><path d=\"M-4.2 5 C-4.2 4 -2.5 3.5 0 3.5 C2.5 3.5 4.2 4 4.2 5 L3.8 11 C3.6 13.5 2 15 0 15 C-2 15 -3.6 13.5 -3.8 11 Z\"/></g><g transform=\"translate(254.0 140.0) rotate(-6) scale(0.950)\" fill=\"#B88A16\"><path d=\"M-5.5 -4 C-6 -12 -2 -16 1 -16 C4.5 -16 6.5 -11 5.5 -4 C5 0 3 2 0 2 C-3 2 -5 0 -5.5 -4 Z\"/><path d=\"M-4.2 5 C-4.2 4 -2.5 3.5 0 3.5 C2.5 3.5 4.2 4 4.2 5 L3.8 11 C3.6 13.5 2 15 0 15 C-2 15 -3.6 13.5 -3.8 11 Z\"/></g><g transform=\"translate(286.0 178.0) rotate(6) scale(0.950)\" fill=\"#B88A16\"><path d=\"M-5.5 -4 C-6 -12 -2 -16 1 -16 C4.5 -16 6.5 -11 5.5 -4 C5 0 3 2 0 2 C-3 2 -5 0 -5.5 -4 Z\"/><path d=\"M-4.2 5 C-4.2 4 -2.5 3.5 0 3.5 C2.5 3.5 4.2 4 4.2 5 L3.8 11 C3.6 13.5 2 15 0 15 C-2 15 -3.6 13.5 -3.8 11 Z\"/></g><circle cx=\"320\" cy=\"222\" r=\"19\" fill=\"#0F172A\" opacity=\"0.16\"/><circle cx=\"320\" cy=\"220\" r=\"19\" fill=\"#FFFFFF\"/><circle cx=\"320\" cy=\"220\" r=\"16.5\" fill=\"#E05A50\"/><circle cx=\"314.5\" cy=\"220\" r=\"2.2\" fill=\"#FFFFFF\"/><path d=\"M318.8 215.2 A6 6 0 0 1 318.8 224.8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M323 211.8 A10.5 10.5 0 0 1 323 228.2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "0-2": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trang 2: Gạch dẫn hướng sọc dọc đi thẳng và gạch chấm tròn dừng lại\"><defs><linearGradient id=\"c02_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#c02_bg)\"/><rect x=\"24\" y=\"30\" width=\"312\" height=\"66\" rx=\"8\" fill=\"#D5D7DB\"/><line x1=\"128\" y1=\"30\" x2=\"128\" y2=\"96\" stroke=\"#B6B9C0\" stroke-width=\"2.5\"/><line x1=\"232\" y1=\"30\" x2=\"232\" y2=\"96\" stroke=\"#B6B9C0\" stroke-width=\"2.5\"/><rect x=\"24\" y=\"112\" width=\"100\" height=\"96\" rx=\"8\" fill=\"#F5D050\" stroke=\"#D9AD26\" stroke-width=\"2\"/><rect x=\"34\" y=\"123\" width=\"80\" height=\"10\" rx=\"5\" fill=\"#D4A31C\"/><rect x=\"34\" y=\"122\" width=\"80\" height=\"8\" rx=\"4\" fill=\"#FDE68A\"/><rect x=\"34\" y=\"144\" width=\"80\" height=\"10\" rx=\"5\" fill=\"#D4A31C\"/><rect x=\"34\" y=\"143\" width=\"80\" height=\"8\" rx=\"4\" fill=\"#FDE68A\"/><rect x=\"34\" y=\"165\" width=\"80\" height=\"10\" rx=\"5\" fill=\"#D4A31C\"/><rect x=\"34\" y=\"164\" width=\"80\" height=\"8\" rx=\"4\" fill=\"#FDE68A\"/><rect x=\"34\" y=\"186\" width=\"80\" height=\"10\" rx=\"5\" fill=\"#D4A31C\"/><rect x=\"34\" y=\"185\" width=\"80\" height=\"8\" rx=\"4\" fill=\"#FDE68A\"/><rect x=\"130\" y=\"112\" width=\"100\" height=\"96\" rx=\"8\" fill=\"#F5D050\" stroke=\"#D9AD26\" stroke-width=\"2\"/><rect x=\"140\" y=\"123\" width=\"80\" height=\"10\" rx=\"5\" fill=\"#D4A31C\"/><rect x=\"140\" y=\"122\" width=\"80\" height=\"8\" rx=\"4\" fill=\"#FDE68A\"/><rect x=\"140\" y=\"144\" width=\"80\" height=\"10\" rx=\"5\" fill=\"#D4A31C\"/><rect x=\"140\" y=\"143\" width=\"80\" height=\"8\" rx=\"4\" fill=\"#FDE68A\"/><rect x=\"140\" y=\"165\" width=\"80\" height=\"10\" rx=\"5\" fill=\"#D4A31C\"/><rect x=\"140\" y=\"164\" width=\"80\" height=\"8\" rx=\"4\" fill=\"#FDE68A\"/><rect x=\"140\" y=\"186\" width=\"80\" height=\"10\" rx=\"5\" fill=\"#D4A31C\"/><rect x=\"140\" y=\"185\" width=\"80\" height=\"8\" rx=\"4\" fill=\"#FDE68A\"/><rect x=\"236\" y=\"112\" width=\"100\" height=\"96\" rx=\"8\" fill=\"#F5D050\" stroke=\"#E05A50\" stroke-width=\"2.5\"/><circle cx=\"258\" cy=\"135.5\" r=\"8\" fill=\"#C29112\"/><circle cx=\"258\" cy=\"134\" r=\"7.5\" fill=\"#FDE072\"/><circle cx=\"286\" cy=\"135.5\" r=\"8\" fill=\"#C29112\"/><circle cx=\"286\" cy=\"134\" r=\"7.5\" fill=\"#FDE072\"/><circle cx=\"314\" cy=\"135.5\" r=\"8\" fill=\"#C29112\"/><circle cx=\"314\" cy=\"134\" r=\"7.5\" fill=\"#FDE072\"/><circle cx=\"258\" cy=\"161.5\" r=\"8\" fill=\"#C29112\"/><circle cx=\"258\" cy=\"160\" r=\"7.5\" fill=\"#FDE072\"/><circle cx=\"286\" cy=\"161.5\" r=\"8\" fill=\"#C29112\"/><circle cx=\"286\" cy=\"160\" r=\"7.5\" fill=\"#FDE072\"/><circle cx=\"314\" cy=\"161.5\" r=\"8\" fill=\"#C29112\"/><circle cx=\"314\" cy=\"160\" r=\"7.5\" fill=\"#FDE072\"/><circle cx=\"258\" cy=\"187.5\" r=\"8\" fill=\"#C29112\"/><circle cx=\"258\" cy=\"186\" r=\"7.5\" fill=\"#FDE072\"/><circle cx=\"286\" cy=\"187.5\" r=\"8\" fill=\"#C29112\"/><circle cx=\"286\" cy=\"186\" r=\"7.5\" fill=\"#FDE072\"/><circle cx=\"314\" cy=\"187.5\" r=\"8\" fill=\"#C29112\"/><circle cx=\"314\" cy=\"186\" r=\"7.5\" fill=\"#FDE072\"/><circle cx=\"127\" cy=\"230\" r=\"12\" fill=\"#22A455\"/><path d=\"M121 230 H133 M128 225 L134 230 L128 235\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"272\" cy=\"230\" r=\"12\" fill=\"#E05A50\"/><rect x=\"267\" y=\"225\" width=\"10\" height=\"10\" rx=\"2\" fill=\"#FFFFFF\"/><circle cx=\"320\" cy=\"222\" r=\"19\" fill=\"#0F172A\" opacity=\"0.16\"/><circle cx=\"320\" cy=\"220\" r=\"19\" fill=\"#FFFFFF\"/><circle cx=\"320\" cy=\"220\" r=\"16.5\" fill=\"#E05A50\"/><circle cx=\"314.5\" cy=\"220\" r=\"2.2\" fill=\"#FFFFFF\"/><path d=\"M318.8 215.2 A6 6 0 0 1 318.8 224.8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M323 211.8 A10.5 10.5 0 0 1 323 228.2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "0-3": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trang 3: Vạch kẻ trắng sang đường, cầu vượt và tín hiệu giơ tay\"><defs><linearGradient id=\"c03_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#c03_bg)\"/><rect x=\"24\" y=\"24\" width=\"312\" height=\"44\" rx=\"8\" fill=\"#D5D7DB\"/><rect x=\"34\" y=\"28\" width=\"36\" height=\"36\" rx=\"9\" fill=\"#F5D050\"/><g transform=\"translate(39.0 33.0) scale(1.083)\" fill=\"#1E3A5F\"><path d=\"M19.75 8c-.69 0-1.25.56-1.25 1.25V15H18c-1.65 0-3 1.35-3 3h-1c0-2.04 1.53-3.72 3.5-3.97V3.25c0-.69-.56-1.25-1.25-1.25S15 2.56 15 3.25V11h-1V1.25C14 .56 13.44 0 12.75 0S11.5.56 11.5 1.25V11h-1V2.75c0-.69-.56-1.25-1.25-1.25S8 2.06 8 2.75V12H7V5.75C7 5.06 6.44 4.5 5.75 4.5S4.5 5.06 4.5 5.75v10C4.5 20.31 8.19 24 12.75 24S21 20.31 21 15.75V9.25C21 8.56 20.44 8 19.75 8z\"/></g><rect x=\"282\" y=\"28\" width=\"44\" height=\"36\" rx=\"9\" fill=\"#E2E8F0\"/><path d=\"M290 56 H298 V49 H306 V42 H314 V35 H320\" fill=\"none\" stroke=\"#1E4E8C\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"24\" y=\"68\" width=\"312\" height=\"128\" fill=\"#474D57\"/><rect x=\"116\" y=\"76\" width=\"128\" height=\"13\" rx=\"3\" fill=\"#FFFFFF\"/><rect x=\"108\" y=\"100\" width=\"144\" height=\"14\" rx=\"3\" fill=\"#FFFFFF\"/><rect x=\"100\" y=\"125\" width=\"160\" height=\"15\" rx=\"3\" fill=\"#FFFFFF\"/><rect x=\"92\" y=\"151\" width=\"176\" height=\"16\" rx=\"3\" fill=\"#FFFFFF\"/><rect x=\"84\" y=\"177\" width=\"192\" height=\"12\" rx=\"3\" fill=\"#FFFFFF\"/><rect x=\"24\" y=\"196\" width=\"312\" height=\"32\" rx=\"6\" fill=\"#F5D050\"/><circle cx=\"38\" cy=\"206\" r=\"3\" fill=\"#C99614\"/><circle cx=\"52\" cy=\"206\" r=\"3\" fill=\"#C99614\"/><circle cx=\"66\" cy=\"206\" r=\"3\" fill=\"#C99614\"/><circle cx=\"80\" cy=\"206\" r=\"3\" fill=\"#C99614\"/><circle cx=\"94\" cy=\"206\" r=\"3\" fill=\"#C99614\"/><circle cx=\"108\" cy=\"206\" r=\"3\" fill=\"#C99614\"/><circle cx=\"122\" cy=\"206\" r=\"3\" fill=\"#C99614\"/><circle cx=\"136\" cy=\"206\" r=\"3\" fill=\"#C99614\"/><circle cx=\"150\" cy=\"206\" r=\"3\" fill=\"#C99614\"/><circle cx=\"164\" cy=\"206\" r=\"3\" fill=\"#C99614\"/><circle cx=\"178\" cy=\"206\" r=\"3\" fill=\"#C99614\"/><circle cx=\"192\" cy=\"206\" r=\"3\" fill=\"#C99614\"/><circle cx=\"206\" cy=\"206\" r=\"3\" fill=\"#C99614\"/><circle cx=\"220\" cy=\"206\" r=\"3\" fill=\"#C99614\"/><circle cx=\"234\" cy=\"206\" r=\"3\" fill=\"#C99614\"/><circle cx=\"248\" cy=\"206\" r=\"3\" fill=\"#C99614\"/><circle cx=\"262\" cy=\"206\" r=\"3\" fill=\"#C99614\"/><circle cx=\"276\" cy=\"206\" r=\"3\" fill=\"#C99614\"/><circle cx=\"38\" cy=\"218\" r=\"3\" fill=\"#C99614\"/><circle cx=\"52\" cy=\"218\" r=\"3\" fill=\"#C99614\"/><circle cx=\"66\" cy=\"218\" r=\"3\" fill=\"#C99614\"/><circle cx=\"80\" cy=\"218\" r=\"3\" fill=\"#C99614\"/><circle cx=\"94\" cy=\"218\" r=\"3\" fill=\"#C99614\"/><circle cx=\"108\" cy=\"218\" r=\"3\" fill=\"#C99614\"/><circle cx=\"122\" cy=\"218\" r=\"3\" fill=\"#C99614\"/><circle cx=\"136\" cy=\"218\" r=\"3\" fill=\"#C99614\"/><circle cx=\"150\" cy=\"218\" r=\"3\" fill=\"#C99614\"/><circle cx=\"164\" cy=\"218\" r=\"3\" fill=\"#C99614\"/><circle cx=\"178\" cy=\"218\" r=\"3\" fill=\"#C99614\"/><circle cx=\"192\" cy=\"218\" r=\"3\" fill=\"#C99614\"/><circle cx=\"206\" cy=\"218\" r=\"3\" fill=\"#C99614\"/><circle cx=\"220\" cy=\"218\" r=\"3\" fill=\"#C99614\"/><circle cx=\"234\" cy=\"218\" r=\"3\" fill=\"#C99614\"/><circle cx=\"248\" cy=\"218\" r=\"3\" fill=\"#C99614\"/><circle cx=\"262\" cy=\"218\" r=\"3\" fill=\"#C99614\"/><circle cx=\"276\" cy=\"218\" r=\"3\" fill=\"#C99614\"/><circle cx=\"320\" cy=\"222\" r=\"19\" fill=\"#0F172A\" opacity=\"0.16\"/><circle cx=\"320\" cy=\"220\" r=\"19\" fill=\"#FFFFFF\"/><circle cx=\"320\" cy=\"220\" r=\"16.5\" fill=\"#E05A50\"/><circle cx=\"314.5\" cy=\"220\" r=\"2.2\" fill=\"#FFFFFF\"/><path d=\"M318.8 215.2 A6 6 0 0 1 318.8 224.8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M323 211.8 A10.5 10.5 0 0 1 323 228.2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "0-4": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trang 4: Xe máy đậu chắn ngang gạch dẫn hướng và lối vòng an toàn\"><defs><linearGradient id=\"c04_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#c04_bg)\"/><path d=\"M88 106 Q180 28 272 94\" fill=\"none\" stroke=\"#22A455\" stroke-width=\"5\" stroke-dasharray=\"10,7\" stroke-linecap=\"round\"/><polygon points=\"270,82 284,99 262,99\" fill=\"#22A455\"/><rect x=\"24\" y=\"106\" width=\"102\" height=\"62\" rx=\"6\" fill=\"#F5D050\" stroke=\"#D9AD26\" stroke-width=\"1.5\"/><rect x=\"33\" y=\"115\" width=\"84\" height=\"6\" rx=\"3\" fill=\"#D4A31C\"/><rect x=\"33\" y=\"128\" width=\"84\" height=\"6\" rx=\"3\" fill=\"#D4A31C\"/><rect x=\"33\" y=\"141\" width=\"84\" height=\"6\" rx=\"3\" fill=\"#D4A31C\"/><rect x=\"33\" y=\"154\" width=\"84\" height=\"6\" rx=\"3\" fill=\"#D4A31C\"/><rect x=\"130\" y=\"106\" width=\"100\" height=\"62\" rx=\"6\" fill=\"#FDE072\" stroke=\"#D9AD26\" stroke-width=\"1.5\"/><circle cx=\"145\" cy=\"120\" r=\"4\" fill=\"#D4A31C\" opacity=\"0.65\"/><circle cx=\"162\" cy=\"120\" r=\"4\" fill=\"#D4A31C\" opacity=\"0.65\"/><circle cx=\"179\" cy=\"120\" r=\"4\" fill=\"#D4A31C\" opacity=\"0.65\"/><circle cx=\"196\" cy=\"120\" r=\"4\" fill=\"#D4A31C\" opacity=\"0.65\"/><circle cx=\"213\" cy=\"120\" r=\"4\" fill=\"#D4A31C\" opacity=\"0.65\"/><circle cx=\"145\" cy=\"137\" r=\"4\" fill=\"#D4A31C\" opacity=\"0.65\"/><circle cx=\"162\" cy=\"137\" r=\"4\" fill=\"#D4A31C\" opacity=\"0.65\"/><circle cx=\"179\" cy=\"137\" r=\"4\" fill=\"#D4A31C\" opacity=\"0.65\"/><circle cx=\"196\" cy=\"137\" r=\"4\" fill=\"#D4A31C\" opacity=\"0.65\"/><circle cx=\"213\" cy=\"137\" r=\"4\" fill=\"#D4A31C\" opacity=\"0.65\"/><circle cx=\"145\" cy=\"154\" r=\"4\" fill=\"#D4A31C\" opacity=\"0.65\"/><circle cx=\"162\" cy=\"154\" r=\"4\" fill=\"#D4A31C\" opacity=\"0.65\"/><circle cx=\"179\" cy=\"154\" r=\"4\" fill=\"#D4A31C\" opacity=\"0.65\"/><circle cx=\"196\" cy=\"154\" r=\"4\" fill=\"#D4A31C\" opacity=\"0.65\"/><circle cx=\"213\" cy=\"154\" r=\"4\" fill=\"#D4A31C\" opacity=\"0.65\"/><rect x=\"234\" y=\"106\" width=\"102\" height=\"62\" rx=\"6\" fill=\"#F5D050\" stroke=\"#D9AD26\" stroke-width=\"1.5\"/><rect x=\"243\" y=\"115\" width=\"84\" height=\"6\" rx=\"3\" fill=\"#D4A31C\"/><rect x=\"243\" y=\"128\" width=\"84\" height=\"6\" rx=\"3\" fill=\"#D4A31C\"/><rect x=\"243\" y=\"141\" width=\"84\" height=\"6\" rx=\"3\" fill=\"#D4A31C\"/><rect x=\"243\" y=\"154\" width=\"84\" height=\"6\" rx=\"3\" fill=\"#D4A31C\"/><g transform=\"translate(134.0 72.0) scale(3.833)\" fill=\"#1F242B\"><path d=\"M19 7c0-1.1-.9-2-2-2h-3v2h3v2.65L13.52 14H10V9H6c-2.21 0-4 1.79-4 4v3h2c0 1.66 1.34 3 3 3s3-1.34 3-3h4.48L19 10.35V7zM7 17c-.55 0-1-.45-1-1h2c0 .55-.45 1-1 1z\"/><rect x=\"5\" y=\"6\" width=\"5\" height=\"2\" rx=\"0.8\"/><path d=\"M19 13c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0 4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z\"/></g><rect x=\"118\" y=\"206\" width=\"32\" height=\"32\" rx=\"6\" fill=\"#0F172A\" opacity=\"0.12\"/><rect x=\"118\" y=\"204\" width=\"32\" height=\"32\" rx=\"6\" fill=\"#3B82C4\"/><polygon points=\"200,205 218,237 182,237\" fill=\"#0F172A\" opacity=\"0.12\" transform=\"translate(0 2)\"/><polygon points=\"200,204 218,235 182,235\" fill=\"#F2CA4C\" stroke=\"#F2CA4C\" stroke-width=\"4\" stroke-linejoin=\"round\"/><circle cx=\"320\" cy=\"222\" r=\"19\" fill=\"#0F172A\" opacity=\"0.16\"/><circle cx=\"320\" cy=\"220\" r=\"19\" fill=\"#FFFFFF\"/><circle cx=\"320\" cy=\"220\" r=\"16.5\" fill=\"#E05A50\"/><circle cx=\"314.5\" cy=\"220\" r=\"2.2\" fill=\"#FFFFFF\"/><path d=\"M318.8 215.2 A6 6 0 0 1 318.8 224.8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M323 211.8 A10.5 10.5 0 0 1 323 228.2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "1-0": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trang 5: Bốn nhóm biển báo chính\"><defs><linearGradient id=\"c05_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#c05_bg)\"/><circle cx=\"108\" cy=\"76\" r=\"42\" fill=\"#FFFFFF\" stroke=\"#D6322B\" stroke-width=\"12\"/><polygon points=\"246,32 292,114 200,114\" fill=\"#F5CC3E\" stroke=\"#D6322B\" stroke-width=\"11\" stroke-linejoin=\"round\"/><circle cx=\"108\" cy=\"186\" r=\"42\" fill=\"#1F62B5\" stroke=\"#FFFFFF\" stroke-width=\"4\"/><rect x=\"204\" y=\"144\" width=\"84\" height=\"84\" rx=\"12\" fill=\"#1F62B5\" stroke=\"#FFFFFF\" stroke-width=\"4\"/><circle cx=\"320\" cy=\"222\" r=\"19\" fill=\"#0F172A\" opacity=\"0.16\"/><circle cx=\"320\" cy=\"220\" r=\"19\" fill=\"#FFFFFF\"/><circle cx=\"320\" cy=\"220\" r=\"16.5\" fill=\"#E05A50\"/><circle cx=\"314.5\" cy=\"220\" r=\"2.2\" fill=\"#FFFFFF\"/><path d=\"M318.8 215.2 A6 6 0 0 1 318.8 224.8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M323 211.8 A10.5 10.5 0 0 1 323 228.2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "1-1": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trang 6: Bốn biển báo phổ biến P.112, W.209, R.305 và I.423\"><defs><linearGradient id=\"c06_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#c06_bg)\"/><circle cx=\"110\" cy=\"68\" r=\"38\" fill=\"#FFFFFF\" stroke=\"#D6322B\" stroke-width=\"9\"/><g transform=\"translate(86.0 44.0) scale(2.000)\" fill=\"#1E293B\"><circle cx=\"13.5\" cy=\"3.5\" r=\"2\"/><path d=\"M9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7z\"/></g><line x1=\"84\" y1=\"42\" x2=\"136\" y2=\"94\" stroke=\"#D6322B\" stroke-width=\"7.5\"/><polygon points=\"244,28 286,104 202,104\" fill=\"#F5CC3E\" stroke=\"#D6322B\" stroke-width=\"8.5\" stroke-linejoin=\"round\"/><rect x=\"234\" y=\"51\" width=\"20\" height=\"44\" rx=\"5\" fill=\"#1E293B\"/><circle cx=\"244\" cy=\"61\" r=\"4.8\" fill=\"#EF4444\"/><circle cx=\"244\" cy=\"73\" r=\"4.8\" fill=\"#FACC15\"/><circle cx=\"244\" cy=\"85\" r=\"4.8\" fill=\"#22C55E\"/><circle cx=\"110\" cy=\"156\" r=\"35\" fill=\"#1F62B5\" stroke=\"#FFFFFF\" stroke-width=\"3.5\"/><g transform=\"translate(87.0 133.0) scale(1.917)\" fill=\"#FFFFFF\"><circle cx=\"13.5\" cy=\"3.5\" r=\"2\"/><path d=\"M9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7z\"/></g><rect x=\"210\" y=\"122\" width=\"68\" height=\"68\" rx=\"9\" fill=\"#1F62B5\" stroke=\"#FFFFFF\" stroke-width=\"3.5\"/><polygon points=\"244,129 271,182 217,182\" fill=\"#FFFFFF\"/><g transform=\"translate(228.0 143.0) scale(1.333)\" fill=\"#1E293B\"><circle cx=\"13.5\" cy=\"3.5\" r=\"2\"/><path d=\"M9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7z\"/></g><rect x=\"229\" y=\"174\" width=\"6\" height=\"5\" fill=\"#1E293B\"/><rect x=\"241\" y=\"174\" width=\"6\" height=\"5\" fill=\"#1E293B\"/><rect x=\"253\" y=\"174\" width=\"6\" height=\"5\" fill=\"#1E293B\"/><rect x=\"118\" y=\"210\" width=\"32\" height=\"32\" rx=\"6\" fill=\"#0F172A\" opacity=\"0.12\"/><rect x=\"118\" y=\"208\" width=\"32\" height=\"32\" rx=\"6\" fill=\"#3B82C4\"/><polygon points=\"200,209 218,241 182,241\" fill=\"#0F172A\" opacity=\"0.12\" transform=\"translate(0 2)\"/><polygon points=\"200,208 218,239 182,239\" fill=\"#F2CA4C\" stroke=\"#F2CA4C\" stroke-width=\"4\" stroke-linejoin=\"round\"/><circle cx=\"320\" cy=\"222\" r=\"19\" fill=\"#0F172A\" opacity=\"0.16\"/><circle cx=\"320\" cy=\"220\" r=\"19\" fill=\"#FFFFFF\"/><circle cx=\"320\" cy=\"220\" r=\"16.5\" fill=\"#E05A50\"/><circle cx=\"314.5\" cy=\"220\" r=\"2.2\" fill=\"#FFFFFF\"/><path d=\"M318.8 215.2 A6 6 0 0 1 318.8 224.8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M323 211.8 A10.5 10.5 0 0 1 323 228.2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "2-0": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trang 7: Đèn giao thông xe cộ và đèn người đi bộ\"><defs><linearGradient id=\"c07_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#c07_bg)\"/><rect x=\"88.3\" y=\"182.4\" width=\"15.4\" height=\"33.0\" rx=\"3.3\" fill=\"#334155\"/><path d=\"M66.3 60.1 L54.2 67.8 L66.3 76.6 Z\" fill=\"#1E293B\"/><path d=\"M125.7 60.1 L137.8 67.8 L125.7 76.6 Z\" fill=\"#1E293B\"/><path d=\"M66.3 101.9 L54.2 109.6 L66.3 118.4 Z\" fill=\"#1E293B\"/><path d=\"M125.7 101.9 L137.8 109.6 L125.7 118.4 Z\" fill=\"#1E293B\"/><path d=\"M66.3 143.7 L54.2 151.4 L66.3 160.2 Z\" fill=\"#1E293B\"/><path d=\"M125.7 143.7 L137.8 151.4 L125.7 160.2 Z\" fill=\"#1E293B\"/><rect x=\"66.3\" y=\"43.6\" width=\"59.4\" height=\"140.8\" rx=\"17.6\" fill=\"#1E293B\" stroke=\"#475569\" stroke-width=\"2.2\"/><circle cx=\"96.0\" cy=\"72.2\" r=\"16.5\" fill=\"#EF4444\"/><circle cx=\"96.0\" cy=\"114.0\" r=\"16.5\" fill=\"#FACC15\"/><circle cx=\"96.0\" cy=\"155.8\" r=\"16.5\" fill=\"#22C55E\"/><rect x=\"172\" y=\"42\" width=\"146\" height=\"146\" rx=\"16\" fill=\"#E6DFCE\" stroke=\"#CFC6B2\" stroke-width=\"2\"/><rect x=\"186\" y=\"56\" width=\"60\" height=\"54\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#E05A50\" stroke-width=\"3\"/><g transform=\"translate(196.0 63.0) scale(1.667)\" fill=\"#E05A50\"><circle cx=\"12\" cy=\"4\" r=\"2.1\"/><path d=\"M9.4 7.5h5.2c1.2 0 2.1.9 2.1 2.1v5.6h-1.8v-4.7h-.7V22h-1.9v-6.2h-.6V22H9.8V10.5h-.7v4.7H7.3V9.6c0-1.2.9-2.1 2.1-2.1z\"/></g><rect x=\"186\" y=\"120\" width=\"60\" height=\"54\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#22A455\" stroke-width=\"3\"/><g transform=\"translate(196.0 127.0) scale(1.667)\" fill=\"#22A455\"><circle cx=\"13.5\" cy=\"3.5\" r=\"2\"/><path d=\"M9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7z\"/></g><rect x=\"262\" y=\"58\" width=\"40\" height=\"114\" rx=\"12\" fill=\"#F7F3E8\" stroke=\"#D1C8B4\" stroke-width=\"2\"/><rect x=\"279\" y=\"72\" width=\"6\" height=\"86\" rx=\"3\" fill=\"#CBD5E1\"/><path d=\"M277 67 L282 62 L287 67\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M277 163 L282 168 L287 163\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"270\" y=\"132\" width=\"24\" height=\"24\" rx=\"7\" fill=\"#22A455\"/><line x1=\"276\" y1=\"141\" x2=\"288\" y2=\"141\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"276\" y1=\"147\" x2=\"288\" y2=\"147\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"320\" cy=\"222\" r=\"19\" fill=\"#0F172A\" opacity=\"0.16\"/><circle cx=\"320\" cy=\"220\" r=\"19\" fill=\"#FFFFFF\"/><circle cx=\"320\" cy=\"220\" r=\"16.5\" fill=\"#E05A50\"/><circle cx=\"314.5\" cy=\"220\" r=\"2.2\" fill=\"#FFFFFF\"/><path d=\"M318.8 215.2 A6 6 0 0 1 318.8 224.8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M323 211.8 A10.5 10.5 0 0 1 323 228.2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "2-1": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trang 8: Lắng nghe tiếng xe đang chạy và khi xe dừng hẳn\"><defs><linearGradient id=\"c08_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#c08_bg)\"/><rect x=\"22\" y=\"24\" width=\"150\" height=\"212\" rx=\"16\" fill=\"#FCECE8\" stroke=\"#E5B6AC\" stroke-width=\"2\"/><path d=\"M46 72 Q97 38 148 72\" fill=\"none\" stroke=\"#E05A50\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><path d=\"M62 86 Q97 62 132 86\" fill=\"none\" stroke=\"#EF8369\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><g transform=\"translate(40.0 108.0) scale(2.375)\"><path fill=\"#334155\" d=\"M6 17.5c-1.4 0-2.5-1.1-2.5-2.5v-2.2c0-1 .7-1.9 1.7-2.1l3.6-.8 4.4-5.2c.8-1 2.1-1.6 3.4-1.6h12.6c1.5 0 2.9.8 3.7 2l3.8 5.2 5.4 1.1c1.4.3 2.4 1.5 2.4 3v.6c0 1.4-1.1 2.5-2.5 2.5h-2.2c-.4-2.3-2.4-4-4.8-4s-4.4 1.7-4.8 4H17.8c-.4-2.3-2.4-4-4.8-4s-4.4 1.7-4.8 4H6z\"/><path fill=\"#CBD5E1\" d=\"M16.5 5.4h6.2v4.8h-10.3l3.1-3.8c.3-.6.6-1 1-1z\"/><path fill=\"#CBD5E1\" d=\"M24.6 5.4h4.6c.7 0 1.4.4 1.8 1l2.8 3.8h-9.2V5.4z\"/><circle cx=\"13\" cy=\"18.5\" r=\"3.6\" fill=\"#334155\"/><circle cx=\"13\" cy=\"18.5\" r=\"1.5\" fill=\"#CBD5E1\"/><circle cx=\"35\" cy=\"18.5\" r=\"3.6\" fill=\"#334155\"/><circle cx=\"35\" cy=\"18.5\" r=\"1.5\" fill=\"#CBD5E1\"/></g><circle cx=\"97\" cy=\"200\" r=\"18\" fill=\"#E05A50\"/><path d=\"M90 193 L104 207 M104 193 L90 207\" stroke=\"#FFFFFF\" stroke-width=\"4.2\" stroke-linecap=\"round\"/><rect x=\"188\" y=\"24\" width=\"150\" height=\"212\" rx=\"16\" fill=\"#E8F5EC\" stroke=\"#A7D4B6\" stroke-width=\"2\"/><circle cx=\"263\" cy=\"84\" r=\"38\" fill=\"#FFFFFF\" stroke=\"#A7D4B6\" stroke-width=\"2\"/><g transform=\"translate(238.0 59.0) scale(2.083)\" fill=\"#0369A1\"><path d=\"M17 20c-.29 0-.56-.06-.76-.15-.71-.37-1.21-.88-1.71-2.38-.51-1.56-1.47-2.29-2.39-3-.79-.61-1.61-1.24-2.32-2.53C9.29 10.98 9 9.93 9 9c0-2.8 2.2-5 5-5s5 2.2 5 5h2c0-3.93-3.07-7-7-7S7 5.07 7 9c0 1.26.38 2.65 1.07 3.9.91 1.65 1.98 2.48 2.85 3.15.81.62 1.39 1.07 1.71 2.05.6 1.82 1.37 2.84 2.73 3.55.51.23 1.07.35 1.64.35 2.21 0 4-1.79 4-4h-2c0 1.1-.9 2-2 2z\"/><path d=\"M14 6.5c-1.38 0-2.5 1.12-2.5 2.5 0 .64.24 1.22.64 1.66l1.39-1.39c-.02-.09-.03-.18-.03-.27 0-.28.22-.5.5-.5s.5.22.5.5c0 .14-.06.27-.15.36l-.89.89c.34.16.71.25 1.1.25 1.38 0 2.5-1.12 2.5-2.5S15.38 6.5 14 6.5z\"/><path d=\"M4.64 4.35L3.22 2.93C1.23 4.92 0 7.67 0 10.71c0 3.04 1.23 5.79 3.22 7.78l1.41-1.41C3.01 15.45 2 13.2 2 10.71c0-2.49 1.01-4.74 2.64-6.36z\"/><path d=\"M6.05 15.66l1.41-1.41C6.56 13.34 6 12.09 6 10.71s.56-2.63 1.46-3.54L6.05 5.76C4.78 7.03 4 8.78 4 10.71s.78 3.68 2.05 4.95z\"/></g><g transform=\"translate(224.0 174.0) rotate(-6) scale(1.000)\" fill=\"#1E293B\"><path d=\"M-5.5 -4 C-6 -12 -2 -16 1 -16 C4.5 -16 6.5 -11 5.5 -4 C5 0 3 2 0 2 C-3 2 -5 0 -5.5 -4 Z\"/><path d=\"M-4.2 5 C-4.2 4 -2.5 3.5 0 3.5 C2.5 3.5 4.2 4 4.2 5 L3.8 11 C3.6 13.5 2 15 0 15 C-2 15 -3.6 13.5 -3.8 11 Z\"/></g><g transform=\"translate(248.0 166.0) rotate(5) scale(1.000)\" fill=\"#1E293B\"><path d=\"M-5.5 -4 C-6 -12 -2 -16 1 -16 C4.5 -16 6.5 -11 5.5 -4 C5 0 3 2 0 2 C-3 2 -5 0 -5.5 -4 Z\"/><path d=\"M-4.2 5 C-4.2 4 -2.5 3.5 0 3.5 C2.5 3.5 4.2 4 4.2 5 L3.8 11 C3.6 13.5 2 15 0 15 C-2 15 -3.6 13.5 -3.8 11 Z\"/></g><path d=\"M270 172 H302 M292 162 L304 172 L292 182\" fill=\"none\" stroke=\"#22A455\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"320\" cy=\"222\" r=\"19\" fill=\"#0F172A\" opacity=\"0.16\"/><circle cx=\"320\" cy=\"220\" r=\"19\" fill=\"#FFFFFF\"/><circle cx=\"320\" cy=\"220\" r=\"16.5\" fill=\"#E05A50\"/><circle cx=\"314.5\" cy=\"220\" r=\"2.2\" fill=\"#FFFFFF\"/><path d=\"M318.8 215.2 A6 6 0 0 1 318.8 224.8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M323 211.8 A10.5 10.5 0 0 1 323 228.2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "2-2": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trang 9: Quy trình 4 bước qua đường an toàn\"><defs><linearGradient id=\"c09_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#c09_bg)\"/><line x1=\"60\" y1=\"120\" x2=\"300\" y2=\"120\" stroke=\"#94A3B8\" stroke-width=\"4\"/><circle cx=\"56\" cy=\"120\" r=\"35\" fill=\"#FFFFFF\" stroke=\"#D8CEB6\" stroke-width=\"2.5\"/><g transform=\"translate(46.0 114.0) rotate(-4) scale(0.880)\" fill=\"#334155\"><path d=\"M-5.5 -4 C-6 -12 -2 -16 1 -16 C4.5 -16 6.5 -11 5.5 -4 C5 0 3 2 0 2 C-3 2 -5 0 -5.5 -4 Z\"/><path d=\"M-4.2 5 C-4.2 4 -2.5 3.5 0 3.5 C2.5 3.5 4.2 4 4.2 5 L3.8 11 C3.6 13.5 2 15 0 15 C-2 15 -3.6 13.5 -3.8 11 Z\"/></g><g transform=\"translate(66.0 114.0) rotate(4) scale(0.880)\" fill=\"#334155\"><path d=\"M-5.5 -4 C-6 -12 -2 -16 1 -16 C4.5 -16 6.5 -11 5.5 -4 C5 0 3 2 0 2 C-3 2 -5 0 -5.5 -4 Z\"/><path d=\"M-4.2 5 C-4.2 4 -2.5 3.5 0 3.5 C2.5 3.5 4.2 4 4.2 5 L3.8 11 C3.6 13.5 2 15 0 15 C-2 15 -3.6 13.5 -3.8 11 Z\"/></g><circle cx=\"44\" cy=\"142\" r=\"3.2\" fill=\"#F2CA4C\"/><circle cx=\"56\" cy=\"142\" r=\"3.2\" fill=\"#F2CA4C\"/><circle cx=\"68\" cy=\"142\" r=\"3.2\" fill=\"#F2CA4C\"/><circle cx=\"139\" cy=\"120\" r=\"35\" fill=\"#FFFFFF\" stroke=\"#D8CEB6\" stroke-width=\"2.5\"/><g transform=\"translate(117.0 98.0) scale(1.833)\" fill=\"#0369A1\"><path d=\"M17 20c-.29 0-.56-.06-.76-.15-.71-.37-1.21-.88-1.71-2.38-.51-1.56-1.47-2.29-2.39-3-.79-.61-1.61-1.24-2.32-2.53C9.29 10.98 9 9.93 9 9c0-2.8 2.2-5 5-5s5 2.2 5 5h2c0-3.93-3.07-7-7-7S7 5.07 7 9c0 1.26.38 2.65 1.07 3.9.91 1.65 1.98 2.48 2.85 3.15.81.62 1.39 1.07 1.71 2.05.6 1.82 1.37 2.84 2.73 3.55.51.23 1.07.35 1.64.35 2.21 0 4-1.79 4-4h-2c0 1.1-.9 2-2 2z\"/><path d=\"M14 6.5c-1.38 0-2.5 1.12-2.5 2.5 0 .64.24 1.22.64 1.66l1.39-1.39c-.02-.09-.03-.18-.03-.27 0-.28.22-.5.5-.5s.5.22.5.5c0 .14-.06.27-.15.36l-.89.89c.34.16.71.25 1.1.25 1.38 0 2.5-1.12 2.5-2.5S15.38 6.5 14 6.5z\"/><path d=\"M4.64 4.35L3.22 2.93C1.23 4.92 0 7.67 0 10.71c0 3.04 1.23 5.79 3.22 7.78l1.41-1.41C3.01 15.45 2 13.2 2 10.71c0-2.49 1.01-4.74 2.64-6.36z\"/><path d=\"M6.05 15.66l1.41-1.41C6.56 13.34 6 12.09 6 10.71s.56-2.63 1.46-3.54L6.05 5.76C4.78 7.03 4 8.78 4 10.71s.78 3.68 2.05 4.95z\"/></g><circle cx=\"222\" cy=\"120\" r=\"35\" fill=\"#FFFFFF\" stroke=\"#D8CEB6\" stroke-width=\"2.5\"/><path d=\"M212.0 101.8 L207.9 104.4 L212.0 107.4 Z\" fill=\"#1E293B\"/><path d=\"M232.0 101.8 L236.1 104.4 L232.0 107.4 Z\" fill=\"#1E293B\"/><path d=\"M212.0 115.9 L207.9 118.5 L212.0 121.5 Z\" fill=\"#1E293B\"/><path d=\"M232.0 115.9 L236.1 118.5 L232.0 121.5 Z\" fill=\"#1E293B\"/><path d=\"M212.0 130.0 L207.9 132.6 L212.0 135.6 Z\" fill=\"#1E293B\"/><path d=\"M232.0 130.0 L236.1 132.6 L232.0 135.6 Z\" fill=\"#1E293B\"/><rect x=\"212.0\" y=\"96.2\" width=\"20.1\" height=\"47.5\" rx=\"5.9\" fill=\"#1E293B\" stroke=\"#475569\" stroke-width=\"0.7\"/><circle cx=\"222.0\" cy=\"105.9\" r=\"5.6\" fill=\"#5C2B2B\"/><circle cx=\"222.0\" cy=\"120.0\" r=\"5.6\" fill=\"#5E5326\"/><circle cx=\"222.0\" cy=\"134.1\" r=\"5.6\" fill=\"#22C55E\"/><circle cx=\"305\" cy=\"120\" r=\"35\" fill=\"#FFFFFF\" stroke=\"#D8CEB6\" stroke-width=\"2.5\"/><polygon points=\"282,140 328,140 319,100 291,100\" fill=\"#3B4048\"/><rect x=\"291\" y=\"106\" width=\"28\" height=\"4.5\" rx=\"1.5\" fill=\"#FFFFFF\"/><rect x=\"288\" y=\"116\" width=\"34\" height=\"5\" rx=\"1.5\" fill=\"#FFFFFF\"/><rect x=\"285\" y=\"127\" width=\"40\" height=\"5.5\" rx=\"1.5\" fill=\"#FFFFFF\"/><polygon points=\"95,114 102,120 95,126\" fill=\"#64748B\"/><polygon points=\"178,114 185,120 178,126\" fill=\"#64748B\"/><polygon points=\"261,114 268,120 261,126\" fill=\"#64748B\"/><circle cx=\"320\" cy=\"222\" r=\"19\" fill=\"#0F172A\" opacity=\"0.16\"/><circle cx=\"320\" cy=\"220\" r=\"19\" fill=\"#FFFFFF\"/><circle cx=\"320\" cy=\"220\" r=\"16.5\" fill=\"#E05A50\"/><circle cx=\"314.5\" cy=\"220\" r=\"2.2\" fill=\"#FFFFFF\"/><path d=\"M318.8 215.2 A6 6 0 0 1 318.8 224.8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M323 211.8 A10.5 10.5 0 0 1 323 228.2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "2-3": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trang 10: Kỹ năng nhờ người hỗ trợ qua đường\"><defs><linearGradient id=\"c10_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#c10_bg)\"/><rect x=\"26\" y=\"22\" width=\"308\" height=\"168\" rx=\"16\" fill=\"#FFFFFF\" stroke=\"#E2D9C5\" stroke-width=\"2\"/><g transform=\"translate(176 110) scale(1.080)\"><ellipse cx=\"0\" cy=\"64\" rx=\"84\" ry=\"8\" fill=\"#CBD5E1\" opacity=\"0.55\"/><circle cx=\"-38\" cy=\"-46\" r=\"14\" fill=\"#1E4E8C\"/><rect x=\"-54\" y=\"-28\" width=\"32\" height=\"52\" rx=\"14\" fill=\"#2563A6\"/><line x1=\"-44\" y1=\"20\" x2=\"-56\" y2=\"60\" stroke=\"#1E4E8C\" stroke-width=\"11\" stroke-linecap=\"round\"/><line x1=\"-30\" y1=\"20\" x2=\"-18\" y2=\"60\" stroke=\"#1E4E8C\" stroke-width=\"11\" stroke-linecap=\"round\"/><path d=\"M-24 -18 L-10 6 L-26 24\" fill=\"none\" stroke=\"#1E4E8C\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"-13\" cy=\"0\" r=\"15\" fill=\"#FEF08A\" opacity=\"0.78\" stroke=\"#EAB308\" stroke-width=\"3.2\" stroke-dasharray=\"5,3\"/><circle cx=\"42\" cy=\"-36\" r=\"12.5\" fill=\"#0F766E\"/><rect x=\"28\" y=\"-20\" width=\"28\" height=\"46\" rx=\"12\" fill=\"#14B8A6\"/><line x1=\"36\" y1=\"22\" x2=\"26\" y2=\"60\" stroke=\"#0F766E\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"48\" y1=\"22\" x2=\"58\" y2=\"60\" stroke=\"#0F766E\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M30 -10 L12 2 L-13 0\" fill=\"none\" stroke=\"#0F766E\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"-13\" cy=\"0\" r=\"5\" fill=\"#0F766E\"/><path d=\"M52 -10 L62 12\" fill=\"none\" stroke=\"#0F766E\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"62\" y1=\"12\" x2=\"86\" y2=\"60\" stroke=\"#64748B\" stroke-width=\"5.6\" stroke-linecap=\"round\"/><line x1=\"62\" y1=\"12\" x2=\"86\" y2=\"60\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"78\" y1=\"44\" x2=\"86\" y2=\"60\" stroke=\"#E05A50\" stroke-width=\"4.4\" stroke-linecap=\"round\"/></g><rect x=\"118\" y=\"208\" width=\"32\" height=\"32\" rx=\"6\" fill=\"#0F172A\" opacity=\"0.12\"/><rect x=\"118\" y=\"206\" width=\"32\" height=\"32\" rx=\"6\" fill=\"#3B82C4\"/><polygon points=\"200,207 218,239 182,239\" fill=\"#0F172A\" opacity=\"0.12\" transform=\"translate(0 2)\"/><polygon points=\"200,206 218,237 182,237\" fill=\"#F2CA4C\" stroke=\"#F2CA4C\" stroke-width=\"4\" stroke-linejoin=\"round\"/><circle cx=\"320\" cy=\"222\" r=\"19\" fill=\"#0F172A\" opacity=\"0.16\"/><circle cx=\"320\" cy=\"220\" r=\"19\" fill=\"#FFFFFF\"/><circle cx=\"320\" cy=\"220\" r=\"16.5\" fill=\"#E05A50\"/><circle cx=\"314.5\" cy=\"220\" r=\"2.2\" fill=\"#FFFFFF\"/><path d=\"M318.8 215.2 A6 6 0 0 1 318.8 224.8\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M323 211.8 A10.5 10.5 0 0 1 323 228.2\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "2-4": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Bìa sau: Bốn quy tắc vàng, thẻ thông tin và ngôi sao tổng kết\"><defs><linearGradient id=\"c11_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#224470\"/><stop offset=\"100%\" stop-color=\"#152C4C\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#c11_bg)\"/><g transform=\"translate(92.0 26.0) scale(1.167)\"><circle cx=\"12.5\" cy=\"3.5\" r=\"2\" fill=\"#F2CA4C\"/><path fill=\"#F2CA4C\" d=\"M8.8 8.9L6 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C13.8 12 15.6 13 17.5 13v-2c-1.7 0-3.1-1-3.9-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L5 8.3V13h2V9.6l1.8-.7z\"/><line x1=\"17.3\" y1=\"12.2\" x2=\"22.8\" y2=\"22.5\" stroke=\"#FFFFFF\" stroke-width=\"1.35\" stroke-linecap=\"round\"/><line x1=\"21.0\" y1=\"19.1\" x2=\"22.8\" y2=\"22.5\" stroke=\"#E05A50\" stroke-width=\"1.35\" stroke-linecap=\"round\"/></g><rect x=\"136\" y=\"37\" width=\"136\" height=\"8\" rx=\"4\" fill=\"#7FA4CE\" opacity=\"0.55\"/><polygon points=\"106,65 119,89 93,89\" fill=\"none\" stroke=\"#F2CA4C\" stroke-width=\"3\" stroke-linejoin=\"round\"/><circle cx=\"106\" cy=\"83\" r=\"1.8\" fill=\"#F2CA4C\"/><rect x=\"136\" y=\"75\" width=\"136\" height=\"8\" rx=\"4\" fill=\"#7FA4CE\" opacity=\"0.55\"/><rect x=\"98\" y=\"102\" width=\"16\" height=\"28\" rx=\"4.5\" fill=\"none\" stroke=\"#F2CA4C\" stroke-width=\"2.5\"/><circle cx=\"106\" cy=\"109\" r=\"2.5\" fill=\"#EF4444\"/><circle cx=\"106\" cy=\"116\" r=\"2.5\" fill=\"#F2CA4C\"/><circle cx=\"106\" cy=\"123\" r=\"2.5\" fill=\"#22C55E\"/><rect x=\"136\" y=\"112\" width=\"136\" height=\"8\" rx=\"4\" fill=\"#7FA4CE\" opacity=\"0.55\"/><rect x=\"93\" y=\"143\" width=\"26\" height=\"4\" rx=\"1.5\" fill=\"#F2CA4C\"/><rect x=\"91\" y=\"151\" width=\"30\" height=\"4\" rx=\"1.5\" fill=\"#F2CA4C\"/><rect x=\"89\" y=\"159\" width=\"34\" height=\"4\" rx=\"1.5\" fill=\"#F2CA4C\"/><rect x=\"136\" y=\"149\" width=\"136\" height=\"8\" rx=\"4\" fill=\"#7FA4CE\" opacity=\"0.55\"/><rect x=\"44\" y=\"186\" width=\"144\" height=\"52\" rx=\"8\" fill=\"#FFFFFF\" opacity=\"0.92\"/><circle cx=\"70\" cy=\"206\" r=\"8\" fill=\"#2563A6\"/><path d=\"M56 228 C56 218 84 218 84 228 Z\" fill=\"#2563A6\"/><rect x=\"96\" y=\"199\" width=\"76\" height=\"7\" rx=\"3.5\" fill=\"#94A3B8\"/><rect x=\"96\" y=\"212\" width=\"58\" height=\"6\" rx=\"3\" fill=\"#CBD5E1\"/><rect x=\"96\" y=\"223\" width=\"44\" height=\"6\" rx=\"3\" fill=\"#CBD5E1\"/><rect x=\"40\" y=\"182\" width=\"152\" height=\"60\" rx=\"10\" fill=\"none\" stroke=\"#9BB7D9\" stroke-width=\"1.8\" stroke-dasharray=\"5,3\"/><polygon points=\"296,184 303,203 324,204 308,217 313,237 296,225 279,237 284,217 268,204 289,203\" fill=\"#F2CA4C\" stroke=\"#D4A72C\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#3B6496\" stroke-width=\"2\"/></svg>"
};

/* ---------------- Hình minh họa câu hỏi thực hành (18 câu – tối giản, không chữ) ---------------- */
const QUIZ_SVGS = {
  "p1_q1": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Xe máy đậu chắn ngang vỉa hè\"><defs><linearGradient id=\"q11_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#q11_bg)\"/><path d=\"M88 106 Q180 34 272 96\" fill=\"none\" stroke=\"#22A455\" stroke-width=\"5.5\" stroke-dasharray=\"10,7\" stroke-linecap=\"round\"/><polygon points=\"270,84 285,101 263,101\" fill=\"#22A455\"/><rect x=\"26\" y=\"108\" width=\"100\" height=\"62\" rx=\"6\" fill=\"#F5D050\"/><rect x=\"35\" y=\"117\" width=\"82\" height=\"6\" rx=\"3\" fill=\"#D4A31C\"/><rect x=\"35\" y=\"130\" width=\"82\" height=\"6\" rx=\"3\" fill=\"#D4A31C\"/><rect x=\"35\" y=\"143\" width=\"82\" height=\"6\" rx=\"3\" fill=\"#D4A31C\"/><rect x=\"35\" y=\"156\" width=\"82\" height=\"6\" rx=\"3\" fill=\"#D4A31C\"/><rect x=\"130\" y=\"108\" width=\"100\" height=\"62\" rx=\"6\" fill=\"#FDE072\"/><rect x=\"234\" y=\"108\" width=\"100\" height=\"62\" rx=\"6\" fill=\"#F5D050\"/><rect x=\"243\" y=\"117\" width=\"82\" height=\"6\" rx=\"3\" fill=\"#D4A31C\"/><rect x=\"243\" y=\"130\" width=\"82\" height=\"6\" rx=\"3\" fill=\"#D4A31C\"/><rect x=\"243\" y=\"143\" width=\"82\" height=\"6\" rx=\"3\" fill=\"#D4A31C\"/><rect x=\"243\" y=\"156\" width=\"82\" height=\"6\" rx=\"3\" fill=\"#D4A31C\"/><g transform=\"translate(134.0 74.0) scale(3.833)\" fill=\"#1F242B\"><path d=\"M19 7c0-1.1-.9-2-2-2h-3v2h3v2.65L13.52 14H10V9H6c-2.21 0-4 1.79-4 4v3h2c0 1.66 1.34 3 3 3s3-1.34 3-3h4.48L19 10.35V7zM7 17c-.55 0-1-.45-1-1h2c0 .55-.45 1-1 1z\"/><rect x=\"5\" y=\"6\" width=\"5\" height=\"2\" rx=\"0.8\"/><path d=\"M19 13c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0 4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z\"/></g><circle cx=\"180\" cy=\"212\" r=\"18\" fill=\"#E05A50\"/><path d=\"M173 205 L187 219 M187 205 L173 219\" stroke=\"#FFFFFF\" stroke-width=\"4.2\" stroke-linecap=\"round\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "p1_q2": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Đường không có vỉa hè đi sát mép phải\"><defs><linearGradient id=\"q12_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#q12_bg)\"/><rect x=\"64\" y=\"24\" width=\"232\" height=\"212\" rx=\"14\" fill=\"#525864\"/><line x1=\"180\" y1=\"38\" x2=\"180\" y2=\"222\" stroke=\"#F2CA4C\" stroke-width=\"4.5\" stroke-dasharray=\"16,12\"/><line x1=\"286\" y1=\"32\" x2=\"286\" y2=\"228\" stroke=\"#22A455\" stroke-width=\"7\" stroke-linecap=\"round\"/><g transform=\"translate(74.0 114.0) scale(1.958)\"><path fill=\"#181C22\" stroke=\"#8E97A6\" stroke-width=\"0.7\" d=\"M6 17.5c-1.4 0-2.5-1.1-2.5-2.5v-2.2c0-1 .7-1.9 1.7-2.1l3.6-.8 4.4-5.2c.8-1 2.1-1.6 3.4-1.6h12.6c1.5 0 2.9.8 3.7 2l3.8 5.2 5.4 1.1c1.4.3 2.4 1.5 2.4 3v.6c0 1.4-1.1 2.5-2.5 2.5h-2.2c-.4-2.3-2.4-4-4.8-4s-4.4 1.7-4.8 4H17.8c-.4-2.3-2.4-4-4.8-4s-4.4 1.7-4.8 4H6z\"/><path fill=\"#CBD5E1\" d=\"M16.5 5.4h6.2v4.8h-10.3l3.1-3.8c.3-.6.6-1 1-1z\"/><path fill=\"#CBD5E1\" d=\"M24.6 5.4h4.6c.7 0 1.4.4 1.8 1l2.8 3.8h-9.2V5.4z\"/><circle cx=\"13\" cy=\"18.5\" r=\"3.6\" fill=\"#181C22\" stroke=\"#8E97A6\" stroke-width=\"0.7\"/><circle cx=\"13\" cy=\"18.5\" r=\"1.5\" fill=\"#CBD5E1\"/><circle cx=\"35\" cy=\"18.5\" r=\"3.6\" fill=\"#181C22\" stroke=\"#8E97A6\" stroke-width=\"0.7\"/><circle cx=\"35\" cy=\"18.5\" r=\"1.5\" fill=\"#CBD5E1\"/></g><g transform=\"translate(214.0 108.0) scale(3.000)\"><circle cx=\"12.5\" cy=\"3.5\" r=\"2\" fill=\"#F2CA4C\"/><path fill=\"#F2CA4C\" d=\"M8.8 8.9L6 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C13.8 12 15.6 13 17.5 13v-2c-1.7 0-3.1-1-3.9-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L5 8.3V13h2V9.6l1.8-.7z\"/><line x1=\"17.3\" y1=\"12.2\" x2=\"22.8\" y2=\"22.5\" stroke=\"#FFFFFF\" stroke-width=\"1.35\" stroke-linecap=\"round\"/><line x1=\"21.0\" y1=\"19.1\" x2=\"22.8\" y2=\"22.5\" stroke=\"#E05A50\" stroke-width=\"1.35\" stroke-linecap=\"round\"/></g><path d=\"M248 86 V52 M238 63 L248 50 L258 63\" fill=\"none\" stroke=\"#22A455\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "p1_q3": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Gạch dẫn hướng sọc dọc đi thẳng\"><defs><linearGradient id=\"q13_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#q13_bg)\"/><rect x=\"62\" y=\"46\" width=\"168\" height=\"168\" rx=\"14\" fill=\"#F5D050\" stroke=\"#D9AD26\" stroke-width=\"3\"/><rect x=\"82\" y=\"66\" width=\"128\" height=\"16\" rx=\"8\" fill=\"#D4A31C\"/><rect x=\"82\" y=\"64\" width=\"128\" height=\"13\" rx=\"6.5\" fill=\"#FDE68A\"/><rect x=\"82\" y=\"102\" width=\"128\" height=\"16\" rx=\"8\" fill=\"#D4A31C\"/><rect x=\"82\" y=\"100\" width=\"128\" height=\"13\" rx=\"6.5\" fill=\"#FDE68A\"/><rect x=\"82\" y=\"138\" width=\"128\" height=\"16\" rx=\"8\" fill=\"#D4A31C\"/><rect x=\"82\" y=\"136\" width=\"128\" height=\"13\" rx=\"6.5\" fill=\"#FDE68A\"/><rect x=\"82\" y=\"174\" width=\"128\" height=\"16\" rx=\"8\" fill=\"#D4A31C\"/><rect x=\"82\" y=\"172\" width=\"128\" height=\"13\" rx=\"6.5\" fill=\"#FDE68A\"/><circle cx=\"284\" cy=\"130\" r=\"30\" fill=\"#22A455\"/><path d=\"M269 130 H297 M288 119 L299 130 L288 141\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"5.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "p1_q4": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Gạch dẫn hướng chấm tròn cảnh báo dừng\"><defs><linearGradient id=\"q14_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#q14_bg)\"/><rect x=\"62\" y=\"46\" width=\"168\" height=\"168\" rx=\"14\" fill=\"#F5D050\" stroke=\"#E05A50\" stroke-width=\"3.5\"/><circle cx=\"101\" cy=\"86\" r=\"13\" fill=\"#C29112\"/><circle cx=\"101\" cy=\"84\" r=\"11.5\" fill=\"#FDE072\"/><circle cx=\"146\" cy=\"86\" r=\"13\" fill=\"#C29112\"/><circle cx=\"146\" cy=\"84\" r=\"11.5\" fill=\"#FDE072\"/><circle cx=\"191\" cy=\"86\" r=\"13\" fill=\"#C29112\"/><circle cx=\"191\" cy=\"84\" r=\"11.5\" fill=\"#FDE072\"/><circle cx=\"101\" cy=\"130\" r=\"13\" fill=\"#C29112\"/><circle cx=\"101\" cy=\"128\" r=\"11.5\" fill=\"#FDE072\"/><circle cx=\"146\" cy=\"130\" r=\"13\" fill=\"#C29112\"/><circle cx=\"146\" cy=\"128\" r=\"11.5\" fill=\"#FDE072\"/><circle cx=\"191\" cy=\"130\" r=\"13\" fill=\"#C29112\"/><circle cx=\"191\" cy=\"128\" r=\"11.5\" fill=\"#FDE072\"/><circle cx=\"101\" cy=\"174\" r=\"13\" fill=\"#C29112\"/><circle cx=\"101\" cy=\"172\" r=\"11.5\" fill=\"#FDE072\"/><circle cx=\"146\" cy=\"174\" r=\"13\" fill=\"#C29112\"/><circle cx=\"146\" cy=\"172\" r=\"11.5\" fill=\"#FDE072\"/><circle cx=\"191\" cy=\"174\" r=\"13\" fill=\"#C29112\"/><circle cx=\"191\" cy=\"172\" r=\"11.5\" fill=\"#FDE072\"/><circle cx=\"284\" cy=\"130\" r=\"30\" fill=\"#E05A50\"/><rect x=\"272\" y=\"118\" width=\"24\" height=\"24\" rx=\"5\" fill=\"#FFFFFF\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "p1_q5": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Đứng vuông góc với mép vỉa hè trước vạch kẻ trắng\"><defs><linearGradient id=\"q15_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#q15_bg)\"/><rect x=\"26\" y=\"26\" width=\"308\" height=\"124\" rx=\"10\" fill=\"#474D57\"/><rect x=\"62\" y=\"44\" width=\"28\" height=\"88\" rx=\"4\" fill=\"#FFFFFF\"/><rect x=\"114\" y=\"44\" width=\"28\" height=\"88\" rx=\"4\" fill=\"#FFFFFF\"/><rect x=\"166\" y=\"44\" width=\"28\" height=\"88\" rx=\"4\" fill=\"#FFFFFF\"/><rect x=\"218\" y=\"44\" width=\"28\" height=\"88\" rx=\"4\" fill=\"#FFFFFF\"/><rect x=\"270\" y=\"44\" width=\"28\" height=\"88\" rx=\"4\" fill=\"#FFFFFF\"/><rect x=\"26\" y=\"150\" width=\"308\" height=\"84\" rx=\"10\" fill=\"#F5D050\"/><path d=\"M180 152 V112 M168 124 L180 110 L192 124\" fill=\"none\" stroke=\"#22A455\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"180\" y=\"136\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"#22A455\" stroke-width=\"3.2\"/><g transform=\"translate(166.0 192.0) rotate(0) scale(1.050)\" fill=\"#1E293B\"><path d=\"M-5.5 -4 C-6 -12 -2 -16 1 -16 C4.5 -16 6.5 -11 5.5 -4 C5 0 3 2 0 2 C-3 2 -5 0 -5.5 -4 Z\"/><path d=\"M-4.2 5 C-4.2 4 -2.5 3.5 0 3.5 C2.5 3.5 4.2 4 4.2 5 L3.8 11 C3.6 13.5 2 15 0 15 C-2 15 -3.6 13.5 -3.8 11 Z\"/></g><g transform=\"translate(194.0 192.0) rotate(0) scale(1.050)\" fill=\"#1E293B\"><path d=\"M-5.5 -4 C-6 -12 -2 -16 1 -16 C4.5 -16 6.5 -11 5.5 -4 C5 0 3 2 0 2 C-3 2 -5 0 -5.5 -4 Z\"/><path d=\"M-4.2 5 C-4.2 4 -2.5 3.5 0 3.5 C2.5 3.5 4.2 4 4.2 5 L3.8 11 C3.6 13.5 2 15 0 15 C-2 15 -3.6 13.5 -3.8 11 Z\"/></g><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "p1_q6": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Giơ tay xin qua đường nơi không có vạch kẻ\"><defs><linearGradient id=\"q16_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#q16_bg)\"/><rect x=\"26\" y=\"26\" width=\"194\" height=\"208\" rx=\"12\" fill=\"#525864\"/><line x1=\"123\" y1=\"40\" x2=\"123\" y2=\"220\" stroke=\"#F2CA4C\" stroke-width=\"4\" stroke-dasharray=\"14,12\"/><g transform=\"translate(40.0 108.0) scale(2.167)\"><path fill=\"#181C22\" stroke=\"#8E97A6\" stroke-width=\"0.7\" d=\"M6 17.5c-1.4 0-2.5-1.1-2.5-2.5v-2.2c0-1 .7-1.9 1.7-2.1l3.6-.8 4.4-5.2c.8-1 2.1-1.6 3.4-1.6h12.6c1.5 0 2.9.8 3.7 2l3.8 5.2 5.4 1.1c1.4.3 2.4 1.5 2.4 3v.6c0 1.4-1.1 2.5-2.5 2.5h-2.2c-.4-2.3-2.4-4-4.8-4s-4.4 1.7-4.8 4H17.8c-.4-2.3-2.4-4-4.8-4s-4.4 1.7-4.8 4H6z\"/><path fill=\"#CBD5E1\" d=\"M16.5 5.4h6.2v4.8h-10.3l3.1-3.8c.3-.6.6-1 1-1z\"/><path fill=\"#CBD5E1\" d=\"M24.6 5.4h4.6c.7 0 1.4.4 1.8 1l2.8 3.8h-9.2V5.4z\"/><circle cx=\"13\" cy=\"18.5\" r=\"3.6\" fill=\"#181C22\" stroke=\"#8E97A6\" stroke-width=\"0.7\"/><circle cx=\"13\" cy=\"18.5\" r=\"1.5\" fill=\"#CBD5E1\"/><circle cx=\"35\" cy=\"18.5\" r=\"3.6\" fill=\"#181C22\" stroke=\"#8E97A6\" stroke-width=\"0.7\"/><circle cx=\"35\" cy=\"18.5\" r=\"1.5\" fill=\"#CBD5E1\"/></g><rect x=\"232\" y=\"26\" width=\"102\" height=\"208\" rx=\"12\" fill=\"#F5D050\"/><g transform=\"translate(248.0 86.0) scale(2.917)\" fill=\"#1E3A5F\"><path d=\"M19.75 8c-.69 0-1.25.56-1.25 1.25V15H18c-1.65 0-3 1.35-3 3h-1c0-2.04 1.53-3.72 3.5-3.97V3.25c0-.69-.56-1.25-1.25-1.25S15 2.56 15 3.25V11h-1V1.25C14 .56 13.44 0 12.75 0S11.5.56 11.5 1.25V11h-1V2.75c0-.69-.56-1.25-1.25-1.25S8 2.06 8 2.75V12H7V5.75C7 5.06 6.44 4.5 5.75 4.5S4.5 5.06 4.5 5.75v10C4.5 20.31 8.19 24 12.75 24S21 20.31 21 15.75V9.25C21 8.56 20.44 8 19.75 8z\"/></g><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "p2_q1": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Biển báo nguy hiểm giao nhau có tín hiệu đèn\"><defs><linearGradient id=\"q21_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#q21_bg)\"/><polygon points=\"180,32 278,214 82,214\" fill=\"#F5CC3E\" stroke=\"#D6322B\" stroke-width=\"14\" stroke-linejoin=\"round\"/><rect x=\"158\" y=\"94\" width=\"44\" height=\"100\" rx=\"12\" fill=\"#1E293B\"/><circle cx=\"180\" cy=\"116\" r=\"10.5\" fill=\"#EF4444\"/><circle cx=\"180\" cy=\"144\" r=\"10.5\" fill=\"#FACC15\"/><circle cx=\"180\" cy=\"172\" r=\"10.5\" fill=\"#22C55E\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "p2_q2": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Hình dạng biển báo cấm tròn viền đỏ\"><defs><linearGradient id=\"q22_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#q22_bg)\"/><circle cx=\"180\" cy=\"130\" r=\"80\" fill=\"#FFFFFF\" stroke=\"#D6322B\" stroke-width=\"20\"/><line x1=\"125\" y1=\"75\" x2=\"235\" y2=\"185\" stroke=\"#D6322B\" stroke-width=\"15\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "p2_q3": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Biển cấm người đi bộ P.112\"><defs><linearGradient id=\"q23_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#q23_bg)\"/><circle cx=\"180\" cy=\"130\" r=\"80\" fill=\"#FFFFFF\" stroke=\"#D6322B\" stroke-width=\"18\"/><g transform=\"translate(126.0 76.0) scale(4.500)\" fill=\"#1E293B\"><circle cx=\"13.5\" cy=\"3.5\" r=\"2\"/><path d=\"M9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7z\"/></g><line x1=\"125\" y1=\"75\" x2=\"235\" y2=\"185\" stroke=\"#D6322B\" stroke-width=\"14\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "p2_q4": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Biển đường dành riêng cho người đi bộ R.305\"><defs><linearGradient id=\"q24_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#q24_bg)\"/><circle cx=\"180\" cy=\"130\" r=\"82\" fill=\"#1F62B5\" stroke=\"#FFFFFF\" stroke-width=\"8\"/><g transform=\"translate(124.0 74.0) scale(4.667)\" fill=\"#FFFFFF\"><circle cx=\"13.5\" cy=\"3.5\" r=\"2\"/><path d=\"M9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7z\"/></g><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "p2_q5": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Biển vị trí người đi bộ sang ngang I.423\"><defs><linearGradient id=\"q25_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#q25_bg)\"/><rect x=\"96\" y=\"46\" width=\"168\" height=\"168\" rx=\"18\" fill=\"#1F62B5\" stroke=\"#FFFFFF\" stroke-width=\"6\"/><polygon points=\"180,66 244,194 116,194\" fill=\"#FFFFFF\"/><g transform=\"translate(144.0 100.0) scale(3.000)\" fill=\"#1E293B\"><circle cx=\"13.5\" cy=\"3.5\" r=\"2\"/><path d=\"M9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7z\"/></g><rect x=\"138\" y=\"176\" width=\"15\" height=\"9\" rx=\"2\" fill=\"#1E293B\"/><rect x=\"172.5\" y=\"176\" width=\"15\" height=\"9\" rx=\"2\" fill=\"#1E293B\"/><rect x=\"207\" y=\"176\" width=\"15\" height=\"9\" rx=\"2\" fill=\"#1E293B\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "p2_q6": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Ba bước nhận diện biển báo: hình khối, màu sắc, biểu tượng\"><defs><linearGradient id=\"q26_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#q26_bg)\"/><line x1=\"108\" y1=\"130\" x2=\"252\" y2=\"130\" stroke=\"#94A3B8\" stroke-width=\"4\" stroke-dasharray=\"6,6\"/><rect x=\"26\" y=\"66\" width=\"84\" height=\"128\" rx=\"14\" fill=\"#FFFFFF\" stroke=\"#D8CEB6\" stroke-width=\"2.5\"/><polygon points=\"68,96 95,148 41,148\" fill=\"none\" stroke=\"#334155\" stroke-width=\"6\" stroke-linejoin=\"round\"/><rect x=\"138\" y=\"66\" width=\"84\" height=\"128\" rx=\"14\" fill=\"#FFFFFF\" stroke=\"#D8CEB6\" stroke-width=\"2.5\"/><polygon points=\"180,96 207,148 153,148\" fill=\"#F5CC3E\" stroke=\"#D6322B\" stroke-width=\"6\" stroke-linejoin=\"round\"/><rect x=\"250\" y=\"66\" width=\"84\" height=\"128\" rx=\"14\" fill=\"#FFFFFF\" stroke=\"#D8CEB6\" stroke-width=\"2.5\"/><polygon points=\"292,96 319,148 265,148\" fill=\"#F5CC3E\" stroke=\"#D6322B\" stroke-width=\"6\" stroke-linejoin=\"round\"/><rect x=\"289\" y=\"116\" width=\"6\" height=\"16\" rx=\"3\" fill=\"#1E293B\"/><circle cx=\"292\" cy=\"140\" r=\"3.4\" fill=\"#1E293B\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "p3_q1": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Xe phía trước dừng nhưng bên trái có xe máy lao tới\"><defs><linearGradient id=\"q31_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#q31_bg)\"/><rect x=\"26\" y=\"32\" width=\"308\" height=\"196\" rx=\"14\" fill=\"#474D57\"/><line x1=\"204\" y1=\"32\" x2=\"204\" y2=\"228\" stroke=\"#FFFFFF\" stroke-width=\"5\"/><g transform=\"translate(220.0 64.0) scale(2.000)\"><path fill=\"#94A3B8\" d=\"M6 17.5c-1.4 0-2.5-1.1-2.5-2.5v-2.2c0-1 .7-1.9 1.7-2.1l3.6-.8 4.4-5.2c.8-1 2.1-1.6 3.4-1.6h12.6c1.5 0 2.9.8 3.7 2l3.8 5.2 5.4 1.1c1.4.3 2.4 1.5 2.4 3v.6c0 1.4-1.1 2.5-2.5 2.5h-2.2c-.4-2.3-2.4-4-4.8-4s-4.4 1.7-4.8 4H17.8c-.4-2.3-2.4-4-4.8-4s-4.4 1.7-4.8 4H6z\"/><path fill=\"#E2E8F0\" d=\"M16.5 5.4h6.2v4.8h-10.3l3.1-3.8c.3-.6.6-1 1-1z\"/><path fill=\"#E2E8F0\" d=\"M24.6 5.4h4.6c.7 0 1.4.4 1.8 1l2.8 3.8h-9.2V5.4z\"/><circle cx=\"13\" cy=\"18.5\" r=\"3.6\" fill=\"#94A3B8\"/><circle cx=\"13\" cy=\"18.5\" r=\"1.5\" fill=\"#E2E8F0\"/><circle cx=\"35\" cy=\"18.5\" r=\"3.6\" fill=\"#94A3B8\"/><circle cx=\"35\" cy=\"18.5\" r=\"1.5\" fill=\"#E2E8F0\"/></g><g transform=\"translate(220.0 144.0) scale(2.000)\"><path fill=\"#94A3B8\" d=\"M6 17.5c-1.4 0-2.5-1.1-2.5-2.5v-2.2c0-1 .7-1.9 1.7-2.1l3.6-.8 4.4-5.2c.8-1 2.1-1.6 3.4-1.6h12.6c1.5 0 2.9.8 3.7 2l3.8 5.2 5.4 1.1c1.4.3 2.4 1.5 2.4 3v.6c0 1.4-1.1 2.5-2.5 2.5h-2.2c-.4-2.3-2.4-4-4.8-4s-4.4 1.7-4.8 4H17.8c-.4-2.3-2.4-4-4.8-4s-4.4 1.7-4.8 4H6z\"/><path fill=\"#E2E8F0\" d=\"M16.5 5.4h6.2v4.8h-10.3l3.1-3.8c.3-.6.6-1 1-1z\"/><path fill=\"#E2E8F0\" d=\"M24.6 5.4h4.6c.7 0 1.4.4 1.8 1l2.8 3.8h-9.2V5.4z\"/><circle cx=\"13\" cy=\"18.5\" r=\"3.6\" fill=\"#94A3B8\"/><circle cx=\"13\" cy=\"18.5\" r=\"1.5\" fill=\"#E2E8F0\"/><circle cx=\"35\" cy=\"18.5\" r=\"3.6\" fill=\"#94A3B8\"/><circle cx=\"35\" cy=\"18.5\" r=\"1.5\" fill=\"#E2E8F0\"/></g><path d=\"M38 134 H92\" stroke=\"#EF4444\" stroke-width=\"5.5\" stroke-linecap=\"round\" stroke-dasharray=\"10,7\"/><polygon points=\"90,122 110,134 90,146\" fill=\"#EF4444\"/><g transform=\"translate(114.0 96.0) scale(3.167)\" fill=\"#F97316\"><path d=\"M19 7c0-1.1-.9-2-2-2h-3v2h3v2.65L13.52 14H10V9H6c-2.21 0-4 1.79-4 4v3h2c0 1.66 1.34 3 3 3s3-1.34 3-3h4.48L19 10.35V7zM7 17c-.55 0-1-.45-1-1h2c0 .55-.45 1-1 1z\"/><rect x=\"5\" y=\"6\" width=\"5\" height=\"2\" rx=\"0.8\"/><path d=\"M19 13c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0 4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z\"/></g><circle cx=\"152\" cy=\"64\" r=\"16\" fill=\"#E05A50\"/><path d=\"M145 57 L159 71 M159 57 L145 71\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "p3_q2": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Đèn giao thông ba màu xếp dọc\"><defs><linearGradient id=\"q32_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#q32_bg)\"/><rect x=\"171.4\" y=\"198.6\" width=\"17.2\" height=\"36.9\" rx=\"3.7\" fill=\"#334155\"/><path d=\"M146.8 61.8 L133.3 70.4 L146.8 80.2 Z\" fill=\"#1E293B\"/><path d=\"M213.2 61.8 L226.7 70.4 L213.2 80.2 Z\" fill=\"#1E293B\"/><path d=\"M146.8 108.5 L133.3 117.1 L146.8 126.9 Z\" fill=\"#1E293B\"/><path d=\"M213.2 108.5 L226.7 117.1 L213.2 126.9 Z\" fill=\"#1E293B\"/><path d=\"M146.8 155.2 L133.3 163.8 L146.8 173.6 Z\" fill=\"#1E293B\"/><path d=\"M213.2 155.2 L226.7 163.8 L213.2 173.6 Z\" fill=\"#1E293B\"/><rect x=\"146.8\" y=\"43.4\" width=\"66.3\" height=\"157.3\" rx=\"19.7\" fill=\"#1E293B\" stroke=\"#475569\" stroke-width=\"2.5\"/><circle cx=\"180.0\" cy=\"75.3\" r=\"18.4\" fill=\"#EF4444\"/><circle cx=\"180.0\" cy=\"122.0\" r=\"18.4\" fill=\"#FACC15\"/><circle cx=\"180.0\" cy=\"168.7\" r=\"18.4\" fill=\"#22C55E\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "p3_q3": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Đèn xanh người đi bộ nhấp nháy không bắt đầu qua đường\"><defs><linearGradient id=\"q33_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#q33_bg)\"/><rect x=\"116\" y=\"42\" width=\"128\" height=\"176\" rx=\"24\" fill=\"#1E293B\"/><circle cx=\"180\" cy=\"130\" r=\"50\" fill=\"none\" stroke=\"#4ADE80\" stroke-width=\"5.5\" stroke-dasharray=\"14,10\"/><circle cx=\"180\" cy=\"130\" r=\"38\" fill=\"#22A455\"/><g transform=\"translate(154.0 104.0) scale(2.167)\" fill=\"#FFFFFF\"><circle cx=\"13.5\" cy=\"3.5\" r=\"2\"/><path d=\"M9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7z\"/></g><circle cx=\"282\" cy=\"70\" r=\"22\" fill=\"#E05A50\"/><rect x=\"273\" y=\"61\" width=\"18\" height=\"18\" rx=\"4\" fill=\"#FFFFFF\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "p3_q4": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Ưu tiên hiệu lệnh Cảnh sát giao thông\"><defs><linearGradient id=\"q34_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#q34_bg)\"/><rect x=\"92\" y=\"32\" width=\"176\" height=\"196\" rx=\"20\" fill=\"#FFFFFF\" stroke=\"#D8CEB6\" stroke-width=\"2.5\"/><path d=\"M126 106 L180 72 L234 106 L224 126 H136 Z\" fill=\"#1F62B5\"/><rect x=\"132\" y=\"120\" width=\"96\" height=\"13\" rx=\"4\" fill=\"#F2CA4C\"/><circle cx=\"180\" cy=\"99\" r=\"9\" fill=\"#FDE072\"/><path d=\"M142 178 H202 C214 178 214 196 202 196 H162 A18 18 0 1 1 142 178 Z\" fill=\"#1E293B\"/><path d=\"M222 172 Q232 162 242 172\" fill=\"none\" stroke=\"#E05A50\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M222 186 Q236 186 246 186\" fill=\"none\" stroke=\"#E05A50\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "p3_q5": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Bốn bước qua đường an toàn\"><defs><linearGradient id=\"q35_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#q35_bg)\"/><line x1=\"60\" y1=\"130\" x2=\"300\" y2=\"130\" stroke=\"#94A3B8\" stroke-width=\"4\"/><circle cx=\"56\" cy=\"130\" r=\"32\" fill=\"#FFFFFF\" stroke=\"#D8CEB6\" stroke-width=\"2.5\"/><g transform=\"translate(47.0 126.0) rotate(-4) scale(0.800)\" fill=\"#334155\"><path d=\"M-5.5 -4 C-6 -12 -2 -16 1 -16 C4.5 -16 6.5 -11 5.5 -4 C5 0 3 2 0 2 C-3 2 -5 0 -5.5 -4 Z\"/><path d=\"M-4.2 5 C-4.2 4 -2.5 3.5 0 3.5 C2.5 3.5 4.2 4 4.2 5 L3.8 11 C3.6 13.5 2 15 0 15 C-2 15 -3.6 13.5 -3.8 11 Z\"/></g><g transform=\"translate(65.0 126.0) rotate(4) scale(0.800)\" fill=\"#334155\"><path d=\"M-5.5 -4 C-6 -12 -2 -16 1 -16 C4.5 -16 6.5 -11 5.5 -4 C5 0 3 2 0 2 C-3 2 -5 0 -5.5 -4 Z\"/><path d=\"M-4.2 5 C-4.2 4 -2.5 3.5 0 3.5 C2.5 3.5 4.2 4 4.2 5 L3.8 11 C3.6 13.5 2 15 0 15 C-2 15 -3.6 13.5 -3.8 11 Z\"/></g><circle cx=\"139\" cy=\"130\" r=\"32\" fill=\"#FFFFFF\" stroke=\"#D8CEB6\" stroke-width=\"2.5\"/><g transform=\"translate(119.0 110.0) scale(1.667)\" fill=\"#0369A1\"><path d=\"M17 20c-.29 0-.56-.06-.76-.15-.71-.37-1.21-.88-1.71-2.38-.51-1.56-1.47-2.29-2.39-3-.79-.61-1.61-1.24-2.32-2.53C9.29 10.98 9 9.93 9 9c0-2.8 2.2-5 5-5s5 2.2 5 5h2c0-3.93-3.07-7-7-7S7 5.07 7 9c0 1.26.38 2.65 1.07 3.9.91 1.65 1.98 2.48 2.85 3.15.81.62 1.39 1.07 1.71 2.05.6 1.82 1.37 2.84 2.73 3.55.51.23 1.07.35 1.64.35 2.21 0 4-1.79 4-4h-2c0 1.1-.9 2-2 2z\"/><path d=\"M14 6.5c-1.38 0-2.5 1.12-2.5 2.5 0 .64.24 1.22.64 1.66l1.39-1.39c-.02-.09-.03-.18-.03-.27 0-.28.22-.5.5-.5s.5.22.5.5c0 .14-.06.27-.15.36l-.89.89c.34.16.71.25 1.1.25 1.38 0 2.5-1.12 2.5-2.5S15.38 6.5 14 6.5z\"/><path d=\"M4.64 4.35L3.22 2.93C1.23 4.92 0 7.67 0 10.71c0 3.04 1.23 5.79 3.22 7.78l1.41-1.41C3.01 15.45 2 13.2 2 10.71c0-2.49 1.01-4.74 2.64-6.36z\"/><path d=\"M6.05 15.66l1.41-1.41C6.56 13.34 6 12.09 6 10.71s.56-2.63 1.46-3.54L6.05 5.76C4.78 7.03 4 8.78 4 10.71s.78 3.68 2.05 4.95z\"/></g><circle cx=\"222\" cy=\"130\" r=\"32\" fill=\"#FFFFFF\" stroke=\"#D8CEB6\" stroke-width=\"2.5\"/><path d=\"M212.7 113.2 L209.0 115.6 L212.7 118.3 Z\" fill=\"#1E293B\"/><path d=\"M231.3 113.2 L235.0 115.6 L231.3 118.3 Z\" fill=\"#1E293B\"/><path d=\"M212.7 126.2 L209.0 128.6 L212.7 131.4 Z\" fill=\"#1E293B\"/><path d=\"M231.3 126.2 L235.0 128.6 L231.3 131.4 Z\" fill=\"#1E293B\"/><path d=\"M212.7 139.3 L209.0 141.7 L212.7 144.4 Z\" fill=\"#1E293B\"/><path d=\"M231.3 139.3 L235.0 141.7 L231.3 144.4 Z\" fill=\"#1E293B\"/><rect x=\"212.7\" y=\"108.1\" width=\"18.5\" height=\"43.9\" rx=\"5.5\" fill=\"#1E293B\" stroke=\"#475569\" stroke-width=\"0.7\"/><circle cx=\"222.0\" cy=\"117.0\" r=\"5.1\" fill=\"#5C2B2B\"/><circle cx=\"222.0\" cy=\"130.0\" r=\"5.1\" fill=\"#5E5326\"/><circle cx=\"222.0\" cy=\"143.0\" r=\"5.1\" fill=\"#22C55E\"/><circle cx=\"305\" cy=\"130\" r=\"32\" fill=\"#FFFFFF\" stroke=\"#D8CEB6\" stroke-width=\"2.5\"/><polygon points=\"284,148 326,148 318,112 292,112\" fill=\"#3B4048\"/><rect x=\"292\" y=\"118\" width=\"26\" height=\"4\" rx=\"1.5\" fill=\"#FFFFFF\"/><rect x=\"289\" y=\"127\" width=\"32\" height=\"4.5\" rx=\"1.5\" fill=\"#FFFFFF\"/><rect x=\"286\" y=\"137\" width=\"38\" height=\"5\" rx=\"1.5\" fill=\"#FFFFFF\"/><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>",
  "p3_q6": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Nắm nhẹ phía trên khuỷu tay người dẫn đường\"><defs><linearGradient id=\"q36_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FAF6EC\"/><stop offset=\"100%\" stop-color=\"#F1E9D8\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#q36_bg)\"/><rect x=\"26\" y=\"26\" width=\"308\" height=\"208\" rx=\"16\" fill=\"#FFFFFF\" stroke=\"#E2D9C5\" stroke-width=\"2\"/><g transform=\"translate(176 134) scale(1.180)\"><ellipse cx=\"0\" cy=\"64\" rx=\"84\" ry=\"8\" fill=\"#CBD5E1\" opacity=\"0.55\"/><circle cx=\"-38\" cy=\"-46\" r=\"14\" fill=\"#1E4E8C\"/><rect x=\"-54\" y=\"-28\" width=\"32\" height=\"52\" rx=\"14\" fill=\"#2563A6\"/><line x1=\"-44\" y1=\"20\" x2=\"-56\" y2=\"60\" stroke=\"#1E4E8C\" stroke-width=\"11\" stroke-linecap=\"round\"/><line x1=\"-30\" y1=\"20\" x2=\"-18\" y2=\"60\" stroke=\"#1E4E8C\" stroke-width=\"11\" stroke-linecap=\"round\"/><path d=\"M-24 -18 L-10 6 L-26 24\" fill=\"none\" stroke=\"#1E4E8C\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"-13\" cy=\"0\" r=\"15\" fill=\"#FEF08A\" opacity=\"0.78\" stroke=\"#EAB308\" stroke-width=\"3.2\" stroke-dasharray=\"5,3\"/><circle cx=\"42\" cy=\"-36\" r=\"12.5\" fill=\"#0F766E\"/><rect x=\"28\" y=\"-20\" width=\"28\" height=\"46\" rx=\"12\" fill=\"#14B8A6\"/><line x1=\"36\" y1=\"22\" x2=\"26\" y2=\"60\" stroke=\"#0F766E\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"48\" y1=\"22\" x2=\"58\" y2=\"60\" stroke=\"#0F766E\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M30 -10 L12 2 L-13 0\" fill=\"none\" stroke=\"#0F766E\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"-13\" cy=\"0\" r=\"5\" fill=\"#0F766E\"/><path d=\"M52 -10 L62 12\" fill=\"none\" stroke=\"#0F766E\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"62\" y1=\"12\" x2=\"86\" y2=\"60\" stroke=\"#64748B\" stroke-width=\"5.6\" stroke-linecap=\"round\"/><line x1=\"62\" y1=\"12\" x2=\"86\" y2=\"60\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"78\" y1=\"44\" x2=\"86\" y2=\"60\" stroke=\"#E05A50\" stroke-width=\"4.4\" stroke-linecap=\"round\"/></g><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"17\" fill=\"none\" stroke=\"#DDD3BE\" stroke-width=\"2\"/></svg>"
};

function openArtModal(title, mediaHtml) {
  const modal = $("artModal");
  if (!modal) return;
  $("artModalTitle").textContent = title || "Hình minh họa";
  $("artModalBody").innerHTML = mediaHtml;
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
    const imgHtml = `<img src="${esc(p.imageUrl)}" alt="${esc(p.rightTitle)}" class="media-real-img" />`;
    container.innerHTML = `
      <div class="svg-art-wrap">
        <button type="button" class="svg-zoom-trigger" id="svgZoomTrigger" aria-label="Phóng to hình minh họa: ${esc(p.rightTitle)}">
          ${imgHtml}
        </button>
        <button type="button" class="svg-zoom-btn" id="svgZoomBtn">🔍 Xem hình lớn</button>
      </div>
      ${captionHtml}`;
    const openFn = () => openArtModal(p.rightTitle || captionText, imgHtml);
    $("svgZoomTrigger").addEventListener("click", openFn);
    $("svgZoomBtn").addEventListener("click", openFn);
    return;
  }

  const key = `${lesson.id}-${idx}`;
  const svgHtml = SVG_SCENES[key] || SVG_SCENES["0-0"];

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

/* ---------------- Thông tin nhóm, HDSD & Hỏi đáp ---------------- */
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
          <h3>Chưa có video hướng dẫn</h3>
          <p>Khu vực này để trống sẵn để nhóm đăng video hướng dẫn sau. Khi có video, chỉ cần dán đường dẫn vào biến <code>guideVideoUrl</code> trong <strong>data.js</strong>.</p>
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

  stopAllAudio();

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

  const siteName = (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.siteTitle) || "Cẩm Nang Đi Đường An Toàn";
  document.title = tab === "home" ? `${siteName}` : `${TAB_TITLES[tab]} • ${siteName}`;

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
  if (normalize(`phan ${l.number}`).includes(kw)) return true;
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
    const quizCount = Array.isArray(lesson.quizzes) ? lesson.quizzes.length : 0;
    const dur = lesson.duration ? ` • ${esc(lesson.duration)}` : "";
    return `
      <a class="lesson-card" href="#lesson/${lesson.id}">
        <span class="lesson-num-circle" aria-hidden="true">${esc(lesson.number)}</span>
        <span class="lesson-card-body">
          <span class="lesson-card-title">${esc(lesson.title)}</span>
          <span class="lesson-card-sub">${esc(lesson.activities)}</span>
          <span class="lesson-card-meta">${pageCount} trang sách • ${quizCount} câu ôn tập${dur}</span>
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
    <p class="sub">Bản chữ nổi Braille tiếng Việt không viết tắt. Kiểm tra lại trước khi xuất in dập nổi.</p>
    ${rows}
  </body></html>`);
  win.document.close();
}

/* ---------------- Âm thanh sách nói (chỉ dùng file ghi âm MP3, không dùng giọng đọc trình duyệt) ---------------- */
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
  setAudioStatus("");
  updatePlayButton();
}

function stopQuizAudio(clearNotices = false) {
  playingQuizId = null;
  if (quizAudioEl) {
    quizAudioEl.onended = null;
    quizAudioEl.onerror = null;
    try { quizAudioEl.pause(); quizAudioEl.currentTime = 0; } catch (e) {}
  }
  if (clearNotices) {
    quizAudioNotice = {};
    document.querySelectorAll(".quiz-audio-status").forEach(el => { el.textContent = ""; });
  }
  document.querySelectorAll(".quiz-audio-btn").forEach(b => {
    b.classList.remove("playing");
    b.textContent = "🔊 Nghe câu hỏi";
    b.setAttribute("aria-pressed", "false");
  });
}

function stopAllAudio() {
  stopVoice();
  stopQuizAudio(true);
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

function playPageVoice() {
  stopQuizAudio();
  const page = getLessons()[currentLessonIdx].pages[currentPage];
  const url = page.audioUrl ? page.audioUrl.trim() : "";

  if (!url) {
    isPlaying = false;
    updatePlayButton();
    setAudioStatus("Chưa có file ghi âm cho trang này.");
    return;
  }

  const token = ++playToken;
  isPlaying = true;
  updatePlayButton();
  setAudioStatus("Đang phát file ghi âm...");
  audioEl.src = url;
  audioEl.playbackRate = currentRate;
  audioEl.onended = () => onVoiceComplete(token);
  audioEl.onerror = () => {
    if (token !== playToken) return;
    isPlaying = false;
    updatePlayButton();
    setAudioStatus("Không mở được file ghi âm của trang này.");
  };
  const p = audioEl.play();
  if (p && p.catch) {
    p.catch(() => {
      if (token !== playToken) return;
      isPlaying = false;
      updatePlayButton();
      setAudioStatus("Không mở được file ghi âm của trang này.");
    });
  }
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
  if (isPlaying) {
    audioEl.playbackRate = currentRate;
  }
  if (playingQuizId && quizAudioEl) {
    quizAudioEl.playbackRate = currentRate;
  }
}

/* ---------------- Thực hành & ôn tập (không bảng kiểm; mỗi câu có ảnh & nút nghe MP3) ---------------- */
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

  renderPracticeQuiz(lesson);
  const isLast = idx >= lessons.length - 1;
  $("nextLessonBtn").textContent = isLast ? "Về Trang chủ →" : "Bài tiếp theo →";
}

function toggleQuizAudio(item) {
  const qid = item.id;
  if (playingQuizId === qid) {
    stopQuizAudio();
    const st = $(`qstatus_${qid}`);
    if (st) st.textContent = "";
    return;
  }

  stopVoice();
  stopQuizAudio(true);

  const url = String(item.audioUrl || "").trim();
  if (!url) {
    quizAudioNotice[qid] = "Chưa có file ghi âm cho câu hỏi này.";
    const st = $(`qstatus_${qid}`);
    if (st) st.textContent = quizAudioNotice[qid];
    return;
  }

  playingQuizId = qid;
  const btn = document.querySelector(`.quiz-audio-btn[data-qid="${qid}"]`);
  const st = $(`qstatus_${qid}`);
  if (btn) {
    btn.classList.add("playing");
    btn.textContent = "⏸ Dừng nghe";
    btn.setAttribute("aria-pressed", "true");
  }
  if (st) st.textContent = "Đang phát...";

  quizAudioEl.src = url;
  quizAudioEl.playbackRate = currentRate;
  quizAudioEl.onended = () => {
    if (playingQuizId !== qid) return;
    stopQuizAudio();
    if (st) st.textContent = "";
  };
  quizAudioEl.onerror = () => {
    if (playingQuizId !== qid) return;
    stopQuizAudio();
    quizAudioNotice[qid] = "Không mở được file ghi âm cho câu hỏi này.";
    if (st) st.textContent = quizAudioNotice[qid];
  };
  const p = quizAudioEl.play();
  if (p && p.catch) {
    p.catch(() => {
      if (playingQuizId !== qid) return;
      stopQuizAudio();
      quizAudioNotice[qid] = "Không mở được file ghi âm cho câu hỏi này.";
      if (st) st.textContent = quizAudioNotice[qid];
    });
  }
}

function renderPracticeQuiz(lesson) {
  const items = Array.isArray(lesson.quizzes) ? lesson.quizzes : [];
  const listEl = $("practiceQuizList");
  if (!listEl) return;
  let correctCount = 0;
  let answeredCount = 0;

  listEl.innerHTML = items.map((item, qIdx) => {
    const key = `${lesson.id}_${qIdx}`;
    const chosen = quizAnswers[key];
    const hasAnswered = chosen !== undefined;
    if (hasAnswered) answeredCount++;
    if (chosen === item.ans) correctCount++;

    const qMediaHtml = (item.imageUrl && String(item.imageUrl).trim())
      ? `<img src="${esc(item.imageUrl)}" alt="${esc(item.q)}" />`
      : (QUIZ_SVGS[item.id] || SVG_SCENES["0-0"]);

    const optsHtml = item.opts.map((opt, oIdx) => {
      let cls = "quiz-opt-btn";
      if (hasAnswered) {
        if (oIdx === item.ans) cls += " correct";
        else if (oIdx === chosen) cls += " wrong";
        else cls += " muted";
      }
      return `<button type="button" class="${cls}" data-q="${qIdx}" data-o="${oIdx}" ${hasAnswered ? 'disabled aria-disabled="true"' : ""}>${esc(opt)}</button>`;
    }).join("");

    const fb = hasAnswered
      ? (chosen === item.ans ? `✓ Chính xác! ${item.tip}` : `✗ Chưa đúng. ${item.tip}`)
      : "Chọn 1 đáp án đúng nhất.";

    const isThisPlaying = playingQuizId === item.id;
    const notice = quizAudioNotice[item.id] || "";

    return `
      <div class="quiz-item">
        <div class="quiz-media">
          <button type="button" class="quiz-img-btn" data-zoom-qid="${esc(item.id)}" aria-label="Phóng to hình minh họa câu ${qIdx + 1}">
            ${qMediaHtml}
          </button>
        </div>
        <div class="quiz-content">
          <div class="quiz-q-row">
            <div class="quiz-q">${esc(item.q)}</div>
            <button type="button" class="quiz-audio-btn ${isThisPlaying ? "playing" : ""}" data-qid="${esc(item.id)}" aria-pressed="${isThisPlaying}">
              ${isThisPlaying ? "⏸ Dừng nghe" : "🔊 Nghe câu hỏi"}
            </button>
          </div>
          <div class="quiz-audio-status" id="qstatus_${esc(item.id)}" aria-live="polite">${esc(notice)}</div>
          <div class="quiz-opts">${optsHtml}</div>
          <div class="quiz-feedback">${esc(fb)}</div>
        </div>
      </div>`;
  }).join("");

  $("quizScoreBadge").textContent = answeredCount === 0
    ? `0/${items.length} câu đã làm`
    : `Đã làm ${answeredCount}/${items.length} • ${correctCount} câu đúng`;

  listEl.querySelectorAll(".quiz-opt-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const qIdx = parseInt(btn.dataset.q, 10);
      const oIdx = parseInt(btn.dataset.o, 10);
      const key = `${lesson.id}_${qIdx}`;
      if (quizAnswers[key] !== undefined) return;
      quizAnswers[key] = oIdx;
      renderPracticeQuiz(lesson);
    });
  });

  listEl.querySelectorAll(".quiz-audio-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const qid = btn.dataset.qid;
      const item = items.find(it => it.id === qid);
      if (item) toggleQuizAudio(item);
    });
  });

  listEl.querySelectorAll(".quiz-img-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const qid = btn.dataset.zoomQid;
      const item = items.find(it => it.id === qid);
      if (!item) return;
      const media = (item.imageUrl && String(item.imageUrl).trim())
        ? `<img src="${esc(item.imageUrl)}" alt="${esc(item.q)}" style="width:100%;height:auto;border-radius:12px;" />`
        : (QUIZ_SVGS[item.id] || SVG_SCENES["0-0"]);
      openArtModal(item.q, media);
    });
  });
}

function resetPracticeQuiz() {
  stopQuizAudio(true);
  const lesson = getLessons()[currentLessonIdx];
  if (!lesson) return;
  const items = Array.isArray(lesson.quizzes) ? lesson.quizzes : [];
  items.forEach((_, qIdx) => { delete quizAnswers[`${lesson.id}_${qIdx}`]; });
  renderPracticeQuiz(lesson);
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

  if ($("resetQuizBtn")) $("resetQuizBtn").addEventListener("click", resetPracticeQuiz);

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
  window.addEventListener("pagehide", stopAllAudio);
}

/* ---------------- Khởi chạy ---------------- */
initSiteInfo();
initA11yTools();
bindEvents();
route();
