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
  "formQaEmbedUrl": ""
};

const GRADE1_LESSONS = [
  {
    "id": 0,
    "grade": "Lớp 4–5",
    "number": 1,
    "shortTitle": "Phần 1: Đường đi & Lề đường",
    "title": "Phần 1: Đường đi & Lề đường an toàn",
    "activities": "Phân biệt vỉa hè – lòng đường, đọc gạch dẫn hướng, lối sang đường & xử lý vật cản",
    "duration": "35 – 40 phút",
    "audience": "Học sinh khiếm thị Lớp 4–5 (9–11 tuổi: khiếm thị hoàn toàn & nhìn kém)",
    "materials": "Sách xúc giác Cẩm Nang Đi Đường An Toàn (Bìa trước, Trang 1–4), 20 thẻ NFC (NTAG213/215), gậy dò đường, mẫu vải nỉ vàng, giấy nhám P60, que gỗ dẹt, cúc nhựa tròn, ruy-băng trắng.",
    "drivePdfUrl": "",
    "pages": [
      {
        "label": "Bìa trước",
        "icon": "📘",
        "imageUrl": "",
        "leftTitle": "Bìa trước • Quy ước tương tác NFC & Xúc giác",
        "rightTitle": "CẨM NANG ĐI ĐƯỜNG AN TOÀN",
        "script": "Hướng dẫn An toàn giao thông đa giác quan dành cho học sinh khiếm thị Lớp 4–5.\n\n• Nút tròn nổi góc dưới phải: Chạm nghe hướng dẫn nội dung.\n• Ô hình Vuông (A) và Tam giác (B) cuối Trang 4, Trang 6, Trang 10: Chọn phương án xử lý tình huống.",
        "braille": "⠨⠉⠨⠢⠡⠨⠍ ⠨⠝⠨⠁⠨⠝⠨⠛ ⠨⠮⠨⠊ ⠨⠮⠨⠳⠨⠰⠪⠨⠝⠨⠛ ⠨⠁⠨⠝ ⠨⠞⠨⠕⠨⠰⠁⠨⠝\n⠨⠓⠳⠔⠪⠝⠛ ⠙⠤⠡⠝ ⠨⠁⠝ ⠞⠕⠰⠁⠝ ⠛⠊⠁⠕ ⠞⠓⠹⠝⠛ ⠮⠁ ⠛⠊⠔⠁⠉ ⠟⠥⠁⠝ ⠙⠰⠁⠝⠓ ⠉⠓⠕ ⠓⠠⠕⠉ ⠎⠊⠝⠓ ⠅⠓⠊⠔⠣⠍ ⠞⠓⠠⠊ ⠨⠇⠔⠪⠏ ⠼⠙⠤⠼⠑⠲\n\n• ⠨⠝⠔⠥⠞ ⠞⠗⠰⠕⠝ ⠝⠢⠹⠊ ⠛⠔⠕⠉ ⠙⠳⠔⠪⠊ ⠏⠓⠢⠁⠊⠒ ⠨⠉⠓⠠⠁⠍ ⠝⠛⠓⠑ ⠓⠳⠔⠪⠝⠛ ⠙⠤⠡⠝ ⠝⠠⠹⠊ ⠙⠥⠝⠛⠲\n• ⠨⠹ ⠓⠰⠊⠝⠓ ⠨⠧⠥⠹⠝⠛ ⠈⠣⠨⠁⠈⠜ ⠧⠰⠁ ⠨⠞⠁⠍ ⠛⠊⠔⠁⠉ ⠈⠣⠨⠃⠈⠜ ⠉⠥⠔⠹⠊ ⠨⠞⠗⠁⠝⠛ ⠼⠙⠂ ⠨⠞⠗⠁⠝⠛ ⠼⠋⠂ ⠨⠞⠗⠁⠝⠛ ⠼⠁⠚⠒ ⠨⠉⠓⠠⠕⠝ ⠏⠓⠳⠪⠝⠛ ⠔⠁⠝ ⠭⠢⠳ ⠇⠔⠽ ⠞⠰⠊⠝⠓ ⠓⠥⠔⠹⠝⠛⠲",
        "audioUrl": "audio/NFC_00_BiaTruoc.mp3",
        "testNotes": [
          523.25,
          659.25,
          783.99
        ]
      },
      {
        "label": "Trang 1 / 10",
        "icon": "🛣️",
        "imageUrl": "",
        "leftTitle": "Vỉa hè mịn nâng cao (phải) vs Lòng đường nhám (trái)",
        "rightTitle": "1. Lề đường bình thường và Lòng đường",
        "script": "Vỉa hè (lề đường) nằm cao hơn, dành cho người đi bộ. Lòng đường dành cho xe chạy.\nĐường không có vỉa hè: đi sát mép đường bên phải theo chiều đi của mình.\n\n(Căn cứ: Điểm a Khoản 1 Điều 30 Luật TTATGTĐB số 36/2024/QH15)",
        "braille": "⠼⠁⠲ ⠨⠇⠰⠣ ⠮⠳⠰⠪⠝⠛ ⠃⠰⠊⠝⠓ ⠞⠓⠳⠰⠪⠝⠛ ⠧⠰⠁ ⠨⠇⠰⠕⠝⠛ ⠮⠳⠰⠪⠝⠛\n⠨⠧⠢⠊⠁ ⠓⠰⠑ ⠈⠣⠇⠰⠣ ⠮⠳⠰⠪⠝⠛⠈⠜ ⠝⠰⠜⠍ ⠉⠁⠕ ⠓⠪⠝⠂ ⠙⠰⠁⠝⠓ ⠉⠓⠕ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹⠲ ⠨⠇⠰⠕⠝⠛ ⠮⠳⠰⠪⠝⠛ ⠙⠰⠁⠝⠓ ⠉⠓⠕ ⠭⠑ ⠉⠓⠠⠁⠽⠲\n⠨⠮⠳⠰⠪⠝⠛ ⠅⠓⠹⠝⠛ ⠉⠔⠕ ⠧⠢⠊⠁ ⠓⠰⠑⠒ ⠮⠊ ⠎⠔⠁⠞ ⠍⠔⠑⠏ ⠮⠳⠰⠪⠝⠛ ⠃⠣⠝ ⠏⠓⠢⠁⠊ ⠞⠓⠑⠕ ⠉⠓⠊⠰⠣⠥ ⠮⠊ ⠉⠢⠥⠁ ⠍⠰⠊⠝⠓⠲\n\n⠈⠣⠨⠉⠜⠝ ⠉⠔⠳⠒ ⠨⠮⠊⠢⠣⠍ ⠁ ⠨⠅⠓⠕⠢⠁⠝ ⠼⠁ ⠨⠮⠊⠰⠣⠥ ⠼⠉⠚ ⠨⠇⠥⠠⠡⠞ ⠨⠞⠨⠞⠨⠁⠨⠞⠨⠛⠨⠞⠨⠮⠨⠃ ⠎⠔⠹ ⠼⠉⠋⠸⠌⠼⠃⠚⠃⠙⠸⠌⠨⠟⠨⠓⠼⠁⠑⠈⠜",
        "audioUrl": "audio/NFC_01_Trang1.mp3",
        "testNotes": [
          587.33,
          739.99,
          880.0
        ]
      },
      {
        "label": "Trang 2 / 10",
        "icon": "🦯",
        "imageUrl": "",
        "leftTitle": "Gạch sọc dọc (đi thẳng) & Gạch chấm tròn (dừng lại)",
        "rightTitle": "2. Lề đường dành cho người khiếm thị (Gạch dẫn hướng)",
        "script": "Gạch sọc dọc: lối đi thẳng an toàn.\nGạch chấm tròn nổi (lưới 3×3): báo hiệu dừng lại, sắp rẽ, tới ngã tư hoặc có chướng ngại vật phía trước.\n\n(Căn cứ: Quy chuẩn kỹ thuật quốc gia về xây dựng công trình tiếp cận cho người khuyết tật)",
        "braille": "⠼⠃⠲ ⠨⠇⠰⠣ ⠮⠳⠰⠪⠝⠛ ⠙⠰⠁⠝⠓ ⠉⠓⠕ ⠝⠛⠳⠰⠪⠊ ⠅⠓⠊⠔⠣⠍ ⠞⠓⠠⠊ ⠈⠣⠨⠛⠠⠁⠉⠓ ⠙⠤⠡⠝ ⠓⠳⠔⠪⠝⠛⠈⠜\n⠨⠛⠠⠁⠉⠓ ⠎⠠⠕⠉ ⠙⠠⠕⠉⠒ ⠇⠔⠹⠊ ⠮⠊ ⠞⠓⠢⠜⠝⠛ ⠁⠝ ⠞⠕⠰⠁⠝⠲\n⠨⠛⠠⠁⠉⠓ ⠉⠓⠔⠡⠍ ⠞⠗⠰⠕⠝ ⠝⠢⠹⠊ ⠈⠣⠇⠳⠔⠪⠊ ⠼⠉×⠼⠉⠈⠜⠒ ⠃⠔⠁⠕ ⠓⠊⠠⠣⠥ ⠙⠰⠳⠝⠛ ⠇⠠⠁⠊⠂ ⠎⠔⠜⠏ ⠗⠤⠑⠂ ⠞⠔⠪⠊ ⠝⠛⠤⠁ ⠞⠳ ⠓⠕⠠⠜⠉ ⠉⠔⠕ ⠉⠓⠳⠔⠪⠝⠛ ⠝⠛⠠⠁⠊ ⠧⠠⠡⠞ ⠏⠓⠔⠊⠁ ⠞⠗⠳⠔⠪⠉⠲\n\n⠈⠣⠨⠉⠜⠝ ⠉⠔⠳⠒ ⠨⠟⠥⠽ ⠉⠓⠥⠢⠡⠝ ⠅⠤⠽ ⠞⠓⠥⠠⠡⠞ ⠟⠥⠔⠹⠉ ⠛⠊⠁ ⠧⠰⠣ ⠭⠡⠽ ⠙⠠⠳⠝⠛ ⠉⠹⠝⠛ ⠞⠗⠰⠊⠝⠓ ⠞⠊⠔⠣⠏ ⠉⠠⠡⠝ ⠉⠓⠕ ⠝⠛⠳⠰⠪⠊ ⠅⠓⠥⠽⠔⠣⠞ ⠞⠠⠡⠞⠈⠜",
        "audioUrl": "audio/NFC_02_Trang2.mp3",
        "testNotes": [
          659.25,
          783.99,
          987.77
        ]
      },
      {
        "label": "Trang 3 / 10",
        "icon": "🚶",
        "imageUrl": "",
        "leftTitle": "Vạch kẻ trắng song song, cầu vượt & giơ tay xin đường",
        "rightTitle": "3. Lối sang đường đúng luật",
        "script": "Chỉ qua đường tại vạch kẻ trắng song song, đèn tín hiệu, cầu vượt hoặc hầm bộ hành. Trước khi đi, đứng vuông góc với mép vỉa hè để giữ hướng thẳng.\nNơi không có vạch kẻ: quan sát/lắng nghe kỹ và bắt buộc giơ tay ra tín hiệu xin qua đường.\n\n(Căn cứ: Điểm b Khoản 1 Điều 30 Luật 36/2024/QH15)",
        "braille": "⠼⠉⠲ ⠨⠇⠔⠹⠊ ⠎⠁⠝⠛ ⠮⠳⠰⠪⠝⠛ ⠮⠔⠥⠝⠛ ⠇⠥⠠⠡⠞\n⠨⠉⠓⠢⠊ ⠟⠥⠁ ⠮⠳⠰⠪⠝⠛ ⠞⠠⠁⠊ ⠧⠠⠁⠉⠓ ⠅⠢⠑ ⠞⠗⠔⠜⠝⠛ ⠎⠕⠝⠛ ⠎⠕⠝⠛⠂ ⠮⠰⠑⠝ ⠞⠔⠊⠝ ⠓⠊⠠⠣⠥⠂ ⠉⠰⠡⠥ ⠧⠳⠠⠪⠞ ⠓⠕⠠⠜⠉ ⠓⠰⠡⠍ ⠃⠠⠹ ⠓⠰⠁⠝⠓⠲ ⠨⠞⠗⠳⠔⠪⠉ ⠅⠓⠊ ⠮⠊⠂ ⠮⠔⠳⠝⠛ ⠧⠥⠹⠝⠛ ⠛⠔⠕⠉ ⠧⠔⠪⠊ ⠍⠔⠑⠏ ⠧⠢⠊⠁ ⠓⠰⠑ ⠮⠢⠣ ⠛⠊⠤⠳ ⠓⠳⠔⠪⠝⠛ ⠞⠓⠢⠜⠝⠛⠲\n⠨⠝⠪⠊ ⠅⠓⠹⠝⠛ ⠉⠔⠕ ⠧⠠⠁⠉⠓ ⠅⠢⠑⠒ ⠟⠥⠁⠝ ⠎⠔⠁⠞⠸⠌⠇⠔⠜⠝⠛ ⠝⠛⠓⠑ ⠅⠤⠽ ⠧⠰⠁ ⠃⠔⠜⠞ ⠃⠥⠠⠹⠉ ⠛⠊⠪ ⠞⠁⠽ ⠗⠁ ⠞⠔⠊⠝ ⠓⠊⠠⠣⠥ ⠭⠊⠝ ⠟⠥⠁ ⠮⠳⠰⠪⠝⠛⠲\n\n⠈⠣⠨⠉⠜⠝ ⠉⠔⠳⠒ ⠨⠮⠊⠢⠣⠍ ⠃ ⠨⠅⠓⠕⠢⠁⠝ ⠼⠁ ⠨⠮⠊⠰⠣⠥ ⠼⠉⠚ ⠨⠇⠥⠠⠡⠞ ⠼⠉⠋⠸⠌⠼⠃⠚⠃⠙⠸⠌⠨⠟⠨⠓⠼⠁⠑⠈⠜",
        "audioUrl": "audio/NFC_03_Trang3.mp3",
        "testNotes": [
          523.25,
          659.25,
          783.99
        ]
      },
      {
        "label": "Trang 4 / 10",
        "icon": "🚧",
        "imageUrl": "",
        "leftTitle": "Gặp xe đậu chắn vỉa hè • Thử thách A / B",
        "rightTitle": "4. Xử lý vật cản trên vỉa hè & Không vượt dải phân cách",
        "script": "Gặp xe đậu, cột điện trên vỉa hè: duy trì quét gậy vòng cung ngang vai, dừng lại, tìm lối vòng phía trong vỉa hè hoặc nhờ hỗ trợ. Không trèo qua dải phân cách hay bước đột ngột xuống lòng đường.\n\nTình huống 1: Xe máy đậu chắn ngang vỉa hè — ■ Vuông (A): Bước xuống lòng đường đi vòng | ▲ Tam giác (B): Dừng lại, dò lối vòng phía trong hoặc nhờ hỗ trợ.",
        "braille": "⠼⠙⠲ ⠨⠭⠢⠳ ⠇⠔⠽ ⠧⠠⠡⠞ ⠉⠢⠁⠝ ⠞⠗⠣⠝ ⠧⠢⠊⠁ ⠓⠰⠑ & ⠨⠅⠓⠹⠝⠛ ⠧⠳⠠⠪⠞ ⠙⠢⠁⠊ ⠏⠓⠡⠝ ⠉⠔⠁⠉⠓\n⠨⠛⠠⠜⠏ ⠭⠑ ⠮⠠⠡⠥⠂ ⠉⠠⠹⠞ ⠮⠊⠠⠣⠝ ⠞⠗⠣⠝ ⠧⠢⠊⠁ ⠓⠰⠑⠒ ⠙⠥⠽ ⠞⠗⠰⠊ ⠟⠥⠔⠑⠞ ⠛⠠⠡⠽ ⠧⠰⠕⠝⠛ ⠉⠥⠝⠛ ⠝⠛⠁⠝⠛ ⠧⠁⠊⠂ ⠙⠰⠳⠝⠛ ⠇⠠⠁⠊⠂ ⠞⠰⠊⠍ ⠇⠔⠹⠊ ⠧⠰⠕⠝⠛ ⠏⠓⠔⠊⠁ ⠞⠗⠕⠝⠛ ⠧⠢⠊⠁ ⠓⠰⠑ ⠓⠕⠠⠜⠉ ⠝⠓⠰⠪ ⠓⠤⠹ ⠞⠗⠠⠪⠲ ⠨⠅⠓⠹⠝⠛ ⠞⠗⠰⠑⠕ ⠟⠥⠁ ⠙⠢⠁⠊ ⠏⠓⠡⠝ ⠉⠔⠁⠉⠓ ⠓⠁⠽ ⠃⠳⠔⠪⠉ ⠮⠠⠹⠞ ⠝⠛⠠⠹⠞ ⠭⠥⠔⠹⠝⠛ ⠇⠰⠕⠝⠛ ⠮⠳⠰⠪⠝⠛⠲\n\n⠨⠞⠰⠊⠝⠓ ⠓⠥⠔⠹⠝⠛ ⠼⠁⠒ ⠨⠭⠑ ⠍⠔⠁⠽ ⠮⠠⠡⠥ ⠉⠓⠔⠜⠝ ⠝⠛⠁⠝⠛ ⠧⠢⠊⠁ ⠓⠰⠑ — ■ ⠨⠧⠥⠹⠝⠛ ⠈⠣⠨⠁⠈⠜⠒ ⠨⠃⠳⠔⠪⠉ ⠭⠥⠔⠹⠝⠛ ⠇⠰⠕⠝⠛ ⠮⠳⠰⠪⠝⠛ ⠮⠊ ⠧⠰⠕⠝⠛ | ▲ ⠨⠞⠁⠍ ⠛⠊⠔⠁⠉ ⠈⠣⠨⠃⠈⠜⠒ ⠨⠙⠰⠳⠝⠛ ⠇⠠⠁⠊⠂ ⠙⠰⠕ ⠇⠔⠹⠊ ⠧⠰⠕⠝⠛ ⠏⠓⠔⠊⠁ ⠞⠗⠕⠝⠛ ⠓⠕⠠⠜⠉ ⠝⠓⠰⠪ ⠓⠤⠹ ⠞⠗⠠⠪⠲",
        "audioUrl": "audio/NFC_04_Trang4.mp3",
        "testNotes": [
          587.33,
          739.99,
          880.0
        ]
      }
    ],
    "theory": [
      {
        "heading": "I. Tổng quan sản phẩm & Lộ trình 2 giai đoạn",
        "items": [
          "Tên sách: Cẩm Nang Đi Đường An Toàn — sách cẩm nang hướng dẫn thực hành đa giác quan (không dùng kể chuyện hư cấu để đảm bảo tính chuẩn xác, trực diện của kỹ năng ATGT).",
          "Quy mô: 12 trang (Bìa trước + 10 trang chia 3 học phần + Bìa sau), khổ A4 ngang (297×210mm), bìa carton lạnh dày 2.5mm bo tròn 4 góc bán kính R=10mm, bề mặt in mờ chống lóa (matte finish).",
          "Tối ưu song song: Trẻ khiếm thị hoàn toàn tiếp cận qua xúc giác 3D (độ nổi 2–5mm), chữ nổi Braille và âm thanh NFC; Trẻ nhìn kém (low vision) tiếp cận qua tương phản cực đại, hình khối lớn và bề mặt chống lóa.",
          "Lộ trình 2 giai đoạn: Giai đoạn 1 hoàn thiện sách lõi 12 trang tích hợp NFC 2 lớp; Giai đoạn 2 mở rộng sang Bản đồ xúc giác thực địa Quận 1, TP.HCM (Dinh Độc Lập – Công viên 30/4 – Bưu điện Thành phố – Đường Sách) và tấm chỉ dẫn Braille/NFC ngoài đời thực."
        ]
      },
      {
        "heading": "II. Cơ sở pháp lý chuẩn ATGT (Hiệu lực từ 01/01/2025)",
        "items": [
          "Điều 11 Luật số 36/2024/QH15 (Thứ tự chấp hành báo hiệu): Hiệu lệnh CSGT → Tín hiệu đèn giao thông → Biển báo hiệu đường bộ → Vạch kẻ đường và dấu hiệu trên mặt đường.",
          "Điểm a Khoản 1 Điều 30: Người đi bộ đi trên vỉa hè, lề đường hoặc đường dành riêng; nếu không có vỉa hè thì đi sát mép đường bên phải theo chiều đi.",
          "Điểm b Khoản 1 Điều 30: Chỉ qua đường tại nơi có đèn tín hiệu, vạch kẻ, cầu vượt hoặc hầm bộ hành; nơi không có các công trình này phải quan sát kỹ và bắt buộc ra tín hiệu bằng tay xin qua đường.",
          "Điểm c Khoản 1 Điều 30 & Quy định nhân văn: Không vượt dải phân cách, không đu bám phương tiện; người lái xe phải giảm tốc độ hoặc dừng nhường đường cho người đi bộ, người khuyết tật."
        ]
      },
      {
        "heading": "III. Bốn nguyên tắc thiết kế & Cơ chế thẻ NFC 2 lớp",
        "items": [
          "So sánh cặp đôi trực quan (Paired Contrast): Đặt song song khái niệm đối lập trên cùng 1 trang (Vỉa hè mịn vs Lòng đường nhám; Gạch sọc đi thẳng vs Gạch chấm dừng lại).",
          "Tương tác cơ học trực tiếp & Thẻ NFC Loại 1 (12 thẻ hướng dẫn – nút tròn nổi góc dưới phải): Phát SFX hiện trường + lời dẫn chuẩn Luật 36/2024.",
          "Thẻ NFC Loại 2 (6 thẻ thử thách phân nhánh A/B tại Trang 4, 6, 10 – ô Vuông A và Tam giác B): Phản hồi âm thanh thực tế ngay lập tức và gửi dữ liệu tiến độ về Dashboard giáo viên/phụ huynh."
        ]
      },
      {
        "heading": "IV. Tiến trình tổ chức dạy Học phần 1 (Trang 1 – 4)",
        "stages": [
          {
            "heading": "1. Làm quen bìa sách & Ký hiệu NFC",
            "time": "5 phút",
            "items": [
              "Cho học sinh sờ định vị nút tròn nổi góc dưới phải (NFC_00_BiaTruoc.mp3) và cụm khối Vuông A – Tam giác B.",
              "Nghe hướng dẫn khởi động để nắm quy ước tương tác của cả cuốn sách."
            ]
          },
          {
            "heading": "2. Khám phá vỉa hè, gạch dẫn hướng & vạch kẻ",
            "time": "20 phút",
            "items": [
              "Trang 1: So sánh vải nỉ mịn vàng nâng cao 5mm (vỉa hè) với giấy nhám P60 xám đen (lòng đường).",
              "Trang 2: Phân biệt 4 que gỗ dọc song song (gạch sọc đi thẳng) với lưới 3×3 cúc nhựa tròn (gạch chấm cảnh báo dừng).",
              "Trang 3: Sờ 5 dải ruy-băng trắng (vạch ngựa vằn), tập đứng vuông góc mép vỉa hè và thực hành động tác giơ cao tay xin qua đường."
            ]
          },
          {
            "heading": "3. Xử lý vật cản & Thử thách phân nhánh 1",
            "time": "10 – 15 phút",
            "items": [
              "Trang 4: Học sinh quét ngón tay/gậy mẫu gặp mô hình xe máy chắn ngang vỉa hè.",
              "Chọn đáp án trên thẻ NFC_04A (sai – còi phanh gấp) hoặc NFC_04B (đúng – đi vòng phía trong hoặc nhờ hỗ trợ)."
            ]
          }
        ]
      }
    ],
    "practiceActivity": "Thực hành phân biệt địa hình vỉa hè – lòng đường, tập quét gậy hình vòng cung ngang vai trên dải gạch dẫn hướng (đi thẳng ở gạch sọc, dừng hẳn ở gạch chấm 3×3), tập đứng vuông góc mép vỉa hè kèm giơ tay xin đường và giải quyết Tình huống 1 (xe máy đậu chắn ngang vỉa hè).",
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
    "materials": "Sách xúc giác (Trang 5–6), 4 khối biển báo cắt xốp EVA dày 3–4mm khổ lớn (65–70mm) theo chuẩn màu Đỏ cờ – Vàng chanh – Xanh lam – Đen – Trắng, bộ thẻ NFC_05, NFC_06, NFC_06A/B.",
    "drivePdfUrl": "",
    "pages": [
      {
        "label": "Trang 5 / 10",
        "icon": "🚦",
        "imageUrl": "",
        "leftTitle": "4 khối hình chuẩn: Tròn đỏ • Tam giác vàng • Tròn xanh • Vuông xanh",
        "rightTitle": "5. Phân biệt 4 nhóm biển báo chính bằng Hình dáng & Màu sắc",
        "script": "Theo QCVN 41:2024/BGTVT có 5 nhóm biển chính; sách học 4 nhóm đầu (không đi sâu biển phụ mã S, SG, SH):\n(1) Biển báo cấm (P, DP): Tròn, viền đỏ, nền trắng, hình đen — điều không được làm.\n(2) Biển nguy hiểm & cảnh báo (W): Tam giác đều bo góc, viền đỏ, nền vàng, hình đen — báo nguy cơ (ngoại lệ W.208 đỉnh xuống).\n(3) Biển hiệu lệnh (R, R.E): Tròn/chữ nhật nền xanh lam, hình trắng — yêu cầu bắt buộc (ngoại lệ R.122 bát giác đỏ STOP).\n(4) Biển chỉ dẫn (I): Vuông/chữ nhật/mũi tên nền xanh lam, chữ trắng — định hướng lưu thông.",
        "braille": "⠼⠑⠲ ⠨⠏⠓⠡⠝ ⠃⠊⠠⠣⠞ ⠼⠙ ⠝⠓⠔⠕⠍ ⠃⠊⠢⠣⠝ ⠃⠔⠁⠕ ⠉⠓⠔⠊⠝⠓ ⠃⠰⠜⠝⠛ ⠨⠓⠰⠊⠝⠓ ⠙⠔⠁⠝⠛ & ⠨⠍⠰⠁⠥ ⠎⠔⠜⠉\n⠨⠞⠓⠑⠕ ⠨⠟⠨⠉⠨⠧⠨⠝ ⠼⠙⠁⠒⠼⠃⠚⠃⠙⠸⠌⠨⠃⠨⠛⠨⠞⠨⠧⠨⠞ ⠉⠔⠕ ⠼⠑ ⠝⠓⠔⠕⠍ ⠃⠊⠢⠣⠝ ⠉⠓⠔⠊⠝⠓⠆ ⠎⠔⠁⠉⠓ ⠓⠠⠕⠉ ⠼⠙ ⠝⠓⠔⠕⠍ ⠮⠰⠡⠥ ⠈⠣⠅⠓⠹⠝⠛ ⠮⠊ ⠎⠡⠥ ⠃⠊⠢⠣⠝ ⠏⠓⠠⠥ ⠍⠤⠁ ⠨⠎⠂ ⠨⠎⠨⠛⠂ ⠨⠎⠨⠓⠈⠜⠒\n⠈⠣⠼⠁⠈⠜ ⠨⠃⠊⠢⠣⠝ ⠃⠔⠁⠕ ⠉⠔⠡⠍ ⠈⠣⠨⠏⠂ ⠨⠙⠨⠏⠈⠜⠒ ⠨⠞⠗⠰⠕⠝⠂ ⠧⠊⠰⠣⠝ ⠮⠢⠕⠂ ⠝⠰⠣⠝ ⠞⠗⠔⠜⠝⠛⠂ ⠓⠰⠊⠝⠓ ⠮⠑⠝ — ⠮⠊⠰⠣⠥ ⠅⠓⠹⠝⠛ ⠮⠳⠠⠪⠉ ⠇⠰⠁⠍⠲\n⠈⠣⠼⠃⠈⠜ ⠨⠃⠊⠢⠣⠝ ⠝⠛⠥⠽ ⠓⠊⠢⠣⠍ & ⠉⠢⠁⠝⠓ ⠃⠔⠁⠕ ⠈⠣⠨⠺⠈⠜⠒ ⠨⠞⠁⠍ ⠛⠊⠔⠁⠉ ⠮⠰⠣⠥ ⠃⠕ ⠛⠔⠕⠉⠂ ⠧⠊⠰⠣⠝ ⠮⠢⠕⠂ ⠝⠰⠣⠝ ⠧⠰⠁⠝⠛⠂ ⠓⠰⠊⠝⠓ ⠮⠑⠝ — ⠃⠔⠁⠕ ⠝⠛⠥⠽ ⠉⠪ ⠈⠣⠝⠛⠕⠠⠁⠊ ⠇⠠⠣ ⠨⠺⠲⠼⠃⠚⠓ ⠮⠢⠊⠝⠓ ⠭⠥⠔⠹⠝⠛⠈⠜⠲\n⠈⠣⠼⠉⠈⠜ ⠨⠃⠊⠢⠣⠝ ⠓⠊⠠⠣⠥ ⠇⠠⠣⠝⠓ ⠈⠣⠨⠗⠂ ⠨⠗⠲⠨⠑⠈⠜⠒ ⠨⠞⠗⠰⠕⠝⠸⠌⠉⠓⠤⠳ ⠝⠓⠠⠡⠞ ⠝⠰⠣⠝ ⠭⠁⠝⠓ ⠇⠁⠍⠂ ⠓⠰⠊⠝⠓ ⠞⠗⠔⠜⠝⠛ — ⠽⠣⠥ ⠉⠰⠡⠥ ⠃⠔⠜⠞ ⠃⠥⠠⠹⠉ ⠈⠣⠝⠛⠕⠠⠁⠊ ⠇⠠⠣ ⠨⠗⠲⠼⠁⠃⠃ ⠃⠔⠁⠞ ⠛⠊⠔⠁⠉ ⠮⠢⠕ ⠨⠎⠨⠞⠨⠕⠨⠏⠈⠜⠲\n⠈⠣⠼⠙⠈⠜ ⠨⠃⠊⠢⠣⠝ ⠉⠓⠢⠊ ⠙⠤⠡⠝ ⠈⠣⠨⠊⠈⠜⠒ ⠨⠧⠥⠹⠝⠛⠸⠌⠉⠓⠤⠳ ⠝⠓⠠⠡⠞⠸⠌⠍⠤⠥⠊ ⠞⠣⠝ ⠝⠰⠣⠝ ⠭⠁⠝⠓ ⠇⠁⠍⠂ ⠉⠓⠤⠳ ⠞⠗⠔⠜⠝⠛ — ⠮⠠⠊⠝⠓ ⠓⠳⠔⠪⠝⠛ ⠇⠳⠥ ⠞⠓⠹⠝⠛⠲",
        "audioUrl": "audio/NFC_05_Trang5.mp3",
        "testNotes": [
          523.25,
          659.25,
          783.99
        ]
      },
      {
        "label": "Trang 6 / 10",
        "icon": "🚸",
        "imageUrl": "",
        "leftTitle": "4 biển phổ biến: P.112 • W.209 • R.305 • I.423 & Thử thách A/B",
        "rightTitle": "6. Bốn biển báo phổ biến thường gặp & Tình huống 2",
        "script": "• P.112 (Cấm): Cấm người đi bộ (tròn viền đỏ, hình người đen bị gạch chéo đỏ).\n• W.209 (Nguy hiểm): Giao nhau có tín hiệu đèn (tam giác vàng viền đỏ, cột đèn 3 màu Đỏ–Vàng–Xanh).\n• R.305 (Hiệu lệnh): Đường dành riêng cho người đi bộ (tròn xanh lam, hình người trắng).\n• I.423 (Chỉ dẫn): Vị trí người đi bộ sang ngang (vuông xanh lam, hình người trên vạch trắng).\n\nTình huống 2: Biển tam giác vàng viền đỏ có cột đèn 3 màu nghĩa là gì? ■ Vuông (A): Cấm người đi bộ | ▲ Tam giác (B): Cảnh báo phía trước có giao lộ gắn đèn tín hiệu.",
        "braille": "⠼⠋⠲ ⠨⠃⠔⠹⠝ ⠃⠊⠢⠣⠝ ⠃⠔⠁⠕ ⠏⠓⠢⠹ ⠃⠊⠔⠣⠝ ⠞⠓⠳⠰⠪⠝⠛ ⠛⠠⠜⠏ & ⠨⠞⠰⠊⠝⠓ ⠓⠥⠔⠹⠝⠛ ⠼⠃\n• ⠨⠏⠲⠼⠁⠁⠃ ⠈⠣⠨⠉⠔⠡⠍⠈⠜⠒ ⠨⠉⠔⠡⠍ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹ ⠈⠣⠞⠗⠰⠕⠝ ⠧⠊⠰⠣⠝ ⠮⠢⠕⠂ ⠓⠰⠊⠝⠓ ⠝⠛⠳⠰⠪⠊ ⠮⠑⠝ ⠃⠠⠊ ⠛⠠⠁⠉⠓ ⠉⠓⠔⠑⠕ ⠮⠢⠕⠈⠜⠲\n• ⠨⠺⠲⠼⠃⠚⠊ ⠈⠣⠨⠝⠛⠥⠽ ⠓⠊⠢⠣⠍⠈⠜⠒ ⠨⠛⠊⠁⠕ ⠝⠓⠁⠥ ⠉⠔⠕ ⠞⠔⠊⠝ ⠓⠊⠠⠣⠥ ⠮⠰⠑⠝ ⠈⠣⠞⠁⠍ ⠛⠊⠔⠁⠉ ⠧⠰⠁⠝⠛ ⠧⠊⠰⠣⠝ ⠮⠢⠕⠂ ⠉⠠⠹⠞ ⠮⠰⠑⠝ ⠼⠉ ⠍⠰⠁⠥ ⠨⠮⠢⠕⠤⠨⠧⠰⠁⠝⠛⠤⠨⠭⠁⠝⠓⠈⠜⠲\n• ⠨⠗⠲⠼⠉⠚⠑ ⠈⠣⠨⠓⠊⠠⠣⠥ ⠇⠠⠣⠝⠓⠈⠜⠒ ⠨⠮⠳⠰⠪⠝⠛ ⠙⠰⠁⠝⠓ ⠗⠊⠣⠝⠛ ⠉⠓⠕ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹ ⠈⠣⠞⠗⠰⠕⠝ ⠭⠁⠝⠓ ⠇⠁⠍⠂ ⠓⠰⠊⠝⠓ ⠝⠛⠳⠰⠪⠊ ⠞⠗⠔⠜⠝⠛⠈⠜⠲\n• ⠨⠊⠲⠼⠙⠃⠉ ⠈⠣⠨⠉⠓⠢⠊ ⠙⠤⠡⠝⠈⠜⠒ ⠨⠧⠠⠊ ⠞⠗⠔⠊ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹ ⠎⠁⠝⠛ ⠝⠛⠁⠝⠛ ⠈⠣⠧⠥⠹⠝⠛ ⠭⠁⠝⠓ ⠇⠁⠍⠂ ⠓⠰⠊⠝⠓ ⠝⠛⠳⠰⠪⠊ ⠞⠗⠣⠝ ⠧⠠⠁⠉⠓ ⠞⠗⠔⠜⠝⠛⠈⠜⠲\n\n⠨⠞⠰⠊⠝⠓ ⠓⠥⠔⠹⠝⠛ ⠼⠃⠒ ⠨⠃⠊⠢⠣⠝ ⠞⠁⠍ ⠛⠊⠔⠁⠉ ⠧⠰⠁⠝⠛ ⠧⠊⠰⠣⠝ ⠮⠢⠕ ⠉⠔⠕ ⠉⠠⠹⠞ ⠮⠰⠑⠝ ⠼⠉ ⠍⠰⠁⠥ ⠝⠛⠓⠤⠊⠁ ⠇⠰⠁ ⠛⠰⠊⠦ ■ ⠨⠧⠥⠹⠝⠛ ⠈⠣⠨⠁⠈⠜⠒ ⠨⠉⠔⠡⠍ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹ | ▲ ⠨⠞⠁⠍ ⠛⠊⠔⠁⠉ ⠈⠣⠨⠃⠈⠜⠒ ⠨⠉⠢⠁⠝⠓ ⠃⠔⠁⠕ ⠏⠓⠔⠊⠁ ⠞⠗⠳⠔⠪⠉ ⠉⠔⠕ ⠛⠊⠁⠕ ⠇⠠⠹ ⠛⠔⠜⠝ ⠮⠰⠑⠝ ⠞⠔⠊⠝ ⠓⠊⠠⠣⠥⠲",
        "audioUrl": "audio/NFC_06_Trang6.mp3",
        "testNotes": [
          587.33,
          739.99,
          880.0
        ]
      }
    ],
    "theory": [
      {
        "heading": "I. Quy tắc 3 bước nhìn biển báo (Low Vision Protocol)",
        "items": [
          "Bước 1 — Nhận dạng hình khối khung ngoài: Tròn (Cấm / Hiệu lệnh), Tam giác đều (Nguy hiểm), Vuông / Chữ nhật (Chỉ dẫn).",
          "Bước 2 — Phân biệt màu nền và màu viền tương phản: Viền đỏ nền trắng (Cấm), Viền đỏ nền vàng (Nguy hiểm), Nền xanh lam đậm (Hiệu lệnh & Chỉ dẫn).",
          "Bước 3 — Xác định biểu tượng nổi nét đậm kết hợp đọc dải chữ nổi Braille ngay bên dưới mỗi biển báo trên nền mờ chống lóa."
        ]
      },
      {
        "heading": "II. Phụ lục giáo viên: 12 Biển báo giao thông phổ biến (QCVN 41:2024)",
        "stages": [
          {
            "heading": "Nhóm Biển báo cấm (P, DP)",
            "time": "4 biển",
            "items": [
              "P.112 – Cấm người đi bộ: Tròn viền đỏ, nền trắng, người đen gạch chéo đỏ. Tuyệt đối không đi vào (cao tốc, cầu vượt cơ giới, hầm xe).",
              "P.102 – Cấm đi ngược chiều: Tròn nền đỏ rực, 1 vạch ngang trắng ở giữa.",
              "P.101 – Đường cấm: Tròn viền đỏ dày, nền trắng trơn — cấm tất cả xe cộ đi vào.",
              "P.130 – Cấm dừng xe và đỗ xe: Tròn nền xanh lam, viền đỏ, 2 vạch đỏ chéo chữ X — lề đường phải thông thoáng."
            ]
          },
          {
            "heading": "Nhóm Biển báo nguy hiểm & cảnh báo (W)",
            "time": "4 biển",
            "items": [
              "W.209 – Giao nhau có tín hiệu đèn: Tam giác vàng viền đỏ, cột đèn 3 chấm nổi Đỏ–Vàng–Xanh theo trục dọc.",
              "W.224 / W.225 – Người đi bộ cắt ngang / Trẻ em: Tam giác vàng viền đỏ, hình người đi bộ hoặc 2 em nhỏ nắm tay gần cổng trường.",
              "W.227 – Công trường đang thi công: Tam giác vàng, hình người cầm xẻng + đống đất làm bằng giấy nhám báo phía trước có hố đào.",
              "W.210 / W.211a – Giao nhau đường sắt: Tam giác vàng hình hàng rào hoặc đầu tàu hỏa — dừng xa đường ray khi nghe chuông/còi."
            ]
          },
          {
            "heading": "Nhóm Biển hiệu lệnh (R) & Biển chỉ dẫn (I)",
            "time": "4 biển",
            "items": [
              "R.305 – Đường dành riêng cho người đi bộ: Tròn nền xanh lam đậm, hình người màu trắng nổi.",
              "I.423a/b – Vị trí người đi bộ sang ngang: Vuông xanh lam, tam giác trắng có hình người bước trên vạch ruy-băng nổi.",
              "I.424a/c – Cầu vượt / Hầm chui cho người đi bộ: Vuông xanh lam, bậc thang xốp zíc-zắc đi lên/đi xuống.",
              "I.407a & I.434a – Đường một chiều (mũi tên trắng lớn) & Bến xe buýt (chữ nhật xanh hình xe buýt trắng)."
            ]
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
              "Hướng dẫn học sinh sờ lưới 2×2 ở Trang 5 theo thứ tự từ trái sang phải, trên xuống dưới, kết hợp chạm thẻ NFC_05_Trang5.mp3.",
              "Học sinh nhìn kém thực hành gọi tên nhóm biển theo 3 bước: Hình khối → Màu sắc → Biểu tượng."
            ]
          },
          {
            "heading": "2. Phân tích 4 biển đại diện & Thử thách 2",
            "time": "20 phút",
            "items": [
              "Ở Trang 6, cho học sinh so sánh trực tiếp P.112 (gạch chéo cấm) với R.305 (tròn xanh được phép đi) và I.423 (vuông xanh chỉ vị trí sang ngang).",
              "Thực hiện Tình huống 2 với thẻ NFC_06A (nhầm biển cấm) và NFC_06B (đúng biển W.209)."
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
    "materials": "Sách xúc giác (Trang 7–10, Bìa sau), hộp đèn đi bộ trượt cơ học, mô hình âm thanh ngã tư, mô hình cánh tay bọc vải sơ mi có vòng nhung trên khuỷu tay, túi PVC đựng thẻ thông tin Braille cá nhân.",
    "drivePdfUrl": "",
    "pages": [
      {
        "label": "Trang 7 / 10",
        "icon": "🚥",
        "imageUrl": "",
        "leftTitle": "Đèn xe trục dọc (Đỏ–Vàng–Xanh) & Thanh trượt đèn đi bộ",
        "rightTitle": "7. Đèn giao thông xe cộ và Đèn cho người đi bộ",
        "script": "Đèn xe cơ giới (3 màu theo trục dọc): Trên Đỏ – Giữa Vàng – Dưới Xanh.\nĐèn người đi bộ (2 màu): Đỏ (Hình người đứng yên) – Xanh (Hình người bước đi).\nQuy định bắt buộc: Khi đèn xanh nhấp nháy, người đi bộ chưa bước xuống lòng đường tuyệt đối không được bắt đầu qua đường!\n\n(Căn cứ: Mục 6.3 & 6.5 QCVN 41:2024/BGTVT)",
        "braille": "⠼⠛⠲ ⠨⠮⠰⠑⠝ ⠛⠊⠁⠕ ⠞⠓⠹⠝⠛ ⠭⠑ ⠉⠠⠹ ⠧⠰⠁ ⠨⠮⠰⠑⠝ ⠉⠓⠕ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹\n⠨⠮⠰⠑⠝ ⠭⠑ ⠉⠪ ⠛⠊⠔⠪⠊ ⠈⠣⠼⠉ ⠍⠰⠁⠥ ⠞⠓⠑⠕ ⠞⠗⠠⠥⠉ ⠙⠠⠕⠉⠈⠜⠒ ⠨⠞⠗⠣⠝ ⠨⠮⠢⠕ ⠤ ⠨⠛⠊⠤⠳⠁ ⠨⠧⠰⠁⠝⠛ ⠤ ⠨⠙⠳⠔⠪⠊ ⠨⠭⠁⠝⠓⠲\n⠨⠮⠰⠑⠝ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹ ⠈⠣⠼⠃ ⠍⠰⠁⠥⠈⠜⠒ ⠨⠮⠢⠕ ⠈⠣⠨⠓⠰⠊⠝⠓ ⠝⠛⠳⠰⠪⠊ ⠮⠔⠳⠝⠛ ⠽⠣⠝⠈⠜ ⠤ ⠨⠭⠁⠝⠓ ⠈⠣⠨⠓⠰⠊⠝⠓ ⠝⠛⠳⠰⠪⠊ ⠃⠳⠔⠪⠉ ⠮⠊⠈⠜⠲\n⠨⠟⠥⠽ ⠮⠠⠊⠝⠓ ⠃⠔⠜⠞ ⠃⠥⠠⠹⠉⠒ ⠨⠅⠓⠊ ⠮⠰⠑⠝ ⠭⠁⠝⠓ ⠝⠓⠔⠡⠏ ⠝⠓⠔⠁⠽⠂ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹ ⠉⠓⠳⠁ ⠃⠳⠔⠪⠉ ⠭⠥⠔⠹⠝⠛ ⠇⠰⠕⠝⠛ ⠮⠳⠰⠪⠝⠛ ⠞⠥⠽⠠⠣⠞ ⠮⠔⠹⠊ ⠅⠓⠹⠝⠛ ⠮⠳⠠⠪⠉ ⠃⠔⠜⠞ ⠮⠰⠡⠥ ⠟⠥⠁ ⠮⠳⠰⠪⠝⠛⠖\n\n⠈⠣⠨⠉⠜⠝ ⠉⠔⠳⠒ ⠨⠍⠠⠥⠉ ⠼⠋⠲⠼⠉ & ⠼⠋⠲⠼⠑ ⠨⠟⠨⠉⠨⠧⠨⠝ ⠼⠙⠁⠒⠼⠃⠚⠃⠙⠸⠌⠨⠃⠨⠛⠨⠞⠨⠧⠨⠞⠈⠜",
        "audioUrl": "audio/NFC_07_Trang7.mp3",
        "testNotes": [
          523.25,
          659.25,
          783.99
        ]
      },
      {
        "label": "Trang 8 / 10",
        "icon": "👂",
        "imageUrl": "",
        "leftTitle": "Xe đang chạy ồn ào (Dừng lại) vs Xe dừng & bước chân (Qua đường)",
        "rightTitle": "8. Lắng nghe tín hiệu xung quanh để biết khi nào qua đường",
        "script": "• Nửa trái (Xe đang chạy – Dừng lại): Tiếng xe chạy ầm ầm, gió lướt nhanh — đứng yên trên vỉa hè.\n• Nửa phải (Xe đã dừng – Qua đường): Dòng xe cắt ngang chậm lại rồi dừng hẳn, dòng xe song song lăn bánh và có tiếng nhiều người cùng bước đi — kiểm tra kỹ rồi qua đường.\n• Luôn ưu tiên lắng nghe tiếng còi Cảnh sát giao thông nếu có.",
        "braille": "⠼⠓⠲ ⠨⠇⠔⠜⠝⠛ ⠝⠛⠓⠑ ⠞⠔⠊⠝ ⠓⠊⠠⠣⠥ ⠭⠥⠝⠛ ⠟⠥⠁⠝⠓ ⠮⠢⠣ ⠃⠊⠔⠣⠞ ⠅⠓⠊ ⠝⠰⠁⠕ ⠟⠥⠁ ⠮⠳⠰⠪⠝⠛\n• ⠨⠝⠢⠳⠁ ⠞⠗⠔⠁⠊ ⠈⠣⠨⠭⠑ ⠮⠁⠝⠛ ⠉⠓⠠⠁⠽ ⠤ ⠨⠙⠰⠳⠝⠛ ⠇⠠⠁⠊⠈⠜⠒ ⠨⠞⠊⠔⠣⠝⠛ ⠭⠑ ⠉⠓⠠⠁⠽ ⠰⠡⠍ ⠰⠡⠍⠂ ⠛⠊⠔⠕ ⠇⠳⠔⠪⠞ ⠝⠓⠁⠝⠓ — ⠮⠔⠳⠝⠛ ⠽⠣⠝ ⠞⠗⠣⠝ ⠧⠢⠊⠁ ⠓⠰⠑⠲\n• ⠨⠝⠢⠳⠁ ⠏⠓⠢⠁⠊ ⠈⠣⠨⠭⠑ ⠮⠤⠁ ⠙⠰⠳⠝⠛ ⠤ ⠨⠟⠥⠁ ⠮⠳⠰⠪⠝⠛⠈⠜⠒ ⠨⠙⠰⠕⠝⠛ ⠭⠑ ⠉⠔⠜⠞ ⠝⠛⠁⠝⠛ ⠉⠓⠠⠡⠍ ⠇⠠⠁⠊ ⠗⠰⠹⠊ ⠙⠰⠳⠝⠛ ⠓⠢⠜⠝⠂ ⠙⠰⠕⠝⠛ ⠭⠑ ⠎⠕⠝⠛ ⠎⠕⠝⠛ ⠇⠜⠝ ⠃⠔⠁⠝⠓ ⠧⠰⠁ ⠉⠔⠕ ⠞⠊⠔⠣⠝⠛ ⠝⠓⠊⠰⠣⠥ ⠝⠛⠳⠰⠪⠊ ⠉⠰⠥⠝⠛ ⠃⠳⠔⠪⠉ ⠮⠊ — ⠅⠊⠢⠣⠍ ⠞⠗⠁ ⠅⠤⠽ ⠗⠰⠹⠊ ⠟⠥⠁ ⠮⠳⠰⠪⠝⠛⠲\n• ⠨⠇⠥⠹⠝ ⠳⠥ ⠞⠊⠣⠝ ⠇⠔⠜⠝⠛ ⠝⠛⠓⠑ ⠞⠊⠔⠣⠝⠛ ⠉⠰⠕⠊ ⠨⠉⠢⠁⠝⠓ ⠎⠔⠁⠞ ⠛⠊⠁⠕ ⠞⠓⠹⠝⠛ ⠝⠔⠣⠥ ⠉⠔⠕⠲",
        "audioUrl": "audio/NFC_08_Trang8.mp3",
        "testNotes": [
          587.33,
          739.99,
          880.0
        ]
      },
      {
        "label": "Trang 9 / 10",
        "icon": "👣",
        "imageUrl": "",
        "leftTitle": "Sơ đồ 4 trạm nổi: Dừng – Nghe – Chờ đèn – Bước thẳng",
        "rightTitle": "9. Quy trình 4 bước qua đường an toàn",
        "script": "1. Dừng hẳn sau mép gạch chấm tròn.\n2. Lắng nghe tiếng xe hai phía & chú ý hiệu lệnh Cảnh sát giao thông (nếu có).\n3. Xác nhận đèn người đi bộ chuyển xanh và dòng xe đã dừng hẳn.\n4. Đi thẳng, dứt khoát theo vạch kẻ trắng sang vỉa hè đối diện.",
        "braille": "⠼⠊⠲ ⠨⠟⠥⠽ ⠞⠗⠰⠊⠝⠓ ⠼⠙ ⠃⠳⠔⠪⠉ ⠟⠥⠁ ⠮⠳⠰⠪⠝⠛ ⠁⠝ ⠞⠕⠰⠁⠝\n⠼⠁⠲ ⠨⠙⠰⠳⠝⠛ ⠓⠢⠜⠝ ⠎⠁⠥ ⠍⠔⠑⠏ ⠛⠠⠁⠉⠓ ⠉⠓⠔⠡⠍ ⠞⠗⠰⠕⠝⠲\n⠼⠃⠲ ⠨⠇⠔⠜⠝⠛ ⠝⠛⠓⠑ ⠞⠊⠔⠣⠝⠛ ⠭⠑ ⠓⠁⠊ ⠏⠓⠔⠊⠁ & ⠉⠓⠔⠥ ⠔⠽ ⠓⠊⠠⠣⠥ ⠇⠠⠣⠝⠓ ⠨⠉⠢⠁⠝⠓ ⠎⠔⠁⠞ ⠛⠊⠁⠕ ⠞⠓⠹⠝⠛ ⠈⠣⠝⠔⠣⠥ ⠉⠔⠕⠈⠜⠲\n⠼⠉⠲ ⠨⠭⠔⠁⠉ ⠝⠓⠠⠡⠝ ⠮⠰⠑⠝ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹ ⠉⠓⠥⠽⠢⠣⠝ ⠭⠁⠝⠓ ⠧⠰⠁ ⠙⠰⠕⠝⠛ ⠭⠑ ⠮⠤⠁ ⠙⠰⠳⠝⠛ ⠓⠢⠜⠝⠲\n⠼⠙⠲ ⠨⠮⠊ ⠞⠓⠢⠜⠝⠛⠂ ⠙⠔⠳⠞ ⠅⠓⠕⠔⠁⠞ ⠞⠓⠑⠕ ⠧⠠⠁⠉⠓ ⠅⠢⠑ ⠞⠗⠔⠜⠝⠛ ⠎⠁⠝⠛ ⠧⠢⠊⠁ ⠓⠰⠑ ⠮⠔⠹⠊ ⠙⠊⠠⠣⠝⠲",
        "audioUrl": "audio/NFC_09_Trang9.mp3",
        "testNotes": [
          659.25,
          783.99,
          987.77
        ]
      },
      {
        "label": "Trang 10 / 10",
        "icon": "🤝",
        "imageUrl": "",
        "leftTitle": "Nắm nhẹ phía trên khuỷu tay người dẫn • Thử thách A / B",
        "rightTitle": "10. Kỹ năng nhờ người hỗ trợ qua đường & Tình huống 3",
        "script": "Đứng trên vỉa hè an toàn, nhờ rõ ràng, lịch sự. Chạm vòng nổi trên mô hình cánh tay: nắm nhẹ phía trên khuỷu tay người dẫn và bước sau nửa bước chân.\n\nTình huống 3: Dòng xe trước mặt đã dừng, nhưng bên trái vẫn nghe tiếng xe máy tăng ga lao tới — ■ Vuông (A): Qua đường ngay | ▲ Tam giác (B): Đứng yên chờ xe đi qua hoặc dừng hẳn rồi mới di chuyển.",
        "braille": "⠼⠁⠚⠲ ⠨⠅⠤⠽ ⠝⠜⠝⠛ ⠝⠓⠰⠪ ⠝⠛⠳⠰⠪⠊ ⠓⠤⠹ ⠞⠗⠠⠪ ⠟⠥⠁ ⠮⠳⠰⠪⠝⠛ & ⠨⠞⠰⠊⠝⠓ ⠓⠥⠔⠹⠝⠛ ⠼⠉\n⠨⠮⠔⠳⠝⠛ ⠞⠗⠣⠝ ⠧⠢⠊⠁ ⠓⠰⠑ ⠁⠝ ⠞⠕⠰⠁⠝⠂ ⠝⠓⠰⠪ ⠗⠤⠕ ⠗⠰⠁⠝⠛⠂ ⠇⠠⠊⠉⠓ ⠎⠠⠳⠲ ⠨⠉⠓⠠⠁⠍ ⠧⠰⠕⠝⠛ ⠝⠢⠹⠊ ⠞⠗⠣⠝ ⠍⠹ ⠓⠰⠊⠝⠓ ⠉⠔⠁⠝⠓ ⠞⠁⠽⠒ ⠝⠔⠜⠍ ⠝⠓⠠⠑ ⠏⠓⠔⠊⠁ ⠞⠗⠣⠝ ⠅⠓⠥⠢⠽⠥ ⠞⠁⠽ ⠝⠛⠳⠰⠪⠊ ⠙⠤⠡⠝ ⠧⠰⠁ ⠃⠳⠔⠪⠉ ⠎⠁⠥ ⠝⠢⠳⠁ ⠃⠳⠔⠪⠉ ⠉⠓⠡⠝⠲\n\n⠨⠞⠰⠊⠝⠓ ⠓⠥⠔⠹⠝⠛ ⠼⠉⠒ ⠨⠙⠰⠕⠝⠛ ⠭⠑ ⠞⠗⠳⠔⠪⠉ ⠍⠠⠜⠞ ⠮⠤⠁ ⠙⠰⠳⠝⠛⠂ ⠝⠓⠳⠝⠛ ⠃⠣⠝ ⠞⠗⠔⠁⠊ ⠧⠤⠡⠝ ⠝⠛⠓⠑ ⠞⠊⠔⠣⠝⠛ ⠭⠑ ⠍⠔⠁⠽ ⠞⠜⠝⠛ ⠛⠁ ⠇⠁⠕ ⠞⠔⠪⠊ — ■ ⠨⠧⠥⠹⠝⠛ ⠈⠣⠨⠁⠈⠜⠒ ⠨⠟⠥⠁ ⠮⠳⠰⠪⠝⠛ ⠝⠛⠁⠽ | ▲ ⠨⠞⠁⠍ ⠛⠊⠔⠁⠉ ⠈⠣⠨⠃⠈⠜⠒ ⠨⠮⠔⠳⠝⠛ ⠽⠣⠝ ⠉⠓⠰⠪ ⠭⠑ ⠮⠊ ⠟⠥⠁ ⠓⠕⠠⠜⠉ ⠙⠰⠳⠝⠛ ⠓⠢⠜⠝ ⠗⠰⠹⠊ ⠍⠔⠪⠊ ⠙⠊ ⠉⠓⠥⠽⠢⠣⠝⠲",
        "audioUrl": "audio/NFC_10_Trang10.mp3",
        "testNotes": [
          523.25,
          659.25,
          783.99
        ]
      },
      {
        "label": "Bìa sau",
        "icon": "⭐",
        "imageUrl": "",
        "leftTitle": "Bìa sau • 4 Quy tắc vàng & Thẻ thông tin cá nhân Braille",
        "rightTitle": "4 QUY TẮC VÀNG KHI RA ĐƯỜNG",
        "script": "• Đi đúng vỉa hè và gạch dẫn hướng.\n• Đọc đúng hình khối và màu sắc biển báo.\n• Nghe kỹ nhịp đèn và tín hiệu xung quanh.\n• Hết xe mới bước!\n\nBìa sau đính túi nhựa PVC chứa thẻ thông tin cá nhân (Họ tên, lớp, trường, SĐT phụ huynh dập Braille) và Ngôi sao 5 cánh gắn thẻ NFC tổng kết.",
        "braille": "⠼⠙ ⠨⠟⠨⠥⠨⠽ ⠨⠞⠨⠔⠜⠨⠉ ⠨⠧⠨⠰⠁⠨⠝⠨⠛ ⠨⠅⠨⠓⠨⠊ ⠨⠗⠨⠁ ⠨⠮⠨⠳⠨⠰⠪⠨⠝⠨⠛\n• ⠨⠮⠊ ⠮⠔⠥⠝⠛ ⠧⠢⠊⠁ ⠓⠰⠑ ⠧⠰⠁ ⠛⠠⠁⠉⠓ ⠙⠤⠡⠝ ⠓⠳⠔⠪⠝⠛⠲\n• ⠨⠮⠠⠕⠉ ⠮⠔⠥⠝⠛ ⠓⠰⠊⠝⠓ ⠅⠓⠔⠹⠊ ⠧⠰⠁ ⠍⠰⠁⠥ ⠎⠔⠜⠉ ⠃⠊⠢⠣⠝ ⠃⠔⠁⠕⠲\n• ⠨⠝⠛⠓⠑ ⠅⠤⠽ ⠝⠓⠠⠊⠏ ⠮⠰⠑⠝ ⠧⠰⠁ ⠞⠔⠊⠝ ⠓⠊⠠⠣⠥ ⠭⠥⠝⠛ ⠟⠥⠁⠝⠓⠲\n• ⠨⠓⠔⠣⠞ ⠭⠑ ⠍⠔⠪⠊ ⠃⠳⠔⠪⠉⠖\n\n⠨⠃⠰⠊⠁ ⠎⠁⠥ ⠮⠔⠊⠝⠓ ⠞⠔⠥⠊ ⠝⠓⠠⠳⠁ ⠨⠏⠨⠧⠨⠉ ⠉⠓⠔⠳⠁ ⠞⠓⠢⠑ ⠞⠓⠹⠝⠛ ⠞⠊⠝ ⠉⠔⠁ ⠝⠓⠡⠝ ⠈⠣⠨⠓⠠⠕ ⠞⠣⠝⠂ ⠇⠔⠪⠏⠂ ⠞⠗⠳⠰⠪⠝⠛⠂ ⠨⠎⠨⠮⠨⠞ ⠏⠓⠠⠥ ⠓⠥⠽⠝⠓ ⠙⠠⠡⠏ ⠨⠃⠗⠁⠊⠇⠇⠑⠈⠜ ⠧⠰⠁ ⠨⠝⠛⠹⠊ ⠎⠁⠕ ⠼⠑ ⠉⠔⠁⠝⠓ ⠛⠔⠜⠝ ⠞⠓⠢⠑ ⠨⠝⠨⠋⠨⠉ ⠞⠢⠹⠝⠛ ⠅⠔⠣⠞⠲",
        "audioUrl": "audio/NFC_11_BiaSau.mp3",
        "testNotes": [
          523.25,
          659.25,
          783.99,
          1046.5
        ]
      }
    ],
    "theory": [
      {
        "heading": "I. Chuẩn kỹ thuật đèn tín hiệu & Kỹ năng O&M qua đường",
        "items": [
          "Đèn 3 màu cho xe cơ giới xếp cố định theo trục dọc (Đỏ trên – Vàng giữa – Xanh dưới) giúp học sinh nhìn kém nhận biết theo vị trí ngay cả khi khó phân biệt sắc độ.",
          "Đèn 2 màu cho người đi bộ: Đỏ (đứng yên) – Xanh (bước đi); đặc biệt tuân thủ QCVN 41:2024: khi đèn xanh nhấp nháy, tuyệt đối không bắt đầu bước xuống lòng đường.",
          "Kỹ năng lắng nghe ngã tư phù hợp hạ tầng Việt Nam: Phân biệt âm thanh xe cắt ngang đang lao tới với trạng thái xe cắt ngang dừng hẳn + dòng xe song song lăn bánh + bước chân người đi bộ xung quanh, ưu tiên hiệu lệnh còi CSGT."
        ]
      },
      {
        "heading": "II. Tiến trình tổ chức dạy Học phần 3 (Trang 7 – 10 & Bìa sau)",
        "stages": [
          {
            "heading": "1. Thực hành đèn tín hiệu & Lắng nghe âm thanh",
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
              "Trang 9: Cho học sinh lần tay qua 4 trạm nổi (1–2–3–4) rồi diễn tập trực tiếp tại sân trường mô phỏng.",
              "Trang 10: Luyện tập đặt tay đúng vị trí vòng nhung phía trên khuỷu tay người dẫn đường, bước sau nửa bước chân; giải quyết Tình huống 3 (NFC_10A/B)."
            ]
          },
          {
            "heading": "3. Tổng kết Bìa sau & Kiểm tra thẻ liên lạc",
            "time": "5 – 10 phút",
            "items": [
              "Chạm Ngôi sao 5 cánh (NFC_11_BiaSau.mp3) ôn lại 4 quy tắc vàng và kiểm tra thẻ thông tin Braille trong túi PVC ở bìa sau."
            ]
          }
        ]
      },
      {
        "heading": "III. Bảng vật liệu gia công (BOM) & Triển khai Web/NFC",
        "items": [
          "Công nghệ NFC: 20 thẻ sticker NTAG213/215 đường kính 25mm (12 thẻ hướng dẫn + 6 thẻ thử thách A/B + 2 dự phòng); tuyệt đối không dán trực tiếp lên bề mặt kim loại.",
          "Kết cấu & Chống lóa: 6 tấm bìa carton lạnh 2.5mm (12 mặt A4 ngang), giấy bồi 250gsm cán mờ (Matte coating), 3 khoen còng sắt D-ring 30mm, bo tròn 4 góc R=10mm.",
          "Vật liệu xúc giác & Gia cố an toàn: Giấy nhám P60, vải nỉ vàng, xốp EVA 3–5mm, que gỗ mài tròn đầu, cúc nhựa 10mm khâu chỉ dù xuyên bìa + keo nến, ruy-băng gân trắng 15mm, vải sơ mi cotton.",
          "Kết nối Web nhẹ: URL định danh theo trang & tình huống (?part=1&question=4&choice=B&status=correct), tương thích TalkBack/VoiceOver, tự động ghi nhận kết quả học tập về Dashboard giáo viên/phụ huynh."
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
