/* =========================================================================
   CẨM NANG KỸ NĂNG SỐNG – KHỐI 1
   Bộ 2 (Cách 2): Minh họa vector SVG vẽ bằng code JavaScript (chạy 100% offline).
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

const $ = (id) => document.getElementById(id);
const audioEl = $("realAudioPlayer");

/* ---------------- Cách 2: Vẽ hình SVG động bằng JavaScript (100% offline) ---------------- */
const SVG_SCENES = {
  "wash-cover": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Bìa Bàn tay sạch xinh\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#E0F2FE\"/>\n      <circle cx=\"120\" cy=\"88\" r=\"62\" fill=\"#BAE6FD\"/>\n      <circle cx=\"62\" cy=\"52\" r=\"10\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <circle cx=\"182\" cy=\"48\" r=\"13\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <circle cx=\"176\" cy=\"128\" r=\"8\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <circle cx=\"68\" cy=\"132\" r=\"6\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <!-- Clean hand palm -->\n      <path d=\"M98 130 V86 a7 7 0 0 1 14 0 V100 V68 a7 7 0 0 1 14 0 V98 V72 a7 7 0 0 1 14 0 V100 V84 a6.5 6.5 0 0 1 13 0 V116 C153 135 138 148 118 148 C100 148 88 136 86 118 L80 100 a6 6 0 0 1 11 -4 L98 112 Z\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n      <!-- Sparkles -->\n      <path d=\"M72 78 L75 85 L82 88 L75 91 L72 98 L69 91 L62 88 L69 85 Z\" fill=\"#FACC15\"/>\n      <path d=\"M168 82 L170 87 L175 89 L170 91 L168 96 L166 91 L161 89 L166 87 Z\" fill=\"#FACC15\"/>\n      <rect x=\"82\" y=\"138\" width=\"76\" height=\"22\" rx=\"11\" fill=\"#1E5F94\"/>\n      <text x=\"120\" y=\"153\" font-family=\"Arial,sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">10 BƯỚC SẠCH</text>\n    </svg>",
  "wash-faucet": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Mở vòi nước làm ướt tay\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#E0F2FE\"/>\n      <rect x=\"18\" y=\"140\" width=\"204\" height=\"20\" rx=\"8\" fill=\"#BAE6FD\"/>\n      <!-- Faucet -->\n      <path d=\"M40 50 H112 C128 50 135 58 135 72 V78 H115 V70 H40 Z\" fill=\"#64748B\" stroke=\"#334155\" stroke-width=\"2.5\"/>\n      <rect x=\"64\" y=\"34\" width=\"22\" height=\"16\" rx=\"4\" fill=\"#94A3B8\" stroke=\"#334155\" stroke-width=\"2\"/>\n      <path d=\"M55 34 H95\" stroke=\"#0284C7\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n      <!-- Water stream -->\n      <path d=\"M120 79 V128 M126 79 V134 M131 79 V124\" stroke=\"#38BDF8\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-dasharray=\"10,6\"/>\n      <circle cx=\"114\" cy=\"112\" r=\"4\" fill=\"#38BDF8\"/>\n      <circle cx=\"137\" cy=\"106\" r=\"3.5\" fill=\"#0EA5E9\"/>\n      <!-- Hands under water -->\n      <ellipse cx=\"106\" cy=\"128\" rx=\"22\" ry=\"12\" transform=\"rotate(-12 106 128)\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\"2.2\"/>\n      <ellipse cx=\"144\" cy=\"128\" rx=\"22\" ry=\"12\" transform=\"rotate(12 144 128)\" fill=\"#FCD34D\" stroke=\"#D97706\" stroke-width=\"2.2\"/>\n      <circle cx=\"188\" cy=\"44\" r=\"16\" fill=\"#0284C7\"/>\n      <text x=\"188\" y=\"49\" font-family=\"Arial,sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">1</text>\n    </svg>",
  "wash-soap": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Lấy xà phòng\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#ECFDF5\"/>\n      <!-- Soap bottle -->\n      <rect x=\"76\" y=\"72\" width=\"56\" height=\"76\" rx=\"14\" fill=\"#38BDF8\" stroke=\"#0284C7\" stroke-width=\"2.5\"/>\n      <rect x=\"86\" y=\"95\" width=\"36\" height=\"32\" rx=\"6\" fill=\"#FFFFFF\"/>\n      <circle cx=\"104\" cy=\"111\" r=\"9\" fill=\"#BAE6FD\"/>\n      <rect x=\"96\" y=\"56\" width=\"16\" height=\"16\" fill=\"#94A3B8\" stroke=\"#334155\" stroke-width=\"2\"/>\n      <path d=\"M88 50 H126 L136 58\" stroke=\"#334155\" stroke-width=\"5\" stroke-linecap=\"round\" fill=\"none\"/>\n      <!-- Down press arrow -->\n      <path d=\"M104 20 V38 M97 32 L104 40 L111 32\" stroke=\"#D97706\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/>\n      <!-- Soap drop into palm -->\n      <path d=\"M140 70 C146 80 148 86 140 90 C132 86 134 80 140 70 Z\" fill=\"#FDE047\" stroke=\"#CA8A04\" stroke-width=\"1.8\"/>\n      <ellipse cx=\"146\" cy=\"118\" rx=\"30\" ry=\"12\" transform=\"rotate(-10 146 118)\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\"2.2\"/>\n      <circle cx=\"176\" cy=\"60\" r=\"8\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <circle cx=\"192\" cy=\"76\" r=\"5\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <circle cx=\"52\" cy=\"78\" r=\"10\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <circle cx=\"194\" cy=\"40\" r=\"15\" fill=\"#059669\"/>\n      <text x=\"194\" y=\"45\" font-family=\"Arial,sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">2</text>\n    </svg>",
  "wash-palms": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Chà hai lòng bàn tay\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#E0F2FE\"/>\n      <!-- Bubbles -->\n      <circle cx=\"60\" cy=\"62\" r=\"12\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <circle cx=\"182\" cy=\"112\" r=\"10\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <circle cx=\"72\" cy=\"128\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <!-- Two palms rubbing -->\n      <rect x=\"86\" y=\"54\" width=\"46\" height=\"72\" rx=\"22\" transform=\"rotate(-14 109 90)\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\"2.5\"/>\n      <rect x=\"108\" y=\"56\" width=\"46\" height=\"72\" rx=\"22\" transform=\"rotate(14 131 92)\" fill=\"#FCD34D\" stroke=\"#D97706\" stroke-width=\"2.5\"/>\n      <!-- Foam circle + swirl arrows -->\n      <circle cx=\"120\" cy=\"92\" r=\"24\" fill=\"#FFFFFF\" opacity=\"0.88\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <path d=\"M104 82 A18 18 0 0 1 136 82\" fill=\"none\" stroke=\"#0284C7\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n      <path d=\"M132 76 L138 83 L130 85\" fill=\"#0284C7\"/>\n      <path d=\"M136 102 A18 18 0 0 1 104 102\" fill=\"none\" stroke=\"#0284C7\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n      <path d=\"M108 108 L102 101 L110 99\" fill=\"#0284C7\"/>\n      <circle cx=\"194\" cy=\"40\" r=\"15\" fill=\"#0284C7\"/>\n      <text x=\"194\" y=\"45\" font-family=\"Arial,sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">3</text>\n    </svg>",
  "wash-back": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Chà mu bàn tay và kẽ ngoài\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#E0F2FE\"/>\n      <!-- Lower hand back -->\n      <rect x=\"66\" y=\"88\" width=\"108\" height=\"36\" rx=\"18\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\"2.5\"/>\n      <path d=\"M138 88 V124 M150 90 V122 M162 93 V119\" stroke=\"#D97706\" stroke-width=\"2\"/>\n      <!-- Upper hand interlaced -->\n      <rect x=\"76\" y=\"64\" width=\"94\" height=\"30\" rx=\"15\" transform=\"rotate(-6 123 79)\" fill=\"#FCD34D\" stroke=\"#D97706\" stroke-width=\"2.5\"/>\n      <!-- Rubbing arrows left-right -->\n      <path d=\"M74 44 H162\" stroke=\"#0284C7\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n      <path d=\"M84 36 L72 44 L84 52 M152 36 L164 44 L152 52\" stroke=\"#0284C7\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n      <!-- Bubbles -->\n      <circle cx=\"96\" cy=\"90\" r=\"9\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <circle cx=\"148\" cy=\"84\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <circle cx=\"118\" cy=\"142\" r=\"8\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <circle cx=\"194\" cy=\"40\" r=\"15\" fill=\"#0284C7\"/>\n      <text x=\"194\" y=\"45\" font-family=\"Arial,sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">4</text>\n    </svg>",
  "wash-between": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Miết các kẽ trong ngón tay\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#F0F9FF\"/>\n      <!-- Interlaced fingers -->\n      <rect x=\"64\" y=\"102\" width=\"112\" height=\"36\" rx=\"18\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\"2.5\"/>\n      <rect x=\"78\" y=\"54\" width=\"16\" height=\"58\" rx=\"8\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\"2.2\"/>\n      <rect x=\"96\" y=\"44\" width=\"16\" height=\"68\" rx=\"8\" fill=\"#FCD34D\" stroke=\"#D97706\" stroke-width=\"2.2\"/>\n      <rect x=\"114\" y=\"48\" width=\"16\" height=\"64\" rx=\"8\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\"2.2\"/>\n      <rect x=\"132\" y=\"54\" width=\"16\" height=\"58\" rx=\"8\" fill=\"#FCD34D\" stroke=\"#D97706\" stroke-width=\"2.2\"/>\n      <rect x=\"150\" y=\"62\" width=\"15\" height=\"50\" rx=\"7.5\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\"2.2\"/>\n      <!-- Vertical scrubbing arrows -->\n      <path d=\"M52 64 V104 M45 73 L52 63 L59 73 M45 95 L52 105 L59 95\" stroke=\"#0284C7\" stroke-width=\"2.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n      <circle cx=\"96\" cy=\"96\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <circle cx=\"136\" cy=\"90\" r=\"8\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <circle cx=\"194\" cy=\"40\" r=\"15\" fill=\"#0284C7\"/>\n      <text x=\"194\" y=\"45\" font-family=\"Arial,sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">5</text>\n    </svg>",
  "wash-knuckles": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Chà mặt ngoài các ngón tay\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#E0F2FE\"/>\n      <!-- Hooked fingers shape -->\n      <path d=\"M62 110 C62 76 110 70 120 96 C130 70 178 76 178 110 C178 134 150 144 120 140 C90 144 62 134 62 110 Z\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\"2.5\"/>\n      <path d=\"M90 88 Q106 106 120 96 Q134 106 150 88\" fill=\"none\" stroke=\"#D97706\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n      <circle cx=\"120\" cy=\"84\" r=\"10\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <circle cx=\"102\" cy=\"76\" r=\"6\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <!-- Rotation arrows -->\n      <path d=\"M88 54 A36 22 0 0 1 152 54\" fill=\"none\" stroke=\"#0284C7\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>\n      <path d=\"M144 46 L154 55 L143 60\" stroke=\"#0284C7\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n      <circle cx=\"194\" cy=\"40\" r=\"15\" fill=\"#0284C7\"/>\n      <text x=\"194\" y=\"45\" font-family=\"Arial,sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">6</text>\n    </svg>",
  "wash-thumb": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Xoay ngón tay cái\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#E0F2FE\"/>\n      <!-- Thumb sticking up -->\n      <rect x=\"108\" y=\"46\" width=\"26\" height=\"62\" rx=\"13\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\"2.5\"/>\n      <!-- Other hand grasping thumb -->\n      <rect x=\"86\" y=\"92\" width=\"70\" height=\"44\" rx=\"20\" fill=\"#FCD34D\" stroke=\"#D97706\" stroke-width=\"2.5\"/>\n      <path d=\"M98 106 H144 M98 120 H144\" stroke=\"#D97706\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n      <!-- Circular arrow around thumb -->\n      <path d=\"M86 68 A38 14 0 1 1 154 68\" fill=\"none\" stroke=\"#0284C7\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>\n      <path d=\"M146 60 L156 69 L145 74\" stroke=\"#0284C7\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n      <circle cx=\"72\" cy=\"96\" r=\"8\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <circle cx=\"168\" cy=\"86\" r=\"6\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <circle cx=\"194\" cy=\"40\" r=\"15\" fill=\"#0284C7\"/>\n      <text x=\"194\" y=\"45\" font-family=\"Arial,sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">7</text>\n    </svg>",
  "wash-tips": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Xoay các đầu ngón tay\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#F0F9FF\"/>\n      <!-- Flat palm receiving fingertips -->\n      <ellipse cx=\"120\" cy=\"124\" rx=\"56\" ry=\"24\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\"2.5\"/>\n      <!-- Clustered 5 fingertips touching palm -->\n      <g fill=\"#FCD34D\" stroke=\"#D97706\" stroke-width=\"2.2\">\n        <rect x=\"96\" y=\"48\" width=\"12\" height=\"58\" rx=\"6\" transform=\"rotate(14 102 77)\"/>\n        <rect x=\"108\" y=\"42\" width=\"12\" height=\"64\" rx=\"6\" transform=\"rotate(6 114 74)\"/>\n        <rect x=\"120\" y=\"42\" width=\"12\" height=\"64\" rx=\"6\" transform=\"rotate(-4 126 74)\"/>\n        <rect x=\"132\" y=\"48\" width=\"12\" height=\"58\" rx=\"6\" transform=\"rotate(-14 138 77)\"/>\n      </g>\n      <circle cx=\"120\" cy=\"116\" r=\"16\" fill=\"#FFFFFF\" opacity=\"0.85\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <path d=\"M92 118 A28 12 0 1 0 148 118\" fill=\"none\" stroke=\"#0284C7\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n      <path d=\"M140 112 L150 118 L142 126\" stroke=\"#0284C7\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n      <circle cx=\"194\" cy=\"40\" r=\"15\" fill=\"#0284C7\"/>\n      <text x=\"194\" y=\"45\" font-family=\"Arial,sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">8</text>\n    </svg>",
  "wash-wrist": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Chà cổ tay và xả sạch nước\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#E0F2FE\"/>\n      <!-- Water streams -->\n      <path d=\"M92 22 V132 M106 18 V140 M122 22 V134 M138 18 V140 M150 26 V128\" stroke=\"#38BDF8\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-dasharray=\"10,7\"/>\n      <!-- Wrist + hand -->\n      <rect x=\"52\" y=\"102\" width=\"136\" height=\"30\" rx=\"14\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\"2.5\"/>\n      <rect x=\"98\" y=\"88\" width=\"44\" height=\"58\" rx=\"14\" fill=\"#0284C7\" opacity=\"0.22\" stroke=\"#0284C7\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/>\n      <circle cx=\"96\" cy=\"100\" r=\"8\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <circle cx=\"144\" cy=\"126\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <circle cx=\"194\" cy=\"40\" r=\"15\" fill=\"#0284C7\"/>\n      <text x=\"194\" y=\"45\" font-family=\"Arial,sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">9</text>\n    </svg>",
  "wash-dry": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Tắt vòi nước và lau khô tay\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#ECFDF5\"/>\n      <!-- Closed faucet -->\n      <path d=\"M30 48 H82 C92 48 96 54 96 64 V70 H80 V62 H30 Z\" fill=\"#64748B\" stroke=\"#334155\" stroke-width=\"2.2\"/>\n      <circle cx=\"54\" cy=\"42\" r=\"8\" fill=\"#EF4444\"/>\n      <path d=\"M51 39 L57 45 M57 39 L51 45\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n      <!-- Soft towel drying hands -->\n      <rect x=\"108\" y=\"62\" width=\"84\" height=\"82\" rx=\"14\" fill=\"#FFFFFF\" stroke=\"#10B981\" stroke-width=\"2.5\"/>\n      <path d=\"M108 118 H192 M108 128 H192\" stroke=\"#6EE7B7\" stroke-width=\"4\"/>\n      <ellipse cx=\"150\" cy=\"94\" rx=\"26\" ry=\"18\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\"2.2\"/>\n      <path d=\"M174 52 L177 58 L183 61 L177 64 L174 70 L171 64 L165 61 L171 58 Z\" fill=\"#FACC15\"/>\n      <circle cx=\"194\" cy=\"36\" r=\"15\" fill=\"#059669\"/>\n      <text x=\"194\" y=\"41\" font-family=\"Arial,sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">10</text>\n    </svg>",
  "wash-summary": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Ghi nhớ 30 giây và 5 lần mỗi bước\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#FEFCE8\"/>\n      <!-- Timer circle -->\n      <circle cx=\"96\" cy=\"94\" r=\"46\" fill=\"#FFFFFF\" stroke=\"#1E5F94\" stroke-width=\"5\"/>\n      <rect x=\"86\" y=\"38\" width=\"20\" height=\"10\" rx=\"3\" fill=\"#1E5F94\"/>\n      <text x=\"96\" y=\"96\" font-family=\"Arial,sans-serif\" font-size=\"24\" font-weight=\"bold\" fill=\"#1E5F94\" text-anchor=\"middle\">30s</text>\n      <text x=\"96\" y=\"114\" font-family=\"Arial,sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#64748B\" text-anchor=\"middle\">tối thiểu</text>\n      <!-- Star badge 5x -->\n      <path d=\"M176 48 L186 70 L210 72 L192 88 L197 112 L176 99 L155 112 L160 88 L142 72 L166 70 Z\" fill=\"#FACC15\" stroke=\"#CA8A04\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n      <text x=\"176\" y=\"88\" font-family=\"Arial,sans-serif\" font-size=\"16\" font-weight=\"bold\" fill=\"#1E293B\" text-anchor=\"middle\">5× </text>\n      <text x=\"176\" y=\"136\" font-family=\"Arial,sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#B45309\" text-anchor=\"middle\">mỗi bước</text>\n    </svg>",
  "senses-cover": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Bìa Đôi mắt kỳ diệu của em\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#EEF2FF\"/>\n      <circle cx=\"120\" cy=\"88\" r=\"56\" fill=\"#C7D2FE\"/>\n      <circle cx=\"120\" cy=\"88\" r=\"32\" fill=\"#FFFFFF\" stroke=\"#4F46E5\" stroke-width=\"2.5\"/>\n      <path d=\"M108 92 Q120 104 132 92\" fill=\"none\" stroke=\"#4F46E5\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n      <!-- 4 satellite sense badges -->\n      <circle cx=\"52\" cy=\"54\" r=\"18\" fill=\"#38BDF8\"/><text x=\"52\" y=\"59\" font-family=\"Arial,sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">TAI</text>\n      <circle cx=\"188\" cy=\"54\" r=\"18\" fill=\"#F59E0B\"/><text x=\"188\" y=\"59\" font-family=\"Arial,sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">TAY</text>\n      <circle cx=\"52\" cy=\"122\" r=\"18\" fill=\"#10B981\"/><text x=\"52\" y=\"127\" font-family=\"Arial,sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">MŨI</text>\n      <circle cx=\"188\" cy=\"122\" r=\"18\" fill=\"#EC4899\"/><text x=\"188\" y=\"127\" font-family=\"Arial,sans-serif\" font-size=\"10\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">LƯỠI</text>\n      <path d=\"M120 26 L123 34 L131 37 L123 40 L120 48 L117 40 L109 37 L117 34 Z\" fill=\"#FACC15\"/>\n    </svg>",
  "senses-ear": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Đôi tai lắng nghe âm thanh\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#E0F2FE\"/>\n      <path d=\"M98 130 C76 130 68 106 72 80 C76 50 112 36 128 60 C138 76 124 94 114 98 C108 100 108 110 116 112\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n      <path d=\"M96 68 C108 62 118 76 108 88\" fill=\"none\" stroke=\"#D97706\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n      <!-- Sound waves -->\n      <path d=\"M148 64 A28 28 0 0 1 148 112\" fill=\"none\" stroke=\"#0284C7\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n      <path d=\"M166 50 A46 46 0 0 1 166 126\" fill=\"none\" stroke=\"#38BDF8\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n      <path d=\"M184 36 A64 64 0 0 1 184 140\" fill=\"none\" stroke=\"#7DD3FC\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n    </svg>",
  "senses-nearfar": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Âm thanh gần và âm thanh xa\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#F0F9FF\"/>\n      <!-- Near clock -->\n      <circle cx=\"72\" cy=\"92\" r=\"38\" fill=\"#FFFFFF\" stroke=\"#0284C7\" stroke-width=\"4\"/>\n      <path d=\"M72 92 V68 M72 92 L90 100\" stroke=\"#1E293B\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n      <text x=\"72\" y=\"152\" font-family=\"Arial,sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#0369A1\" text-anchor=\"middle\">GẦN (rõ)</text>\n      <!-- Divider -->\n      <line x1=\"126\" y1=\"24\" x2=\"126\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"2\" stroke-dasharray=\"5,5\"/>\n      <!-- Far bird -->\n      <path d=\"M162 72 Q176 58 186 72 Q196 58 210 72\" fill=\"none\" stroke=\"#0EA5E9\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n      <path d=\"M174 92 Q182 84 188 92 Q194 84 202 92\" fill=\"none\" stroke=\"#7DD3FC\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n      <text x=\"184\" y=\"152\" font-family=\"Arial,sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#64748B\" text-anchor=\"middle\">XA (nhỏ)</text>\n    </svg>",
  "senses-direction": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Hướng của âm thanh 4 phía\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#EEF2FF\"/>\n      <circle cx=\"120\" cy=\"88\" r=\"46\" fill=\"#FFFFFF\" stroke=\"#4F46E5\" stroke-width=\"3\"/>\n      <circle cx=\"120\" cy=\"88\" r=\"14\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\"2.2\"/>\n      <!-- 4 arrows -->\n      <polygon points=\"120,20 112,36 128,36\" fill=\"#4F46E5\"/>\n      <polygon points=\"120,156 112,140 128,140\" fill=\"#4F46E5\"/>\n      <polygon points=\"50,88 66,80 66,96\" fill=\"#4F46E5\"/>\n      <polygon points=\"190,88 174,80 174,96\" fill=\"#4F46E5\"/>\n      <text x=\"120\" y=\"15\" font-family=\"Arial,sans-serif\" font-size=\"10\" font-weight=\"bold\" fill=\"#312E81\" text-anchor=\"middle\">TRƯỚC</text>\n      <text x=\"120\" y=\"170\" font-family=\"Arial,sans-serif\" font-size=\"10\" font-weight=\"bold\" fill=\"#312E81\" text-anchor=\"middle\">SAU</text>\n      <text x=\"26\" y=\"92\" font-family=\"Arial,sans-serif\" font-size=\"10\" font-weight=\"bold\" fill=\"#312E81\" text-anchor=\"middle\">TRÁI</text>\n      <text x=\"214\" y=\"92\" font-family=\"Arial,sans-serif\" font-size=\"10\" font-weight=\"bold\" fill=\"#312E81\" text-anchor=\"middle\">PHẢI</text>\n    </svg>",
  "senses-traffic": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Tiếng xe cộ ngoài đường\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#F8FAFC\"/>\n      <rect x=\"0\" y=\"128\" width=\"240\" height=\"47\" fill=\"#475569\"/>\n      <path d=\"M16 150 H56 M86 150 H126 M156 150 H196\" stroke=\"#FACC15\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n      <!-- Cute car -->\n      <path d=\"M46 112 L62 82 H122 L144 112 Z\" fill=\"#EF4444\" stroke=\"#B91C1C\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n      <rect x=\"34\" y=\"106\" width=\"124\" height=\"24\" rx=\"8\" fill=\"#EF4444\" stroke=\"#B91C1C\" stroke-width=\"2.5\"/>\n      <rect x=\"68\" y=\"88\" width=\"28\" height=\"18\" rx=\"4\" fill=\"#BAE6FD\"/>\n      <rect x=\"102\" y=\"88\" width=\"22\" height=\"18\" rx=\"4\" fill=\"#BAE6FD\"/>\n      <circle cx=\"64\" cy=\"130\" r=\"13\" fill=\"#1E293B\"/><circle cx=\"64\" cy=\"130\" r=\"5\" fill=\"#CBD5E1\"/>\n      <circle cx=\"132\" cy=\"130\" r=\"13\" fill=\"#1E293B\"/><circle cx=\"132\" cy=\"130\" r=\"5\" fill=\"#CBD5E1\"/>\n      <!-- Horn sound waves -->\n      <path d=\"M172 94 A18 18 0 0 1 172 118 M186 84 A32 32 0 0 1 186 128\" fill=\"none\" stroke=\"#F59E0B\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n    </svg>",
  "senses-voice": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Tiếng bước chân và giọng nói\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#FEF3C7\"/>\n      <!-- Footprints -->\n      <ellipse cx=\"64\" cy=\"126\" rx=\"12\" ry=\"18\" transform=\"rotate(-18 64 126)\" fill=\"#D97706\"/>\n      <ellipse cx=\"96\" cy=\"96\" rx=\"12\" ry=\"18\" transform=\"rotate(10 96 96)\" fill=\"#F59E0B\"/>\n      <ellipse cx=\"68\" cy=\"64\" rx=\"10\" ry=\"15\" transform=\"rotate(-12 68 64)\" fill=\"#FBBF24\"/>\n      <!-- Speech bubble -->\n      <rect x=\"122\" y=\"42\" width=\"90\" height=\"58\" rx=\"18\" fill=\"#FFFFFF\" stroke=\"#1E5F94\" stroke-width=\"3\"/>\n      <polygon points=\"136,98 152,98 134,116\" fill=\"#FFFFFF\" stroke=\"#1E5F94\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n      <line x1=\"138\" y1=\"98\" x2=\"150\" y2=\"98\" stroke=\"#FFFFFF\" stroke-width=\"4\"/>\n      <path d=\"M142 70 Q152 60 162 70 Q172 80 182 70 T198 70\" fill=\"none\" stroke=\"#0284C7\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n    </svg>",
  "senses-water": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Tiếng nước chảy róc rách\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#E0F2FE\"/>\n      <path d=\"M120 34 C146 72 158 96 158 114 C158 136 141 152 120 152 C99 152 82 136 82 114 C82 96 94 72 120 34 Z\" fill=\"#38BDF8\" stroke=\"#0284C7\" stroke-width=\"3\"/>\n      <path d=\"M106 108 Q106 128 122 134\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n      <!-- Sound waves -->\n      <path d=\"M62 82 A28 28 0 0 0 62 126\" fill=\"none\" stroke=\"#0284C7\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>\n      <path d=\"M178 82 A28 28 0 0 1 178 126\" fill=\"none\" stroke=\"#0284C7\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>\n    </svg>",
  "senses-memory": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Lắng nghe để ghi nhớ\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#FEFCE8\"/>\n      <circle cx=\"120\" cy=\"78\" r=\"40\" fill=\"#FDE047\" stroke=\"#CA8A04\" stroke-width=\"3\"/>\n      <rect x=\"104\" y=\"114\" width=\"32\" height=\"22\" rx=\"6\" fill=\"#94A3B8\" stroke=\"#475569\" stroke-width=\"2.5\"/>\n      <line x1=\"108\" y1=\"122\" x2=\"132\" y2=\"122\" stroke=\"#475569\" stroke-width=\"2.5\"/>\n      <path d=\"M106 86 Q120 66 134 86\" fill=\"none\" stroke=\"#B45309\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>\n      <!-- Rays -->\n      <path d=\"M120 20 V30 M68 42 L76 48 M172 42 L164 48 M54 78 H64 M176 78 H186\" stroke=\"#EAB308\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n    </svg>",
  "senses-hands": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Đôi tay kỳ diệu xúc giác\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#FFF7ED\"/>\n      <circle cx=\"120\" cy=\"88\" r=\"56\" fill=\"#FFEDD5\"/>\n      <!-- Two open hands -->\n      <ellipse cx=\"86\" cy=\"96\" rx=\"22\" ry=\"36\" transform=\"rotate(-18 86 96)\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\"2.5\"/>\n      <ellipse cx=\"154\" cy=\"96\" rx=\"22\" ry=\"36\" transform=\"rotate(18 154 96)\" fill=\"#FCD34D\" stroke=\"#D97706\" stroke-width=\"2.5\"/>\n      <circle cx=\"120\" cy=\"70\" r=\"10\" fill=\"#F97316\"/>\n      <circle cx=\"120\" cy=\"70\" r=\"20\" fill=\"none\" stroke=\"#FB923C\" stroke-width=\"2.5\" stroke-dasharray=\"4,4\"/>\n    </svg>",
  "senses-texture": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Chất liệu nhám và trơn\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#F8FAFC\"/>\n      <!-- Rough sandpaper -->\n      <rect x=\"24\" y=\"34\" width=\"84\" height=\"92\" rx=\"12\" fill=\"#FDE68A\" stroke=\"#B45309\" stroke-width=\"2.5\"/>\n      <g fill=\"#B45309\">\n        <circle cx=\"42\" cy=\"54\" r=\"2.5\"/><circle cx=\"62\" cy=\"50\" r=\"2.5\"/><circle cx=\"84\" cy=\"56\" r=\"2.5\"/>\n        <circle cx=\"50\" cy=\"74\" r=\"2.5\"/><circle cx=\"72\" cy=\"78\" r=\"2.5\"/><circle cx=\"92\" cy=\"72\" r=\"2.5\"/>\n        <circle cx=\"40\" cy=\"98\" r=\"2.5\"/><circle cx=\"64\" cy=\"102\" r=\"2.5\"/><circle cx=\"86\" cy=\"98\" r=\"2.5\"/>\n      </g>\n      <text x=\"66\" y=\"150\" font-family=\"Arial,sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#B45309\" text-anchor=\"middle\">NHÁM</text>\n      <!-- Smooth glass/marble -->\n      <rect x=\"132\" y=\"34\" width=\"84\" height=\"92\" rx=\"12\" fill=\"#E0F2FE\" stroke=\"#0284C7\" stroke-width=\"2.5\"/>\n      <circle cx=\"174\" cy=\"80\" r=\"24\" fill=\"#38BDF8\"/>\n      <ellipse cx=\"166\" cy=\"70\" rx=\"8\" ry=\"4\" transform=\"rotate(-30 166 70)\" fill=\"#FFFFFF\" opacity=\"0.8\"/>\n      <text x=\"174\" y=\"150\" font-family=\"Arial,sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#0369A1\" text-anchor=\"middle\">TRƠN</text>\n    </svg>",
  "senses-soft-hard": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Chất liệu mềm và cứng\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#FDF2F8\"/>\n      <!-- Soft cotton cloud -->\n      <path d=\"M38 102 A18 18 0 0 1 54 74 A22 22 0 0 1 94 74 A16 16 0 0 1 106 102 Z\" fill=\"#FFFFFF\" stroke=\"#EC4899\" stroke-width=\"2.5\"/>\n      <text x=\"72\" y=\"144\" font-family=\"Arial,sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#BE185D\" text-anchor=\"middle\">MỀM</text>\n      <!-- Hard brick/wood block -->\n      <polygon points=\"144,68 186,52 216,68 174,84\" fill=\"#D97706\" stroke=\"#78350F\" stroke-width=\"2.2\"/>\n      <polygon points=\"144,68 174,84 174,118 144,102\" fill=\"#B45309\" stroke=\"#78350F\" stroke-width=\"2.2\"/>\n      <polygon points=\"174,84 216,68 216,102 174,118\" fill=\"#92400E\" stroke=\"#78350F\" stroke-width=\"2.2\"/>\n      <text x=\"180\" y=\"144\" font-family=\"Arial,sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#78350F\" text-anchor=\"middle\">CỨNG</text>\n    </svg>",
  "senses-shapes": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Hình tròn, vuông, tam giác\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#F0FDF4\"/>\n      <circle cx=\"52\" cy=\"88\" r=\"28\" fill=\"#EF4444\" stroke=\"#B91C1C\" stroke-width=\"3\"/>\n      <rect x=\"94\" y=\"60\" width=\"52\" height=\"52\" rx=\"6\" fill=\"#3B82F6\" stroke=\"#1D4ED8\" stroke-width=\"3\"/>\n      <polygon points=\"188,58 216,112 160,112\" fill=\"#FACC15\" stroke=\"#CA8A04\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n      <text x=\"52\" y=\"140\" font-family=\"Arial,sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#991B1B\" text-anchor=\"middle\">TRÒN</text>\n      <text x=\"120\" y=\"140\" font-family=\"Arial,sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1E40AF\" text-anchor=\"middle\">VUÔNG</text>\n      <text x=\"188\" y=\"140\" font-family=\"Arial,sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#854D0E\" text-anchor=\"middle\">TAM GIÁC</text>\n    </svg>",
  "senses-size": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Quả bóng to và viên sỏi nhỏ\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#FFF7ED\"/>\n      <!-- Big basketball -->\n      <circle cx=\"82\" cy=\"86\" r=\"46\" fill=\"#F97316\" stroke=\"#C2410C\" stroke-width=\"3\"/>\n      <path d=\"M36 86 H128 M82 40 V132 M50 54 Q82 86 50 118 M114 54 Q82 86 114 118\" fill=\"none\" stroke=\"#9A3412\" stroke-width=\"2.2\"/>\n      <text x=\"82\" y=\"154\" font-family=\"Arial,sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#9A3412\" text-anchor=\"middle\">TO</text>\n      <!-- Small pebble -->\n      <ellipse cx=\"182\" cy=\"112\" rx=\"16\" ry=\"12\" fill=\"#94A3B8\" stroke=\"#475569\" stroke-width=\"2.5\"/>\n      <text x=\"182\" y=\"154\" font-family=\"Arial,sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#475569\" text-anchor=\"middle\">NHỎ</text>\n    </svg>",
  "senses-temp": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Nước đá mát lạnh và sữa ấm\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#F8FAFC\"/>\n      <!-- Cold cup -->\n      <polygon points=\"44,54 96,54 88,128 52,128\" fill=\"#BAE6FD\" stroke=\"#0284C7\" stroke-width=\"2.5\"/>\n      <rect x=\"58\" y=\"68\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#FFFFFF\" transform=\"rotate(14 65 75)\"/>\n      <rect x=\"72\" y=\"88\" width=\"12\" height=\"12\" rx=\"2\" fill=\"#FFFFFF\" transform=\"rotate(-12 78 94)\"/>\n      <text x=\"70\" y=\"152\" font-family=\"Arial,sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#0369A1\" text-anchor=\"middle\">MÁT LẠNH</text>\n      <!-- Warm milk cup -->\n      <rect x=\"142\" y=\"68\" width=\"54\" height=\"60\" rx=\"8\" fill=\"#FEF3C7\" stroke=\"#D97706\" stroke-width=\"2.5\"/>\n      <path d=\"M196 82 C210 82 210 108 196 108\" fill=\"none\" stroke=\"#D97706\" stroke-width=\"5\"/>\n      <path d=\"M156 54 Q152 42 158 34 M170 54 Q166 42 172 34 M184 54 Q180 42 186 34\" fill=\"none\" stroke=\"#F97316\" stroke-width=\"2.8\" stroke-linecap=\"round\"/>\n      <text x=\"169\" y=\"152\" font-family=\"Arial,sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#B45309\" text-anchor=\"middle\">ẤM ÁP</text>\n    </svg>",
  "senses-braille": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Ô 6 chấm nổi Braille\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#EEF2FF\"/>\n      <rect x=\"70\" y=\"18\" width=\"100\" height=\"138\" rx=\"16\" fill=\"#FFFFFF\" stroke=\"#1E5F94\" stroke-width=\"3.5\"/>\n      <!-- 6 raised dots with labels -->\n      <circle cx=\"98\" cy=\"48\" r=\"14\" fill=\"#1E5F94\"/><text x=\"98\" y=\"53\" font-family=\"Arial,sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">1</text>\n      <circle cx=\"98\" cy=\"87\" r=\"14\" fill=\"#1E5F94\"/><text x=\"98\" y=\"92\" font-family=\"Arial,sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">2</text>\n      <circle cx=\"98\" cy=\"126\" r=\"14\" fill=\"#1E5F94\"/><text x=\"98\" y=\"131\" font-family=\"Arial,sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">3</text>\n      <circle cx=\"142\" cy=\"48\" r=\"14\" fill=\"#FACC15\" stroke=\"#CA8A04\" stroke-width=\"2\"/><text x=\"142\" y=\"53\" font-family=\"Arial,sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1E293B\" text-anchor=\"middle\">4</text>\n      <circle cx=\"142\" cy=\"87\" r=\"14\" fill=\"#FACC15\" stroke=\"#CA8A04\" stroke-width=\"2\"/><text x=\"142\" y=\"92\" font-family=\"Arial,sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1E293B\" text-anchor=\"middle\">5</text>\n      <circle cx=\"142\" cy=\"126\" r=\"14\" fill=\"#FACC15\" stroke=\"#CA8A04\" stroke-width=\"2\"/><text x=\"142\" y=\"131\" font-family=\"Arial,sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1E293B\" text-anchor=\"middle\">6</text>\n    </svg>",
  "senses-nose-tongue": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Khứu giác và vị giác\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#FDF2F8\"/>\n      <!-- Smell swirls -->\n      <path d=\"M52 104 Q44 82 56 64 Q64 52 54 40\" fill=\"none\" stroke=\"#10B981\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n      <path d=\"M74 108 Q66 86 78 68 Q86 56 76 44\" fill=\"none\" stroke=\"#34D399\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n      <circle cx=\"64\" cy=\"122\" r=\"20\" fill=\"#D1FAE5\" stroke=\"#059669\" stroke-width=\"2.5\"/>\n      <text x=\"64\" y=\"126\" font-family=\"Arial,sans-serif\" font-size=\"10\" font-weight=\"bold\" fill=\"#065F46\" text-anchor=\"middle\">NGỬI</text>\n      <!-- Taste smile -->\n      <path d=\"M138 78 Q174 134 210 78 Z\" fill=\"#F43F5E\" stroke=\"#BE123C\" stroke-width=\"2.5\"/>\n      <path d=\"M158 100 Q174 128 190 100\" fill=\"#FDA4AF\" stroke=\"#BE123C\" stroke-width=\"2\"/>\n      <text x=\"174\" y=\"142\" font-family=\"Arial,sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#9F1239\" text-anchor=\"middle\">NẾM VỊ</text>\n    </svg>",
  "senses-food": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Mùi thức ăn chín thơm ngon\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#FFF7ED\"/>\n      <!-- Warm aroma waves -->\n      <path d=\"M92 66 Q84 50 96 36 M120 60 Q112 44 124 30 M148 66 Q140 50 152 36\" fill=\"none\" stroke=\"#F97316\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>\n      <!-- Rice dome + bowl -->\n      <path d=\"M68 96 A52 28 0 0 1 172 96 Z\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\" stroke-width=\"2\"/>\n      <path d=\"M58 94 H182 C178 134 154 148 120 148 C86 148 62 134 58 94 Z\" fill=\"#3B82F6\" stroke=\"#1E40AF\" stroke-width=\"2.5\"/>\n      <rect x=\"86\" y=\"146\" width=\"68\" height=\"10\" rx=\"5\" fill=\"#1E40AF\"/>\n    </svg>",
  "senses-nature": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Mùi cây cỏ và mùi xà phòng\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#ECFDF5\"/>\n      <!-- Leaf -->\n      <path d=\"M46 122 C46 66 96 42 120 42 C120 96 86 126 46 122 Z\" fill=\"#22C55E\" stroke=\"#15803D\" stroke-width=\"2.5\"/>\n      <path d=\"M48 120 Q80 86 112 52\" fill=\"none\" stroke=\"#DCFCE7\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n      <!-- Soap bar + bubbles -->\n      <rect x=\"128\" y=\"88\" width=\"76\" height=\"44\" rx=\"16\" fill=\"#FDE047\" stroke=\"#CA8A04\" stroke-width=\"2.5\"/>\n      <circle cx=\"164\" cy=\"60\" r=\"10\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n      <circle cx=\"188\" cy=\"48\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#38BDF8\" stroke-width=\"2\"/>\n    </svg>",
  "senses-smoke": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Cảnh báo mùi khói và khí gas\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#FEF2F2\"/>\n      <!-- Gray smoke puffs -->\n      <circle cx=\"68\" cy=\"86\" r=\"24\" fill=\"#94A3B8\"/>\n      <circle cx=\"96\" cy=\"70\" r=\"28\" fill=\"#64748B\"/>\n      <circle cx=\"122\" cy=\"90\" r=\"20\" fill=\"#CBD5E1\"/>\n      <!-- Warning triangle -->\n      <polygon points=\"164,34 214,130 114,130\" fill=\"#F59E0B\" stroke=\"#B45309\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>\n      <rect x=\"159\" y=\"66\" width=\"10\" height=\"34\" rx=\"5\" fill=\"#FFFFFF\"/>\n      <circle cx=\"164\" cy=\"114\" r=\"6\" fill=\"#FFFFFF\"/>\n    </svg>",
  "senses-taste": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Phân biệt vị ngọt chua mặn\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#FEFCE8\"/>\n      <!-- Sweet orange -->\n      <circle cx=\"60\" cy=\"88\" r=\"26\" fill=\"#F97316\" stroke=\"#C2410C\" stroke-width=\"2.5\"/>\n      <path d=\"M60 62 Q70 50 78 58\" fill=\"none\" stroke=\"#16A34A\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n      <text x=\"60\" y=\"138\" font-family=\"Arial,sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#C2410C\" text-anchor=\"middle\">NGỌT</text>\n      <!-- Sour lemon -->\n      <ellipse cx=\"126\" cy=\"88\" rx=\"28\" ry=\"20\" fill=\"#FACC15\" stroke=\"#CA8A04\" stroke-width=\"2.5\"/>\n      <text x=\"126\" y=\"138\" font-family=\"Arial,sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#854D0E\" text-anchor=\"middle\">CHUA</text>\n      <!-- Salt shaker -->\n      <rect x=\"174\" y=\"68\" width=\"34\" height=\"44\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#64748B\" stroke-width=\"2.5\"/>\n      <rect x=\"178\" y=\"58\" width=\"26\" height=\"12\" rx=\"4\" fill=\"#94A3B8\"/>\n      <text x=\"191\" y=\"138\" font-family=\"Arial,sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#475569\" text-anchor=\"middle\">MẶN</text>\n    </svg>",
  "senses-summary": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Tự tin khám phá cuộc sống\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#EEF2FF\"/>\n      <circle cx=\"120\" cy=\"88\" r=\"54\" fill=\"#C7D2FE\"/>\n      <path d=\"M120 124 C76 96 66 64 90 50 C104 42 116 54 120 62 C124 54 136 42 150 50 C174 64 164 96 120 124 Z\" fill=\"#EC4899\" stroke=\"#BE185D\" stroke-width=\"2.5\"/>\n      <path d=\"M62 52 L65 60 L73 63 L65 66 L62 74 L59 66 L51 63 L59 60 Z\" fill=\"#FACC15\"/>\n      <path d=\"M180 56 L183 62 L189 65 L183 68 L180 74 L177 68 L171 65 L177 62 Z\" fill=\"#FACC15\"/>\n    </svg>",
  "safe-cover": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Bìa Bé an toàn mỗi ngày\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#E0F2FE\"/>\n      <circle cx=\"120\" cy=\"88\" r=\"64\" fill=\"#BAE6FD\"/>\n      <path d=\"M120 26 L172 46 V88 C172 122 146 142 120 152 C94 142 68 122 68 88 V46 Z\" fill=\"#1E5F94\" stroke=\"#0F172A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n      <path d=\"M120 38 L160 54 V88 C160 114 140 130 120 139 V38 Z\" fill=\"#2B7BBB\"/>\n      <path d=\"M98 88 L114 104 L144 72\" fill=\"none\" stroke=\"#FDE047\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n    </svg>",
  "safe-home": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"An toàn trong nhà\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#EFF6FF\"/>\n      <polygon points=\"120,26 48,84 192,84\" fill=\"#EF4444\" stroke=\"#991B1B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n      <rect x=\"68\" y=\"84\" width=\"104\" height=\"66\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E5F94\" stroke-width=\"2.5\"/>\n      <rect x=\"104\" y=\"106\" width=\"32\" height=\"44\" rx=\"4\" fill=\"#FDE047\" stroke=\"#CA8A04\" stroke-width=\"2.2\"/>\n      <rect x=\"78\" y=\"96\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#BAE6FD\"/>\n      <rect x=\"144\" y=\"96\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#BAE6FD\"/>\n    </svg>",
  "safe-fire": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Tránh xa bếp lửa và nguồn nhiệt\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#FEF2F2\"/>\n      <!-- Stove + pot -->\n      <rect x=\"44\" y=\"114\" width=\"98\" height=\"24\" rx=\"6\" fill=\"#475569\"/>\n      <rect x=\"58\" y=\"82\" width=\"70\" height=\"32\" rx=\"6\" fill=\"#94A3B8\" stroke=\"#334155\" stroke-width=\"2.5\"/>\n      <!-- Flame -->\n      <path d=\"M93 46 C108 62 110 74 93 80 C76 74 78 62 93 46 Z\" fill=\"#F97316\"/>\n      <path d=\"M93 58 C100 66 101 73 93 77 C85 73 86 66 93 58 Z\" fill=\"#FDE047\"/>\n      <!-- Warning triangle -->\n      <polygon points=\"178,46 218,124 138,124\" fill=\"#F59E0B\" stroke=\"#B45309\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n      <rect x=\"174\" y=\"74\" width=\"8\" height=\"26\" rx=\"4\" fill=\"#FFFFFF\"/>\n      <circle cx=\"178\" cy=\"111\" r=\"5\" fill=\"#FFFFFF\"/>\n    </svg>",
  "safe-kettle": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Cẩn thận với nước sôi\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#FFF7ED\"/>\n      <!-- Hot steam -->\n      <path d=\"M94 56 Q88 42 98 30 M114 50 Q108 36 118 24 M134 56 Q128 42 138 30\" fill=\"none\" stroke=\"#EF4444\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>\n      <!-- Kettle body -->\n      <path d=\"M74 134 L84 68 H144 L154 134 Z\" fill=\"#38BDF8\" stroke=\"#0284C7\" stroke-width=\"2.8\" stroke-linejoin=\"round\"/>\n      <path d=\"M148 84 C172 84 172 118 152 118\" fill=\"none\" stroke=\"#0F172A\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n      <polygon points=\"78,76 58,72 74,90\" fill=\"#0284C7\"/>\n      <rect x=\"64\" y=\"134\" width=\"98\" height=\"10\" rx=\"5\" fill=\"#334155\"/>\n    </svg>",
  "safe-electric": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"An toàn với ổ điện\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#FEFCE8\"/>\n      <!-- Outlet plate -->\n      <rect x=\"66\" y=\"42\" width=\"108\" height=\"92\" rx=\"16\" fill=\"#FFFFFF\" stroke=\"#64748B\" stroke-width=\"3\"/>\n      <circle cx=\"102\" cy=\"88\" r=\"9\" fill=\"#1E293B\"/>\n      <circle cx=\"138\" cy=\"88\" r=\"9\" fill=\"#1E293B\"/>\n      <!-- Lightning bolt -->\n      <polygon points=\"124,52 106,88 122,88 114,122 140,80 124,80\" fill=\"#FACC15\" stroke=\"#B45309\" stroke-width=\"2\"/>\n      <!-- Stop/prohibition circle -->\n      <circle cx=\"120\" cy=\"88\" r=\"56\" fill=\"none\" stroke=\"#EF4444\" stroke-width=\"8\"/>\n      <line x1=\"80\" y1=\"48\" x2=\"160\" y2=\"128\" stroke=\"#EF4444\" stroke-width=\"8\"/>\n    </svg>",
  "safe-sharp": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Đồ vật sắc nhọn trong nhà\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#FEF2F2\"/>\n      <!-- Safe drawer box -->\n      <rect x=\"44\" y=\"48\" width=\"152\" height=\"84\" rx=\"14\" fill=\"#FFFFFF\" stroke=\"#94A3B8\" stroke-width=\"2.5\"/>\n      <!-- Scissors -->\n      <circle cx=\"90\" cy=\"108\" r=\"14\" fill=\"none\" stroke=\"#EF4444\" stroke-width=\"5\"/>\n      <circle cx=\"122\" cy=\"108\" r=\"14\" fill=\"none\" stroke=\"#EF4444\" stroke-width=\"5\"/>\n      <path d=\"M98 96 L152 62 M114 96 L140 60\" stroke=\"#475569\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n      <!-- Prohibition slash -->\n      <circle cx=\"120\" cy=\"90\" r=\"56\" fill=\"none\" stroke=\"#EF4444\" stroke-width=\"7\"/>\n      <line x1=\"80\" y1=\"50\" x2=\"160\" y2=\"130\" stroke=\"#EF4444\" stroke-width=\"7\"/>\n    </svg>",
  "safe-stairs": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Vịn lan can đi cầu thang an toàn\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#F0F9FF\"/>\n      <!-- Stair steps -->\n      <path d=\"M36 142 H80 V118 H120 V94 H160 V70 H204 V142 Z\" fill=\"#CBD5E1\" stroke=\"#475569\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n      <!-- Handrail -->\n      <line x1=\"36\" y1=\"96\" x2=\"188\" y2=\"30\" stroke=\"#1E5F94\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n      <line x1=\"58\" y1=\"86\" x2=\"58\" y2=\"142\" stroke=\"#1E5F94\" stroke-width=\"4\"/>\n      <line x1=\"120\" y1=\"59\" x2=\"120\" y2=\"94\" stroke=\"#1E5F94\" stroke-width=\"4\"/>\n      <line x1=\"178\" y1=\"35\" x2=\"178\" y2=\"70\" stroke=\"#1E5F94\" stroke-width=\"4\"/>\n    </svg>",
  "safe-appliance": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Nhớ ký hiệu nổi trên thiết bị\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#EFF6FF\"/>\n      <!-- Rice cooker / appliance -->\n      <rect x=\"64\" y=\"54\" width=\"112\" height=\"86\" rx=\"22\" fill=\"#FFFFFF\" stroke=\"#1E5F94\" stroke-width=\"3\"/>\n      <path d=\"M74 62 H166\" stroke=\"#93C5FD\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n      <!-- Tactile raised buttons -->\n      <circle cx=\"98\" cy=\"108\" r=\"14\" fill=\"#22C55E\" stroke=\"#15803D\" stroke-width=\"2.5\"/>\n      <text x=\"98\" y=\"112\" font-family=\"Arial,sans-serif\" font-size=\"9\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">ON</text>\n      <circle cx=\"142\" cy=\"108\" r=\"14\" fill=\"#EF4444\" stroke=\"#B91C1C\" stroke-width=\"2.5\"/>\n      <text x=\"142\" y=\"112\" font-family=\"Arial,sans-serif\" font-size=\"9\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">OFF</text>\n    </svg>",
  "safe-door": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Không tự ý mở cửa cho người lạ\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#FEF3C7\"/>\n      <rect x=\"74\" y=\"24\" width=\"84\" height=\"128\" rx=\"6\" fill=\"#92400E\" stroke=\"#451A03\" stroke-width=\"3\"/>\n      <rect x=\"86\" y=\"38\" width=\"60\" height=\"44\" rx=\"4\" fill=\"#B45309\"/>\n      <circle cx=\"140\" cy=\"98\" r=\"7\" fill=\"#FACC15\"/>\n      <!-- Lock badge -->\n      <circle cx=\"168\" cy=\"116\" r=\"24\" fill=\"#EF4444\" stroke=\"#FFFFFF\" stroke-width=\"3\"/>\n      <rect x=\"159\" y=\"114\" width=\"18\" height=\"14\" rx=\"3\" fill=\"#FFFFFF\"/>\n      <path d=\"M163 114 V108 A5 5 0 0 1 173 108 V114\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\"/>\n    </svg>",
  "safe-street-intro": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"An toàn khi ra đường\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#E0F2FE\"/>\n      <!-- Sky sun + tree -->\n      <circle cx=\"48\" cy=\"42\" r=\"18\" fill=\"#FACC15\"/>\n      <rect x=\"184\" y=\"72\" width=\"10\" height=\"42\" fill=\"#92400E\"/>\n      <circle cx=\"189\" cy=\"60\" r=\"22\" fill=\"#22C55E\"/>\n      <!-- Sidewalk + road -->\n      <rect x=\"0\" y=\"106\" width=\"240\" height=\"18\" fill=\"#E2E8F0\"/>\n      <rect x=\"0\" y=\"124\" width=\"240\" height=\"51\" fill=\"#475569\"/>\n      <path d=\"M20 148 H56 M86 148 H122 M152 148 H188\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-dasharray=\"18,12\"/>\n    </svg>",
  "safe-cane": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Đi trên vỉa hè với gậy dò đường\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#F0FDF4\"/>\n      <rect x=\"0\" y=\"138\" width=\"240\" height=\"37\" fill=\"#BBF7D0\"/>\n      <!-- Person silhouette -->\n      <circle cx=\"96\" cy=\"46\" r=\"16\" fill=\"#1E5F94\"/>\n      <path d=\"M96 64 V104 M96 104 L82 140 M96 104 L112 140 M96 76 L124 94\" stroke=\"#1E5F94\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n      <!-- White cane with red tip -->\n      <line x1=\"124\" y1=\"94\" x2=\"176\" y2=\"146\" stroke=\"#FFFFFF\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n      <line x1=\"164\" y1=\"134\" x2=\"176\" y2=\"146\" stroke=\"#EF4444\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n      <circle cx=\"176\" cy=\"146\" r=\"4\" fill=\"#EF4444\"/>\n    </svg>",
  "safe-stop-listen": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Quy tắc dừng lại và lắng nghe\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#FEF2F2\"/>\n      <!-- Stop octagon -->\n      <polygon points=\"56,42 96,42 118,64 118,104 96,126 56,126 34,104 34,64\" fill=\"#EF4444\" stroke=\"#FFFFFF\" stroke-width=\"4\"/>\n      <text x=\"76\" y=\"90\" font-family=\"Arial,sans-serif\" font-size=\"16\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">DỪNG</text>\n      <!-- Listen icon waves -->\n      <path d=\"M168 118 C150 118 144 98 148 76 C152 54 178 44 190 62 C196 74 186 88 178 92\" fill=\"none\" stroke=\"#1E5F94\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n      <path d=\"M198 66 A22 22 0 0 1 198 106\" fill=\"none\" stroke=\"#3B82F6\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n      <text x=\"172\" y=\"148\" font-family=\"Arial,sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1E5F94\" text-anchor=\"middle\">LẮNG NGHE</text>\n    </svg>",
  "safe-cross": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Qua đường tại vạch kẻ dành cho người đi bộ\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#F0FDF4\"/>\n      <rect x=\"0\" y=\"98\" width=\"240\" height=\"77\" fill=\"#475569\"/>\n      <!-- Zebra stripes -->\n      <rect x=\"20\" y=\"114\" width=\"28\" height=\"46\" rx=\"3\" fill=\"#FFFFFF\"/>\n      <rect x=\"64\" y=\"114\" width=\"28\" height=\"46\" rx=\"3\" fill=\"#FFFFFF\"/>\n      <rect x=\"108\" y=\"114\" width=\"28\" height=\"46\" rx=\"3\" fill=\"#FFFFFF\"/>\n      <rect x=\"152\" y=\"114\" width=\"28\" height=\"46\" rx=\"3\" fill=\"#FFFFFF\"/>\n      <rect x=\"196\" y=\"114\" width=\"28\" height=\"46\" rx=\"3\" fill=\"#FFFFFF\"/>\n      <!-- Traffic light green -->\n      <rect x=\"104\" y=\"20\" width=\"32\" height=\"72\" rx=\"8\" fill=\"#1E293B\"/>\n      <circle cx=\"120\" cy=\"38\" r=\"8\" fill=\"#7F1D1D\"/>\n      <circle cx=\"120\" cy=\"56\" r=\"8\" fill=\"#78350F\"/>\n      <circle cx=\"120\" cy=\"74\" r=\"9\" fill=\"#22C55E\"/>\n    </svg>",
  "safe-phone": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Ghi nhớ số điện thoại bố mẹ\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#EFF6FF\"/>\n      <rect x=\"44\" y=\"34\" width=\"152\" height=\"106\" rx=\"16\" fill=\"#FFFFFF\" stroke=\"#1E5F94\" stroke-width=\"3\"/>\n      <circle cx=\"84\" cy=\"87\" r=\"24\" fill=\"#22C55E\"/>\n      <path d=\"M74 78 C74 96 86 102 94 100 L96 92 L88 89 L84 92 C80 90 79 86 81 82 L84 78 L80 73 Z\" fill=\"#FFFFFF\"/>\n      <rect x=\"122\" y=\"66\" width=\"54\" height=\"10\" rx=\"5\" fill=\"#93C5FD\"/>\n      <rect x=\"122\" y=\"84\" width=\"44\" height=\"10\" rx=\"5\" fill=\"#CBD5E1\"/>\n      <rect x=\"122\" y=\"102\" width=\"50\" height=\"10\" rx=\"5\" fill=\"#FDE047\"/>\n    </svg>",
  "safe-lost": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Đứng yên tại nơi an toàn khi bị lạc\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#FEFCE8\"/>\n      <!-- Safety circle spot -->\n      <ellipse cx=\"120\" cy=\"134\" rx=\"58\" ry=\"16\" fill=\"#DCFCE7\" stroke=\"#22C55E\" stroke-width=\"3\"/>\n      <!-- Kid standing still + guard shield badge -->\n      <circle cx=\"120\" cy=\"54\" r=\"18\" fill=\"#FDE68A\" stroke=\"#D97706\" stroke-width=\"2.5\"/>\n      <rect x=\"102\" y=\"76\" width=\"36\" height=\"44\" rx=\"12\" fill=\"#2B7BBB\" stroke=\"#1E5F94\" stroke-width=\"2.5\"/>\n      <path d=\"M120 84 L132 90 V102 C132 108 120 114 120 114 C120 114 108 108 108 102 V90 Z\" fill=\"#FDE047\"/>\n      <text x=\"120\" y=\"164\" font-family=\"Arial,sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#15803D\" text-anchor=\"middle\">ĐỨNG YÊN NƠI AN TOÀN</text>\n    </svg>",
  "safe-body-intro": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Bảo vệ bản thân và nói Không\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#FDF2F8\"/>\n      <path d=\"M84 36 L124 50 V84 C124 114 104 130 84 138 C64 130 44 114 44 84 V50 Z\" fill=\"#EC4899\" stroke=\"#9D174D\" stroke-width=\"2.5\"/>\n      <path d=\"M70 86 L80 96 L100 72\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n      <!-- Speech bubble KHÔNG! -->\n      <rect x=\"126\" y=\"42\" width=\"90\" height=\"52\" rx=\"18\" fill=\"#FDE047\" stroke=\"#CA8A04\" stroke-width=\"3\"/>\n      <text x=\"171\" y=\"74\" font-family=\"Arial,sans-serif\" font-size=\"16\" font-weight=\"bold\" fill=\"#1E293B\" text-anchor=\"middle\">KHÔNG!</text>\n    </svg>",
  "safe-private": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Quy tắc vùng riêng tư kín đáo\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#EEF2FF\"/>\n      <!-- Simple modest vest/swimsuit icon representing underwear rule -->\n      <path d=\"M90 38 H150 L158 106 L128 134 H112 L82 106 Z\" fill=\"#3B82F6\" stroke=\"#1E3A8A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n      <path d=\"M104 38 A16 14 0 0 0 136 38\" fill=\"#EEF2FF\" stroke=\"#1E3A8A\" stroke-width=\"2.5\"/>\n      <!-- Shield overlay badge -->\n      <circle cx=\"164\" cy=\"112\" r=\"24\" fill=\"#FACC15\" stroke=\"#CA8A04\" stroke-width=\"3\"/>\n      <rect x=\"155\" y=\"109\" width=\"18\" height=\"14\" rx=\"3\" fill=\"#1E293B\"/>\n      <path d=\"M159 109 V104 A5 5 0 0 1 169 104 V109\" fill=\"none\" stroke=\"#1E293B\" stroke-width=\"3\"/>\n    </svg>",
  "safe-good-touch": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Những cái chạm an toàn\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#ECFDF5\"/>\n      <circle cx=\"120\" cy=\"88\" r=\"56\" fill=\"#D1FAE5\"/>\n      <path d=\"M120 124 C74 96 68 62 92 50 C106 44 116 56 120 64 C124 56 134 44 148 50 C172 62 166 96 120 124 Z\" fill=\"#22C55E\" stroke=\"#15803D\" stroke-width=\"2.5\"/>\n      <path d=\"M102 86 L114 98 L138 72\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n    </svg>",
  "safe-guide": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Nắm nhẹ khuỷu tay người dẫn đường\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#EFF6FF\"/>\n      <!-- Guide figure (tall) -->\n      <circle cx=\"96\" cy=\"44\" r=\"16\" fill=\"#1E5F94\"/>\n      <rect x=\"78\" y=\"64\" width=\"36\" height=\"72\" rx=\"12\" fill=\"#2B7BBB\"/>\n      <!-- Child figure (shorter) holding elbow -->\n      <circle cx=\"152\" cy=\"72\" r=\"13\" fill=\"#F59E0B\"/>\n      <rect x=\"138\" y=\"88\" width=\"28\" height=\"48\" rx=\"10\" fill=\"#FBBF24\"/>\n      <!-- Highlight elbow grip -->\n      <path d=\"M140 96 L112 96\" stroke=\"#D97706\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n      <circle cx=\"112\" cy=\"96\" r=\"11\" fill=\"none\" stroke=\"#22C55E\" stroke-width=\"3.5\"/>\n    </svg>",
  "safe-bad-touch": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Nhận diện cái chạm không an toàn\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#FEF2F2\"/>\n      <!-- Stop palm inside warning circle -->\n      <circle cx=\"120\" cy=\"88\" r=\"54\" fill=\"#FEE2E2\" stroke=\"#EF4444\" stroke-width=\"6\"/>\n      <path d=\"M100 120 V80 a6 6 0 0 1 12 0 V94 V64 a6 6 0 0 1 12 0 V92 V68 a6 6 0 0 1 12 0 V94 V80 a6 6 0 0 1 12 0 V106 C148 122 136 132 118 132 C106 132 96 124 92 110 L86 98 a5.5 5.5 0 0 1 10 -4 Z\" fill=\"#FFFFFF\" stroke=\"#B91C1C\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n    </svg>",
  "safe-shout": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Hét to Không được và chạy tìm người lớn\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#FEF3C7\"/>\n      <!-- Megaphone -->\n      <polygon points=\"48,78 132,44 132,126 48,96\" fill=\"#EF4444\" stroke=\"#991B1B\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n      <rect x=\"34\" y=\"76\" width=\"16\" height=\"22\" rx=\"4\" fill=\"#334155\"/>\n      <rect x=\"64\" y=\"100\" width=\"14\" height=\"30\" rx=\"5\" transform=\"rotate(-14 71 115)\" fill=\"#334155\"/>\n      <!-- Sound bursts + text -->\n      <path d=\"M150 68 L174 52 M154 88 H186 M150 108 L174 124\" stroke=\"#D97706\" stroke-width=\"4.5\" stroke-linecap=\"round\"/>\n      <text x=\"190\" y=\"92\" font-family=\"Arial,sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#991B1B\" text-anchor=\"middle\">KHÔNG!</text>\n    </svg>",
  "safe-summary": "<svg viewBox=\"0 0 240 175\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"3 nguyên tắc vàng bảo vệ bản thân\">\n      <rect width=\"240\" height=\"175\" rx=\"14\" fill=\"#E0F2FE\"/>\n      <circle cx=\"56\" cy=\"86\" r=\"28\" fill=\"#EF4444\"/><text x=\"56\" y=\"84\" font-family=\"Arial,sans-serif\" font-size=\"10\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">TRÁNH</text><text x=\"56\" y=\"98\" font-family=\"Arial,sans-serif\" font-size=\"10\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">LỬA/ĐIỆN</text>\n      <circle cx=\"120\" cy=\"70\" r=\"32\" fill=\"#1E5F94\"/><text x=\"120\" y=\"68\" font-family=\"Arial,sans-serif\" font-size=\"10\" font-weight=\"bold\" fill=\"#FDE047\" text-anchor=\"middle\">LẮNG NGHE</text><text x=\"120\" y=\"82\" font-family=\"Arial,sans-serif\" font-size=\"9\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">QUA ĐƯỜNG</text>\n      <circle cx=\"184\" cy=\"86\" r=\"28\" fill=\"#22C55E\"/><text x=\"184\" y=\"84\" font-family=\"Arial,sans-serif\" font-size=\"10\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">NÓI</text><text x=\"184\" y=\"98\" font-family=\"Arial,sans-serif\" font-size=\"10\" font-weight=\"bold\" fill=\"#FFFFFF\" text-anchor=\"middle\">\"KHÔNG\"</text>\n      <rect x=\"64\" y=\"130\" width=\"112\" height=\"24\" rx=\"12\" fill=\"#FDE047\" stroke=\"#CA8A04\" stroke-width=\"2\"/>\n      <text x=\"120\" y=\"146\" font-family=\"Arial,sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1E293B\" text-anchor=\"middle\">BÉ AN TOÀN</text>\n    </svg>"
};

