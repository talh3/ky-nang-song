/* =========================================================================
   CẨM NANG ĐI ĐƯỜNG AN TOÀN – LỚP 4–5
   ========================================================================= */

const STORE_CHECKS = "atgt_grade45_checks";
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
let practiceTimerId = null;
let practiceTimerLeft = 30;
let quizAnswers = {};

const $ = (id) => document.getElementById(id);
const audioEl = $("realAudioPlayer");

/* ---------------- Hình minh họa SVG (12 trang sách) ---------------- */
const SVG_SCENES = {
  "0-0": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Bìa trước Cẩm Nang Đi Đường An Toàn\"><defs><linearGradient id=\"t00_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#0F2942\"/><stop offset=\"100%\" stop-color=\"#1E3A5F\"/></linearGradient><linearGradient id=\"t00_road\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#475569\"/><stop offset=\"100%\" stop-color=\"#1E293B\"/></linearGradient><linearGradient id=\"t00_gold\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FEF08A\"/><stop offset=\"100%\" stop-color=\"#EAB308\"/></linearGradient><linearGradient id=\"t00_blue\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#2563EB\"/><stop offset=\"100%\" stop-color=\"#1E40AF\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#t00_bg)\"/><rect x=\"14\" y=\"14\" width=\"332\" height=\"232\" rx=\"14\" fill=\"#0F2942\" stroke=\"#FDE047\" stroke-width=\"3\"/><polygon points=\"146,164 214,164 198,84 162,84\" fill=\"#334155\" stroke=\"#94A3B8\" stroke-width=\"2\"/><rect x=\"176\" y=\"96\" width=\"8\" height=\"16\" rx=\"2\" fill=\"#FDE047\"/><rect x=\"175\" y=\"122\" width=\"10\" height=\"20\" rx=\"2\" fill=\"#FDE047\"/><rect x=\"150\" y=\"148\" width=\"12\" height=\"14\" rx=\"2\" fill=\"#FFFFFF\"/><rect x=\"174\" y=\"148\" width=\"12\" height=\"14\" rx=\"2\" fill=\"#FFFFFF\"/><rect x=\"198\" y=\"148\" width=\"12\" height=\"14\" rx=\"2\" fill=\"#FFFFFF\"/><text x=\"180\" y=\"50\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"16\" font-weight=\"800\" fill=\"#FDE047\" text-anchor=\"middle\">CẨM NANG ĐI ĐƯỜNG AN TOÀN</text><text x=\"180\" y=\"69\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10.5\" font-weight=\"600\" fill=\"#E0F2FE\" text-anchor=\"middle\">Dành cho học sinh khiếm thị Lớp 4–5</text><rect x=\"44\" y=\"92\" width=\"28\" height=\"68\" rx=\"8\" fill=\"#1E293B\" stroke=\"#FDE047\" stroke-width=\"2\"/><circle cx=\"58\" cy=\"108\" r=\"7\" fill=\"#EF4444\"/><circle cx=\"58\" cy=\"126\" r=\"7\" fill=\"#FACC15\"/><circle cx=\"58\" cy=\"144\" r=\"7\" fill=\"#22C55E\"/><rect x=\"242\" y=\"96\" width=\"84\" height=\"64\" rx=\"10\" fill=\"#1E3A5F\" stroke=\"#38BDF8\" stroke-width=\"1.8\"/><text x=\"284\" y=\"113\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9\" font-weight=\"700\" fill=\"#BAE6FD\" text-anchor=\"middle\">KÝ HIỆU SÁCH</text><rect x=\"252\" y=\"122\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#FDE047\"/><polygon points=\"284,122 292,136 276,136\" fill=\"#4ADE80\"/><circle cx=\"308\" cy=\"129\" r=\"8\" fill=\"#38BDF8\" stroke=\"#FFFFFF\" stroke-width=\"1.5\"/><text x=\"284\" y=\"152\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"8.5\" font-weight=\"700\" fill=\"#FFFFFF\" text-anchor=\"middle\">A   •   B   •  Nghe</text><rect x=\"62.0\" y=\"199.0\" width=\"236\" height=\"26\" rx=\"13.0\" fill=\"#FDE047\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"180\" y=\"215.6\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#0F2942\" text-anchor=\"middle\">HÌNH NỔI • CHỮ BRAILLE • ÂM THANH</text><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"16.5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-opacity=\"0.7\" stroke-width=\"2\"/></svg>",
  "0-1": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trang 1: Lề đường bình thường và Lòng đường\"><defs><linearGradient id=\"t01_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#F8FAFC\"/><stop offset=\"100%\" stop-color=\"#E2E8F0\"/></linearGradient><linearGradient id=\"t01_road\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#475569\"/><stop offset=\"100%\" stop-color=\"#1E293B\"/></linearGradient><linearGradient id=\"t01_gold\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FEF08A\"/><stop offset=\"100%\" stop-color=\"#EAB308\"/></linearGradient><linearGradient id=\"t01_blue\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#2563EB\"/><stop offset=\"100%\" stop-color=\"#1E40AF\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#t01_bg)\"/><rect x=\"18\" y=\"22\" width=\"154\" height=\"184\" rx=\"12\" fill=\"url(#t01_road)\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"95\" y1=\"34\" x2=\"95\" y2=\"194\" stroke=\"#FDE047\" stroke-width=\"4\" stroke-dasharray=\"14,10\"/><rect x=\"34\" y=\"64\" width=\"46\" height=\"72\" rx=\"12\" fill=\"#EF4444\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><rect x=\"42\" y=\"78\" width=\"30\" height=\"18\" rx=\"4\" fill=\"#BAE6FD\"/><rect x=\"42\" y=\"110\" width=\"30\" height=\"12\" rx=\"3\" fill=\"#FCA5A5\"/><rect x=\"114\" y=\"106\" width=\"24\" height=\"52\" rx=\"10\" fill=\"#38BDF8\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><circle cx=\"126\" cy=\"128\" r=\"8\" fill=\"#0F2942\"/><text x=\"95\" y=\"196\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FFFFFF\" text-anchor=\"middle\">LÒNG ĐƯỜNG NHÁM</text><rect x=\"172\" y=\"22\" width=\"16\" height=\"184\" rx=\"4\" fill=\"#94A3B8\" stroke=\"#1E293B\" stroke-width=\"2\"/><line x1=\"180\" y1=\"30\" x2=\"180\" y2=\"198\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-dasharray=\"12,12\"/><rect x=\"188\" y=\"22\" width=\"154\" height=\"184\" rx=\"12\" fill=\"#FEF08A\" stroke=\"#CA8A04\" stroke-width=\"2.5\"/><circle cx=\"268\" cy=\"84\" r=\"14\" fill=\"#0F2942\"/><rect x=\"256\" y=\"102\" width=\"24\" height=\"36\" rx=\"8\" fill=\"#1E5F94\"/><line x1=\"262\" y1=\"138\" x2=\"254\" y2=\"164\" stroke=\"#0F2942\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"274\" y1=\"138\" x2=\"282\" y2=\"164\" stroke=\"#0F2942\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"280\" y1=\"116\" x2=\"306\" y2=\"162\" stroke=\"#FFFFFF\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><line x1=\"298\" y1=\"148\" x2=\"306\" y2=\"162\" stroke=\"#DC2626\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><text x=\"265\" y=\"196\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10.5\" font-weight=\"800\" fill=\"#713F12\" text-anchor=\"middle\">VỈA HÈ MỊN • CAO</text><circle cx=\"326\" cy=\"32\" r=\"20\" fill=\"#FFFFFF\" opacity=\"0.92\"/><circle cx=\"326\" cy=\"32\" r=\"16\" fill=\"#0F2942\"/><text x=\"326\" y=\"37.4\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"15\" font-weight=\"800\" fill=\"#FFFFFF\" text-anchor=\"middle\">1</text><rect x=\"50.0\" y=\"220.0\" width=\"260\" height=\"24\" rx=\"12.0\" fill=\"#0F2942\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"180\" y=\"235.6\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#FDE047\" text-anchor=\"middle\">ĐI TRÊN VỈA HÈ • KHÔNG CÓ: SÁT MÉP PHẢI</text><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"16.5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-opacity=\"0.7\" stroke-width=\"2\"/></svg>",
  "0-2": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trang 2: Gạch dẫn hướng cho người khiếm thị\"><defs><linearGradient id=\"t02_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FFFBEB\"/><stop offset=\"100%\" stop-color=\"#FEF3C7\"/></linearGradient><linearGradient id=\"t02_road\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#475569\"/><stop offset=\"100%\" stop-color=\"#1E293B\"/></linearGradient><linearGradient id=\"t02_gold\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FEF08A\"/><stop offset=\"100%\" stop-color=\"#EAB308\"/></linearGradient><linearGradient id=\"t02_blue\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#2563EB\"/><stop offset=\"100%\" stop-color=\"#1E40AF\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#t02_bg)\"/><rect x=\"24\" y=\"20\" width=\"312\" height=\"68\" rx=\"12\" fill=\"#E2E8F0\" stroke=\"#94A3B8\" stroke-width=\"2\"/><text x=\"180\" y=\"59\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"middle\">Lề đường trơn phẳng bình thường</text><rect x=\"24\" y=\"102\" width=\"166\" height=\"104\" rx=\"12\" fill=\"#FDE047\" stroke=\"#A16207\" stroke-width=\"2.5\"/><rect x=\"40\" y=\"118\" width=\"134\" height=\"10\" rx=\"5\" fill=\"#CA8A04\" stroke=\"#713F12\" stroke-width=\"1.5\"/><rect x=\"40\" y=\"138\" width=\"134\" height=\"10\" rx=\"5\" fill=\"#CA8A04\" stroke=\"#713F12\" stroke-width=\"1.5\"/><rect x=\"40\" y=\"158\" width=\"134\" height=\"10\" rx=\"5\" fill=\"#CA8A04\" stroke=\"#713F12\" stroke-width=\"1.5\"/><rect x=\"40\" y=\"178\" width=\"134\" height=\"10\" rx=\"5\" fill=\"#CA8A04\" stroke=\"#713F12\" stroke-width=\"1.5\"/><path d=\"M196 154 H212 M206 146 L214 154 L206 162\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"218\" y=\"102\" width=\"118\" height=\"104\" rx=\"12\" fill=\"#FEF08A\" stroke=\"#DC2626\" stroke-width=\"2.8\"/><circle cx=\"240\" cy=\"134\" r=\"8\" fill=\"#CA8A04\" stroke=\"#713F12\" stroke-width=\"1.8\"/><circle cx=\"264\" cy=\"134\" r=\"8\" fill=\"#CA8A04\" stroke=\"#713F12\" stroke-width=\"1.8\"/><circle cx=\"288\" cy=\"134\" r=\"8\" fill=\"#CA8A04\" stroke=\"#713F12\" stroke-width=\"1.8\"/><circle cx=\"240\" cy=\"158\" r=\"8\" fill=\"#CA8A04\" stroke=\"#713F12\" stroke-width=\"1.8\"/><circle cx=\"264\" cy=\"158\" r=\"8\" fill=\"#CA8A04\" stroke=\"#713F12\" stroke-width=\"1.8\"/><circle cx=\"288\" cy=\"158\" r=\"8\" fill=\"#CA8A04\" stroke=\"#713F12\" stroke-width=\"1.8\"/><circle cx=\"240\" cy=\"182\" r=\"8\" fill=\"#CA8A04\" stroke=\"#713F12\" stroke-width=\"1.8\"/><circle cx=\"264\" cy=\"182\" r=\"8\" fill=\"#CA8A04\" stroke=\"#713F12\" stroke-width=\"1.8\"/><circle cx=\"288\" cy=\"182\" r=\"8\" fill=\"#CA8A04\" stroke=\"#713F12\" stroke-width=\"1.8\"/><circle cx=\"326\" cy=\"32\" r=\"20\" fill=\"#FFFFFF\" opacity=\"0.92\"/><circle cx=\"326\" cy=\"32\" r=\"16\" fill=\"#A16207\"/><text x=\"326\" y=\"37.4\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"15\" font-weight=\"800\" fill=\"#FFFFFF\" text-anchor=\"middle\">2</text><rect x=\"31.0\" y=\"220.0\" width=\"152\" height=\"24\" rx=\"12.0\" fill=\"#15803D\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"107\" y=\"235.6\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#FFFFFF\" text-anchor=\"middle\">GẠCH SỌC: ĐI THẲNG</text><rect x=\"204.0\" y=\"220.0\" width=\"146\" height=\"24\" rx=\"12.0\" fill=\"#DC2626\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"277\" y=\"235.6\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#FFFFFF\" text-anchor=\"middle\">CHẤM TRÒN: DỪNG LẠI</text><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"16.5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-opacity=\"0.7\" stroke-width=\"2\"/></svg>",
  "0-3": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trang 3: Lối sang đường đúng luật\"><defs><linearGradient id=\"t03_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#F0F9FF\"/><stop offset=\"100%\" stop-color=\"#E2E8F0\"/></linearGradient><linearGradient id=\"t03_road\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#475569\"/><stop offset=\"100%\" stop-color=\"#1E293B\"/></linearGradient><linearGradient id=\"t03_gold\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FEF08A\"/><stop offset=\"100%\" stop-color=\"#EAB308\"/></linearGradient><linearGradient id=\"t03_blue\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#2563EB\"/><stop offset=\"100%\" stop-color=\"#1E40AF\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#t03_bg)\"/><rect x=\"78\" y=\"24\" width=\"204\" height=\"182\" rx=\"12\" fill=\"url(#t03_road)\" stroke=\"#1E293B\" stroke-width=\"2\"/><rect x=\"116\" y=\"42\" width=\"128\" height=\"18\" rx=\"4\" fill=\"#FFFFFF\"/><rect x=\"116\" y=\"74\" width=\"128\" height=\"18\" rx=\"4\" fill=\"#FFFFFF\"/><rect x=\"116\" y=\"106\" width=\"128\" height=\"18\" rx=\"4\" fill=\"#FFFFFF\"/><rect x=\"116\" y=\"138\" width=\"128\" height=\"18\" rx=\"4\" fill=\"#FFFFFF\"/><rect x=\"116\" y=\"170\" width=\"128\" height=\"18\" rx=\"4\" fill=\"#FFFFFF\"/><circle cx=\"94\" cy=\"52\" r=\"5.5\" fill=\"#FDE047\" stroke=\"#A16207\" stroke-width=\"1.2\"/><circle cx=\"94\" cy=\"78\" r=\"5.5\" fill=\"#FDE047\" stroke=\"#A16207\" stroke-width=\"1.2\"/><circle cx=\"94\" cy=\"104\" r=\"5.5\" fill=\"#FDE047\" stroke=\"#A16207\" stroke-width=\"1.2\"/><circle cx=\"94\" cy=\"130\" r=\"5.5\" fill=\"#FDE047\" stroke=\"#A16207\" stroke-width=\"1.2\"/><circle cx=\"94\" cy=\"156\" r=\"5.5\" fill=\"#FDE047\" stroke=\"#A16207\" stroke-width=\"1.2\"/><circle cx=\"266\" cy=\"52\" r=\"5.5\" fill=\"#FDE047\" stroke=\"#A16207\" stroke-width=\"1.2\"/><circle cx=\"266\" cy=\"78\" r=\"5.5\" fill=\"#FDE047\" stroke=\"#A16207\" stroke-width=\"1.2\"/><circle cx=\"266\" cy=\"104\" r=\"5.5\" fill=\"#FDE047\" stroke=\"#A16207\" stroke-width=\"1.2\"/><circle cx=\"266\" cy=\"130\" r=\"5.5\" fill=\"#FDE047\" stroke=\"#A16207\" stroke-width=\"1.2\"/><circle cx=\"266\" cy=\"156\" r=\"5.5\" fill=\"#FDE047\" stroke=\"#A16207\" stroke-width=\"1.2\"/><rect x=\"14\" y=\"34\" width=\"56\" height=\"72\" rx=\"10\" fill=\"#DBEAFE\" stroke=\"#1E5F94\" stroke-width=\"2\"/><path d=\"M24 88 H34 V76 H44 V64 H54 V52 H62\" fill=\"none\" stroke=\"#1E5F94\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"42\" y=\"100\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"8.5\" font-weight=\"800\" fill=\"#1E3A8A\" text-anchor=\"middle\">CẦU VƯỢT</text><rect x=\"290\" y=\"96\" width=\"56\" height=\"84\" rx=\"10\" fill=\"#FEF08A\" stroke=\"#CA8A04\" stroke-width=\"2\"/><circle cx=\"318\" cy=\"134\" r=\"16\" fill=\"#0F2942\"/><path d=\"M318 122 V146 M310 130 L318 120 L326 130\" fill=\"none\" stroke=\"#FDE047\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"318\" y=\"168\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"8.2\" font-weight=\"800\" fill=\"#713F12\" text-anchor=\"middle\">GIƠ TAY</text><circle cx=\"326\" cy=\"32\" r=\"20\" fill=\"#FFFFFF\" opacity=\"0.92\"/><circle cx=\"326\" cy=\"32\" r=\"16\" fill=\"#1E5F94\"/><text x=\"326\" y=\"37.4\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"15\" font-weight=\"800\" fill=\"#FFFFFF\" text-anchor=\"middle\">3</text><rect x=\"46.0\" y=\"220.0\" width=\"268\" height=\"24\" rx=\"12.0\" fill=\"#1E5F94\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"180\" y=\"235.6\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#FFFFFF\" text-anchor=\"middle\">ĐỨNG VUÔNG GÓC • VẠCH TRẮNG • GIƠ TAY</text><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"16.5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-opacity=\"0.7\" stroke-width=\"2\"/></svg>",
  "0-4": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trang 4: Xử lý vật cản trên vỉa hè\"><defs><linearGradient id=\"t04_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FFFBEB\"/><stop offset=\"100%\" stop-color=\"#F1F5F9\"/></linearGradient><linearGradient id=\"t04_road\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#475569\"/><stop offset=\"100%\" stop-color=\"#1E293B\"/></linearGradient><linearGradient id=\"t04_gold\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FEF08A\"/><stop offset=\"100%\" stop-color=\"#EAB308\"/></linearGradient><linearGradient id=\"t04_blue\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#2563EB\"/><stop offset=\"100%\" stop-color=\"#1E40AF\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#t04_bg)\"/><rect x=\"20\" y=\"20\" width=\"96\" height=\"156\" rx=\"10\" fill=\"url(#t04_road)\"/><text x=\"68\" y=\"54\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10\" font-weight=\"800\" fill=\"#FCA5A5\" text-anchor=\"middle\">LÒNG ĐƯỜNG</text><circle cx=\"68\" cy=\"100\" r=\"22\" fill=\"#DC2626\" stroke=\"#FFFFFF\" stroke-width=\"2.5\"/><path d=\"M58 90 L78 110 M78 90 L58 110\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"122\" y=\"20\" width=\"218\" height=\"156\" rx=\"10\" fill=\"#FEF9C3\" stroke=\"#CA8A04\" stroke-width=\"2.2\"/><rect x=\"184\" y=\"24\" width=\"34\" height=\"148\" fill=\"#FDE047\" opacity=\"0.85\"/><line x1=\"194\" y1=\"28\" x2=\"194\" y2=\"168\" stroke=\"#CA8A04\" stroke-width=\"3\"/><line x1=\"208\" y1=\"28\" x2=\"208\" y2=\"168\" stroke=\"#CA8A04\" stroke-width=\"3\"/><rect x=\"148\" y=\"76\" width=\"102\" height=\"40\" rx=\"12\" fill=\"#334155\" stroke=\"#0F172A\" stroke-width=\"2.5\"/><text x=\"199\" y=\"100\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FDE047\" text-anchor=\"middle\">XE CHẮN LỐI</text><path d=\"M201 158 Q288 152 288 96 Q288 46 218 40\" fill=\"none\" stroke=\"#16A34A\" stroke-width=\"4.5\" stroke-dasharray=\"8,5\" stroke-linecap=\"round\"/><polygon points=\"224,32 208,40 224,48\" fill=\"#16A34A\"/><text x=\"304\" y=\"100\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.5\" font-weight=\"800\" fill=\"#15803D\" text-anchor=\"middle\">VÒNG</text><text x=\"304\" y=\"114\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.5\" font-weight=\"800\" fill=\"#15803D\" text-anchor=\"middle\">TRONG</text><rect x=\"74\" y=\"186\" width=\"92\" height=\"28\" rx=\"8\" fill=\"#FEF2F2\" stroke=\"#DC2626\" stroke-width=\"2\"/><rect x=\"84\" y=\"193\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#DC2626\"/><text x=\"132\" y=\"204\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10.5\" font-weight=\"800\" fill=\"#991B1B\" text-anchor=\"middle\">Đáp án A</text><rect x=\"194\" y=\"186\" width=\"92\" height=\"28\" rx=\"8\" fill=\"#ECFDF5\" stroke=\"#16A34A\" stroke-width=\"2\"/><polygon points=\"211,192 219,207 203,207\" fill=\"#16A34A\"/><text x=\"252\" y=\"204\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10.5\" font-weight=\"800\" fill=\"#14532D\" text-anchor=\"middle\">Đáp án B</text><circle cx=\"326\" cy=\"32\" r=\"20\" fill=\"#FFFFFF\" opacity=\"0.92\"/><circle cx=\"326\" cy=\"32\" r=\"16\" fill=\"#DC2626\"/><text x=\"326\" y=\"37.4\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"15\" font-weight=\"800\" fill=\"#FFFFFF\" text-anchor=\"middle\">4</text><rect x=\"60.0\" y=\"225.0\" width=\"240\" height=\"22\" rx=\"11.0\" fill=\"#0F2942\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"180\" y=\"239.5\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.8\" font-weight=\"700\" fill=\"#FDE047\" text-anchor=\"middle\">TÌNH HUỐNG 1: CHỌN A HOẶC B</text><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"16.5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-opacity=\"0.7\" stroke-width=\"2\"/></svg>",
  "1-0": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trang 5: Phân biệt 4 nhóm biển báo chính\"><defs><linearGradient id=\"t05_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#F1F5F9\"/><stop offset=\"100%\" stop-color=\"#E2E8F0\"/></linearGradient><linearGradient id=\"t05_road\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#475569\"/><stop offset=\"100%\" stop-color=\"#1E293B\"/></linearGradient><linearGradient id=\"t05_gold\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FEF08A\"/><stop offset=\"100%\" stop-color=\"#EAB308\"/></linearGradient><linearGradient id=\"t05_blue\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#2563EB\"/><stop offset=\"100%\" stop-color=\"#1E40AF\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#t05_bg)\"/><rect x=\"20\" y=\"18\" width=\"154\" height=\"96\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\" stroke-width=\"2\"/><circle cx=\"62\" cy=\"66\" r=\"28\" fill=\"#FFFFFF\" stroke=\"#DC2626\" stroke-width=\"7\"/><line x1=\"44\" y1=\"48\" x2=\"80\" y2=\"84\" stroke=\"#DC2626\" stroke-width=\"6\"/><text x=\"132\" y=\"56\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"11.5\" font-weight=\"800\" fill=\"#991B1B\" text-anchor=\"middle\">1. CẤM</text><text x=\"132\" y=\"72\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">Tròn viền đỏ</text><text x=\"132\" y=\"86\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"8.5\" font-weight=\"700\" fill=\"#DC2626\" text-anchor=\"middle\">Mã P, DP</text><rect x=\"186\" y=\"18\" width=\"154\" height=\"96\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\" stroke-width=\"2\"/><polygon points=\"228,36 258,90 198,90\" fill=\"#FDE047\" stroke=\"#DC2626\" stroke-width=\"6\" stroke-linejoin=\"round\"/><rect x=\"225\" y=\"54\" width=\"6\" height=\"18\" rx=\"3\" fill=\"#0F172A\"/><circle cx=\"228\" cy=\"80\" r=\"3.5\" fill=\"#0F172A\"/><text x=\"298\" y=\"56\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#B45309\" text-anchor=\"middle\">2. NGUY HIỂM</text><text x=\"298\" y=\"72\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">Tam giác vàng</text><text x=\"298\" y=\"86\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"8.5\" font-weight=\"700\" fill=\"#B45309\" text-anchor=\"middle\">Mã W</text><rect x=\"20\" y=\"122\" width=\"154\" height=\"92\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\" stroke-width=\"2\"/><circle cx=\"62\" cy=\"168\" r=\"28\" fill=\"#1D4ED8\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><path d=\"M62 150 V184 M51 161 L62 149 L73 161\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"132\" y=\"158\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#1E40AF\" text-anchor=\"middle\">3. HIỆU LỆNH</text><text x=\"132\" y=\"174\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">Tròn xanh lam</text><text x=\"132\" y=\"188\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"8.5\" font-weight=\"700\" fill=\"#1D4ED8\" text-anchor=\"middle\">Mã R, R.E</text><rect x=\"186\" y=\"122\" width=\"154\" height=\"92\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\" stroke-width=\"2\"/><rect x=\"200\" y=\"140\" width=\"56\" height=\"56\" rx=\"8\" fill=\"#1D4ED8\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><polygon points=\"228,150 248,186 208,186\" fill=\"#FFFFFF\"/><text x=\"298\" y=\"158\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#1E40AF\" text-anchor=\"middle\">4. CHỈ DẪN</text><text x=\"298\" y=\"174\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">Vuông xanh lam</text><text x=\"298\" y=\"188\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"8.5\" font-weight=\"700\" fill=\"#1D4ED8\" text-anchor=\"middle\">Mã I</text><circle cx=\"326\" cy=\"32\" r=\"20\" fill=\"#FFFFFF\" opacity=\"0.92\"/><circle cx=\"326\" cy=\"32\" r=\"16\" fill=\"#1E40AF\"/><text x=\"326\" y=\"37.4\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"15\" font-weight=\"800\" fill=\"#FFFFFF\" text-anchor=\"middle\">5</text><rect x=\"68.0\" y=\"224.0\" width=\"224\" height=\"24\" rx=\"12.0\" fill=\"#0F2942\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"180\" y=\"239.8\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#FDE047\" text-anchor=\"middle\">4 NHÓM BIỂN BÁO CHÍNH</text><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"16.5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-opacity=\"0.7\" stroke-width=\"2\"/></svg>",
  "1-1": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trang 6: 4 biển báo phổ biến P.112, W.209, R.305, I.423\"><defs><linearGradient id=\"t06_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#F8FAFC\"/><stop offset=\"100%\" stop-color=\"#E2E8F0\"/></linearGradient><linearGradient id=\"t06_road\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#475569\"/><stop offset=\"100%\" stop-color=\"#1E293B\"/></linearGradient><linearGradient id=\"t06_gold\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FEF08A\"/><stop offset=\"100%\" stop-color=\"#EAB308\"/></linearGradient><linearGradient id=\"t06_blue\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#2563EB\"/><stop offset=\"100%\" stop-color=\"#1E40AF\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#t06_bg)\"/><rect x=\"18\" y=\"16\" width=\"156\" height=\"80\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\" stroke-width=\"1.8\"/><circle cx=\"54\" cy=\"56\" r=\"24\" fill=\"#FFFFFF\" stroke=\"#DC2626\" stroke-width=\"5.5\"/><circle cx=\"54\" cy=\"46\" r=\"4\" fill=\"#0F172A\"/><path d=\"M54 51 V62 M48 56 L60 56 M54 62 L49 70 M54 62 L59 70\" stroke=\"#0F172A\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"40\" x2=\"70\" y2=\"72\" stroke=\"#DC2626\" stroke-width=\"4.5\"/><text x=\"128\" y=\"50\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#991B1B\" text-anchor=\"middle\">P.112</text><text x=\"128\" y=\"66\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"8.8\" font-weight=\"600\" fill=\"#334155\" text-anchor=\"middle\">Cấm người đi bộ</text><rect x=\"186\" y=\"16\" width=\"156\" height=\"80\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\" stroke-width=\"1.8\"/><polygon points=\"222,30 248,78 196,78\" fill=\"#FDE047\" stroke=\"#DC2626\" stroke-width=\"5\" stroke-linejoin=\"round\"/><rect x=\"216\" y=\"45\" width=\"12\" height=\"27\" rx=\"3\" fill=\"#0F172A\"/><circle cx=\"222\" cy=\"51\" r=\"3\" fill=\"#EF4444\"/><circle cx=\"222\" cy=\"58.5\" r=\"3\" fill=\"#FACC15\"/><circle cx=\"222\" cy=\"66\" r=\"3\" fill=\"#22C55E\"/><text x=\"296\" y=\"50\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#B45309\" text-anchor=\"middle\">W.209</text><text x=\"296\" y=\"66\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"8.8\" font-weight=\"600\" fill=\"#334155\" text-anchor=\"middle\">Giao lộ có đèn</text><rect x=\"18\" y=\"102\" width=\"156\" height=\"76\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\" stroke-width=\"1.8\"/><circle cx=\"54\" cy=\"140\" r=\"24\" fill=\"#1D4ED8\"/><circle cx=\"54\" cy=\"130\" r=\"4\" fill=\"#FFFFFF\"/><path d=\"M54 135 V146 M48 140 L60 140 M54 146 L49 154 M54 146 L59 154\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"128\" y=\"136\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#1E40AF\" text-anchor=\"middle\">R.305</text><text x=\"128\" y=\"152\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"8.5\" font-weight=\"600\" fill=\"#334155\" text-anchor=\"middle\">Đường người đi bộ</text><rect x=\"186\" y=\"102\" width=\"156\" height=\"76\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\" stroke-width=\"1.8\"/><rect x=\"198\" y=\"116\" width=\"48\" height=\"48\" rx=\"6\" fill=\"#1D4ED8\"/><polygon points=\"222,122 241,158 203,158\" fill=\"#FFFFFF\"/><circle cx=\"222\" cy=\"135\" r=\"3\" fill=\"#0F172A\"/><path d=\"M222 139 V148 M218 153 H226\" stroke=\"#0F172A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><text x=\"296\" y=\"136\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#1E40AF\" text-anchor=\"middle\">I.423</text><text x=\"296\" y=\"152\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"8.5\" font-weight=\"600\" fill=\"#334155\" text-anchor=\"middle\">Vị trí sang ngang</text><rect x=\"74\" y=\"188\" width=\"92\" height=\"28\" rx=\"8\" fill=\"#FEF2F2\" stroke=\"#DC2626\" stroke-width=\"2\"/><rect x=\"84\" y=\"195\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#DC2626\"/><text x=\"132\" y=\"206\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10.5\" font-weight=\"800\" fill=\"#991B1B\" text-anchor=\"middle\">Đáp án A</text><rect x=\"194\" y=\"188\" width=\"92\" height=\"28\" rx=\"8\" fill=\"#ECFDF5\" stroke=\"#16A34A\" stroke-width=\"2\"/><polygon points=\"211,194 219,209 203,209\" fill=\"#16A34A\"/><text x=\"252\" y=\"206\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10.5\" font-weight=\"800\" fill=\"#14532D\" text-anchor=\"middle\">Đáp án B</text><circle cx=\"326\" cy=\"32\" r=\"20\" fill=\"#FFFFFF\" opacity=\"0.92\"/><circle cx=\"326\" cy=\"32\" r=\"16\" fill=\"#1E40AF\"/><text x=\"326\" y=\"37.4\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"15\" font-weight=\"800\" fill=\"#FFFFFF\" text-anchor=\"middle\">6</text><rect x=\"63.0\" y=\"226.0\" width=\"234\" height=\"22\" rx=\"11.0\" fill=\"#0F2942\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"180\" y=\"240.5\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.8\" font-weight=\"700\" fill=\"#FDE047\" text-anchor=\"middle\">TÌNH HUỐNG 2: BIỂN W.209 LÀ GÌ?</text><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"16.5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-opacity=\"0.7\" stroke-width=\"2\"/></svg>",
  "2-0": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trang 7: Đèn giao thông xe cộ và đèn người đi bộ\"><defs><linearGradient id=\"t07_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#F8FAFC\"/><stop offset=\"100%\" stop-color=\"#E2E8F0\"/></linearGradient><linearGradient id=\"t07_road\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#475569\"/><stop offset=\"100%\" stop-color=\"#1E293B\"/></linearGradient><linearGradient id=\"t07_gold\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FEF08A\"/><stop offset=\"100%\" stop-color=\"#EAB308\"/></linearGradient><linearGradient id=\"t07_blue\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#2563EB\"/><stop offset=\"100%\" stop-color=\"#1E40AF\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#t07_bg)\"/><rect x=\"34\" y=\"24\" width=\"116\" height=\"182\" rx=\"14\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\" stroke-width=\"2\"/><rect x=\"64\" y=\"34\" width=\"56\" height=\"142\" rx=\"14\" fill=\"#1E293B\" stroke=\"#0F172A\" stroke-width=\"2.5\"/><circle cx=\"92\" cy=\"60\" r=\"16\" fill=\"#EF4444\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><circle cx=\"92\" cy=\"105\" r=\"16\" fill=\"#FACC15\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><circle cx=\"92\" cy=\"150\" r=\"16\" fill=\"#22C55E\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"92\" y=\"196\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0F2942\" text-anchor=\"middle\">ĐÈN XE 3 MÀU</text><rect x=\"166\" y=\"24\" width=\"166\" height=\"182\" rx=\"14\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\" stroke-width=\"2\"/><rect x=\"184\" y=\"42\" width=\"60\" height=\"128\" rx=\"12\" fill=\"#0F172A\"/><circle cx=\"214\" cy=\"76\" r=\"21\" fill=\"#EF4444\"/><circle cx=\"214\" cy=\"68\" r=\"4\" fill=\"#FFFFFF\"/><path d=\"M214 73 V84 M209 78 H219 M211 84 V91 M217 84 V91\" stroke=\"#FFFFFF\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><circle cx=\"214\" cy=\"134\" r=\"21\" fill=\"#22C55E\"/><circle cx=\"214\" cy=\"126\" r=\"4\" fill=\"#FFFFFF\"/><path d=\"M214 131 V141 M208 136 L220 135 M214 141 L209 149 M214 141 L220 149\" stroke=\"#FFFFFF\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><rect x=\"262\" y=\"54\" width=\"22\" height=\"104\" rx=\"11\" fill=\"#E2E8F0\" stroke=\"#64748B\" stroke-width=\"2\"/><circle cx=\"273\" cy=\"134\" r=\"10\" fill=\"#22C55E\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"298\" y=\"80\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#DC2626\">DỪNG</text><text x=\"298\" y=\"138\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9\" font-weight=\"800\" fill=\"#15803D\">ĐI</text><text x=\"249\" y=\"196\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0F2942\" text-anchor=\"middle\">ĐÈN NGƯỜI ĐI BỘ</text><circle cx=\"326\" cy=\"32\" r=\"20\" fill=\"#FFFFFF\" opacity=\"0.92\"/><circle cx=\"326\" cy=\"32\" r=\"16\" fill=\"#DC2626\"/><text x=\"326\" y=\"37.4\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"15\" font-weight=\"800\" fill=\"#FFFFFF\" text-anchor=\"middle\">7</text><rect x=\"37.0\" y=\"220.0\" width=\"286\" height=\"24\" rx=\"12.0\" fill=\"#DC2626\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"180\" y=\"235.5\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.8\" font-weight=\"700\" fill=\"#FFFFFF\" text-anchor=\"middle\">ĐÈN XANH NHẤP NHÁY: KHÔNG BẮT ĐẦU ĐI!</text><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"16.5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-opacity=\"0.7\" stroke-width=\"2\"/></svg>",
  "2-1": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trang 8: Lắng nghe tín hiệu âm thanh xung quanh\"><defs><linearGradient id=\"t08_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#F8FAFC\"/><stop offset=\"100%\" stop-color=\"#E2E8F0\"/></linearGradient><linearGradient id=\"t08_road\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#475569\"/><stop offset=\"100%\" stop-color=\"#1E293B\"/></linearGradient><linearGradient id=\"t08_gold\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FEF08A\"/><stop offset=\"100%\" stop-color=\"#EAB308\"/></linearGradient><linearGradient id=\"t08_blue\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#2563EB\"/><stop offset=\"100%\" stop-color=\"#1E40AF\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#t08_bg)\"/><rect x=\"18\" y=\"22\" width=\"156\" height=\"184\" rx=\"14\" fill=\"#FEF2F2\" stroke=\"#DC2626\" stroke-width=\"2.5\"/><text x=\"96\" y=\"44\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10.5\" font-weight=\"800\" fill=\"#991B1B\" text-anchor=\"middle\">XE ĐANG CHẠY</text><path d=\"M36 78 Q52 64 68 78 T100 78 T132 78 T156 78\" fill=\"none\" stroke=\"#EF4444\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M36 94 Q52 80 68 94 T100 94 T132 94 T156 94\" fill=\"none\" stroke=\"#F97316\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><rect x=\"46\" y=\"116\" width=\"84\" height=\"32\" rx=\"10\" fill=\"#334155\"/><circle cx=\"64\" cy=\"150\" r=\"9\" fill=\"#0F172A\"/><circle cx=\"112\" cy=\"150\" r=\"9\" fill=\"#0F172A\"/><circle cx=\"144\" cy=\"132\" r=\"16\" fill=\"#DC2626\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><path d=\"M137 125 L151 139 M151 125 L137 139\" stroke=\"#FFFFFF\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><rect x=\"37.0\" y=\"173.0\" width=\"118\" height=\"22\" rx=\"11.0\" fill=\"#DC2626\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"96\" y=\"187.4\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.5\" font-weight=\"700\" fill=\"#FFFFFF\" text-anchor=\"middle\">ĐỨNG YÊN VỈA HÈ</text><rect x=\"186\" y=\"22\" width=\"156\" height=\"184\" rx=\"14\" fill=\"#ECFDF5\" stroke=\"#16A34A\" stroke-width=\"2.5\"/><text x=\"264\" y=\"44\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10.5\" font-weight=\"800\" fill=\"#14532D\" text-anchor=\"middle\">XE ĐÃ DỪNG HẲN</text><circle cx=\"264\" cy=\"86\" r=\"24\" fill=\"#FFFFFF\" stroke=\"#0284C7\" stroke-width=\"2.5\"/><path d=\"M256 78 C256 66 274 66 274 82 C274 92 264 94 264 100\" fill=\"none\" stroke=\"#0284C7\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><path d=\"M226 86 H210 M216 80 L208 86 L216 92\" fill=\"none\" stroke=\"#0284C7\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M302 86 H318 M312 80 L320 86 L312 92\" fill=\"none\" stroke=\"#0284C7\" stroke-width=\"3\" stroke-linecap=\"round\"/><ellipse cx=\"238\" cy=\"140\" rx=\"8\" ry=\"13\" fill=\"#16A34A\"/><ellipse cx=\"262\" cy=\"134\" rx=\"8\" ry=\"13\" fill=\"#16A34A\"/><path d=\"M286 138 H322 M312 128 L324 138 L312 148\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"200.0\" y=\"173.0\" width=\"128\" height=\"22\" rx=\"11.0\" fill=\"#15803D\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"264\" y=\"187.3\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.2\" font-weight=\"700\" fill=\"#FFFFFF\" text-anchor=\"middle\">KIỂM TRA • QUA ĐƯỜNG</text><circle cx=\"326\" cy=\"32\" r=\"20\" fill=\"#FFFFFF\" opacity=\"0.92\"/><circle cx=\"326\" cy=\"32\" r=\"16\" fill=\"#0284C7\"/><text x=\"326\" y=\"37.4\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"15\" font-weight=\"800\" fill=\"#FFFFFF\" text-anchor=\"middle\">8</text><rect x=\"47.0\" y=\"220.0\" width=\"266\" height=\"24\" rx=\"12.0\" fill=\"#0F2942\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"180\" y=\"235.6\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#FDE047\" text-anchor=\"middle\">LẮNG NGHE DÒNG XE &amp; CÒI CSGT</text><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"16.5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-opacity=\"0.7\" stroke-width=\"2\"/></svg>",
  "2-2": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trang 9: Quy trình 4 bước qua đường an toàn\"><defs><linearGradient id=\"t09_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#F0F9FF\"/><stop offset=\"100%\" stop-color=\"#DBEAFE\"/></linearGradient><linearGradient id=\"t09_road\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#475569\"/><stop offset=\"100%\" stop-color=\"#1E293B\"/></linearGradient><linearGradient id=\"t09_gold\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FEF08A\"/><stop offset=\"100%\" stop-color=\"#EAB308\"/></linearGradient><linearGradient id=\"t09_blue\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#2563EB\"/><stop offset=\"100%\" stop-color=\"#1E40AF\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#t09_bg)\"/><line x1=\"90\" y1=\"112\" x2=\"104\" y2=\"112\" stroke=\"#0F2942\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"54\" width=\"72\" height=\"132\" rx=\"14\" fill=\"#FFFFFF\" stroke=\"#DC2626\" stroke-width=\"2.5\"/><circle cx=\"56\" cy=\"84\" r=\"19\" fill=\"#DC2626\"/><text x=\"56\" y=\"90\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"16\" font-weight=\"800\" fill=\"#FFFFFF\" text-anchor=\"middle\">1</text><text x=\"56\" y=\"128\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0F2942\" text-anchor=\"middle\">DỪNG HẲN</text><text x=\"56\" y=\"146\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"8.2\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">Gạch chấm</text><line x1=\"172\" y1=\"112\" x2=\"186\" y2=\"112\" stroke=\"#0F2942\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"102\" y=\"54\" width=\"72\" height=\"132\" rx=\"14\" fill=\"#FFFFFF\" stroke=\"#0284C7\" stroke-width=\"2.5\"/><circle cx=\"138\" cy=\"84\" r=\"19\" fill=\"#0284C7\"/><text x=\"138\" y=\"90\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"16\" font-weight=\"800\" fill=\"#FFFFFF\" text-anchor=\"middle\">2</text><text x=\"138\" y=\"128\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0F2942\" text-anchor=\"middle\">LẮNG NGHE</text><text x=\"138\" y=\"146\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"8.2\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">2 phía &amp; CSGT</text><line x1=\"254\" y1=\"112\" x2=\"268\" y2=\"112\" stroke=\"#0F2942\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"184\" y=\"54\" width=\"72\" height=\"132\" rx=\"14\" fill=\"#FFFFFF\" stroke=\"#16A34A\" stroke-width=\"2.5\"/><circle cx=\"220\" cy=\"84\" r=\"19\" fill=\"#16A34A\"/><text x=\"220\" y=\"90\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"16\" font-weight=\"800\" fill=\"#FFFFFF\" text-anchor=\"middle\">3</text><text x=\"220\" y=\"128\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0F2942\" text-anchor=\"middle\">CHỜ ĐÈN</text><text x=\"220\" y=\"146\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"8.2\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">Xanh &amp; xe dừng</text><rect x=\"266\" y=\"54\" width=\"72\" height=\"132\" rx=\"14\" fill=\"#FFFFFF\" stroke=\"#1E40AF\" stroke-width=\"2.5\"/><circle cx=\"302\" cy=\"84\" r=\"19\" fill=\"#1E40AF\"/><text x=\"302\" y=\"90\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"16\" font-weight=\"800\" fill=\"#FFFFFF\" text-anchor=\"middle\">4</text><text x=\"302\" y=\"128\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0F2942\" text-anchor=\"middle\">ĐI THẲNG</text><text x=\"302\" y=\"146\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"8.2\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">Theo vạch trắng</text><circle cx=\"326\" cy=\"32\" r=\"20\" fill=\"#FFFFFF\" opacity=\"0.92\"/><circle cx=\"326\" cy=\"32\" r=\"16\" fill=\"#15803D\"/><text x=\"326\" y=\"37.4\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"15\" font-weight=\"800\" fill=\"#FFFFFF\" text-anchor=\"middle\">9</text><rect x=\"46.0\" y=\"220.0\" width=\"268\" height=\"24\" rx=\"12.0\" fill=\"#0F2942\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"180\" y=\"235.6\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#FDE047\" text-anchor=\"middle\">QUY TRÌNH 4 BƯỚC QUA ĐƯỜNG AN TOÀN</text><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"16.5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-opacity=\"0.7\" stroke-width=\"2\"/></svg>",
  "2-3": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trang 10: Kỹ năng nhờ người hỗ trợ qua đường\"><defs><linearGradient id=\"t10_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ECFDF5\"/><stop offset=\"100%\" stop-color=\"#E0F2FE\"/></linearGradient><linearGradient id=\"t10_road\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#475569\"/><stop offset=\"100%\" stop-color=\"#1E293B\"/></linearGradient><linearGradient id=\"t10_gold\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FEF08A\"/><stop offset=\"100%\" stop-color=\"#EAB308\"/></linearGradient><linearGradient id=\"t10_blue\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#2563EB\"/><stop offset=\"100%\" stop-color=\"#1E40AF\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#t10_bg)\"/><rect x=\"24\" y=\"20\" width=\"312\" height=\"156\" rx=\"14\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\" stroke-width=\"2\"/><circle cx=\"118\" cy=\"56\" r=\"16\" fill=\"#1E5F94\"/><rect x=\"102\" y=\"76\" width=\"32\" height=\"58\" rx=\"10\" fill=\"#2563EB\"/><text x=\"118\" y=\"156\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.5\" font-weight=\"800\" fill=\"#1E40AF\" text-anchor=\"middle\">NGƯỜI DẪN</text><path d=\"M134 88 L156 112 L144 134\" fill=\"none\" stroke=\"#1E40AF\" stroke-width=\"11\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"152\" cy=\"106\" r=\"14\" fill=\"none\" stroke=\"#F59E0B\" stroke-width=\"4\" stroke-dasharray=\"5,3\"/><circle cx=\"222\" cy=\"64\" r=\"14\" fill=\"#0F766E\"/><rect x=\"208\" y=\"82\" width=\"28\" height=\"52\" rx=\"10\" fill=\"#14B8A6\"/><path d=\"M208 96 L154 106\" fill=\"none\" stroke=\"#0F766E\" stroke-width=\"9\" stroke-linecap=\"round\"/><text x=\"222\" y=\"156\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.5\" font-weight=\"800\" fill=\"#0F766E\" text-anchor=\"middle\">BÉ ĐI SAU ½ BƯỚC</text><rect x=\"220.0\" y=\"37.0\" width=\"108\" height=\"22\" rx=\"11.0\" fill=\"#FEF08A\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"274\" y=\"51.3\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.2\" font-weight=\"700\" fill=\"#713F12\" text-anchor=\"middle\">Trên khuỷu tay</text><rect x=\"74\" y=\"186\" width=\"92\" height=\"28\" rx=\"8\" fill=\"#FEF2F2\" stroke=\"#DC2626\" stroke-width=\"2\"/><rect x=\"84\" y=\"193\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#DC2626\"/><text x=\"132\" y=\"204\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10.5\" font-weight=\"800\" fill=\"#991B1B\" text-anchor=\"middle\">Đáp án A</text><rect x=\"194\" y=\"186\" width=\"92\" height=\"28\" rx=\"8\" fill=\"#ECFDF5\" stroke=\"#16A34A\" stroke-width=\"2\"/><polygon points=\"211,192 219,207 203,207\" fill=\"#16A34A\"/><text x=\"252\" y=\"204\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10.5\" font-weight=\"800\" fill=\"#14532D\" text-anchor=\"middle\">Đáp án B</text><circle cx=\"326\" cy=\"32\" r=\"20\" fill=\"#FFFFFF\" opacity=\"0.92\"/><circle cx=\"326\" cy=\"32\" r=\"16\" fill=\"#0F766E\"/><text x=\"326\" y=\"36.7\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"13\" font-weight=\"800\" fill=\"#FFFFFF\" text-anchor=\"middle\">10</text><rect x=\"60.0\" y=\"225.0\" width=\"240\" height=\"22\" rx=\"11.0\" fill=\"#0F2942\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"180\" y=\"239.5\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.8\" font-weight=\"700\" fill=\"#FDE047\" text-anchor=\"middle\">TÌNH HUỐNG 3: XE VƯỢT ĐÈN ĐỎ</text><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"16.5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-opacity=\"0.7\" stroke-width=\"2\"/></svg>",
  "2-4": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Bìa sau: 4 Quy tắc vàng khi ra đường\"><defs><linearGradient id=\"t11_bg\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FEFCE8\"/><stop offset=\"100%\" stop-color=\"#E0F2FE\"/></linearGradient><linearGradient id=\"t11_road\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#475569\"/><stop offset=\"100%\" stop-color=\"#1E293B\"/></linearGradient><linearGradient id=\"t11_gold\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#FEF08A\"/><stop offset=\"100%\" stop-color=\"#EAB308\"/></linearGradient><linearGradient id=\"t11_blue\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#2563EB\"/><stop offset=\"100%\" stop-color=\"#1E40AF\"/></linearGradient></defs><rect width=\"360\" height=\"260\" rx=\"18\" fill=\"url(#t11_bg)\"/><polygon points=\"88,44 102,80 140,83 111,108 120,146 88,125 56,146 65,108 36,83 74,80\" fill=\"url(#t11_gold)\" stroke=\"#A16207\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"88\" y=\"100\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"11\" font-weight=\"800\" fill=\"#0F2942\" text-anchor=\"middle\">NGHE</text><text x=\"88\" y=\"166\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.5\" font-weight=\"800\" fill=\"#A16207\" text-anchor=\"middle\">TỔNG KẾT</text><rect x=\"164\" y=\"34\" width=\"174\" height=\"122\" rx=\"14\" fill=\"#FFFFFF\" stroke=\"#1E5F94\" stroke-width=\"2.8\"/><rect x=\"164\" y=\"34\" width=\"174\" height=\"30\" rx=\"12\" fill=\"#1E5F94\"/><text x=\"251\" y=\"54\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"10.5\" font-weight=\"800\" fill=\"#FDE047\" text-anchor=\"middle\">THẺ THÔNG TIN CÁ NHÂN</text><text x=\"180\" y=\"84\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.5\" font-weight=\"700\" fill=\"#334155\">• Họ tên &amp; Lớp 4–5</text><text x=\"180\" y=\"104\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.5\" font-weight=\"700\" fill=\"#334155\">• SĐT phụ huynh bằng chữ nổi</text><text x=\"251\" y=\"136\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#1E5F94\" text-anchor=\"middle\">⠎⠔⠹ ⠮⠠⠊⠣⠝ ⠞⠓⠠⠕⠁⠊</text><rect x=\"18.0\" y=\"183.0\" width=\"152\" height=\"22\" rx=\"11.0\" fill=\"#1E5F94\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"94\" y=\"197.4\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.5\" font-weight=\"700\" fill=\"#FFFFFF\" text-anchor=\"middle\">1. Đi đúng vỉa hè</text><rect x=\"190.0\" y=\"183.0\" width=\"152\" height=\"22\" rx=\"11.0\" fill=\"#1E5F94\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"266\" y=\"197.4\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.5\" font-weight=\"700\" fill=\"#FFFFFF\" text-anchor=\"middle\">2. Đọc đúng hình biển</text><rect x=\"18.0\" y=\"217.0\" width=\"152\" height=\"22\" rx=\"11.0\" fill=\"#0F766E\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"94\" y=\"231.4\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.5\" font-weight=\"700\" fill=\"#FFFFFF\" text-anchor=\"middle\">3. Nghe kỹ nhịp đèn</text><rect x=\"190.0\" y=\"217.0\" width=\"152\" height=\"22\" rx=\"11.0\" fill=\"#DC2626\" stroke=\"#FFFFFF\" stroke-width=\"2\"/><text x=\"266\" y=\"231.4\" font-family=\"Be Vietnam Pro,Arial,sans-serif\" font-size=\"9.5\" font-weight=\"700\" fill=\"#FFFFFF\" text-anchor=\"middle\">4. Hết xe mới bước!</text><rect x=\"1.5\" y=\"1.5\" width=\"357\" height=\"257\" rx=\"16.5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-opacity=\"0.7\" stroke-width=\"2\"/></svg>"
};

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
  isReadingPractice = false;
  if ($("readPracticeBtn")) $("readPracticeBtn").textContent = "🔊 Đọc hoạt động & bảng kiểm";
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

  if ($("timerBeatBtn")) $("timerBeatBtn").hidden = lesson.id !== 2;
  if ($("readPracticeBtn")) $("readPracticeBtn").textContent = "🔊 Đọc hoạt động & bảng kiểm";
  stopPracticeTimer(30);
  renderPracticeQuiz(lesson);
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


