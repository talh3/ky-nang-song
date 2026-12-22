// =========================================================================
// FILE CẤU HÌNH NỘI DUNG – CẨM NANG ĐI ĐƯỜNG AN TOÀN (LỚP 4–5)
// Chuẩn Luật TTATGTĐB số 36/2024/QH15 & QCVN 41:2024/BGTVT
// =========================================================================

const SITE_CONFIG = {
  "siteTitle": "Cẩm Nang Đi Đường An Toàn",
  "teamName": "Nhóm 1 – Cẩm Nang Đi Đường An Toàn",
  "teamMembers": [
    "Tăng Ngọc Thủy Tiên (Nhóm trưởng)",
    "Nguyễn Ngọc Tâm Anh",
    "Trần Bảo Duy",
    "Nguyễn Kim Hùng",
    "Nguyễn Đặng Kim Ngân"
  ],
  "guideVideoUrl": "",
  "formPracticeEmbedUrl": "",
  "formQaEmbedUrl": "",
  // Tùy chọn (Phần IV.2 Giáo án): Dán URL Google Apps Script / Webhook để tự động đồng bộ kết quả quét thẻ NFC A/B lên Google Sheets
  "nfcWebhookUrl": ""
};

const GRADE1_LESSONS = [
  {
    "id": 0,
    "grade": "Lớp 4–5",
    "number": 1,
    "shortTitle": "Phần 1: Đường đi & Lề đường",
    "title": "Phần 1: Hướng dẫn đường đi & Lề đường an toàn",
    "activities": "Phân biệt vỉa hè – lòng đường, đọc gạch dẫn hướng, lối sang đường & xử lý vật cản",
    "duration": "35 – 40 phút",
    "audience": "Học sinh khiếm thị Lớp 4–5 (9–11 tuổi: khiếm thị hoàn toàn & nhìn kém)",
    "materials": "Sách xúc giác Cẩm Nang Đi Đường An Toàn (Bìa trước, Trang 1–4), 20 thẻ NFC (NTAG213/215), gậy dò đường, mẫu vải nỉ vàng, giấy nhám P60, que gỗ dẹt, cúc nhựa tròn 4 lỗ, ruy-băng trắng.",
    "drivePdfUrl": "",
    "pages": [
      {
        "pageCode": "00",
        "nfcCode": "NFC_00_BiaTruoc.mp3",
        "label": "Bìa trước",
        "icon": "📘",
        "imageUrl": "",
        "leftTitle": "Bìa trước • Quy ước tương tác NFC & Xúc giác 3D",
        "rightTitle": "CẨM NANG ĐI ĐƯỜNG AN TOÀN",
        "script": "Hướng dẫn An toàn giao thông đa giác quan dành cho học sinh khiếm thị Lớp 4–5.\n\n• Nút tròn nổi góc dưới phải: Chạm nghe hướng dẫn nội dung.\n• Ô hình Vuông (A) và Tam giác (B) cuối Trang 4, Trang 6, Trang 10: Chọn phương án xử lý tình huống.",
        "nfcSfx": "Âm báo khởi động nhẹ nhàng (1,5 giây)",
        "nfcSfxType": "chime",
        "nfcVoiceScript": "Cẩm nang Đi đường An toàn dành cho học sinh khiếm thị. Hướng dẫn sử dụng: Nút tròn nổi ở góc dưới bên phải mỗi trang dùng để nghe hướng dẫn nội dung. Ô hình vuông A và hình tam giác B ở cuối trang 4, trang 6 và trang 10 dùng để chọn phương án xử lý tình huống.",
        "braille": "⠨⠉⠨⠢⠡⠨⠍ ⠨⠝⠨⠁⠨⠝⠨⠛ ⠨⠮⠨⠊ ⠨⠮⠨⠳⠨⠰⠪⠨⠝⠨⠛ ⠨⠁⠨⠝ ⠨⠞⠨⠕⠨⠰⠁⠨⠝\n⠨⠓⠳⠔⠪⠝⠛ ⠙⠤⠡⠝ ⠨⠁⠝ ⠞⠕⠰⠁⠝ ⠛⠊⠁⠕ ⠞⠓⠹⠝⠛ ⠮⠁ ⠛⠊⠔⠁⠉ ⠟⠥⠁⠝ ⠙⠰⠁⠝⠓ ⠉⠓⠕ ⠓⠠⠕⠉ ⠎⠊⠝⠓ ⠅⠓⠊⠔⠣⠍ ⠞⠓⠠⠊ ⠨⠇⠔⠪⠏ ⠼⠙⠤⠼⠑⠲\n\n⠤ ⠨⠝⠔⠥⠞ ⠞⠗⠰⠕⠝ ⠝⠢⠹⠊ ⠛⠔⠕⠉ ⠙⠳⠔⠪⠊ ⠏⠓⠢⠁⠊⠒ ⠨⠉⠓⠠⠁⠍ ⠝⠛⠓⠑ ⠓⠳⠔⠪⠝⠛ ⠙⠤⠡⠝ ⠝⠠⠹⠊ ⠙⠥⠝⠛⠲\n⠤ ⠨⠹ ⠓⠰⠊⠝⠓ ⠨⠧⠥⠹⠝⠛ ⠈⠣⠨⠁⠈⠜ ⠧⠰⠁ ⠨⠞⠁⠍ ⠛⠊⠔⠁⠉ ⠈⠣⠨⠃⠈⠜ ⠉⠥⠔⠹⠊ ⠨⠞⠗⠁⠝⠛ ⠼⠙⠂ ⠨⠞⠗⠁⠝⠛ ⠼⠋⠂ ⠨⠞⠗⠁⠝⠛ ⠼⠁⠚⠒ ⠨⠉⠓⠠⠕⠝ ⠏⠓⠳⠪⠝⠛ ⠔⠁⠝ ⠭⠢⠳ ⠇⠔⠽ ⠞⠰⠊⠝⠓ ⠓⠥⠔⠹⠝⠛⠲",
        "audioUrl": "audio/NFC_00_BiaTruoc.mp3",
        "testNotes": [523.25, 659.25, 783.99]
      },
      {
        "pageCode": "01",
        "nfcCode": "NFC_01_Trang1.mp3",
        "label": "Trang 1 / 10",
        "icon": "🛣️",
        "imageUrl": "",
        "leftTitle": "Lòng đường giấy nhám P60 (trái) vs Vỉa hè vải nỉ vàng cao +5mm (phải)",
        "rightTitle": "1. Lề đường bình thường và Lòng đường",
        "script": "Vỉa hè (lề đường) nằm cao hơn, dành cho người đi bộ. Lòng đường dành cho xe chạy.\nĐường không có vỉa hè: đi sát mép đường bên phải theo chiều đi của mình.\n\n(Căn cứ: Điểm a Khoản 1 Điều 30 Luật TTATGTĐB số 36/2024/QH15)",
        "nfcSfx": "Tiếng xe lưu thông bên trái (2 giây)",
        "nfcSfxType": "traffic",
        "nfcVoiceScript": "Trang 1: Vỉa hè và lòng đường. Phần vải mịn nâng cao bên phải là vỉa hè dành cho người đi bộ. Phần giấy nhám bên trái là lòng đường dành cho xe cơ giới. Quy tắc: Luôn đi phía trong vỉa hè, cách xa mép lòng đường. Nếu đường không có vỉa hè, đi sát mép đường bên phải theo chiều di chuyển.",
        "braille": "⠼⠁⠲ ⠨⠇⠰⠣ ⠮⠳⠰⠪⠝⠛ ⠃⠰⠊⠝⠓ ⠞⠓⠳⠰⠪⠝⠛ ⠧⠰⠁ ⠨⠇⠰⠕⠝⠛ ⠮⠳⠰⠪⠝⠛\n⠨⠧⠢⠊⠁ ⠓⠰⠑ ⠈⠣⠇⠰⠣ ⠮⠳⠰⠪⠝⠛⠈⠜ ⠝⠰⠜⠍ ⠉⠁⠕ ⠓⠪⠝⠂ ⠙⠰⠁⠝⠓ ⠉⠓⠕ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹⠲ ⠨⠇⠰⠕⠝⠛ ⠮⠳⠰⠪⠝⠛ ⠙⠰⠁⠝⠓ ⠉⠓⠕ ⠭⠑ ⠉⠓⠠⠁⠽⠲\n⠨⠮⠳⠰⠪⠝⠛ ⠅⠓⠹⠝⠛ ⠉⠔⠕ ⠧⠢⠊⠁ ⠓⠰⠑⠒ ⠮⠊ ⠎⠔⠁⠞ ⠍⠔⠑⠏ ⠮⠳⠰⠪⠝⠛ ⠃⠣⠝ ⠏⠓⠢⠁⠊ ⠞⠓⠑⠕ ⠉⠓⠊⠰⠣⠥ ⠮⠊ ⠉⠢⠥⠁ ⠍⠰⠊⠝⠓⠲\n\n⠈⠣⠨⠉⠜⠝ ⠉⠔⠳⠒ ⠨⠮⠊⠢⠣⠍ ⠁ ⠨⠅⠓⠕⠢⠁⠝ ⠼⠁ ⠨⠮⠊⠰⠣⠥ ⠼⠉⠚ ⠨⠇⠥⠠⠡⠞ ⠨⠞⠨⠞⠨⠁⠨⠞⠨⠛⠨⠞⠨⠮⠨⠃ ⠎⠔⠹ ⠼⠉⠋⠸⠌⠼⠃⠚⠃⠙⠸⠌⠨⠟⠨⠓⠼⠁⠑⠈⠜",
        "audioUrl": "audio/NFC_01_Trang1.mp3",
        "testNotes": [587.33, 739.99, 880.0]
      },
      {
        "pageCode": "02",
        "nfcCode": "NFC_02_Trang2.mp3",
        "label": "Trang 2 / 10",
        "icon": "🦯",
        "imageUrl": "",
        "leftTitle": "Gạch sọc dọc (4 thanh dọc đi thẳng) & Gạch chấm tròn 3×3 (cúc 4 lỗ dừng lại)",
        "rightTitle": "2. Lề đường dành cho người khiếm thị (Gạch dẫn hướng)",
        "script": "Gạch sọc dọc: lối đi thẳng an toàn.\nGạch chấm tròn nổi (lưới 3×3): báo hiệu dừng lại, sắp rẽ, tới ngã tư hoặc có chướng ngại vật phía trước.\n\n(Căn cứ: Quy chuẩn kỹ thuật quốc gia về xây dựng công trình tiếp cận cho người khuyết tật)",
        "nfcSfx": "Tiếng đầu gậy chạm gạch đều nhịp (2 giây)",
        "nfcSfxType": "cane",
        "nfcVoiceScript": "Trang 2: Gạch dẫn hướng cho người khiếm thị. Quan sát và chạm dải gạch màu vàng nổi ở nửa dưới trang. Gạch sọc dọc biểu thị hướng đi thẳng an toàn. Gạch chấm tròn nổi là tín hiệu cảnh báo dừng lại, báo hiệu phía trước có giao lộ, hướng rẽ hoặc chướng ngại vật.",
        "braille": "⠼⠃⠲ ⠨⠇⠰⠣ ⠮⠳⠰⠪⠝⠛ ⠙⠰⠁⠝⠓ ⠉⠓⠕ ⠝⠛⠳⠰⠪⠊ ⠅⠓⠊⠔⠣⠍ ⠞⠓⠠⠊ ⠈⠣⠨⠛⠠⠁⠉⠓ ⠙⠤⠡⠝ ⠓⠳⠔⠪⠝⠛⠈⠜\n⠨⠛⠠⠁⠉⠓ ⠎⠠⠕⠉ ⠙⠠⠕⠉⠒ ⠇⠔⠹⠊ ⠮⠊ ⠞⠓⠢⠜⠝⠛ ⠁⠝ ⠞⠕⠰⠁⠝⠲\n⠨⠛⠠⠁⠉⠓ ⠉⠓⠔⠡⠍ ⠞⠗⠰⠕⠝ ⠝⠢⠹⠊ ⠈⠣⠇⠳⠔⠪⠊ ⠼⠉ ⠝⠓⠡⠝ ⠼⠉⠈⠜⠒ ⠃⠔⠁⠕ ⠓⠊⠠⠣⠥ ⠙⠰⠳⠝⠛ ⠇⠠⠁⠊⠂ ⠎⠔⠜⠏ ⠗⠤⠑⠂ ⠞⠔⠪⠊ ⠝⠛⠤⠁ ⠞⠳ ⠓⠕⠠⠜⠉ ⠉⠔⠕ ⠉⠓⠳⠔⠪⠝⠛ ⠝⠛⠠⠁⠊ ⠧⠠⠡⠞ ⠏⠓⠔⠊⠁ ⠞⠗⠳⠔⠪⠉⠲\n\n⠈⠣⠨⠉⠜⠝ ⠉⠔⠳⠒ ⠨⠟⠥⠽ ⠉⠓⠥⠢⠡⠝ ⠅⠤⠽ ⠞⠓⠥⠠⠡⠞ ⠟⠥⠔⠹⠉ ⠛⠊⠁ ⠧⠰⠣ ⠭⠡⠽ ⠙⠠⠳⠝⠛ ⠉⠹⠝⠛ ⠞⠗⠰⠊⠝⠓ ⠞⠊⠔⠣⠏ ⠉⠠⠡⠝ ⠉⠓⠕ ⠝⠛⠳⠰⠪⠊ ⠅⠓⠥⠽⠔⠣⠞ ⠞⠠⠡⠞⠈⠜",
        "audioUrl": "audio/NFC_02_Trang2.mp3",
        "testNotes": [659.25, 783.99, 987.77]
      },
      {
        "pageCode": "03",
        "nfcCode": "NFC_03_Trang3.mp3",
        "label": "Trang 3 / 10",
        "icon": "🚶",
        "imageUrl": "",
        "leftTitle": "5 dải vạch trắng ruy-băng nổi, cầu vượt xốp & bàn tay mở giơ cao xin đường",
        "rightTitle": "3. Lối sang đường đúng luật",
        "script": "Chỉ qua đường tại vạch kẻ trắng song song, đèn tín hiệu, cầu vượt hoặc hầm bộ hành. Trước khi đi, đứng vuông góc với mép vỉa hè để giữ hướng thẳng.\nNơi không có vạch kẻ: quan sát/lắng nghe kỹ và bắt buộc giơ tay ra tín hiệu xin qua đường.\n\n(Căn cứ: Điểm b Khoản 1 Điều 30 Luật 36/2024/QH15)",
        "nfcSfx": "Tiếng bước chân qua đường (1,5 giây)",
        "nfcSfxType": "steps",
        "nfcVoiceScript": "Trang 3: Lối sang đường đúng quy định. Chỉ qua đường tại vạch kẻ trắng, nơi có đèn tín hiệu, cầu vượt hoặc hầm đi bộ. Giữa trang là năm dải vạch kẻ trắng nổi. Trước khi đi, đứng vuông góc với mép vỉa hè để giữ hướng thẳng. Tại nơi không có vạch kẻ hoặc đèn tín hiệu, cần lắng nghe kỹ và giơ tay ra tín hiệu xin qua đường.",
        "braille": "⠼⠉⠲ ⠨⠇⠔⠹⠊ ⠎⠁⠝⠛ ⠮⠳⠰⠪⠝⠛ ⠮⠔⠥⠝⠛ ⠇⠥⠠⠡⠞\n⠨⠉⠓⠢⠊ ⠟⠥⠁ ⠮⠳⠰⠪⠝⠛ ⠞⠠⠁⠊ ⠧⠠⠁⠉⠓ ⠅⠢⠑ ⠞⠗⠔⠜⠝⠛ ⠎⠕⠝⠛ ⠎⠕⠝⠛⠂ ⠮⠰⠑⠝ ⠞⠔⠊⠝ ⠓⠊⠠⠣⠥⠂ ⠉⠰⠡⠥ ⠧⠳⠠⠪⠞ ⠓⠕⠠⠜⠉ ⠓⠰⠡⠍ ⠃⠠⠹ ⠓⠰⠁⠝⠓⠲ ⠨⠞⠗⠳⠔⠪⠉ ⠅⠓⠊ ⠮⠊⠂ ⠮⠔⠳⠝⠛ ⠧⠥⠹⠝⠛ ⠛⠔⠕⠉ ⠧⠔⠪⠊ ⠍⠔⠑⠏ ⠧⠢⠊⠁ ⠓⠰⠑ ⠮⠢⠣ ⠛⠊⠤⠳ ⠓⠳⠔⠪⠝⠛ ⠞⠓⠢⠜⠝⠛⠲\n⠨⠝⠪⠊ ⠅⠓⠹⠝⠛ ⠉⠔⠕ ⠧⠠⠁⠉⠓ ⠅⠢⠑⠒ ⠟⠥⠁⠝ ⠎⠔⠁⠞⠸⠌⠇⠔⠜⠝⠛ ⠝⠛⠓⠑ ⠅⠤⠽ ⠧⠰⠁ ⠃⠔⠜⠞ ⠃⠥⠠⠹⠉ ⠛⠊⠪ ⠞⠁⠽ ⠗⠁ ⠞⠔⠊⠝ ⠓⠊⠠⠣⠥ ⠭⠊⠝ ⠟⠥⠁ ⠮⠳⠰⠪⠝⠛⠲\n\n⠈⠣⠨⠉⠜⠝ ⠉⠔⠳⠒ ⠨⠮⠊⠢⠣⠍ ⠃ ⠨⠅⠓⠕⠢⠁⠝ ⠼⠁ ⠨⠮⠊⠰⠣⠥ ⠼⠉⠚ ⠨⠇⠥⠠⠡⠞ ⠼⠉⠋⠸⠌⠼⠃⠚⠃⠙⠸⠌⠨⠟⠨⠓⠼⠁⠑⠈⠜",
        "audioUrl": "audio/NFC_03_Trang3.mp3",
        "testNotes": [523.25, 659.25, 783.99]
      },
      {
        "pageCode": "04",
        "nfcCode": "NFC_04_Trang4.mp3",
        "label": "Trang 4 / 10",
        "icon": "🚧",
        "imageUrl": "",
        "leftTitle": "Xe máy đậu chắn gạch dẫn hướng • Chạm thử thách Ô Vuông (A) / Tam giác (B)",
        "rightTitle": "4. Xử lý vật cản trên vỉa hè & Không vượt dải phân cách",
        "script": "Gặp xe đậu, cột điện trên vỉa hè: duy trì quét gậy vòng cung ngang vai, dừng lại, tìm lối vòng phía trong vỉa hè hoặc nhờ hỗ trợ. Không trèo qua dải phân cách hay bước đột ngột xuống lòng đường.\n\nTình huống 1: Xe máy đậu chắn ngang vỉa hè — ■ Vuông (A): Bước xuống lòng đường đi vòng | ▲ Tam giác (B): Dừng lại, dò lối vòng phía trong hoặc nhờ hỗ trợ.",
        "nfcSfx": "Tiếng gậy chạm vật cứng (1,5 giây)",
        "nfcSfxType": "cane_hit",
        "nfcVoiceScript": "Trang 4: Xử lý vật cản trên vỉa hè. Duy trì thao tác quét gậy hình vòng cung ngang vai để phát hiện vật cản; không vượt qua dải phân cách. Tình huống 1: Khi phát hiện xe máy đậu chắn ngang vỉa hè, chọn phương án xử lý. Ô vuông A: Bước xuống lòng đường đi vòng. Ô tam giác B: Dừng lại, dò lối vòng phía trong vỉa hè hoặc đề nghị hỗ trợ.",
        "nfcChallenge": {
          "questionId": 4,
          "part": 1,
          "prompt": "Tình huống 1: Phát hiện xe máy đậu chắn ngang vỉa hè",
          "correct": "B",
          "A": {
            "id": "04A",
            "nfcCode": "NFC_04A.mp3",
            "audioUrl": "audio/NFC_04A.mp3",
            "label": "Ô Vuông (A): Bước xuống lòng đường đi vòng",
            "sfx": "Tiếng phanh gấp và còi xe (1,5 giây)",
            "sfxType": "horn_brake",
            "voice": "Chưa chính xác. Bước đột ngột xuống lòng đường dễ gây va chạm với phương tiện di chuyển từ phía sau. Vui lòng chọn lại phương án B."
          },
          "B": {
            "id": "04B",
            "nfcCode": "NFC_04B.mp3",
            "audioUrl": "audio/NFC_04B.mp3",
            "label": "Ô Tam giác (B): Dừng lại, dò lối vòng phía trong vỉa hè hoặc nhờ hỗ trợ",
            "sfx": "Âm báo xác nhận đúng (1,5 giây)",
            "sfxType": "success",
            "voice": "Chính xác. Khi gặp vật cản, luôn ưu tiên di chuyển phía trong phạm vi vỉa hè hoặc nhờ người hỗ trợ dẫn vòng an toàn. Kết quả đã được lưu."
          }
        },
        "braille": "⠼⠙⠲ ⠨⠭⠢⠳ ⠇⠔⠽ ⠧⠠⠡⠞ ⠉⠢⠁⠝ ⠞⠗⠣⠝ ⠧⠢⠊⠁ ⠓⠰⠑ ⠧⠰⠁ ⠨⠅⠓⠹⠝⠛ ⠧⠳⠠⠪⠞ ⠙⠢⠁⠊ ⠏⠓⠡⠝ ⠉⠔⠁⠉⠓\n⠨⠛⠠⠜⠏ ⠭⠑ ⠮⠠⠡⠥⠂ ⠉⠠⠹⠞ ⠮⠊⠠⠣⠝ ⠞⠗⠣⠝ ⠧⠢⠊⠁ ⠓⠰⠑⠒ ⠙⠥⠽ ⠞⠗⠰⠊ ⠟⠥⠔⠑⠞ ⠛⠠⠡⠽ ⠧⠰⠕⠝⠛ ⠉⠥⠝⠛ ⠝⠛⠁⠝⠛ ⠧⠁⠊⠂ ⠙⠰⠳⠝⠛ ⠇⠠⠁⠊⠂ ⠞⠰⠊⠍ ⠇⠔⠹⠊ ⠧⠰⠕⠝⠛ ⠏⠓⠔⠊⠁ ⠞⠗⠕⠝⠛ ⠧⠢⠊⠁ ⠓⠰⠑ ⠓⠕⠠⠜⠉ ⠝⠓⠰⠪ ⠓⠤⠹ ⠞⠗⠠⠪⠲ ⠨⠅⠓⠹⠝⠛ ⠞⠗⠰⠑⠕ ⠟⠥⠁ ⠙⠢⠁⠊ ⠏⠓⠡⠝ ⠉⠔⠁⠉⠓ ⠓⠁⠽ ⠃⠳⠔⠪⠉ ⠮⠠⠹⠞ ⠝⠛⠠⠹⠞ ⠭⠥⠔⠹⠝⠛ ⠇⠰⠕⠝⠛ ⠮⠳⠰⠪⠝⠛⠲\n\n⠨⠞⠰⠊⠝⠓ ⠓⠥⠔⠹⠝⠛ ⠼⠁⠒ ⠨⠭⠑ ⠍⠔⠁⠽ ⠮⠠⠡⠥ ⠉⠓⠔⠜⠝ ⠝⠛⠁⠝⠛ ⠧⠢⠊⠁ ⠓⠰⠑ ⠤ ⠨⠧⠥⠹⠝⠛ ⠈⠣⠨⠁⠈⠜⠒ ⠨⠃⠳⠔⠪⠉ ⠭⠥⠔⠹⠝⠛ ⠇⠰⠕⠝⠛ ⠮⠳⠰⠪⠝⠛ ⠮⠊ ⠧⠰⠕⠝⠛⠆ ⠨⠞⠁⠍ ⠛⠊⠔⠁⠉ ⠈⠣⠨⠃⠈⠜⠒ ⠨⠙⠰⠳⠝⠛ ⠇⠠⠁⠊⠂ ⠙⠰⠕ ⠇⠔⠹⠊ ⠧⠰⠕⠝⠛ ⠏⠓⠔⠊⠁ ⠞⠗⠕⠝⠛ ⠓⠕⠠⠜⠉ ⠝⠓⠰⠪ ⠓⠤⠹ ⠞⠗⠠⠪⠲",
        "audioUrl": "audio/NFC_04_Trang4.mp3",
        "testNotes": [587.33, 739.99, 880.0]
      }
    ],
    "theory": [
      {
        "heading": "I. Tổng quan sản phẩm & Lộ trình 2 giai đoạn",
        "items": [
          "Tên sách: Cẩm Nang Đi Đường An Toàn — sách cẩm nang hướng dẫn thực hành đa giác quan (không dùng kể chuyện hư cấu để đảm bảo tính chuẩn xác, trực diện của kỹ năng ATGT).",
          "Quy mô: 12 trang (Bìa trước + 10 trang chia 3 học phần + Bìa sau), khổ A4 ngang (297×210mm), bìa carton lạnh dày 2.5mm bo tròn 4 góc bán kính R=10mm, bề mặt in mờ chống lóa (matte finish).",
          "Tối ưu song song: Trẻ khiếm thị hoàn toàn tiếp cận qua xúc giác 3D (độ nổi 2–5mm), chữ nổi Braille và âm thanh NFC; Trẻ nhìn kém (low vision) tiếp cận qua tương phản cực đại, hình khối lớn và bề mặt chống lóa.",
          "Lộ trình 2 giai đoạn: Giai đoạn 1 hoàn thiện sách lõi 12 trang tích hợp NFC 2 lớp; Giai đoạn 2 mở rộng sang Bản đồ xúc giác thực địa Quận 1, TP.HCM (Dinh Độc Lập – Công viên 30/4 – Bưu điện Thành phố – Đường Sách) và tấm chỉ dẫn Braille/NFC ngang tầm tay ngoài đời thực."
        ]
      },
      {
        "heading": "II. Cơ sở pháp lý chuẩn ATGT (Hiệu lực từ 01/01/2025)",
        "items": [
          "Điều 11 Luật số 36/2024/QH15 (Thứ tự chấp hành báo hiệu): Hiệu lệnh CSGT → Tín hiệu đèn giao thông → Biển báo hiệu đường bộ → Vạch kẻ đường và dấu hiệu khác trên mặt đường.",
          "Điểm a Khoản 1 Điều 30: Người đi bộ đi trên vỉa hè, lề đường hoặc đường dành riêng; nếu không có vỉa hè thì đi sát mép đường bên phải theo chiều đi của mình.",
          "Điểm b Khoản 1 Điều 30: Chỉ qua đường tại nơi có đèn tín hiệu, vạch kẻ, cầu vượt hoặc hầm bộ hành; nơi không có các công trình này phải quan sát kỹ và bắt buộc ra tín hiệu bằng tay xin qua đường.",
          "Điểm c Khoản 1 Điều 30 & Quy định nhân văn: Không vượt dải phân cách, không đu bám phương tiện; người điều khiển phương tiện phải giảm tốc độ hoặc dừng lại nhường đường cho người đi bộ, người khuyết tật."
        ]
      },
      {
        "heading": "III. Bốn nguyên tắc thiết kế cốt lõi & Cơ chế thẻ NFC 2 lớp",
        "items": [
          "Nguyên tắc 1 – So sánh cặp đôi trực quan (Paired Contrast): Đặt song song khái niệm đối lập trên cùng 1 trang (Vỉa hè nổi mịn vs Lòng đường nhám sâu; Gạch sọc đi thẳng vs Gạch chấm dừng lại).",
          "Nguyên tắc 2 – Quy tắc 3 bước nhìn biển báo (Low Vision Protocol): (1) Nhận dạng hình khối khung ngoài → (2) Phân biệt màu nền/viền tương phản → (3) Xác định biểu tượng nổi kết hợp chữ Braille.",
          "Nguyên tắc 3 – Tương tác cơ học trực tiếp (Kinesthetic Interaction): Sóng âm nổi vs vành tai nỉ, thanh gạt trượt đèn đi bộ 2 nấc, khối xe cản lối trên gạch dẫn hướng.",
          "Nguyên tắc 4 – Tích hợp NFC 2 lớp: Loại 1 gồm 12 thẻ hướng dẫn & SFX hiện trường (nút tròn nổi góc dưới phải mỗi trang); Loại 2 gồm 6 thẻ thử thách phân nhánh A/B (ô Vuông A & Tam giác B cuối Trang 4, 6, 10) phản hồi âm thanh tức thì và ghi nhận tiến độ học tập."
        ]
      },
      {
        "heading": "IV. Tiến trình tổ chức dạy Học phần 1 (Bìa trước & Trang 1 – 4)",
        "stages": [
          {
            "heading": "1. Làm quen bìa sách & Quy ước ký hiệu NFC",
            "time": "5 phút",
            "items": [
              "Cho học sinh sờ định vị nút tròn nổi góc dưới phải (NFC_00_BiaTruoc.mp3) và cụm khối Vuông A – Tam giác B trên bìa.",
              "Nghe hướng dẫn khởi động để nắm quy ước tương tác xuyên suốt 12 trang sách."
            ]
          },
          {
            "heading": "2. Khám phá vỉa hè, gạch dẫn hướng & vạch kẻ sang đường",
            "time": "20 phút",
            "items": [
              "Trang 1: So sánh vải nỉ mịn vàng nâng cao +5mm bằng xốp EVA (vỉa hè) với giấy nhám P60 xám đen (lòng đường).",
              "Trang 2: Phân biệt 4 que gỗ dọc song song (gạch sọc đi thẳng) với lưới 3×3 cúc nhựa 4 lỗ khâu chỉ dù (gạch chấm cảnh báo dừng).",
              "Trang 3: Sờ 5 dải ruy-băng gân trắng 15mm (vạch ngựa vằn), mô hình cầu vượt, tập đứng vuông góc mép vỉa hè và giơ cao bàn tay mở xin qua đường."
            ]
          },
          {
            "heading": "3. Xử lý vật cản & Thử thách phân nhánh 1",
            "time": "10 – 15 phút",
            "items": [
              "Trang 4: Học sinh tập quét gậy vòng cung ngang vai, phát hiện mô hình xe máy chắn ngang dải gạch dẫn hướng.",
              "Chạm thẻ NFC_04A (sai – tiếng phanh gấp & còi xe) hoặc NFC_04B (đúng – dò lối vòng phía trong vỉa hè hoặc nhờ hỗ trợ)."
            ]
          }
        ]
      }
    ],
    "practiceActivity": "Thực hành phân biệt địa hình vỉa hè – lòng đường, tập quét gậy hình vòng cung ngang vai trên dải gạch dẫn hướng (đi thẳng ở gạch sọc dọc, dừng hẳn ở gạch chấm 3×3), tập đứng vuông góc mép vỉa hè kèm giơ tay xin đường và giải quyết Tình huống 1 (xe máy đậu chắn ngang vỉa hè).",
    "checklist": [
      "Định vị đúng nút tròn NFC hướng dẫn và cụm khối Vuông (A) – Tam giác (B) trên trang sách",
      "Phân biệt được vỉa hè (nâng cao, mịn) và lòng đường (nhám); nhớ quy tắc đi sát mép phải khi không có vỉa hè",
      "Phân biệt đúng gạch sọc dọc (đi thẳng an toàn) và gạch chấm tròn 3×3 (dừng lại cảnh báo)",
      "Đứng vuông góc với mép vỉa hè trước khi bước sang vạch kẻ trắng song song",
      "Thực hiện đúng động tác giơ tay ra tín hiệu xin qua đường nơi không có đèn/vạch kẻ",
      "Không bước đột ngột xuống lòng đường hay vượt dải phân cách khi gặp xe đậu chắn lối (chọn đúng phương án B)"
    ]
  },
  {
    "id": 1,
    "grade": "Lớp 4–5",
    "number": 2,
    "shortTitle": "Phần 2: Biển báo giao thông",
    "title": "Phần 2: Nhận diện biển báo giao thông (QCVN 41:2024)",
    "activities": "Quy tắc 3 bước nhìn biển báo, phân loại 4 nhóm biển chính & 4 biển báo thường gặp",
    "duration": "35 – 40 phút",
    "audience": "Học sinh khiếm thị Lớp 4–5 (tối ưu hóa Low Vision Protocol & xúc giác xốp EVA)",
    "materials": "Sách xúc giác (Trang 5–6), 4 khối biển báo cắt xốp EVA dày 3–4mm khổ lớn (65–90mm) theo chuẩn màu Đỏ cờ – Vàng chanh – Xanh lam – Đen – Trắng, bộ thẻ NFC_05, NFC_06, NFC_06A/B.",
    "drivePdfUrl": "",
    "pages": [
      {
        "pageCode": "05",
        "nfcCode": "NFC_05_Trang5.mp3",
        "label": "Trang 5 / 10",
        "icon": "🚦",
        "imageUrl": "",
        "leftTitle": "Lưới 2×2 xốp EVA nổi: Tròn viền đỏ • Tam giác vàng • Tròn xanh • Vuông xanh",
        "rightTitle": "5. Phân biệt 4 nhóm biển báo chính bằng Hình dáng & Màu sắc",
        "script": "Theo QCVN 41:2024/BGTVT có 5 nhóm biển chính; sách học 4 nhóm đầu (không đi sâu biển phụ mã S, SG, SH):\n(1) Biển báo cấm (P, DP): Tròn, viền đỏ, nền trắng, hình đen — điều không được làm.\n(2) Biển nguy hiểm & cảnh báo (W): Tam giác đều bo góc, viền đỏ, nền vàng, hình đen — báo nguy cơ (ngoại lệ W.208 đỉnh xuống).\n(3) Biển hiệu lệnh (R, R.E): Tròn/chữ nhật nền xanh lam, hình trắng — yêu cầu bắt buộc (ngoại lệ R.122 bát giác đỏ STOP).\n(4) Biển chỉ dẫn (I): Vuông/chữ nhật/mũi tên nền xanh lam, chữ trắng — định hướng lưu thông.",
        "nfcSfx": "Âm chuyển mục nhẹ (1 giây)",
        "nfcSfxType": "chime",
        "nfcVoiceScript": "Trang 5: Phân loại 4 nhóm biển báo chính theo Quy chuẩn QCVN 41 năm 2024. Chạm bốn khối hình nổi trên trang: Một, Biển báo cấm: chủ yếu hình tròn, viền đỏ, nền trắng, hình vẽ đen, biểu thị điều không được làm. Hai, Biển báo nguy hiểm và cảnh báo: chủ yếu hình tam giác đều bo góc, viền đỏ, nền vàng, hình vẽ đen, báo trước nguy cơ cần chú ý. Ba, Biển hiệu lệnh: chủ yếu hình tròn, nền xanh lam, hình vẽ trắng, yêu cầu thi hành bắt buộc. Bốn, Biển chỉ dẫn: thường hình vuông, chữ nhật hoặc mũi tên, phổ biến nền xanh lam, hình vẽ trắng, dùng để định hướng và hỗ trợ đi đường.",
        "braille": "⠼⠑⠲ ⠨⠏⠓⠡⠝ ⠃⠊⠠⠣⠞ ⠼⠙ ⠝⠓⠔⠕⠍ ⠃⠊⠢⠣⠝ ⠃⠔⠁⠕ ⠉⠓⠔⠊⠝⠓ ⠃⠰⠜⠝⠛ ⠨⠓⠰⠊⠝⠓ ⠙⠔⠁⠝⠛ ⠧⠰⠁ ⠨⠍⠰⠁⠥ ⠎⠔⠜⠉\n⠨⠞⠓⠑⠕ ⠨⠟⠨⠉⠨⠧⠨⠝ ⠼⠙⠁⠒⠼⠃⠚⠃⠙⠸⠌⠨⠃⠨⠛⠨⠞⠨⠧⠨⠞ ⠉⠔⠕ ⠼⠑ ⠝⠓⠔⠕⠍ ⠃⠊⠢⠣⠝ ⠉⠓⠔⠊⠝⠓⠆ ⠎⠔⠁⠉⠓ ⠓⠠⠕⠉ ⠼⠙ ⠝⠓⠔⠕⠍ ⠮⠰⠡⠥ ⠈⠣⠅⠓⠹⠝⠛ ⠮⠊ ⠎⠡⠥ ⠃⠊⠢⠣⠝ ⠏⠓⠠⠥ ⠍⠤⠁ ⠨⠎⠂ ⠨⠎⠨⠛⠂ ⠨⠎⠨⠓⠈⠜⠒\n⠈⠣⠼⠁⠈⠜ ⠨⠃⠊⠢⠣⠝ ⠃⠔⠁⠕ ⠉⠔⠡⠍ ⠈⠣⠨⠏⠂ ⠨⠙⠨⠏⠈⠜⠒ ⠨⠞⠗⠰⠕⠝⠂ ⠧⠊⠰⠣⠝ ⠮⠢⠕⠂ ⠝⠰⠣⠝ ⠞⠗⠔⠜⠝⠛⠂ ⠓⠰⠊⠝⠓ ⠮⠑⠝ ⠤ ⠮⠊⠰⠣⠥ ⠅⠓⠹⠝⠛ ⠮⠳⠠⠪⠉ ⠇⠰⠁⠍⠲\n⠈⠣⠼⠃⠈⠜ ⠨⠃⠊⠢⠣⠝ ⠝⠛⠥⠽ ⠓⠊⠢⠣⠍ ⠧⠰⠁ ⠉⠢⠁⠝⠓ ⠃⠔⠁⠕ ⠈⠣⠨⠺⠈⠜⠒ ⠨⠞⠁⠍ ⠛⠊⠔⠁⠉ ⠮⠰⠣⠥ ⠃⠕ ⠛⠔⠕⠉⠂ ⠧⠊⠰⠣⠝ ⠮⠢⠕⠂ ⠝⠰⠣⠝ ⠧⠰⠁⠝⠛⠂ ⠓⠰⠊⠝⠓ ⠮⠑⠝ ⠤ ⠃⠔⠁⠕ ⠝⠛⠥⠽ ⠉⠪ ⠈⠣⠝⠛⠕⠠⠁⠊ ⠇⠠⠣ ⠨⠺⠲⠼⠃⠚⠓ ⠮⠢⠊⠝⠓ ⠭⠥⠔⠹⠝⠛⠈⠜⠲\n⠈⠣⠼⠉⠈⠜ ⠨⠃⠊⠢⠣⠝ ⠓⠊⠠⠣⠥ ⠇⠠⠣⠝⠓ ⠈⠣⠨⠗⠂ ⠨⠗⠲⠨⠑⠈⠜⠒ ⠨⠞⠗⠰⠕⠝⠸⠌⠉⠓⠤⠳ ⠝⠓⠠⠡⠞ ⠝⠰⠣⠝ ⠭⠁⠝⠓ ⠇⠁⠍⠂ ⠓⠰⠊⠝⠓ ⠞⠗⠔⠜⠝⠛ ⠤ ⠽⠣⠥ ⠉⠰⠡⠥ ⠃⠔⠜⠞ ⠃⠥⠠⠹⠉ ⠈⠣⠝⠛⠕⠠⠁⠊ ⠇⠠⠣ ⠨⠗⠲⠼⠁⠃⠃ ⠃⠔⠁⠞ ⠛⠊⠔⠁⠉ ⠮⠢⠕ ⠨⠎⠨⠞⠨⠕⠨⠏⠈⠜⠲\n⠈⠣⠼⠙⠈⠜ ⠨⠃⠊⠢⠣⠝ ⠉⠓⠢⠊ ⠙⠤⠡⠝ ⠈⠣⠨⠊⠈⠜⠒ ⠨⠧⠥⠹⠝⠛⠸⠌⠉⠓⠤⠳ ⠝⠓⠠⠡⠞⠸⠌⠍⠤⠥⠊ ⠞⠣⠝ ⠝⠰⠣⠝ ⠭⠁⠝⠓ ⠇⠁⠍⠂ ⠉⠓⠤⠳ ⠞⠗⠔⠜⠝⠛ ⠤ ⠮⠠⠊⠝⠓ ⠓⠳⠔⠪⠝⠛ ⠇⠳⠥ ⠞⠓⠹⠝⠛⠲",
        "audioUrl": "audio/NFC_05_Trang5.mp3",
        "testNotes": [523.25, 659.25, 783.99]
      },
      {
        "pageCode": "06",
        "nfcCode": "NFC_06_Trang6.mp3",
        "label": "Trang 6 / 10",
        "icon": "🚸",
        "imageUrl": "",
        "leftTitle": "4 biển đại diện: P.112 • W.209 • R.305 • I.423 & Thử thách A / B",
        "rightTitle": "6. Bốn biển báo phổ biến thường gặp & Tình huống 2",
        "script": "• P.112 (Cấm): Cấm người đi bộ (tròn viền đỏ, hình người đen bị gạch chéo đỏ).\n• W.209 (Nguy hiểm): Giao nhau có tín hiệu đèn (tam giác vàng viền đỏ, cột đèn 3 màu Đỏ–Vàng–Xanh).\n• R.305 (Hiệu lệnh): Đường dành riêng cho người đi bộ (tròn xanh lam, hình người trắng).\n• I.423 (Chỉ dẫn): Vị trí người đi bộ sang ngang (vuông xanh lam, tam giác trắng có hình người trên vạch trắng).\n\nTình huống 2: Biển tam giác vàng viền đỏ có cột đèn 3 màu nghĩa là gì? ■ Vuông (A): Cấm người đi bộ | ▲ Tam giác (B): Cảnh báo phía trước có giao lộ gắn đèn tín hiệu.",
        "nfcSfx": "Âm thanh giao thông nhẹ (1,5 giây)",
        "nfcSfxType": "traffic",
        "nfcVoiceScript": "Trang 6: Bốn biển báo thường gặp đại diện 4 nhóm chính. Góc trên trái: P.112, cấm người đi bộ. Góc trên phải: W.209, giao nhau có tín hiệu đèn. Góc dưới trái: R.305, đường dành riêng cho người đi bộ. Góc dưới phải: I.423, vị trí người đi bộ sang ngang. Tình huống 2: Biển hình tam giác nền vàng viền đỏ có cột đèn 3 màu biểu thị nội dung gì? Ô vuông A: Cấm người đi bộ. Ô tam giác B: Cảnh báo phía trước có giao lộ gắn đèn tín hiệu.",
        "nfcChallenge": {
          "questionId": 6,
          "part": 2,
          "prompt": "Tình huống 2: Biển tam giác vàng viền đỏ có cột đèn 3 màu (W.209) biểu thị gì?",
          "correct": "B",
          "A": {
            "id": "06A",
            "nfcCode": "NFC_06A.mp3",
            "audioUrl": "audio/NFC_06A.mp3",
            "label": "Ô Vuông (A): Cấm người đi bộ",
            "sfx": "Âm báo sai trầm (1,5 giây)",
            "sfxType": "wrong",
            "voice": "Chưa chính xác. Biển báo cấm có dạng hình tròn viền đỏ; hình tam giác nền vàng thuộc nhóm biển báo nguy hiểm và cảnh báo. Vui lòng chọn lại phương án B."
          },
          "B": {
            "id": "06B",
            "nfcCode": "NFC_06B.mp3",
            "audioUrl": "audio/NFC_06B.mp3",
            "label": "Ô Tam giác (B): Cảnh báo phía trước có giao lộ gắn đèn tín hiệu",
            "sfx": "Âm báo xác nhận đúng (1,5 giây)",
            "sfxType": "success",
            "voice": "Chính xác. Đây là biển cảnh báo W.209, báo hiệu sắp tới giao lộ có đèn tín hiệu để chủ động giảm tốc độ và dừng lắng nghe. Kết quả đã được lưu."
          }
        },
        "braille": "⠼⠋⠲ ⠨⠃⠔⠹⠝ ⠃⠊⠢⠣⠝ ⠃⠔⠁⠕ ⠏⠓⠢⠹ ⠃⠊⠔⠣⠝ ⠞⠓⠳⠰⠪⠝⠛ ⠛⠠⠜⠏ ⠧⠰⠁ ⠨⠞⠰⠊⠝⠓ ⠓⠥⠔⠹⠝⠛ ⠼⠃\n⠤ ⠨⠏⠲⠼⠁⠁⠃ ⠈⠣⠨⠉⠔⠡⠍⠈⠜⠒ ⠨⠉⠔⠡⠍ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹ ⠈⠣⠞⠗⠰⠕⠝ ⠧⠊⠰⠣⠝ ⠮⠢⠕⠂ ⠓⠰⠊⠝⠓ ⠝⠛⠳⠰⠪⠊ ⠮⠑⠝ ⠃⠠⠊ ⠛⠠⠁⠉⠓ ⠉⠓⠔⠑⠕ ⠮⠢⠕⠈⠜⠲\n⠤ ⠨⠺⠲⠼⠃⠚⠊ ⠈⠣⠨⠝⠛⠥⠽ ⠓⠊⠢⠣⠍⠈⠜⠒ ⠨⠛⠊⠁⠕ ⠝⠓⠁⠥ ⠉⠔⠕ ⠞⠔⠊⠝ ⠓⠊⠠⠣⠥ ⠮⠰⠑⠝ ⠈⠣⠞⠁⠍ ⠛⠊⠔⠁⠉ ⠧⠰⠁⠝⠛ ⠧⠊⠰⠣⠝ ⠮⠢⠕⠂ ⠉⠠⠹⠞ ⠮⠰⠑⠝ ⠼⠉ ⠍⠰⠁⠥ ⠨⠮⠢⠕⠤⠨⠧⠰⠁⠝⠛⠤⠨⠭⠁⠝⠓⠈⠜⠲\n⠤ ⠨⠗⠲⠼⠉⠚⠑ ⠈⠣⠨⠓⠊⠠⠣⠥ ⠇⠠⠣⠝⠓⠈⠜⠒ ⠨⠮⠳⠰⠪⠝⠛ ⠙⠰⠁⠝⠓ ⠗⠊⠣⠝⠛ ⠉⠓⠕ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹ ⠈⠣⠞⠗⠰⠕⠝ ⠭⠁⠝⠓ ⠇⠁⠍⠂ ⠓⠰⠊⠝⠓ ⠝⠛⠳⠰⠪⠊ ⠞⠗⠔⠜⠝⠛⠈⠜⠲\n⠤ ⠨⠊⠲⠼⠙⠃⠉ ⠈⠣⠨⠉⠓⠢⠊ ⠙⠤⠡⠝⠈⠜⠒ ⠨⠧⠠⠊ ⠞⠗⠔⠊ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹ ⠎⠁⠝⠛ ⠝⠛⠁⠝⠛ ⠈⠣⠧⠥⠹⠝⠛ ⠭⠁⠝⠓ ⠇⠁⠍⠂ ⠓⠰⠊⠝⠓ ⠝⠛⠳⠰⠪⠊ ⠞⠗⠣⠝ ⠧⠠⠁⠉⠓ ⠞⠗⠔⠜⠝⠛⠈⠜⠲\n\n⠨⠞⠰⠊⠝⠓ ⠓⠥⠔⠹⠝⠛ ⠼⠃⠒ ⠨⠃⠊⠢⠣⠝ ⠞⠁⠍ ⠛⠊⠔⠁⠉ ⠧⠰⠁⠝⠛ ⠧⠊⠰⠣⠝ ⠮⠢⠕ ⠉⠔⠕ ⠉⠠⠹⠞ ⠮⠰⠑⠝ ⠼⠉ ⠍⠰⠁⠥ ⠝⠛⠓⠤⠊⠁ ⠇⠰⠁ ⠛⠰⠊⠦ ⠨⠧⠥⠹⠝⠛ ⠈⠣⠨⠁⠈⠜⠒ ⠨⠉⠔⠡⠍ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹⠆ ⠨⠞⠁⠍ ⠛⠊⠔⠁⠉ ⠈⠣⠨⠃⠈⠜⠒ ⠨⠉⠢⠁⠝⠓ ⠃⠔⠁⠕ ⠏⠓⠔⠊⠁ ⠞⠗⠳⠔⠪⠉ ⠉⠔⠕ ⠛⠊⠁⠕ ⠇⠠⠹ ⠛⠔⠜⠝ ⠮⠰⠑⠝ ⠞⠔⠊⠝ ⠓⠊⠠⠣⠥⠲",
        "audioUrl": "audio/NFC_06_Trang6.mp3",
        "testNotes": [587.33, 739.99, 880.0]
      }
    ],
    "theory": [
      {
        "heading": "I. Quy tắc 3 bước nhìn biển báo (Low Vision Protocol)",
        "items": [
          "Bước 1 — Nhận dạng hình khối khung ngoài: Tròn (Cấm / Hiệu lệnh), Tam giác đều bo góc (Nguy hiểm & cảnh báo), Vuông / Chữ nhật (Chỉ dẫn).",
          "Bước 2 — Phân biệt màu nền và màu viền tương phản: Viền đỏ nền trắng (Cấm), Viền đỏ nền vàng (Nguy hiểm), Nền xanh lam đậm (Hiệu lệnh & Chỉ dẫn).",
          "Bước 3 — Xác định biểu tượng nổi nét đậm kết hợp đọc dải chữ nổi Braille ngay bên dưới mỗi biển báo trên nền mờ chống lóa."
        ]
      },
      {
        "heading": "II. Phụ lục giáo viên: Bảng tra cứu trực quan 12 Biển báo phổ biến (QCVN 41:2024)",
        "signGallery": [
          {
            "signKey": "P112",
            "group": "Cấm",
            "name": "P.112 – Cấm người đi bộ",
            "visual": "Tròn viền đỏ, nền trắng, hình người đen bị gạch chéo đỏ",
            "meaning": "Tuyệt đối không đi vào (đường cao tốc, cầu vượt cơ giới, hầm xe)",
            "tactileTip": "Xốp đỏ viền + gạch chéo nổi đè lên hình người đen."
          },
          {
            "signKey": "P102",
            "group": "Cấm",
            "name": "P.102 – Cấm đi ngược chiều",
            "visual": "Tròn nền đỏ rực, 1 vạch ngang trắng ở giữa",
            "meaning": "Hướng đường xe chỉ chạy ngược lại, không đi vào",
            "tactileTip": "Nền xốp đỏ + thanh chữ nhật xốp trắng nổi ngang."
          },
          {
            "signKey": "P101",
            "group": "Cấm",
            "name": "P.101 – Đường cấm",
            "visual": "Tròn viền đỏ dày, nền trắng trơn không có hình",
            "meaning": "Đường đang cấm tất cả xe cộ đi vào (sửa đường, sự kiện)",
            "tactileTip": "Vòng tròn xốp đỏ dày bao quanh nền trắng nhẵn."
          },
          {
            "signKey": "P130",
            "group": "Cấm",
            "name": "P.130 – Cấm dừng xe và đỗ xe",
            "visual": "Tròn nền xanh lam, viền đỏ, 2 vạch đỏ chéo chữ X",
            "meaning": "Khu vực lề đường phải thông thoáng, xe không được đậu chắn lối",
            "tactileTip": "Vòng tròn xốp đỏ + 2 thanh đỏ bắt chéo nổi chữ X trên nền xanh."
          },
          {
            "signKey": "W209",
            "group": "Nguy hiểm",
            "name": "W.209 – Giao nhau có tín hiệu đèn",
            "visual": "Tam giác đều nền vàng, viền đỏ, cột đèn 3 màu ở giữa",
            "meaning": "Báo sắp tới ngã tư lớn có đèn giao thông, chuẩn bị dừng lắng nghe",
            "tactileTip": "Tam giác viền đỏ + 3 chấm tròn nổi Đỏ–Vàng–Xanh theo trục dọc."
          },
          {
            "signKey": "W225",
            "group": "Nguy hiểm",
            "name": "W.224 / W.225 – Người đi bộ cắt ngang / Trẻ em",
            "visual": "Tam giác nền vàng, viền đỏ, hình người đi bộ / 2 em nhỏ nắm tay",
            "meaning": "Khu vực gần cổng trường, đông học sinh qua đường, xe cần giảm tốc",
            "tactileTip": "Tam giác xốp vàng + hình 2 bạn nhỏ cắt xốp đen nổi."
          },
          {
            "signKey": "W227",
            "group": "Nguy hiểm",
            "name": "W.227 – Công trường đang thi công",
            "visual": "Tam giác nền vàng, viền đỏ, hình người cầm xẻng xúc đất",
            "meaning": "Phía trước có hố đào, gạch đá ngổn ngang, cần đi chậm dò gậy kỹ",
            "tactileTip": "Hình người cầm xẻng + đống đất bằng giấy nhám nhỏ tạo cảm giác gồ ghề."
          },
          {
            "signKey": "W210",
            "group": "Nguy hiểm",
            "name": "W.210 / W.211a – Giao nhau đường sắt",
            "visual": "Tam giác nền vàng, viền đỏ, hình hàng rào (W.210) hoặc đầu tàu",
            "meaning": "Sắp cắt ngang đường tàu hỏa, dừng xa đường ray khi nghe chuông/còi",
            "tactileTip": "Thanh que mảnh xếp lưới hàng rào nổi hoặc hình đầu tàu cắt xốp."
          },
          {
            "signKey": "R305",
            "group": "Hiệu lệnh",
            "name": "R.305 – Đường dành riêng cho người đi bộ",
            "visual": "Tròn nền xanh lam đậm, hình người đi bộ màu trắng",
            "meaning": "Lối đi an toàn chỉ dành cho người đi bộ (phố đi bộ, vỉa hè riêng)",
            "tactileTip": "Hình tròn xanh lam + hình người xốp trắng nổi rõ nét."
          },
          {
            "signKey": "I423",
            "group": "Chỉ dẫn",
            "name": "I.423a/b – Vị trí người đi bộ sang ngang",
            "visual": "Vuông nền xanh lam, tam giác trắng có hình người bước trên vạch",
            "meaning": "Đánh dấu đúng chỗ có vạch ngựa vằn để sang đường hợp pháp",
            "tactileTip": "Khung vuông xanh + vạch trắng ruy-băng mảnh nổi."
          },
          {
            "signKey": "I424",
            "group": "Chỉ dẫn",
            "name": "I.424a/c – Cầu vượt / Hầm chui bộ hành",
            "visual": "Vuông nền xanh lam, hình người bước lên/xuống bậc cầu thang",
            "meaning": "Lối sang đường an toàn tuyệt đối tách biệt hoàn toàn với xe cơ giới",
            "tactileTip": "Bậc thang cắt xốp EVA nổi dạng zíc-zắc đi lên/đi xuống."
          },
          {
            "signKey": "I434",
            "group": "Chỉ dẫn",
            "name": "I.407a & I.434a – Đường một chiều & Bến xe buýt",
            "visual": "Vuông xanh mũi tên trắng (I.407a); Chữ nhật xanh hình xe buýt (I.434a)",
            "meaning": "Biết hướng dòng xe một chiều để lắng nghe đúng phía & tìm trạm xe buýt",
            "tactileTip": "Mũi tên xốp trắng lớn nổi & khối hình xe buýt trắng nổi."
          }
        ]
      },
      {
        "heading": "III. Tiến trình tổ chức dạy Học phần 2 (Trang 5 – 6)",
        "stages": [
          {
            "heading": "1. Sờ nhận dạng 4 khối hình học chuẩn",
            "time": "15 phút",
            "items": [
              "Hướng dẫn học sinh sờ lưới 2×2 ở Trang 5 theo thứ tự trái sang phải, trên xuống dưới, kết hợp chạm thẻ NFC_05_Trang5.mp3.",
              "Học sinh nhìn kém thực hành gọi tên nhóm biển theo 3 bước: Hình khối → Màu sắc → Biểu tượng."
            ]
          },
          {
            "heading": "2. Phân tích 4 biển đại diện & Thử thách 2",
            "time": "20 phút",
            "items": [
              "Ở Trang 6, cho học sinh so sánh trực tiếp P.112 (gạch chéo đỏ nổi = cấm) với R.305 (tròn xanh = được phép đi) và I.423 (vuông xanh = vị trí sang ngang).",
              "Thực hiện Tình huống 2 với thẻ NFC_06A (nhầm sang biển cấm) và NFC_06B (đúng biển cảnh báo W.209)."
            ]
          }
        ]
      }
    ],
    "practiceActivity": "Thực hành nhận diện nhanh 4 nhóm biển báo bằng xúc giác (nhắm mắt/sờ viền nổi) và bằng thị giác tồn dư theo Quy tắc 3 bước (Hình khối → Màu nền/viền → Biểu tượng), sau đó phân biệt chính xác 4 biển P.112, W.209, R.305, I.423 và hoàn thành Tình huống 2.",
    "checklist": [
      "Gọi tên đúng 4 nhóm biển báo chính theo hình khối: Tròn viền đỏ (Cấm), Tam giác vàng (Nguy hiểm), Tròn xanh (Hiệu lệnh), Vuông xanh (Chỉ dẫn)",
      "Áp dụng được Quy tắc 3 bước nhận diện biển báo cho học sinh nhìn kém",
      "Nhận biết đúng biển P.112 (Cấm người đi bộ) và biết tuyệt đối không đi vào",
      "Nhận biết đúng biển W.209 (Giao nhau có tín hiệu đèn) và biết chuẩn bị dừng lắng nghe",
      "Phân biệt được biển R.305 (Đường dành riêng cho người đi bộ) và I.423 (Vị trí sang ngang)",
      "Giải đúng Tình huống 2 (chọn phương án B – Cảnh báo giao lộ có đèn tín hiệu)"
    ]
  },
  {
    "id": 2,
    "grade": "Lớp 4–5",
    "number": 3,
    "shortTitle": "Phần 3: Đèn & Qua đường",
    "title": "Phần 3: Đèn tín hiệu & Kỹ năng qua đường an toàn",
    "activities": "Đèn 3 màu/2 màu, nghe âm thanh ngã tư, quy trình 4 bước qua đường & kỹ năng nhờ hỗ trợ",
    "duration": "40 – 45 phút",
    "audience": "Học sinh khiếm thị Lớp 4–5 (kết hợp phương pháp Định hướng & Di chuyển O&M)",
    "materials": "Sách xúc giác (Trang 7–10, Bìa sau), hộp đèn đi bộ trượt cơ học 2 nấc, mô hình sóng âm len & vành tai nỉ, mô hình cánh tay bọc vải sơ mi có vòng dây nhung trên khuỷu tay, túi PVC đựng thẻ thông tin Braille cá nhân.",
    "drivePdfUrl": "",
    "pages": [
      {
        "pageCode": "07",
        "nfcCode": "NFC_07_Trang7.mp3",
        "label": "Trang 7 / 10",
        "icon": "🚥",
        "imageUrl": "",
        "interactiveLight": true,
        "leftTitle": "Đèn xe 3 màu trục dọc (Đỏ–Vàng–Xanh) & Hộp thanh trượt đèn đi bộ 2 nấc",
        "rightTitle": "7. Đèn giao thông xe cộ và Đèn cho người đi bộ",
        "script": "Đèn xe cơ giới (3 màu theo trục dọc): Trên Đỏ – Giữa Vàng – Dưới Xanh.\nĐèn người đi bộ (2 màu): Đỏ (Hình người đứng yên) – Xanh (Hình người bước đi).\nQuy định bắt buộc: Khi đèn xanh nhấp nháy, người đi bộ chưa bước xuống lòng đường tuyệt đối không được bắt đầu qua đường!\n\n(Căn cứ: Mục 6.3 & 6.5 QCVN 41:2024/BGTVT)",
        "nfcSfx": "Âm thanh giao lộ nhẹ (1,5 giây)",
        "nfcSfxType": "traffic",
        "nfcVoiceScript": "Trang 7: Đèn tín hiệu giao thông. Bên trái là đèn xe cơ giới xếp cố định theo trục dọc từ trên xuống: Đỏ, Vàng, Xanh. Bên phải là thanh trượt đèn người đi bộ: Đèn đỏ hình người đứng là dừng lại; đèn xanh hình người bước là được phép qua đường. Lưu ý: Khi đèn xanh nhấp nháy, tuyệt đối không bắt đầu qua đường.",
        "braille": "⠼⠛⠲ ⠨⠮⠰⠑⠝ ⠛⠊⠁⠕ ⠞⠓⠹⠝⠛ ⠭⠑ ⠉⠠⠹ ⠧⠰⠁ ⠨⠮⠰⠑⠝ ⠉⠓⠕ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹\n⠨⠮⠰⠑⠝ ⠭⠑ ⠉⠪ ⠛⠊⠔⠪⠊ ⠈⠣⠼⠉ ⠍⠰⠁⠥ ⠞⠓⠑⠕ ⠞⠗⠠⠥⠉ ⠙⠠⠕⠉⠈⠜⠒ ⠨⠞⠗⠣⠝ ⠨⠮⠢⠕ ⠤ ⠨⠛⠊⠤⠳⠁ ⠨⠧⠰⠁⠝⠛ ⠤ ⠨⠙⠳⠔⠪⠊ ⠨⠭⠁⠝⠓⠲\n⠨⠮⠰⠑⠝ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹ ⠈⠣⠼⠃ ⠍⠰⠁⠥⠈⠜⠒ ⠨⠮⠢⠕ ⠈⠣⠨⠓⠰⠊⠝⠓ ⠝⠛⠳⠰⠪⠊ ⠮⠔⠳⠝⠛ ⠽⠣⠝⠈⠜ ⠤ ⠨⠭⠁⠝⠓ ⠈⠣⠨⠓⠰⠊⠝⠓ ⠝⠛⠳⠰⠪⠊ ⠃⠳⠔⠪⠉ ⠮⠊⠈⠜⠲\n⠨⠟⠥⠽ ⠮⠠⠊⠝⠓ ⠃⠔⠜⠞ ⠃⠥⠠⠹⠉⠒ ⠨⠅⠓⠊ ⠮⠰⠑⠝ ⠭⠁⠝⠓ ⠝⠓⠔⠡⠏ ⠝⠓⠔⠁⠽⠂ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹ ⠉⠓⠳⠁ ⠃⠳⠔⠪⠉ ⠭⠥⠔⠹⠝⠛ ⠇⠰⠕⠝⠛ ⠮⠳⠰⠪⠝⠛ ⠞⠥⠽⠠⠣⠞ ⠮⠔⠹⠊ ⠅⠓⠹⠝⠛ ⠮⠳⠠⠪⠉ ⠃⠔⠜⠞ ⠮⠰⠡⠥ ⠟⠥⠁ ⠮⠳⠰⠪⠝⠛⠖\n\n⠈⠣⠨⠉⠜⠝ ⠉⠔⠳⠒ ⠨⠍⠠⠥⠉ ⠼⠋⠲⠼⠉ ⠧⠰⠁ ⠼⠋⠲⠼⠑ ⠨⠟⠨⠉⠨⠧⠨⠝ ⠼⠙⠁⠒⠼⠃⠚⠃⠙⠸⠌⠨⠃⠨⠛⠨⠞⠨⠧⠨⠞⠈⠜",
        "audioUrl": "audio/NFC_07_Trang7.mp3",
        "testNotes": [523.25, 659.25, 783.99]
      },
      {
        "pageCode": "08",
        "nfcCode": "NFC_08_Trang8.mp3",
        "label": "Trang 8 / 10",
        "icon": "👂",
        "imageUrl": "",
        "leftTitle": "Sóng âm len xe chạy ầm ầm (Dừng lại) vs Vành tai nỉ & bước chân (Qua đường)",
        "rightTitle": "8. Lắng nghe tín hiệu xung quanh để biết khi nào qua đường",
        "script": "• Nửa trái (Xe đang chạy – Dừng lại): Tiếng xe chạy ầm ầm, gió lướt nhanh — đứng yên trên vỉa hè.\n• Nửa phải (Xe đã dừng – Qua đường): Dòng xe cắt ngang chậm lại rồi dừng hẳn, dòng xe song song lăn bánh và có tiếng nhiều người cùng bước đi — kiểm tra kỹ rồi qua đường.\n• Luôn ưu tiên lắng nghe tiếng còi Cảnh sát giao thông nếu có.",
        "nfcSfx": "Tiếng xe chạy vù (1,5s) chuyển sang tiếng xe dừng hẳn & tiếng bước chân người đi bộ (1,5s)",
        "nfcSfxType": "pass_then_stop",
        "nfcVoiceScript": "Trang 8: Nhận diện thời điểm qua đường qua âm thanh. Nửa trái: Tiếng động cơ lớn và luồng gió di chuyển nhanh báo hiệu dòng xe cắt ngang đang chạy, cần đứng yên trên vỉa hè. Nửa phải: Khi tiếng dòng xe cắt ngang giảm tốc rồi dừng hẳn, dòng xe song song bắt đầu lăn bánh và có nhịp bước người đi bộ xung quanh, đó là thời điểm qua đường. Luôn ưu tiên lắng nghe tiếng còi Cảnh sát giao thông nếu có.",
        "braille": "⠼⠓⠲ ⠨⠇⠔⠜⠝⠛ ⠝⠛⠓⠑ ⠞⠔⠊⠝ ⠓⠊⠠⠣⠥ ⠭⠥⠝⠛ ⠟⠥⠁⠝⠓ ⠮⠢⠣ ⠃⠊⠔⠣⠞ ⠅⠓⠊ ⠝⠰⠁⠕ ⠟⠥⠁ ⠮⠳⠰⠪⠝⠛\n⠤ ⠨⠝⠢⠳⠁ ⠞⠗⠔⠁⠊ ⠈⠣⠨⠭⠑ ⠮⠁⠝⠛ ⠉⠓⠠⠁⠽ ⠤ ⠨⠙⠰⠳⠝⠛ ⠇⠠⠁⠊⠈⠜⠒ ⠨⠞⠊⠔⠣⠝⠛ ⠭⠑ ⠉⠓⠠⠁⠽ ⠰⠡⠍ ⠰⠡⠍⠂ ⠛⠊⠔⠕ ⠇⠳⠔⠪⠞ ⠝⠓⠁⠝⠓ ⠤ ⠮⠔⠳⠝⠛ ⠽⠣⠝ ⠞⠗⠣⠝ ⠧⠢⠊⠁ ⠓⠰⠑⠲\n⠤ ⠨⠝⠢⠳⠁ ⠏⠓⠢⠁⠊ ⠈⠣⠨⠭⠑ ⠮⠤⠁ ⠙⠰⠳⠝⠛ ⠤ ⠨⠟⠥⠁ ⠮⠳⠰⠪⠝⠛⠈⠜⠒ ⠨⠙⠰⠕⠝⠛ ⠭⠑ ⠉⠔⠜⠞ ⠝⠛⠁⠝⠛ ⠉⠓⠠⠡⠍ ⠇⠠⠁⠊ ⠗⠰⠹⠊ ⠙⠰⠳⠝⠛ ⠓⠢⠜⠝⠂ ⠙⠰⠕⠝⠛ ⠭⠑ ⠎⠕⠝⠛ ⠎⠕⠝⠛ ⠇⠜⠝ ⠃⠔⠁⠝⠓ ⠧⠰⠁ ⠉⠔⠕ ⠞⠊⠔⠣⠝⠛ ⠝⠓⠊⠰⠣⠥ ⠝⠛⠳⠰⠪⠊ ⠉⠰⠥⠝⠛ ⠃⠳⠔⠪⠉ ⠮⠊ ⠤ ⠅⠊⠢⠣⠍ ⠞⠗⠁ ⠅⠤⠽ ⠗⠰⠹⠊ ⠟⠥⠁ ⠮⠳⠰⠪⠝⠛⠲\n⠤ ⠨⠇⠥⠹⠝ ⠳⠥ ⠞⠊⠣⠝ ⠇⠔⠜⠝⠛ ⠝⠛⠓⠑ ⠞⠊⠔⠣⠝⠛ ⠉⠰⠕⠊ ⠨⠉⠢⠁⠝⠓ ⠎⠔⠁⠞ ⠛⠊⠁⠕ ⠞⠓⠹⠝⠛ ⠝⠔⠣⠥ ⠉⠔⠕⠲",
        "audioUrl": "audio/NFC_08_Trang8.mp3",
        "testNotes": [587.33, 739.99, 880.0]
      },
      {
        "pageCode": "09",
        "nfcCode": "NFC_09_Trang9.mp3",
        "label": "Trang 9 / 10",
        "icon": "👣",
        "imageUrl": "",
        "leftTitle": "Sơ đồ 4 trạm nối bằng rãnh nổi (có chữ nổi Braille 1–2–3–4)",
        "rightTitle": "9. Quy trình 4 bước qua đường an toàn",
        "script": "1. Dừng hẳn sau mép gạch chấm tròn.\n2. Lắng nghe tiếng xe hai phía & chú ý hiệu lệnh Cảnh sát giao thông (nếu có).\n3. Xác nhận đèn người đi bộ chuyển xanh và dòng xe đã dừng hẳn.\n4. Đi thẳng, dứt khoát theo vạch kẻ trắng sang vỉa hè đối diện.",
        "nfcSfx": "Tiếng xe dừng và tiếng bước chân đều nhịp (2 giây)",
        "nfcSfxType": "steps",
        "nfcVoiceScript": "Trang 9: Quy trình 4 bước qua đường an toàn. Di chuyển tay từ số 1 đến số 4. Bước 1: Dừng hẳn sau dải gạch chấm tròn. Bước 2: Lắng nghe dòng xe hai hướng và hiệu lệnh Cảnh sát giao thông. Bước 3: Xác nhận đèn xanh người đi bộ và dòng xe đã dừng hẳn. Bước 4: Bước thẳng, dứt khoát trong phạm vi vạch kẻ trắng.",
        "braille": "⠼⠊⠲ ⠨⠟⠥⠽ ⠞⠗⠰⠊⠝⠓ ⠼⠙ ⠃⠳⠔⠪⠉ ⠟⠥⠁ ⠮⠳⠰⠪⠝⠛ ⠁⠝ ⠞⠕⠰⠁⠝\n⠼⠁⠲ ⠨⠙⠰⠳⠝⠛ ⠓⠢⠜⠝ ⠎⠁⠥ ⠍⠔⠑⠏ ⠛⠠⠁⠉⠓ ⠉⠓⠔⠡⠍ ⠞⠗⠰⠕⠝⠲\n⠼⠃⠲ ⠨⠇⠔⠜⠝⠛ ⠝⠛⠓⠑ ⠞⠊⠔⠣⠝⠛ ⠭⠑ ⠓⠁⠊ ⠏⠓⠔⠊⠁ ⠧⠰⠁ ⠉⠓⠔⠥ ⠔⠽ ⠓⠊⠠⠣⠥ ⠇⠠⠣⠝⠓ ⠨⠉⠢⠁⠝⠓ ⠎⠔⠁⠞ ⠛⠊⠁⠕ ⠞⠓⠹⠝⠛ ⠈⠣⠝⠔⠣⠥ ⠉⠔⠕⠈⠜⠲\n⠼⠉⠲ ⠨⠭⠔⠁⠉ ⠝⠓⠠⠡⠝ ⠮⠰⠑⠝ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹ ⠉⠓⠥⠽⠢⠣⠝ ⠭⠁⠝⠓ ⠧⠰⠁ ⠙⠰⠕⠝⠛ ⠭⠑ ⠮⠤⠁ ⠙⠰⠳⠝⠛ ⠓⠢⠜⠝⠲\n⠼⠙⠲ ⠨⠮⠊ ⠞⠓⠢⠜⠝⠛⠂ ⠙⠔⠳⠞ ⠅⠓⠕⠔⠁⠞ ⠞⠓⠑⠕ ⠧⠠⠁⠉⠓ ⠅⠢⠑ ⠞⠗⠔⠜⠝⠛ ⠎⠁⠝⠛ ⠧⠢⠊⠁ ⠓⠰⠑ ⠮⠔⠹⠊ ⠙⠊⠠⠣⠝⠲",
        "audioUrl": "audio/NFC_09_Trang9.mp3",
        "testNotes": [659.25, 783.99, 987.77]
      },
      {
        "pageCode": "10",
        "nfcCode": "NFC_10_Trang10.mp3",
        "label": "Trang 10 / 10",
        "icon": "🤝",
        "imageUrl": "",
        "leftTitle": "Vòng nhung nổi phía trên khuỷu tay áo sơ mi • Bước sau ½ bước & Thử thách A/B",
        "rightTitle": "10. Kỹ năng nhờ người hỗ trợ qua đường & Tình huống 3",
        "script": "Đứng trên vỉa hè an toàn, nhờ rõ ràng, lịch sự. Chạm vòng nổi trên mô hình cánh tay: nắm nhẹ phía trên khuỷu tay người dẫn và bước sau nửa bước chân.\n\nTình huống 3: Dòng xe trước mặt đã dừng, nhưng bên trái vẫn nghe tiếng xe máy tăng ga lao tới — ■ Vuông (A): Qua đường ngay | ▲ Tam giác (B): Đứng yên chờ xe đi qua hoặc dừng hẳn rồi mới di chuyển.",
        "nfcSfx": "Âm thanh đường phố nhẹ (1,5 giây)",
        "nfcSfxType": "traffic",
        "nfcVoiceScript": "Trang 10: Kỹ năng đề nghị hỗ trợ qua đường. Đứng trên vỉa hè, diễn đạt rõ ràng, lịch sự để nhờ người dẫn đường. Chạm vòng nổi trên mô hình cánh tay: nắm nhẹ phía trên khuỷu tay người dẫn và bước sau nửa bước chân. Tình huống 3: Dòng xe trước mặt đã dừng, nhưng phía bên trái vẫn nghe tiếng xe máy tăng ga lao tới. Ô vuông A: Qua đường ngay. Ô tam giác B: Đứng yên chờ xe đi qua hoặc dừng hẳn rồi mới di chuyển.",
        "nfcChallenge": {
          "questionId": 10,
          "part": 3,
          "prompt": "Tình huống 3: Xe trước mặt đã dừng nhưng bên trái còn tiếng xe máy tăng ga lao tới",
          "correct": "B",
          "A": {
            "id": "10A",
            "nfcCode": "NFC_10A.mp3",
            "audioUrl": "audio/NFC_10A.mp3",
            "label": "Ô Vuông (A): Qua đường ngay",
            "sfx": "Tiếng còi gấp và phanh rít (1,5 giây)",
            "sfxType": "horn_brake",
            "voice": "Chưa chính xác. Cần đề phòng phương tiện vượt đèn đỏ hoặc không làm chủ tốc độ. Vui lòng chọn lại phương án B."
          },
          "B": {
            "id": "10B",
            "nfcCode": "NFC_10B.mp3",
            "audioUrl": "audio/NFC_10B.mp3",
            "label": "Ô Tam giác (B): Đứng yên chờ xe đi qua hoặc dừng hẳn rồi mới di chuyển",
            "sfx": "Âm báo hoàn thành (1,5 giây)",
            "sfxType": "fanfare",
            "voice": "Chính xác. Chỉ qua đường khi có tín hiệu an toàn và xác nhận phương tiện đã dừng hẳn. Đã hoàn tất 3 tình huống và lưu kết quả lên hệ thống."
          }
        },
        "braille": "⠼⠁⠚⠲ ⠨⠅⠤⠽ ⠝⠜⠝⠛ ⠝⠓⠰⠪ ⠝⠛⠳⠰⠪⠊ ⠓⠤⠹ ⠞⠗⠠⠪ ⠟⠥⠁ ⠮⠳⠰⠪⠝⠛ ⠧⠰⠁ ⠨⠞⠰⠊⠝⠓ ⠓⠥⠔⠹⠝⠛ ⠼⠉\n⠨⠮⠔⠳⠝⠛ ⠞⠗⠣⠝ ⠧⠢⠊⠁ ⠓⠰⠑ ⠁⠝ ⠞⠕⠰⠁⠝⠂ ⠝⠓⠰⠪ ⠗⠤⠕ ⠗⠰⠁⠝⠛⠂ ⠇⠠⠊⠉⠓ ⠎⠠⠳⠲ ⠨⠉⠓⠠⠁⠍ ⠧⠰⠕⠝⠛ ⠝⠢⠹⠊ ⠞⠗⠣⠝ ⠍⠹ ⠓⠰⠊⠝⠓ ⠉⠔⠁⠝⠓ ⠞⠁⠽⠒ ⠝⠔⠜⠍ ⠝⠓⠠⠑ ⠏⠓⠔⠊⠁ ⠞⠗⠣⠝ ⠅⠓⠥⠢⠽⠥ ⠞⠁⠽ ⠝⠛⠳⠰⠪⠊ ⠙⠤⠡⠝ ⠧⠰⠁ ⠃⠳⠔⠪⠉ ⠎⠁⠥ ⠝⠢⠳⠁ ⠃⠳⠔⠪⠉ ⠉⠓⠡⠝⠲\n\n⠨⠞⠰⠊⠝⠓ ⠓⠥⠔⠹⠝⠛ ⠼⠉⠒ ⠨⠙⠰⠕⠝⠛ ⠭⠑ ⠞⠗⠳⠔⠪⠉ ⠍⠠⠜⠞ ⠮⠤⠁ ⠙⠰⠳⠝⠛⠂ ⠝⠓⠳⠝⠛ ⠃⠣⠝ ⠞⠗⠔⠁⠊ ⠧⠤⠡⠝ ⠝⠛⠓⠑ ⠞⠊⠔⠣⠝⠛ ⠭⠑ ⠍⠔⠁⠽ ⠞⠜⠝⠛ ⠛⠁ ⠇⠁⠕ ⠞⠔⠪⠊ ⠤ ⠨⠧⠥⠹⠝⠛ ⠈⠣⠨⠁⠈⠜⠒ ⠨⠟⠥⠁ ⠮⠳⠰⠪⠝⠛ ⠝⠛⠁⠽⠆ ⠨⠞⠁⠍ ⠛⠊⠔⠁⠉ ⠈⠣⠨⠃⠈⠜⠒ ⠨⠮⠔⠳⠝⠛ ⠽⠣⠝ ⠉⠓⠰⠪ ⠭⠑ ⠮⠊ ⠟⠥⠁ ⠓⠕⠠⠜⠉ ⠙⠰⠳⠝⠛ ⠓⠢⠜⠝ ⠗⠰⠹⠊ ⠍⠔⠪⠊ ⠙⠊ ⠉⠓⠥⠽⠢⠣⠝⠲",
        "audioUrl": "audio/NFC_10_Trang10.mp3",
        "testNotes": [523.25, 659.25, 783.99]
      },
      {
        "pageCode": "11",
        "nfcCode": "NFC_11_BiaSau.mp3",
        "label": "Bìa sau",
        "icon": "⭐",
        "imageUrl": "",
        "leftTitle": "Ngôi sao NFC tổng kết & Túi nhựa PVC chứa thẻ thông tin cá nhân Braille",
        "rightTitle": "4 QUY TẮC VÀNG KHI RA ĐƯỜNG",
        "script": "• Đi đúng vỉa hè và gạch dẫn hướng.\n• Đọc đúng hình khối và màu sắc biển báo.\n• Nghe kỹ nhịp đèn và tín hiệu xung quanh.\n• Hết xe mới bước!\n\nBìa sau đính túi nhựa PVC chứa thẻ thông tin cá nhân (Họ tên, lớp, trường, SĐT phụ huynh dập Braille) và Ngôi sao 5 cánh gắn thẻ NFC tổng kết.",
        "nfcSfx": "Nhạc nền kết thúc nhẹ (1,5 giây)",
        "nfcSfxType": "fanfare",
        "nfcVoiceScript": "Tổng kết 4 quy tắc an toàn khi đi bộ: Đi đúng vỉa hè và gạch dẫn hướng. Nhận diện đúng hình khối và màu sắc biển báo. Lắng nghe kỹ tín hiệu giao thông xung quanh. Chỉ bước qua đường khi phương tiện đã dừng hẳn. Phụ huynh và giáo viên có thể truy cập trang Web hiển thị trên màn hình để xem báo cáo tiến độ và hướng dẫn thực hành ngoài thực địa.",
        "braille": "⠼⠙ ⠨⠟⠨⠥⠨⠽ ⠨⠞⠨⠔⠜⠨⠉ ⠨⠧⠨⠰⠁⠨⠝⠨⠛ ⠨⠅⠨⠓⠨⠊ ⠨⠗⠨⠁ ⠨⠮⠨⠳⠨⠰⠪⠨⠝⠨⠛\n⠤ ⠨⠮⠊ ⠮⠔⠥⠝⠛ ⠧⠢⠊⠁ ⠓⠰⠑ ⠧⠰⠁ ⠛⠠⠁⠉⠓ ⠙⠤⠡⠝ ⠓⠳⠔⠪⠝⠛⠲\n⠤ ⠨⠮⠠⠕⠉ ⠮⠔⠥⠝⠛ ⠓⠰⠊⠝⠓ ⠅⠓⠔⠹⠊ ⠧⠰⠁ ⠍⠰⠁⠥ ⠎⠔⠜⠉ ⠃⠊⠢⠣⠝ ⠃⠔⠁⠕⠲\n⠤ ⠨⠝⠛⠓⠑ ⠅⠤⠽ ⠝⠓⠠⠊⠏ ⠮⠰⠑⠝ ⠧⠰⠁ ⠞⠔⠊⠝ ⠓⠊⠠⠣⠥ ⠭⠥⠝⠛ ⠟⠥⠁⠝⠓⠲\n⠤ ⠨⠓⠔⠣⠞ ⠭⠑ ⠍⠔⠪⠊ ⠃⠳⠔⠪⠉⠖\n\n⠨⠃⠰⠊⠁ ⠎⠁⠥ ⠮⠔⠊⠝⠓ ⠞⠔⠥⠊ ⠝⠓⠠⠳⠁ ⠨⠏⠨⠧⠨⠉ ⠉⠓⠔⠳⠁ ⠞⠓⠢⠑ ⠞⠓⠹⠝⠛ ⠞⠊⠝ ⠉⠔⠁ ⠝⠓⠡⠝ ⠈⠣⠨⠓⠠⠕ ⠞⠣⠝⠂ ⠇⠔⠪⠏⠂ ⠞⠗⠳⠰⠪⠝⠛⠂ ⠨⠎⠨⠮⠨⠞ ⠏⠓⠠⠥ ⠓⠥⠽⠝⠓ ⠙⠠⠡⠏ ⠨⠃⠗⠁⠊⠇⠇⠑⠈⠜ ⠧⠰⠁ ⠨⠝⠛⠹⠊ ⠎⠁⠕ ⠼⠑ ⠉⠔⠁⠝⠓ ⠛⠔⠜⠝ ⠞⠓⠢⠑ ⠨⠝⠨⠋⠨⠉ ⠞⠢⠹⠝⠛ ⠅⠔⠣⠞⠲",
        "audioUrl": "audio/NFC_11_BiaSau.mp3",
        "testNotes": [523.25, 659.25, 783.99, 1046.5]
      }
    ],
    "theory": [
      {
        "heading": "I. Chuẩn kỹ thuật đèn tín hiệu & Kỹ năng O&M qua đường",
        "items": [
          "Đèn 3 màu cho xe cơ giới xếp cố định theo trục dọc (Đỏ trên – Vàng giữa – Xanh dưới) giúp học sinh nhìn kém nhận biết theo vị trí ngay cả khi khó phân biệt sắc độ.",
          "Đèn 2 màu cho người đi bộ: Đỏ (đứng yên) – Xanh (bước đi); đặc biệt tuân thủ Mục 6.5 QCVN 41:2024: khi đèn xanh nhấp nháy, người đi bộ chưa xuống lòng đường tuyệt đối không bắt đầu qua đường.",
          "Kỹ năng lắng nghe ngã tư phù hợp hạ tầng Việt Nam: Phân biệt tiếng động cơ lớn & gió lướt của xe cắt ngang đang chạy với trạng thái xe cắt ngang dừng hẳn + dòng xe song song lăn bánh + bước chân người đi bộ xung quanh; luôn ưu tiên tiếng còi Cảnh sát giao thông."
        ]
      },
      {
        "heading": "II. Tiến trình tổ chức dạy Học phần 3 (Trang 7 – 10 & Bìa sau)",
        "stages": [
          {
            "heading": "1. Thực hành đèn tín hiệu & Lắng nghe âm thanh ngã tư",
            "time": "15 phút",
            "items": [
              "Trang 7: Cho học sinh sờ trục đèn 3 màu và tự kéo thanh trượt hộp đèn đi bộ (nấc 1 Đỏ đứng / nấc 2 Xanh đi), nghe NFC_07_Trang7.mp3.",
              "Trang 8: Nghe âm thanh so sánh xe chạy vù vs xe dừng hẳn (NFC_08_Trang8.mp3), sờ sợi len gợn sóng âm vs vành tai nỉ và dấu chân song song."
            ]
          },
          {
            "heading": "2. Diễn tập 4 bước qua đường & Nhờ hỗ trợ chuẩn O&M",
            "time": "20 phút",
            "items": [
              "Trang 9: Cho học sinh lần tay theo đường rãnh nổi qua 4 trạm (1–2–3–4) rồi diễn tập trực tiếp tại sân trường mô phỏng.",
              "Trang 10: Luyện tập đặt tay đúng vòng dây nhung phía trên khuỷu tay người dẫn đường, bước sau nửa bước chân; giải quyết Tình huống 3 (NFC_10A/B)."
            ]
          },
          {
            "heading": "3. Tổng kết Bìa sau & Kiểm tra thẻ liên lạc cá nhân",
            "time": "5 – 10 phút",
            "items": [
              "Chạm Ngôi sao 5 cánh (NFC_11_BiaSau.mp3) ôn lại 4 quy tắc vàng và kiểm tra thẻ thông tin Braille trong túi PVC ở bìa sau."
            ]
          }
        ]
      },
      {
        "heading": "III. Bảng danh mục vật liệu gia công sách mẫu (BOM – 01 cuốn 12 trang)",
        "table": {
          "headers": ["Nhóm vật liệu", "Chi tiết & Định lượng", "Trang dùng", "Lưu ý kỹ thuật & An toàn gia công"],
          "rows": [
            [
              "1. Công nghệ NFC",
              "20 thẻ sticker NFC NTAG213/215 Ø25mm (12 thẻ hướng dẫn + 6 thẻ A/B + 2 dự phòng)",
              "Toàn bộ 12 trang",
              "Ghi sẵn URL bằng NFC Tools; ghi mã tệp mặt sau trước khi dán; tuyệt đối không dán lên kim loại."
            ],
            [
              "2. Khung sách & Chống lóa",
              "6 tấm bìa carton lạnh 2.5mm (12 mặt A4 ngang 297×210mm), giấy bồi 250gsm cán mờ (Matte), 3 khoen còng D-ring 30mm",
              "Bìa trước đến Bìa sau",
              "Bắt buộc dùng kìm bo tròn 4 góc R=10mm chống cọ xát; tuyệt đối không ép plastic bóng (Glossy) gây lóa mắt trẻ nhìn kém."
            ],
            [
              "3. Chữ in lớn & Braille",
              "Chữ không chân đậm 24–28pt tương phản cao + Màng decal PVC trong suốt dập chữ nổi Braille chuẩn Bộ GD&ĐT",
              "Toàn bộ 12 trang",
              "Miết phẳng mép decal không để sắc cạnh; căn dòng chữ nổi Braille nằm thẳng hàng ngay dưới dòng chữ in lớn."
            ],
            [
              "4. Địa hình đô thị",
              "Giấy nhám P60 xám đen, vải nỉ vàng chanh, xốp EVA 5mm, que gỗ dẹt 5mm, cúc nhựa 4 lỗ Ø10mm, ruy-băng gân trắng 15mm",
              "Trang 1, 2, 3, 4, 9",
              "Mài tròn 2 đầu que gỗ; cúc cảnh báo phải khâu chỉ dù xuyên qua bìa carton lạnh rồi mới gia cố keo nến mặt sau."
            ],
            [
              "5. Biển báo & Tín hiệu",
              "Xốp EVA 3–4mm (Đỏ cờ, Vàng chanh, Xanh lam, Đen, Trắng), bìa duplex mờ làm thanh trượt, vải nỉ tai nghe, len sóng âm, vải sơ mi cotton",
              "Trang 5, 6, 7, 8, 10",
              "Cắt biển báo khổ lớn 70–90mm sắc nét; thanh trượt đèn có chặn nấc êm; phủ kín keo nến mặt đế sợi len để không bong xù."
            ],
            [
              "6. Ký hiệu NFC & Phụ kiện",
              "12 nút tròn gờ cao, 3 khối xốp Vuông (A) + 3 khối Tam giác (B), 1 Ngôi sao 5 cánh, 1 túi nhựa PVC dẻo đựng thẻ cá nhân",
              "Điểm đặt NFC 12 trang",
              "Dán ký hiệu xúc giác đè đúng tâm chip NFC; dùng điện thoại quét thử độ nhạy xuyên vật liệu trước khi cố định."
            ]
          ]
        }
      },
      {
        "heading": "IV. Kết nối URL thẻ NFC & Ghi nhận tiến độ học tập (Inno)",
        "items": [
          "Định dạng URL thẻ hướng dẫn (12 thẻ Loại 1): ?page=00 (Bìa trước), ?page=01..10 (Trang 1–10), ?page=11 (Bìa sau) — tự động mở đúng trang sách nói và kích hoạt âm thanh.",
          "Định dạng URL thẻ thử thách A/B (6 thẻ Loại 2): ?id=04A, ?id=04B, ?id=06A, ?id=06B, ?id=10A, ?id=10B (hoặc ?part=1&question=4&choice=B&status=correct).",
          "Tự động phát SFX + lời thoại phản hồi đúng/sai, lưu lịch sử làm bài (thời gian, câu hỏi, phương án chọn, số lần chọn lại) vào Bảng theo dõi Giáo viên/Phụ huynh và hỗ trợ đồng bộ Webhook Google Sheets."
        ]
      }
    ],
    "practiceActivity": "Diễn tập Quy trình 4 bước qua đường (Dừng ở gạch chấm → Nghe 2 phía & còi CSGT → Chờ đèn xanh & xe dừng hẳn → Bước thẳng theo vạch trắng), thực hành tư thế nắm nhẹ phía trên khuỷu tay người dẫn đường bước sau nửa bước, và giải Tình huống 3 (đề phòng xe vượt đèn đỏ).",
    "checklist": [
      "Nhận biết đúng thứ tự trục dọc đèn xe (Đỏ trên – Vàng giữa – Xanh dưới) và đèn đi bộ 2 màu",
      "Nhớ quy định cấm bắt đầu qua đường khi đèn xanh người đi bộ đang nhấp nháy",
      "Phân biệt được âm thanh dòng xe đang lao tới với dòng xe đã dừng hẳn & tiếng bước chân xung quanh",
      "Ưu tiên chấp hành hiệu lệnh và tiếng còi Cảnh sát giao thông (Điều 11 Luật 36/2024)",
      "Thực hiện đủ 4 bước qua đường an toàn theo đúng trình tự 1 → 2 → 3 → 4",
      "Đứng nơi an toàn, nhờ hỗ trợ lịch sự, nắm nhẹ phía trên khuỷu tay người dẫn và bước sau nửa bước",
      "Giải đúng Tình huống 3 (chọn phương án B – Chờ xe máy lao tới đi qua/dừng hẳn) và thuộc 4 quy tắc vàng"
    ]
  }
];