const PAGE_SVG_MAP = {
  "0-0": "wash-cover",
  "0-1": "wash-faucet",
  "0-2": "wash-soap",
  "0-3": "wash-palms",
  "0-4": "wash-back",
  "0-5": "wash-between",
  "0-6": "wash-knuckles",
  "0-7": "wash-thumb",
  "0-8": "wash-tips",
  "0-9": "wash-wrist",
  "0-10": "wash-dry",
  "0-11": "wash-summary",
  "1-0": "senses-cover",
  "1-1": "senses-cover",
  "1-2": "senses-ear",
  "1-3": "senses-nearfar",
  "1-4": "senses-direction",
  "1-5": "senses-traffic",
  "1-6": "senses-voice",
  "1-7": "senses-water",
  "1-8": "senses-memory",
  "1-9": "senses-hands",
  "1-10": "senses-texture",
  "1-11": "senses-soft-hard",
  "1-12": "senses-shapes",
  "1-13": "senses-size",
  "1-14": "senses-temp",
  "1-15": "senses-braille",
  "1-16": "senses-nose-tongue",
  "1-17": "senses-food",
  "1-18": "senses-nature",
  "1-19": "senses-smoke",
  "1-20": "senses-taste",
  "1-21": "senses-summary",
  "2-0": "safe-cover",
  "2-1": "safe-home",
  "2-2": "safe-fire",
  "2-3": "safe-kettle",
  "2-4": "safe-electric",
  "2-5": "safe-sharp",
  "2-6": "safe-stairs",
  "2-7": "safe-appliance",
  "2-8": "safe-door",
  "2-9": "safe-street-intro",
  "2-10": "safe-cane",
  "2-11": "safe-stop-listen",
  "2-12": "safe-cross",
  "2-13": "safe-phone",
  "2-14": "safe-lost",
  "2-15": "safe-body-intro",
  "2-16": "safe-private",
  "2-17": "safe-good-touch",
  "2-18": "safe-guide",
  "2-19": "safe-bad-touch",
  "2-20": "safe-shout",
  "2-21": "safe-summary"
};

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
  const svgKey = PAGE_SVG_MAP[key] || (lesson.id === 0 ? "wash-cover" : (lesson.id === 1 ? "senses-cover" : "safe-cover"));
  const svgHtml = SVG_SCENES[svgKey] || SVG_SCENES["safe-cover"];

  container.innerHTML = `
    <div class="svg-art-wrap">${svgHtml}</div>
    ${captionHtml}
  `;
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