/* ---------------- Công cụ thực hành: Đếm 30s, nhịp 1-5, đọc TTS & tình huống ôn nhanh ---------------- */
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
      q: "Câu 4: Khi ở ngã tư có nhiều báo hiệu cùng lúc, người đi bộ phải ưu tiên chấp hành theo cái nào trước?",
      opts: [
        "A. Vạch kẻ đường trước tiên",
        "B. Biển báo giao thông bên lề đường",
        "C. Hiệu lệnh của Cảnh sát giao thông"
      ],
      ans: 2,
      tip: "Thứ tự ưu tiên luôn là: hiệu lệnh Cảnh sát giao thông → đèn tín hiệu → biển báo → vạch kẻ đường."
    },
    {
      q: "Câu 5: Thứ tự đúng của 4 bước qua đường an toàn là gì?",
      opts: [
        "A. Dừng hẳn → Lắng nghe hai phía → Chờ đèn xanh và xe dừng hẳn → Bước thẳng theo vạch trắng",
        "B. Bước xuống đường → Lắng nghe xe → Nhìn biển báo → Chạy nhanh",
        "C. Chờ đèn xanh → Dừng lại → Vòng ra sau xe → Sang đường"
      ],
      ans: 0,
      tip: "Bé cần dừng ở gạch chấm tròn, nghe kỹ hai phía, chờ xe dừng hẳn cùng đèn xanh rồi mới đi thẳng."
    },
    {
      q: "Câu 6: Khi nhờ người lớn dẫn qua đường, bé nên nắm ở đâu và bước như thế nào?",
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
      if ("speechSynthesis" in window) {
        const u = new SpeechSynthesisUtterance("Đã hết 30 giây.");
        u.lang = "vi-VN";
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(u);
      }
    }
  }, 1000);
}

function playBeat1To5() {
  playSoftChime(523.25, 4);
  if ("speechSynthesis" in window) {
    const u = new SpeechSynthesisUtterance("Bước 1: Dừng hẳn sau gạch chấm tròn. Bước 2: Lắng nghe dòng xe hai hướng và còi Cảnh sát giao thông. Bước 3: Chờ đèn xanh người đi bộ và xe dừng hẳn. Bước 4: Bước thẳng dứt khoát theo vạch kẻ trắng.");
    u.lang = "vi-VN";
    u.rate = currentRate;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }
}

let isReadingPractice = false;
function readPracticeAloud() {
  if (!("speechSynthesis" in window)) return;
  if (isReadingPractice) {
    window.speechSynthesis.cancel();
    isReadingPractice = false;
    if ($("readPracticeBtn")) $("readPracticeBtn").textContent = "🔊 Đọc hoạt động & bảng kiểm";
    return;
  }
  const lesson = getLessons()[currentLessonIdx];
  if (!lesson) return;
  const parts = [
    lesson.title,
    stripTag(lesson.practiceActivity),
    "Bảng kiểm: " + (lesson.checklist || []).join(". ")
  ].filter(Boolean);
  const u = new SpeechSynthesisUtterance(parts.join(". "));
  u.lang = "vi-VN";
  u.rate = currentRate;
  u.onend = () => {
    isReadingPractice = false;
    if ($("readPracticeBtn")) $("readPracticeBtn").textContent = "🔊 Đọc hoạt động & bảng kiểm";
  };
  u.onerror = u.onend;
  isReadingPractice = true;
  if ($("readPracticeBtn")) $("readPracticeBtn").textContent = "⏹ Dừng đọc";
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

function renderPracticeQuiz(lesson) {
  const items = LESSON_QUIZZES[lesson.id] || [];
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

    return `
      <div class="quiz-item">
        <div class="quiz-q">${esc(item.q)}</div>
        <div class="quiz-opts">${optsHtml}</div>
        <div class="quiz-feedback">${esc(fb)}</div>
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
}

function resetPracticeQuiz() {
  const lesson = getLessons()[currentLessonIdx];
  if (!lesson) return;
  const items = LESSON_QUIZZES[lesson.id] || [];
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

  $("practiceChecklistRows").addEventListener("change", onChecklistChange);
  $("resetChecklistBtn").addEventListener("click", resetChecklist);
  if ($("resetQuizBtn")) $("resetQuizBtn").addEventListener("click", resetPracticeQuiz);
  $("timerStartBtn").addEventListener("click", togglePracticeTimer30);
  $("timerBeatBtn").addEventListener("click", playBeat1To5);
  $("timerResetBtn").addEventListener("click", () => stopPracticeTimer(30));
  $("readPracticeBtn").addEventListener("click", readPracticeAloud);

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

  if ("speechSynthesis" in window && window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = () => {};
  }
}

/* ---------------- Khởi chạy ---------------- */
initSiteInfo();
initA11yTools();
bindEvents();
route();
