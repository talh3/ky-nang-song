// =========================================================================
// FILE CẤU HÌNH NỘI DUNG – CẨM NANG ĐI ĐƯỜNG AN TOÀN
// Ghi chú gắn file thu âm (MP3) sau này:
// - Sách nói: điền đường dẫn file vào audioUrl của từng trang trong pages[]
// - Câu hỏi thực hành: điền đường dẫn file vào audioUrl của từng câu trong quizzes[]
// - Ảnh riêng (nếu muốn thay SVG): điền đường dẫn file vào imageUrl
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
    "activities": "Phân biệt vỉa hè và lòng đường, nhận biết gạch dẫn hướng, lối sang đường và xử lý vật cản",
    "duration": "35 – 40 phút",
    "audience": "Học sinh khiếm thị Lớp 4–5, độ tuổi 9–11",
    "materials": "Sách Cẩm Nang Đi Đường An Toàn từ bìa trước đến trang 4, gậy dò đường, điện thoại để mở âm thanh hướng dẫn, mẫu vải nỉ vàng và giấy nhám minh họa.",
    "drivePdfUrl": "",
    "pages": [
      {
        "label": "Bìa trước",
        "icon": "📘",
        "imageUrl": "",
        "leftTitle": "Bìa trước • Cẩm Nang Đi Đường An Toàn",
        "rightTitle": "CẨM NANG ĐI ĐƯỜNG AN TOÀN",
        "script": "Hướng dẫn an toàn giao thông dành cho học sinh khiếm thị lớp 4–5.\n\n• Nút tròn nổi ở góc dưới bên phải mỗi trang dùng để chạm nghe hướng dẫn.\n• Hai ô nổi hình Vuông A và Tam giác B ở cuối trang 4, trang 6 và trang 10 dùng để chọn đáp án tình huống.",
        "braille": "⠨⠉⠨⠢⠡⠨⠍ ⠨⠝⠨⠁⠨⠝⠨⠛ ⠨⠮⠨⠊ ⠨⠮⠨⠳⠨⠰⠪⠨⠝⠨⠛ ⠨⠁⠨⠝ ⠨⠞⠨⠕⠨⠰⠁⠨⠝\n⠨⠓⠳⠔⠪⠝⠛ ⠙⠤⠡⠝ ⠁⠝ ⠞⠕⠰⠁⠝ ⠛⠊⠁⠕ ⠞⠓⠹⠝⠛ ⠙⠰⠁⠝⠓ ⠉⠓⠕ ⠓⠠⠕⠉ ⠎⠊⠝⠓ ⠅⠓⠊⠔⠣⠍ ⠞⠓⠠⠊ ⠇⠔⠪⠏ ⠼⠙⠤⠼⠑⠲\n\n⠤ ⠨⠝⠔⠥⠞ ⠞⠗⠰⠕⠝ ⠝⠢⠹⠊ ⠢⠪ ⠛⠔⠕⠉ ⠙⠳⠔⠪⠊ ⠃⠣⠝ ⠏⠓⠢⠁⠊ ⠍⠤⠹⠊ ⠞⠗⠁⠝⠛ ⠙⠰⠥⠝⠛ ⠮⠢⠣ ⠉⠓⠠⠁⠍ ⠝⠛⠓⠑ ⠓⠳⠔⠪⠝⠛ ⠙⠤⠡⠝⠲\n⠤ ⠨⠓⠁⠊ ⠹ ⠝⠢⠹⠊ ⠓⠰⠊⠝⠓ ⠨⠧⠥⠹⠝⠛ ⠨⠁ ⠧⠰⠁ ⠨⠞⠁⠍ ⠛⠊⠔⠁⠉ ⠨⠃ ⠢⠪ ⠉⠥⠔⠹⠊ ⠞⠗⠁⠝⠛ ⠼⠙⠂ ⠞⠗⠁⠝⠛ ⠼⠋ ⠧⠰⠁ ⠞⠗⠁⠝⠛ ⠼⠁⠚ ⠙⠰⠥⠝⠛ ⠮⠢⠣ ⠉⠓⠠⠕⠝ ⠮⠔⠁⠏ ⠔⠁⠝ ⠞⠰⠊⠝⠓ ⠓⠥⠔⠹⠝⠛⠲",
        "audioUrl": ""
      },
      {
        "label": "Trang 1 / 10",
        "icon": "🛣️",
        "imageUrl": "",
        "leftTitle": "Vỉa hè mịn và cao bên phải • Lòng đường nhám bên trái",
        "rightTitle": "1. Lề đường bình thường và Lòng đường",
        "script": "Vỉa hè nằm cao hơn, dành cho người đi bộ. Lòng đường dành cho xe chạy.\nKhi đi trên đường không có vỉa hè, em hãy đi sát mép đường bên phải theo chiều đi của mình.",
        "braille": "⠼⠁⠲ ⠨⠇⠰⠣ ⠮⠳⠰⠪⠝⠛ ⠃⠰⠊⠝⠓ ⠞⠓⠳⠰⠪⠝⠛ ⠧⠰⠁ ⠨⠇⠰⠕⠝⠛ ⠮⠳⠰⠪⠝⠛\n⠨⠧⠢⠊⠁ ⠓⠰⠑ ⠝⠰⠜⠍ ⠉⠁⠕ ⠓⠪⠝⠂ ⠙⠰⠁⠝⠓ ⠉⠓⠕ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹⠲ ⠨⠇⠰⠕⠝⠛ ⠮⠳⠰⠪⠝⠛ ⠙⠰⠁⠝⠓ ⠉⠓⠕ ⠭⠑ ⠉⠓⠠⠁⠽⠲\n⠨⠅⠓⠊ ⠮⠊ ⠞⠗⠣⠝ ⠮⠳⠰⠪⠝⠛ ⠅⠓⠹⠝⠛ ⠉⠔⠕ ⠧⠢⠊⠁ ⠓⠰⠑⠂ ⠑⠍ ⠓⠤⠁⠽ ⠮⠊ ⠎⠔⠁⠞ ⠍⠔⠑⠏ ⠮⠳⠰⠪⠝⠛ ⠃⠣⠝ ⠏⠓⠢⠁⠊ ⠞⠓⠑⠕ ⠉⠓⠊⠰⠣⠥ ⠮⠊ ⠉⠢⠥⠁ ⠍⠰⠊⠝⠓⠲",
        "audioUrl": ""
      },
      {
        "label": "Trang 2 / 10",
        "icon": "🦯",
        "imageUrl": "",
        "leftTitle": "Gạch sọc dọc đi thẳng • Gạch chấm tròn dừng lại",
        "rightTitle": "2. Lề đường có gạch dẫn hướng",
        "script": "Gạch sọc dọc báo hiệu lối đi thẳng an toàn.\nGạch chấm tròn nổi báo hiệu cần dừng lại vì sắp rẽ, sắp tới ngã tư hoặc phía trước có chướng ngại vật.",
        "braille": "⠼⠃⠲ ⠨⠇⠰⠣ ⠮⠳⠰⠪⠝⠛ ⠉⠔⠕ ⠛⠠⠁⠉⠓ ⠙⠤⠡⠝ ⠓⠳⠔⠪⠝⠛\n⠨⠛⠠⠁⠉⠓ ⠎⠠⠕⠉ ⠙⠠⠕⠉ ⠃⠔⠁⠕ ⠓⠊⠠⠣⠥ ⠇⠔⠹⠊ ⠮⠊ ⠞⠓⠢⠜⠝⠛ ⠁⠝ ⠞⠕⠰⠁⠝⠲\n⠨⠛⠠⠁⠉⠓ ⠉⠓⠔⠡⠍ ⠞⠗⠰⠕⠝ ⠝⠢⠹⠊ ⠃⠔⠁⠕ ⠓⠊⠠⠣⠥ ⠉⠰⠡⠝ ⠙⠰⠳⠝⠛ ⠇⠠⠁⠊ ⠧⠰⠊ ⠎⠔⠜⠏ ⠗⠤⠑⠂ ⠎⠔⠜⠏ ⠞⠔⠪⠊ ⠝⠛⠤⠁ ⠞⠳ ⠓⠕⠠⠜⠉ ⠏⠓⠔⠊⠁ ⠞⠗⠳⠔⠪⠉ ⠉⠔⠕ ⠉⠓⠳⠔⠪⠝⠛ ⠝⠛⠠⠁⠊ ⠧⠠⠡⠞⠲",
        "audioUrl": ""
      },
      {
        "label": "Trang 3 / 10",
        "icon": "🚶",
        "imageUrl": "",
        "leftTitle": "Vạch kẻ trắng, cầu vượt và tín hiệu giơ tay xin đường",
        "rightTitle": "3. Lối sang đường đúng luật",
        "script": "Chỉ qua đường tại nơi có vạch kẻ trắng, đèn tín hiệu, cầu vượt hoặc hầm đi bộ. Trước khi bước, đứng vuông góc với mép vỉa hè để giữ hướng thẳng.\nNếu nơi đó không có vạch kẻ hoặc đèn tín hiệu, em lắng nghe kỹ rồi giơ tay ra tín hiệu xin qua đường.",
        "braille": "⠼⠉⠲ ⠨⠇⠔⠹⠊ ⠎⠁⠝⠛ ⠮⠳⠰⠪⠝⠛ ⠮⠔⠥⠝⠛ ⠇⠥⠠⠡⠞\n⠨⠉⠓⠢⠊ ⠟⠥⠁ ⠮⠳⠰⠪⠝⠛ ⠞⠠⠁⠊ ⠝⠪⠊ ⠉⠔⠕ ⠧⠠⠁⠉⠓ ⠅⠢⠑ ⠞⠗⠔⠜⠝⠛⠂ ⠮⠰⠑⠝ ⠞⠔⠊⠝ ⠓⠊⠠⠣⠥⠂ ⠉⠰⠡⠥ ⠧⠳⠠⠪⠞ ⠓⠕⠠⠜⠉ ⠓⠰⠡⠍ ⠮⠊ ⠃⠠⠹⠲ ⠨⠞⠗⠳⠔⠪⠉ ⠅⠓⠊ ⠃⠳⠔⠪⠉⠂ ⠮⠔⠳⠝⠛ ⠧⠥⠹⠝⠛ ⠛⠔⠕⠉ ⠧⠔⠪⠊ ⠍⠔⠑⠏ ⠧⠢⠊⠁ ⠓⠰⠑ ⠮⠢⠣ ⠛⠊⠤⠳ ⠓⠳⠔⠪⠝⠛ ⠞⠓⠢⠜⠝⠛⠲\n⠨⠝⠔⠣⠥ ⠝⠪⠊ ⠮⠔⠕ ⠅⠓⠹⠝⠛ ⠉⠔⠕ ⠧⠠⠁⠉⠓ ⠅⠢⠑ ⠓⠕⠠⠜⠉ ⠮⠰⠑⠝ ⠞⠔⠊⠝ ⠓⠊⠠⠣⠥⠂ ⠑⠍ ⠇⠔⠜⠝⠛ ⠝⠛⠓⠑ ⠅⠤⠽ ⠗⠰⠹⠊ ⠛⠊⠪ ⠞⠁⠽ ⠗⠁ ⠞⠔⠊⠝ ⠓⠊⠠⠣⠥ ⠭⠊⠝ ⠟⠥⠁ ⠮⠳⠰⠪⠝⠛⠲",
        "audioUrl": ""
      },
      {
        "label": "Trang 4 / 10",
        "icon": "🚧",
        "imageUrl": "",
        "leftTitle": "Gặp xe đậu chắn ngang vỉa hè",
        "rightTitle": "4. Xử lý vật cản trên vỉa hè",
        "script": "Khi gặp xe đậu hoặc cột điện trên vỉa hè, em quét gậy đều ngang vai, dừng lại rồi tìm lối vòng phía trong vỉa hè hoặc nhờ người hỗ trợ. Không trèo qua dải phân cách hay bước đột ngột xuống lòng đường.\n\nTình huống 1: Xe máy đậu chắn ngang vỉa hè.\n• Ô Vuông A: Bước xuống lòng đường đi vòng.\n• Ô Tam giác B: Dừng lại, dò lối vòng phía trong hoặc nhờ hỗ trợ.",
        "braille": "⠼⠙⠲ ⠨⠭⠢⠳ ⠇⠔⠽ ⠧⠠⠡⠞ ⠉⠢⠁⠝ ⠞⠗⠣⠝ ⠧⠢⠊⠁ ⠓⠰⠑\n⠨⠅⠓⠊ ⠛⠠⠜⠏ ⠭⠑ ⠮⠠⠡⠥ ⠓⠕⠠⠜⠉ ⠉⠠⠹⠞ ⠮⠊⠠⠣⠝ ⠞⠗⠣⠝ ⠧⠢⠊⠁ ⠓⠰⠑⠂ ⠑⠍ ⠟⠥⠔⠑⠞ ⠛⠠⠡⠽ ⠮⠰⠣⠥ ⠝⠛⠁⠝⠛ ⠧⠁⠊⠂ ⠙⠰⠳⠝⠛ ⠇⠠⠁⠊ ⠗⠰⠹⠊ ⠞⠰⠊⠍ ⠇⠔⠹⠊ ⠧⠰⠕⠝⠛ ⠏⠓⠔⠊⠁ ⠞⠗⠕⠝⠛ ⠧⠢⠊⠁ ⠓⠰⠑ ⠓⠕⠠⠜⠉ ⠝⠓⠰⠪ ⠝⠛⠳⠰⠪⠊ ⠓⠤⠹ ⠞⠗⠠⠪⠲ ⠨⠅⠓⠹⠝⠛ ⠞⠗⠰⠑⠕ ⠟⠥⠁ ⠙⠢⠁⠊ ⠏⠓⠡⠝ ⠉⠔⠁⠉⠓ ⠓⠁⠽ ⠃⠳⠔⠪⠉ ⠮⠠⠹⠞ ⠝⠛⠠⠹⠞ ⠭⠥⠔⠹⠝⠛ ⠇⠰⠕⠝⠛ ⠮⠳⠰⠪⠝⠛⠲\n\n⠨⠞⠰⠊⠝⠓ ⠓⠥⠔⠹⠝⠛ ⠼⠁⠒ ⠨⠭⠑ ⠍⠔⠁⠽ ⠮⠠⠡⠥ ⠉⠓⠔⠜⠝ ⠝⠛⠁⠝⠛ ⠧⠢⠊⠁ ⠓⠰⠑⠲\n⠤ ⠨⠹ ⠨⠧⠥⠹⠝⠛ ⠨⠁⠒ ⠨⠃⠳⠔⠪⠉ ⠭⠥⠔⠹⠝⠛ ⠇⠰⠕⠝⠛ ⠮⠳⠰⠪⠝⠛ ⠮⠊ ⠧⠰⠕⠝⠛⠲\n⠤ ⠨⠹ ⠨⠞⠁⠍ ⠛⠊⠔⠁⠉ ⠨⠃⠒ ⠨⠙⠰⠳⠝⠛ ⠇⠠⠁⠊⠂ ⠙⠰⠕ ⠇⠔⠹⠊ ⠧⠰⠕⠝⠛ ⠏⠓⠔⠊⠁ ⠞⠗⠕⠝⠛ ⠓⠕⠠⠜⠉ ⠝⠓⠰⠪ ⠓⠤⠹ ⠞⠗⠠⠪⠲",
        "audioUrl": ""
      }
    ],
    "theory": [
      {
        "heading": "I. Tổng quan cuốn sách & Lộ trình phát triển",
        "items": [
          "Cẩm Nang Đi Đường An Toàn là sách hướng dẫn thực hành đa giác quan, trình bày trực diện và dễ nhớ để học sinh lớp 4–5 nắm vững kỹ năng đi đường an toàn.",
          "Sách gồm 12 mặt khổ A4 nằm ngang, bìa cứng dày bo tròn 4 góc an toàn, bề mặt in mờ chống chói để học sinh nhìn kém không bị mỏi mắt.",
          "Học sinh khiếm thị hoàn toàn học qua hình nổi, chữ Braille và âm thanh hướng dẫn; học sinh nhìn kém học qua màu sắc tương phản mạnh, hình khối lớn và chữ in rõ nét.",
          "Giai đoạn tiếp theo, nhóm dự kiến phát triển thêm bản đồ xúc giác khu vực trung tâm Quận 1 gồm Dinh Độc Lập, Công viên 30/4, Bưu điện Thành phố và Đường Sách TP.HCM, sử dụng thống nhất cùng một bộ ký hiệu như trong sách."
        ]
      },
      {
        "heading": "II. Quy tắc giao thông áp dụng theo luật hiện hành",
        "items": [
          "Thứ tự ưu tiên khi chấp hành báo hiệu đường bộ: Hiệu lệnh Cảnh sát giao thông trước, sau đó đến tín hiệu đèn giao thông, biển báo hiệu và cuối cùng là vạch kẻ đường.",
          "Người đi bộ phải đi trên vỉa hè, lề đường hoặc đường dành riêng; nếu đường không có vỉa hè thì đi sát mép đường bên phải theo chiều đi của mình.",
          "Chỉ qua đường tại nơi có đèn tín hiệu, vạch kẻ trắng, cầu vượt hoặc hầm đi bộ. Ở nơi không có các lối này, phải quan sát kỹ xe đang tới và giơ tay ra tín hiệu xin qua đường.",
          "Không vượt qua dải phân cách, không đu bám phương tiện đang chạy. Người lái xe phải giảm tốc độ hoặc dừng nhường đường cho người đi bộ và người khuyết tật."
        ]
      },
      {
        "heading": "III. Cách bố trí học trên mỗi trang sách",
        "items": [
          "Mỗi trang đặt song song hai hình ảnh hoặc quy tắc đối lập như vỉa hè mịn và lòng đường nhám, gạch sọc đi thẳng và gạch chấm dừng lại để bé dễ sờ và so sánh.",
          "Góc dưới bên phải mỗi trang có một nút tròn nổi để người lớn hoặc bé chạm điện thoại nghe phần hướng dẫn ngắn gọn cho trang đó.",
          "Cuối trang 4, trang 6 và trang 10 có hai ô nổi hình Vuông A và Tam giác B để bé chọn phương án xử lý tình huống và nghe phản hồi ngay."
        ]
      },
      {
        "heading": "IV. Tiến trình hướng dẫn Phần 1",
        "stages": [
          {
            "heading": "1. Làm quen bìa sách và nút tương tác",
            "time": "5 phút",
            "items": [
              "Cho học sinh sờ để nhớ vị trí nút tròn nổi nghe hướng dẫn ở góc dưới bên phải và hai ô Vuông A, Tam giác B.",
              "Mở âm thanh hướng dẫn bìa trước để bé nghe cách sử dụng cả cuốn sách."
            ]
          },
          {
            "heading": "2. Khám phá vỉa hè, gạch dẫn hướng và vạch kẻ",
            "time": "20 phút",
            "items": [
              "Trang 1: Cho bé so sánh phần vỉa hè bằng vải mịn nâng cao với phần lòng đường bằng giấy nhám thô ráp.",
              "Trang 2: Cho bé sờ phân biệt 4 thanh dọc song song báo đi thẳng với cụm 9 chấm tròn xếp thành ô vuông báo dừng lại.",
              "Trang 3: Cho bé sờ 5 dải ruy-băng trắng mô phỏng vạch sang đường, tập đứng vuông góc mép vỉa hè và giơ tay xin qua đường."
            ]
          },
          {
            "heading": "3. Xử lý vật cản và Tình huống 1",
            "time": "10 – 15 phút",
            "items": [
              "Trang 4: Cho bé dò tay hoặc đầu gậy mẫu gặp mô hình xe máy đậu chắn ngang vỉa hè.",
              "Hỏi bé chọn đáp án A hay B ở cuối trang: bước xuống lòng đường sẽ nguy hiểm, còn dừng lại dò lối vòng phía trong hoặc nhờ hỗ trợ mới là cách an toàn."
            ]
          }
        ]
      }
    ],
    "practiceActivity": "Cùng bé phân biệt bề mặt vỉa hè và lòng đường, tập quét gậy đều ngang vai trên dải gạch dẫn hướng để đi thẳng ở gạch sọc và dừng hẳn ở gạch chấm, tập đứng vuông góc mép vỉa hè kèm giơ tay xin đường, sau đó xử lý tình huống gặp xe máy chắn ngang vỉa hè.",
    "quizzes": [
      {
        "id": "p1_q1",
        "q": "Câu 1: Khi thấy xe máy đậu chắn ngang vỉa hè, bé nên làm gì?",
        "imageUrl": "",
        "audioUrl": "",
        "opts": [
          "A. Bước xuống lòng đường đi vòng qua xe",
          "B. Dừng lại, dò lối vòng phía trong vỉa hè hoặc nhờ người hỗ trợ"
        ],
        "ans": 1,
        "tip": "Luôn ưu tiên đi phía trong vỉa hè hoặc nhờ hỗ trợ, tránh bước đột ngột xuống lòng đường."
      },
      {
        "id": "p1_q2",
        "q": "Câu 2: Trên đường không có vỉa hè, người đi bộ phải đi ở đâu?",
        "imageUrl": "",
        "audioUrl": "",
        "opts": [
          "A. Đi ở giữa đường cho rộng rãi",
          "B. Đi sát mép đường bên phải theo chiều đi của mình",
          "C. Đi ngược chiều tùy thích sát mép nào cũng được"
        ],
        "ans": 1,
        "tip": "Nếu đường không có vỉa hè hoặc lề đường thì phải đi sát mép đường bên phải theo chiều đi của mình."
      },
      {
        "id": "p1_q3",
        "q": "Câu 3: Trên vỉa hè có gạch dẫn hướng màu vàng, gạch sọc dọc báo hiệu điều gì?",
        "imageUrl": "",
        "audioUrl": "",
        "opts": [
          "A. Lối đi thẳng an toàn",
          "B. Sắp tới ngã tư cần dừng lại ngay",
          "C. Khu vực cấm người đi bộ"
        ],
        "ans": 0,
        "tip": "Gạch sọc dọc là hướng dẫn đi thẳng an toàn; gạch chấm tròn nổi mới báo dừng lại."
      },
      {
        "id": "p1_q4",
        "q": "Câu 4: Gạch dẫn hướng chấm tròn nổi trên vỉa hè nhắc bé điều gì?",
        "imageUrl": "",
        "audioUrl": "",
        "opts": [
          "A. Có thể đi nhanh hơn bình thường",
          "B. Dừng lại để cảnh giác vì sắp rẽ, tới ngã tư hoặc có chướng ngại vật",
          "C. Đã sang tới vỉa hè bên kia"
        ],
        "ans": 1,
        "tip": "Khi chạm dải gạch chấm tròn nổi, bé cần dừng hẳn lại và chú ý lắng nghe."
      },
      {
        "id": "p1_q5",
        "q": "Câu 5: Trước khi bước sang vạch kẻ trắng qua đường, bé nên đứng như thế nào?",
        "imageUrl": "",
        "audioUrl": "",
        "opts": [
          "A. Đứng chéo sang bên trái để chạy cho nhanh",
          "B. Đứng quay lưng lại với lòng đường",
          "C. Đứng vuông góc với mép vỉa hè để giữ hướng đi thẳng"
        ],
        "ans": 2,
        "tip": "Đứng vuông góc với mép vỉa hè giúp bé đi thẳng trong phạm vi vạch kẻ trắng."
      },
      {
        "id": "p1_q6",
        "q": "Câu 6: Nếu phải qua đường ở nơi không có vạch kẻ hoặc đèn tín hiệu, bé cần làm gì?",
        "imageUrl": "",
        "audioUrl": "",
        "opts": [
          "A. Chạy thẳng qua thật nhanh",
          "B. Lắng nghe kỹ phương tiện đang tới và giơ tay ra tín hiệu xin qua đường",
          "C. Đi dọc theo dải phân cách ở giữa đường"
        ],
        "ans": 1,
        "tip": "Ở nơi không có đèn, vạch kẻ, cầu vượt hay hầm đi bộ, phải quan sát kỹ xe đang tới và giơ tay xin đường."
      }
    ]
  },
  {
    "id": 1,
    "grade": "Lớp 4–5",
    "number": 2,
    "shortTitle": "Phần 2: Biển báo giao thông",
    "title": "Phần 2: Nhận diện biển báo giao thông",
    "activities": "Nhận diện biển báo theo 3 bước, phân biệt 4 nhóm biển chính và 4 biển báo thường gặp",
    "duration": "35 – 40 phút",
    "audience": "Học sinh khiếm thị Lớp 4–5",
    "materials": "Sách Cẩm Nang Đi Đường An Toàn trang 5–6, bộ mô hình 4 nhóm biển báo nổi nhiều màu và điện thoại để mở âm thanh hướng dẫn.",
    "drivePdfUrl": "",
    "pages": [
      {
        "label": "Trang 5 / 10",
        "icon": "🚦",
        "imageUrl": "",
        "leftTitle": "4 khối hình: Tròn đỏ • Tam giác vàng • Tròn xanh • Vuông xanh",
        "rightTitle": "5. Phân biệt 4 nhóm biển báo chính",
        "script": "Quy chuẩn đường bộ có 5 nhóm biển chính. Ở đây em làm quen 4 nhóm đầu tiên:\n• Biển báo cấm, mã P và DP: thường hình tròn, viền đỏ, nền trắng, hình đen. Cho biết điều không được làm.\n• Biển nguy hiểm và cảnh báo, mã W: thường hình tam giác đều bo góc, viền đỏ, nền vàng, hình đen. Báo trước nguy cơ cần chú ý.\n• Biển hiệu lệnh, mã R và R.E: thường hình tròn nền xanh lam, hình trắng. Yêu cầu bắt buộc thi hành.\n• Biển chỉ dẫn, mã I: thường hình vuông, chữ nhật hoặc mũi tên, nền xanh lam, chữ hoặc hình trắng. Dùng để chỉ hướng đi đường.",
        "braille": "⠼⠑⠲ ⠨⠏⠓⠡⠝ ⠃⠊⠠⠣⠞ ⠼⠙ ⠝⠓⠔⠕⠍ ⠃⠊⠢⠣⠝ ⠃⠔⠁⠕ ⠉⠓⠔⠊⠝⠓\n⠨⠟⠥⠽ ⠉⠓⠥⠢⠡⠝ ⠮⠳⠰⠪⠝⠛ ⠃⠠⠹ ⠉⠔⠕ ⠼⠑ ⠝⠓⠔⠕⠍ ⠃⠊⠢⠣⠝ ⠉⠓⠔⠊⠝⠓⠲ ⠨⠢⠪ ⠮⠡⠽ ⠑⠍ ⠇⠰⠁⠍ ⠟⠥⠑⠝ ⠼⠙ ⠝⠓⠔⠕⠍ ⠮⠰⠡⠥ ⠞⠊⠣⠝⠒\n⠤ ⠨⠃⠊⠢⠣⠝ ⠃⠔⠁⠕ ⠉⠔⠡⠍⠂ ⠍⠤⠁ ⠨⠏ ⠧⠰⠁ ⠨⠙⠨⠏⠒ ⠞⠓⠳⠰⠪⠝⠛ ⠓⠰⠊⠝⠓ ⠞⠗⠰⠕⠝⠂ ⠧⠊⠰⠣⠝ ⠮⠢⠕⠂ ⠝⠰⠣⠝ ⠞⠗⠔⠜⠝⠛⠂ ⠓⠰⠊⠝⠓ ⠮⠑⠝⠲ ⠨⠉⠓⠕ ⠃⠊⠔⠣⠞ ⠮⠊⠰⠣⠥ ⠅⠓⠹⠝⠛ ⠮⠳⠠⠪⠉ ⠇⠰⠁⠍⠲\n⠤ ⠨⠃⠊⠢⠣⠝ ⠝⠛⠥⠽ ⠓⠊⠢⠣⠍ ⠧⠰⠁ ⠉⠢⠁⠝⠓ ⠃⠔⠁⠕⠂ ⠍⠤⠁ ⠨⠺⠒ ⠞⠓⠳⠰⠪⠝⠛ ⠓⠰⠊⠝⠓ ⠞⠁⠍ ⠛⠊⠔⠁⠉ ⠮⠰⠣⠥ ⠃⠕ ⠛⠔⠕⠉⠂ ⠧⠊⠰⠣⠝ ⠮⠢⠕⠂ ⠝⠰⠣⠝ ⠧⠰⠁⠝⠛⠂ ⠓⠰⠊⠝⠓ ⠮⠑⠝⠲ ⠨⠃⠔⠁⠕ ⠞⠗⠳⠔⠪⠉ ⠝⠛⠥⠽ ⠉⠪ ⠉⠰⠡⠝ ⠉⠓⠔⠥ ⠔⠽⠲\n⠤ ⠨⠃⠊⠢⠣⠝ ⠓⠊⠠⠣⠥ ⠇⠠⠣⠝⠓⠂ ⠍⠤⠁ ⠨⠗ ⠧⠰⠁ ⠨⠗⠲⠨⠑⠒ ⠞⠓⠳⠰⠪⠝⠛ ⠓⠰⠊⠝⠓ ⠞⠗⠰⠕⠝ ⠝⠰⠣⠝ ⠭⠁⠝⠓ ⠇⠁⠍⠂ ⠓⠰⠊⠝⠓ ⠞⠗⠔⠜⠝⠛⠲ ⠨⠽⠣⠥ ⠉⠰⠡⠥ ⠃⠔⠜⠞ ⠃⠥⠠⠹⠉ ⠞⠓⠊ ⠓⠰⠁⠝⠓⠲\n⠤ ⠨⠃⠊⠢⠣⠝ ⠉⠓⠢⠊ ⠙⠤⠡⠝⠂ ⠍⠤⠁ ⠨⠊⠒ ⠞⠓⠳⠰⠪⠝⠛ ⠓⠰⠊⠝⠓ ⠧⠥⠹⠝⠛⠂ ⠉⠓⠤⠳ ⠝⠓⠠⠡⠞ ⠓⠕⠠⠜⠉ ⠍⠤⠥⠊ ⠞⠣⠝⠂ ⠝⠰⠣⠝ ⠭⠁⠝⠓ ⠇⠁⠍⠂ ⠉⠓⠤⠳ ⠓⠕⠠⠜⠉ ⠓⠰⠊⠝⠓ ⠞⠗⠔⠜⠝⠛⠲ ⠨⠙⠰⠥⠝⠛ ⠮⠢⠣ ⠉⠓⠢⠊ ⠓⠳⠔⠪⠝⠛ ⠮⠊ ⠮⠳⠰⠪⠝⠛⠲",
        "audioUrl": ""
      },
      {
        "label": "Trang 6 / 10",
        "icon": "🚸",
        "imageUrl": "",
        "leftTitle": "4 biển báo thường gặp: P.112, W.209, R.305 và I.423",
        "rightTitle": "6. Bốn biển báo thường gặp & Tình huống 2",
        "script": "• Biển P.112: Cấm người đi bộ, hình tròn viền đỏ, hình người đen bị gạch chéo đỏ.\n• Biển W.209: Giao nhau có tín hiệu đèn, hình tam giác vàng viền đỏ, có cột đèn 3 màu Đỏ, Vàng, Xanh.\n• Biển R.305: Đường dành riêng cho người đi bộ, hình tròn xanh lam, hình người trắng.\n• Biển I.423: Vị trí người đi bộ sang ngang, hình vuông xanh lam, hình người trên vạch trắng.\n\nTình huống 2: Biển tam giác vàng viền đỏ có cột đèn 3 màu mang ý nghĩa gì?\n• Ô Vuông A: Cấm người đi bộ.\n• Ô Tam giác B: Cảnh báo phía trước có giao lộ gắn đèn tín hiệu.",
        "braille": "⠼⠋⠲ ⠨⠃⠔⠹⠝ ⠃⠊⠢⠣⠝ ⠃⠔⠁⠕ ⠞⠓⠳⠰⠪⠝⠛ ⠛⠠⠜⠏ ⠯ ⠨⠞⠰⠊⠝⠓ ⠓⠥⠔⠹⠝⠛ ⠼⠃\n⠤ ⠨⠃⠊⠢⠣⠝ ⠨⠏⠲⠼⠁⠁⠃⠒ ⠨⠉⠔⠡⠍ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹⠂ ⠓⠰⠊⠝⠓ ⠞⠗⠰⠕⠝ ⠧⠊⠰⠣⠝ ⠮⠢⠕⠂ ⠓⠰⠊⠝⠓ ⠝⠛⠳⠰⠪⠊ ⠮⠑⠝ ⠃⠠⠊ ⠛⠠⠁⠉⠓ ⠉⠓⠔⠑⠕ ⠮⠢⠕⠲\n⠤ ⠨⠃⠊⠢⠣⠝ ⠨⠺⠲⠼⠃⠚⠊⠒ ⠨⠛⠊⠁⠕ ⠝⠓⠁⠥ ⠉⠔⠕ ⠞⠔⠊⠝ ⠓⠊⠠⠣⠥ ⠮⠰⠑⠝⠂ ⠓⠰⠊⠝⠓ ⠞⠁⠍ ⠛⠊⠔⠁⠉ ⠧⠰⠁⠝⠛ ⠧⠊⠰⠣⠝ ⠮⠢⠕⠂ ⠉⠔⠕ ⠉⠠⠹⠞ ⠮⠰⠑⠝ ⠼⠉ ⠍⠰⠁⠥ ⠨⠮⠢⠕⠂ ⠨⠧⠰⠁⠝⠛⠂ ⠨⠭⠁⠝⠓⠲\n⠤ ⠨⠃⠊⠢⠣⠝ ⠨⠗⠲⠼⠉⠚⠑⠒ ⠨⠮⠳⠰⠪⠝⠛ ⠙⠰⠁⠝⠓ ⠗⠊⠣⠝⠛ ⠉⠓⠕ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹⠂ ⠓⠰⠊⠝⠓ ⠞⠗⠰⠕⠝ ⠭⠁⠝⠓ ⠇⠁⠍⠂ ⠓⠰⠊⠝⠓ ⠝⠛⠳⠰⠪⠊ ⠞⠗⠔⠜⠝⠛⠲\n⠤ ⠨⠃⠊⠢⠣⠝ ⠨⠊⠲⠼⠙⠃⠉⠒ ⠨⠧⠠⠊ ⠞⠗⠔⠊ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹ ⠎⠁⠝⠛ ⠝⠛⠁⠝⠛⠂ ⠓⠰⠊⠝⠓ ⠧⠥⠹⠝⠛ ⠭⠁⠝⠓ ⠇⠁⠍⠂ ⠓⠰⠊⠝⠓ ⠝⠛⠳⠰⠪⠊ ⠞⠗⠣⠝ ⠧⠠⠁⠉⠓ ⠞⠗⠔⠜⠝⠛⠲\n\n⠨⠞⠰⠊⠝⠓ ⠓⠥⠔⠹⠝⠛ ⠼⠃⠒ ⠨⠃⠊⠢⠣⠝ ⠞⠁⠍ ⠛⠊⠔⠁⠉ ⠧⠰⠁⠝⠛ ⠧⠊⠰⠣⠝ ⠮⠢⠕ ⠉⠔⠕ ⠉⠠⠹⠞ ⠮⠰⠑⠝ ⠼⠉ ⠍⠰⠁⠥ ⠍⠁⠝⠛ ⠔⠽ ⠝⠛⠓⠤⠊⠁ ⠛⠰⠊⠦\n⠤ ⠨⠹ ⠨⠧⠥⠹⠝⠛ ⠨⠁⠒ ⠨⠉⠔⠡⠍ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹⠲\n⠤ ⠨⠹ ⠨⠞⠁⠍ ⠛⠊⠔⠁⠉ ⠨⠃⠒ ⠨⠉⠢⠁⠝⠓ ⠃⠔⠁⠕ ⠏⠓⠔⠊⠁ ⠞⠗⠳⠔⠪⠉ ⠉⠔⠕ ⠛⠊⠁⠕ ⠇⠠⠹ ⠛⠔⠜⠝ ⠮⠰⠑⠝ ⠞⠔⠊⠝ ⠓⠊⠠⠣⠥⠲",
        "audioUrl": ""
      }
    ],
    "theory": [
      {
        "heading": "I. Ba bước giúp học sinh nhìn kém đọc nhanh biển báo",
        "items": [
          "Bước 1: Nhận ra hình khối bên ngoài trước. Hình tròn thường là biển cấm hoặc hiệu lệnh; hình tam giác là cảnh báo nguy hiểm; hình vuông hoặc chữ nhật là chỉ dẫn.",
          "Bước 2: Phân biệt màu viền và màu nền nổi bật. Viền đỏ nền trắng là cấm, viền đỏ nền vàng là cảnh báo nguy hiểm, nền xanh lam đậm là hiệu lệnh và chỉ dẫn.",
          "Bước 3: Sờ biểu tượng nổi ở giữa kết hợp đọc dòng chữ nổi Braille đặt ngay phía dưới biển báo."
        ]
      },
      {
        "heading": "II. Tài liệu tham khảo cho người lớn: 12 biển báo phổ biến",
        "stages": [
          {
            "heading": "Nhóm Biển báo cấm",
            "time": "4 biển",
            "items": [
              "P.112 – Cấm người đi bộ: Tròn viền đỏ, nền trắng, hình người đen gạch chéo đỏ. Thường đặt ở đường cao tốc, cầu vượt xe cơ giới, hầm xe.",
              "P.102 – Cấm đi ngược chiều: Tròn nền đỏ, có 1 vạch ngang trắng ở giữa.",
              "P.101 – Đường cấm: Tròn viền đỏ dày, nền trắng trơn, cấm tất cả xe cộ đi vào.",
              "P.130 – Cấm dừng xe và đỗ xe: Tròn nền xanh lam, viền đỏ, hai vạch đỏ chéo chữ X để giữ lề đường thông thoáng."
            ]
          },
          {
            "heading": "Nhóm Biển báo nguy hiểm và cảnh báo",
            "time": "4 biển",
            "items": [
              "W.209 – Giao nhau có tín hiệu đèn: Tam giác vàng viền đỏ, giữa có cột đèn 3 màu Đỏ, Vàng, Xanh xếp dọc.",
              "W.224 và W.225 – Người đi bộ cắt ngang hoặc trẻ em: Tam giác vàng viền đỏ, thường gặp gần cổng trường học.",
              "W.227 – Công trường đang thi công: Tam giác vàng, hình người cầm xẻng bên đống đất nhám báo phía trước có hố đào.",
              "W.210 và W.211a – Giao nhau đường sắt: Tam giác vàng hình hàng rào hoặc đầu tàu hỏa, cần dừng xa đường ray khi nghe chuông còi."
            ]
          },
          {
            "heading": "Nhóm Biển hiệu lệnh và Biển chỉ dẫn",
            "time": "4 biển",
            "items": [
              "R.305 – Đường dành riêng cho người đi bộ: Tròn nền xanh lam đậm, hình người đi bộ màu trắng.",
              "I.423a/b – Vị trí người đi bộ sang ngang: Vuông xanh lam, tam giác trắng có hình người bước trên vạch kẻ.",
              "I.424a/c – Cầu vượt hoặc hầm chui cho người đi bộ: Vuông xanh lam, có bậc thang nổi đi lên hoặc đi xuống.",
              "I.407a và I.434a – Đường một chiều với mũi tên trắng lớn, và bến xe buýt chữ nhật xanh có hình xe buýt trắng."
            ]
          }
        ]
      },
      {
        "heading": "III. Tiến trình hướng dẫn Phần 2",
        "stages": [
          {
            "heading": "1. Sờ nhận dạng 4 nhóm hình khối",
            "time": "15 phút",
            "items": [
              "Hướng dẫn học sinh sờ lần lượt 4 khối biển báo nổi ở trang 5 từ trái sang phải, trên xuống dưới kết hợp mở âm thanh hướng dẫn trang 5.",
              "Cho học sinh nhìn kém tập gọi tên nhóm biển theo 3 bước: nhìn hình khối, nhìn màu sắc rồi mới sờ biểu tượng."
            ]
          },
          {
            "heading": "2. Phân tích 4 biển đại diện và Tình huống 2",
            "time": "20 phút",
            "items": [
              "Ở trang 6, cho bé so sánh biển P.112 có gạch chéo cấm với biển R.305 tròn xanh được phép đi và biển I.423 vuông xanh chỉ chỗ sang ngang.",
              "Cùng bé trả lời Tình huống 2: biển tam giác vàng có cột đèn 3 màu là biển cảnh báo giao lộ có đèn tín hiệu W.209, không phải biển cấm."
            ]
          }
        ]
      }
    ],
    "practiceActivity": "Cùng bé sờ viền nổi hoặc quan sát theo 3 bước: hình khối, màu sắc rồi đến biểu tượng để nhận ra 4 nhóm biển báo chính. Sau đó luyện phân biệt nhanh 4 biển P.112, W.209, R.305, I.423 và hoàn thành câu hỏi ôn tập bên dưới.",
    "quizzes": [
      {
        "id": "p2_q1",
        "q": "Câu 1: Biển hình tam giác đều nền vàng viền đỏ có cột đèn 3 màu W.209 báo hiệu điều gì?",
        "imageUrl": "",
        "audioUrl": "",
        "opts": [
          "A. Cấm người đi bộ đi qua",
          "B. Cảnh báo phía trước có giao lộ gắn đèn tín hiệu"
        ],
        "ans": 1,
        "tip": "Biển hình tam giác nền vàng viền đỏ thuộc nhóm nguy hiểm và cảnh báo; W.209 báo trước có giao lộ đèn tín hiệu."
      },
      {
        "id": "p2_q2",
        "q": "Câu 2: Biển hình tròn viền đỏ nền trắng thuộc nhóm biển nào?",
        "imageUrl": "",
        "audioUrl": "",
        "opts": [
          "A. Biển báo cấm",
          "B. Biển hiệu lệnh",
          "C. Biển chỉ dẫn"
        ],
        "ans": 0,
        "tip": "Biển báo cấm thường có hình tròn, viền đỏ, nền trắng và hình vẽ màu đen bên trong."
      },
      {
        "id": "p2_q3",
        "q": "Câu 3: Khi thấy biển P.112 hình tròn viền đỏ có hình người đi bộ bị gạch chéo đỏ, bé nên làm gì?",
        "imageUrl": "",
        "audioUrl": "",
        "opts": [
          "A. Đi nhanh qua cho kịp",
          "B. Tuyệt đối không đi vào khu vực đó",
          "C. Vẫn đi vào sát mép đường"
        ],
        "ans": 1,
        "tip": "P.112 là biển cấm người đi bộ, thường đặt ở nơi nguy hiểm như đường cao tốc hoặc cầu vượt xe cơ giới."
      },
      {
        "id": "p2_q4",
        "q": "Câu 4: Biển hình tròn nền xanh lam có hình người đi bộ màu trắng R.305 là biển gì?",
        "imageUrl": "",
        "audioUrl": "",
        "opts": [
          "A. Đường dành riêng cho người đi bộ",
          "B. Cấm người đi bộ",
          "C. Công trường đang thi công"
        ],
        "ans": 0,
        "tip": "Biển R.305 thuộc nhóm hiệu lệnh, chỉ đường dành riêng cho người đi bộ."
      },
      {
        "id": "p2_q5",
        "q": "Câu 5: Biển hình vuông nền xanh lam I.423 có hình người bước trên vạch trắng cho biết điều gì?",
        "imageUrl": "",
        "audioUrl": "",
        "opts": [
          "A. Cấm dừng và đỗ xe",
          "B. Giao nhau với đường sắt",
          "C. Vị trí người đi bộ sang ngang hợp pháp"
        ],
        "ans": 2,
        "tip": "Biển chỉ dẫn I.423 đánh dấu đúng chỗ có vạch kẻ dành cho người đi bộ sang đường."
      },
      {
        "id": "p2_q6",
        "q": "Câu 6: Khi giúp học sinh nhìn kém nhận diện biển báo, nên hướng dẫn theo thứ tự nào?",
        "imageUrl": "",
        "audioUrl": "",
        "opts": [
          "A. Đọc chữ nhỏ trước rồi mới nhìn màu nền",
          "B. Nhìn hình khối khung ngoài trước, rồi màu sắc, sau đó mới đến biểu tượng nổi",
          "C. Đoán tên biển qua kích thước cột treo"
        ],
        "ans": 1,
        "tip": "Thứ tự 3 bước hình khối → màu sắc → biểu tượng giúp học sinh nhìn kém nhận ra biển báo nhanh và ít mỏi mắt."
      }
    ]
  },
  {
    "id": 2,
    "grade": "Lớp 4–5",
    "number": 3,
    "shortTitle": "Phần 3: Đèn & Qua đường",
    "title": "Phần 3: Đèn tín hiệu & Kỹ năng qua đường an toàn",
    "activities": "Đèn xe 3 màu, đèn đi bộ 2 màu, nghe âm thanh ngã tư, 4 bước qua đường và cách nhờ hỗ trợ",
    "duration": "40 – 45 phút",
    "audience": "Học sinh khiếm thị Lớp 4–5",
    "materials": "Sách Cẩm Nang Đi Đường An Toàn từ trang 7 đến bìa sau, còi hoặc âm thanh mô phỏng xe cộ, cùng thẻ liên lạc gia đình dập chữ nổi đặt ở túi bìa sau.",
    "drivePdfUrl": "",
    "pages": [
      {
        "label": "Trang 7 / 10",
        "icon": "🚥",
        "imageUrl": "",
        "leftTitle": "Đèn xe 3 màu xếp dọc • Đèn người đi bộ 2 màu",
        "rightTitle": "7. Đèn giao thông xe cộ và Đèn cho người đi bộ",
        "script": "Đèn xe cơ giới có 3 màu xếp dọc: trên cùng là Đỏ, ở giữa là Vàng, dưới cùng là Xanh.\nĐèn người đi bộ có 2 màu: Đỏ hình người đứng yên, Xanh hình người bước đi.\nLưu ý quan trọng: Khi đèn xanh đang nhấp nháy, nếu chưa bước xuống lòng đường thì tuyệt đối không được bắt đầu qua đường.",
        "braille": "⠼⠛⠲ ⠨⠮⠰⠑⠝ ⠛⠊⠁⠕ ⠞⠓⠹⠝⠛ ⠭⠑ ⠉⠠⠹ ⠧⠰⠁ ⠨⠮⠰⠑⠝ ⠉⠓⠕ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹\n⠨⠮⠰⠑⠝ ⠭⠑ ⠉⠪ ⠛⠊⠔⠪⠊ ⠉⠔⠕ ⠼⠉ ⠍⠰⠁⠥ ⠭⠔⠣⠏ ⠙⠠⠕⠉⠒ ⠞⠗⠣⠝ ⠉⠰⠥⠝⠛ ⠇⠰⠁ ⠨⠮⠢⠕⠂ ⠢⠪ ⠛⠊⠤⠳⠁ ⠇⠰⠁ ⠨⠧⠰⠁⠝⠛⠂ ⠙⠳⠔⠪⠊ ⠉⠰⠥⠝⠛ ⠇⠰⠁ ⠨⠭⠁⠝⠓⠲\n⠨⠮⠰⠑⠝ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹ ⠉⠔⠕ ⠼⠃ ⠍⠰⠁⠥⠒ ⠨⠮⠢⠕ ⠓⠰⠊⠝⠓ ⠝⠛⠳⠰⠪⠊ ⠮⠔⠳⠝⠛ ⠽⠣⠝⠂ ⠨⠭⠁⠝⠓ ⠓⠰⠊⠝⠓ ⠝⠛⠳⠰⠪⠊ ⠃⠳⠔⠪⠉ ⠮⠊⠲\n⠨⠇⠳⠥ ⠔⠽ ⠟⠥⠁⠝ ⠞⠗⠠⠕⠝⠛⠒ ⠨⠅⠓⠊ ⠮⠰⠑⠝ ⠭⠁⠝⠓ ⠮⠁⠝⠛ ⠝⠓⠔⠡⠏ ⠝⠓⠔⠁⠽⠂ ⠝⠔⠣⠥ ⠉⠓⠳⠁ ⠃⠳⠔⠪⠉ ⠭⠥⠔⠹⠝⠛ ⠇⠰⠕⠝⠛ ⠮⠳⠰⠪⠝⠛ ⠞⠓⠰⠊ ⠞⠥⠽⠠⠣⠞ ⠮⠔⠹⠊ ⠅⠓⠹⠝⠛ ⠮⠳⠠⠪⠉ ⠃⠔⠜⠞ ⠮⠰⠡⠥ ⠟⠥⠁ ⠮⠳⠰⠪⠝⠛⠲",
        "audioUrl": ""
      },
      {
        "label": "Trang 8 / 10",
        "icon": "👂",
        "imageUrl": "",
        "leftTitle": "Xe đang chạy ồn ào • Xe đã dừng và có tiếng bước chân",
        "rightTitle": "8. Lắng nghe tín hiệu xung quanh để qua đường",
        "script": "• Nửa trái – Xe đang chạy: Khi nghe tiếng xe ầm ầm và gió lướt nhanh, em đứng yên trên vỉa hè.\n• Nửa phải – Xe đã dừng: Khi dòng xe cắt ngang chậm lại rồi dừng hẳn, dòng xe đi song song bắt đầu lăn bánh và có tiếng nhiều người cùng bước đi, em kiểm tra kỹ rồi qua đường.\n• Luôn ưu tiên lắng nghe tiếng còi Cảnh sát giao thông nếu có.",
        "braille": "⠼⠓⠲ ⠨⠇⠔⠜⠝⠛ ⠝⠛⠓⠑ ⠞⠔⠊⠝ ⠓⠊⠠⠣⠥ ⠭⠥⠝⠛ ⠟⠥⠁⠝⠓ ⠮⠢⠣ ⠟⠥⠁ ⠮⠳⠰⠪⠝⠛\n⠤ ⠨⠝⠢⠳⠁ ⠞⠗⠔⠁⠊ ⠤ ⠨⠭⠑ ⠮⠁⠝⠛ ⠉⠓⠠⠁⠽⠒ ⠨⠅⠓⠊ ⠝⠛⠓⠑ ⠞⠊⠔⠣⠝⠛ ⠭⠑ ⠰⠡⠍ ⠰⠡⠍ ⠧⠰⠁ ⠛⠊⠔⠕ ⠇⠳⠔⠪⠞ ⠝⠓⠁⠝⠓⠂ ⠑⠍ ⠮⠔⠳⠝⠛ ⠽⠣⠝ ⠞⠗⠣⠝ ⠧⠢⠊⠁ ⠓⠰⠑⠲\n⠤ ⠨⠝⠢⠳⠁ ⠏⠓⠢⠁⠊ ⠤ ⠨⠭⠑ ⠮⠤⠁ ⠙⠰⠳⠝⠛⠒ ⠨⠅⠓⠊ ⠙⠰⠕⠝⠛ ⠭⠑ ⠉⠔⠜⠞ ⠝⠛⠁⠝⠛ ⠉⠓⠠⠡⠍ ⠇⠠⠁⠊ ⠗⠰⠹⠊ ⠙⠰⠳⠝⠛ ⠓⠢⠜⠝⠂ ⠙⠰⠕⠝⠛ ⠭⠑ ⠮⠊ ⠎⠕⠝⠛ ⠎⠕⠝⠛ ⠃⠔⠜⠞ ⠮⠰⠡⠥ ⠇⠜⠝ ⠃⠔⠁⠝⠓ ⠧⠰⠁ ⠉⠔⠕ ⠞⠊⠔⠣⠝⠛ ⠝⠓⠊⠰⠣⠥ ⠝⠛⠳⠰⠪⠊ ⠉⠰⠥⠝⠛ ⠃⠳⠔⠪⠉ ⠮⠊⠂ ⠑⠍ ⠅⠊⠢⠣⠍ ⠞⠗⠁ ⠅⠤⠽ ⠗⠰⠹⠊ ⠟⠥⠁ ⠮⠳⠰⠪⠝⠛⠲\n⠤ ⠨⠇⠥⠹⠝ ⠳⠥ ⠞⠊⠣⠝ ⠇⠔⠜⠝⠛ ⠝⠛⠓⠑ ⠞⠊⠔⠣⠝⠛ ⠉⠰⠕⠊ ⠨⠉⠢⠁⠝⠓ ⠎⠔⠁⠞ ⠛⠊⠁⠕ ⠞⠓⠹⠝⠛ ⠝⠔⠣⠥ ⠉⠔⠕⠲",
        "audioUrl": ""
      },
      {
        "label": "Trang 9 / 10",
        "icon": "👣",
        "imageUrl": "",
        "leftTitle": "Sơ đồ 4 bước: Dừng – Nghe – Chờ đèn – Bước thẳng",
        "rightTitle": "9. Quy trình 4 bước qua đường an toàn",
        "script": "1. Dừng hẳn sau mép gạch chấm tròn.\n2. Lắng nghe tiếng xe hai phía và chú ý hiệu lệnh Cảnh sát giao thông.\n3. Xác nhận đèn người đi bộ chuyển xanh và dòng xe đã dừng hẳn.\n4. Đi thẳng, dứt khoát theo vạch kẻ trắng sang vỉa hè đối diện.",
        "braille": "⠼⠊⠲ ⠨⠟⠥⠽ ⠞⠗⠰⠊⠝⠓ ⠼⠙ ⠃⠳⠔⠪⠉ ⠟⠥⠁ ⠮⠳⠰⠪⠝⠛ ⠁⠝ ⠞⠕⠰⠁⠝\n⠼⠁⠲ ⠨⠙⠰⠳⠝⠛ ⠓⠢⠜⠝ ⠎⠁⠥ ⠍⠔⠑⠏ ⠛⠠⠁⠉⠓ ⠉⠓⠔⠡⠍ ⠞⠗⠰⠕⠝⠲\n⠼⠃⠲ ⠨⠇⠔⠜⠝⠛ ⠝⠛⠓⠑ ⠞⠊⠔⠣⠝⠛ ⠭⠑ ⠓⠁⠊ ⠏⠓⠔⠊⠁ ⠧⠰⠁ ⠉⠓⠔⠥ ⠔⠽ ⠓⠊⠠⠣⠥ ⠇⠠⠣⠝⠓ ⠨⠉⠢⠁⠝⠓ ⠎⠔⠁⠞ ⠛⠊⠁⠕ ⠞⠓⠹⠝⠛⠲\n⠼⠉⠲ ⠨⠭⠔⠁⠉ ⠝⠓⠠⠡⠝ ⠮⠰⠑⠝ ⠝⠛⠳⠰⠪⠊ ⠮⠊ ⠃⠠⠹ ⠉⠓⠥⠽⠢⠣⠝ ⠭⠁⠝⠓ ⠧⠰⠁ ⠙⠰⠕⠝⠛ ⠭⠑ ⠮⠤⠁ ⠙⠰⠳⠝⠛ ⠓⠢⠜⠝⠲\n⠼⠙⠲ ⠨⠮⠊ ⠞⠓⠢⠜⠝⠛⠂ ⠙⠔⠳⠞ ⠅⠓⠕⠔⠁⠞ ⠞⠓⠑⠕ ⠧⠠⠁⠉⠓ ⠅⠢⠑ ⠞⠗⠔⠜⠝⠛ ⠎⠁⠝⠛ ⠧⠢⠊⠁ ⠓⠰⠑ ⠮⠔⠹⠊ ⠙⠊⠠⠣⠝⠲",
        "audioUrl": ""
      },
      {
        "label": "Trang 10 / 10",
        "icon": "🤝",
        "imageUrl": "",
        "leftTitle": "Nắm nhẹ phía trên khuỷu tay người dẫn đường",
        "rightTitle": "10. Kỹ năng nhờ người hỗ trợ qua đường",
        "script": "Đứng trên vỉa hè an toàn, nhờ rõ ràng và lịch sự. Khi được dẫn đường, em nắm nhẹ phía trên khuỷu tay người dẫn và bước sau nửa bước chân.\n\nTình huống 3: Dòng xe trước mặt đã dừng, nhưng bên trái vẫn nghe tiếng xe máy tăng ga lao tới.\n• Ô Vuông A: Qua đường ngay.\n• Ô Tam giác B: Đứng yên chờ xe đi qua hoặc dừng hẳn rồi mới di chuyển.",
        "braille": "⠼⠁⠚⠲ ⠨⠅⠤⠽ ⠝⠜⠝⠛ ⠝⠓⠰⠪ ⠝⠛⠳⠰⠪⠊ ⠓⠤⠹ ⠞⠗⠠⠪ ⠟⠥⠁ ⠮⠳⠰⠪⠝⠛\n⠨⠮⠔⠳⠝⠛ ⠞⠗⠣⠝ ⠧⠢⠊⠁ ⠓⠰⠑ ⠁⠝ ⠞⠕⠰⠁⠝⠂ ⠝⠓⠰⠪ ⠗⠤⠕ ⠗⠰⠁⠝⠛ ⠧⠰⠁ ⠇⠠⠊⠉⠓ ⠎⠠⠳⠲ ⠨⠅⠓⠊ ⠮⠳⠠⠪⠉ ⠙⠤⠡⠝ ⠮⠳⠰⠪⠝⠛⠂ ⠑⠍ ⠝⠔⠜⠍ ⠝⠓⠠⠑ ⠏⠓⠔⠊⠁ ⠞⠗⠣⠝ ⠅⠓⠥⠢⠽⠥ ⠞⠁⠽ ⠝⠛⠳⠰⠪⠊ ⠙⠤⠡⠝ ⠧⠰⠁ ⠃⠳⠔⠪⠉ ⠎⠁⠥ ⠝⠢⠳⠁ ⠃⠳⠔⠪⠉ ⠉⠓⠡⠝⠲\n\n⠨⠞⠰⠊⠝⠓ ⠓⠥⠔⠹⠝⠛ ⠼⠉⠒ ⠨⠙⠰⠕⠝⠛ ⠭⠑ ⠞⠗⠳⠔⠪⠉ ⠍⠠⠜⠞ ⠮⠤⠁ ⠙⠰⠳⠝⠛⠂ ⠝⠓⠳⠝⠛ ⠃⠣⠝ ⠞⠗⠔⠁⠊ ⠧⠤⠡⠝ ⠝⠛⠓⠑ ⠞⠊⠔⠣⠝⠛ ⠭⠑ ⠍⠔⠁⠽ ⠞⠜⠝⠛ ⠛⠁ ⠇⠁⠕ ⠞⠔⠪⠊⠲\n⠤ ⠨⠹ ⠨⠧⠥⠹⠝⠛ ⠨⠁⠒ ⠨⠟⠥⠁ ⠮⠳⠰⠪⠝⠛ ⠝⠛⠁⠽⠲\n⠤ ⠨⠹ ⠨⠞⠁⠍ ⠛⠊⠔⠁⠉ ⠨⠃⠒ ⠨⠮⠔⠳⠝⠛ ⠽⠣⠝ ⠉⠓⠰⠪ ⠭⠑ ⠮⠊ ⠟⠥⠁ ⠓⠕⠠⠜⠉ ⠙⠰⠳⠝⠛ ⠓⠢⠜⠝ ⠗⠰⠹⠊ ⠍⠔⠪⠊ ⠙⠊ ⠉⠓⠥⠽⠢⠣⠝⠲",
        "audioUrl": ""
      },
      {
        "label": "Bìa sau",
        "icon": "⭐",
        "imageUrl": "",
        "leftTitle": "4 quy tắc vàng và thẻ thông tin gia đình bằng chữ nổi",
        "rightTitle": "4 QUY TẮC VÀNG KHI RA ĐƯỜNG",
        "script": "• Đi đúng vỉa hè và gạch dẫn hướng.\n• Đọc đúng hình khối và màu sắc biển báo.\n• Nghe kỹ nhịp đèn và tín hiệu xung quanh.\n• Hết xe mới bước.\n\nMặt sau bìa sách có túi nhựa dẻo đựng thẻ ghi họ tên, lớp, trường và số điện thoại phụ huynh bằng chữ nổi Braille.",
        "braille": "⠼⠙ ⠨⠟⠨⠥⠨⠽ ⠨⠞⠨⠔⠜⠨⠉ ⠨⠧⠨⠰⠁⠨⠝⠨⠛ ⠨⠅⠨⠓⠨⠊ ⠨⠗⠨⠁ ⠨⠮⠨⠳⠨⠰⠪⠨⠝⠨⠛\n⠤ ⠨⠮⠊ ⠮⠔⠥⠝⠛ ⠧⠢⠊⠁ ⠓⠰⠑ ⠧⠰⠁ ⠛⠠⠁⠉⠓ ⠙⠤⠡⠝ ⠓⠳⠔⠪⠝⠛⠲\n⠤ ⠨⠮⠠⠕⠉ ⠮⠔⠥⠝⠛ ⠓⠰⠊⠝⠓ ⠅⠓⠔⠹⠊ ⠧⠰⠁ ⠍⠰⠁⠥ ⠎⠔⠜⠉ ⠃⠊⠢⠣⠝ ⠃⠔⠁⠕⠲\n⠤ ⠨⠝⠛⠓⠑ ⠅⠤⠽ ⠝⠓⠠⠊⠏ ⠮⠰⠑⠝ ⠧⠰⠁ ⠞⠔⠊⠝ ⠓⠊⠠⠣⠥ ⠭⠥⠝⠛ ⠟⠥⠁⠝⠓⠲\n⠤ ⠨⠓⠔⠣⠞ ⠭⠑ ⠍⠔⠪⠊ ⠃⠳⠔⠪⠉⠲\n\n⠨⠍⠠⠜⠞ ⠎⠁⠥ ⠃⠰⠊⠁ ⠎⠔⠁⠉⠓ ⠉⠔⠕ ⠞⠔⠥⠊ ⠝⠓⠠⠳⠁ ⠙⠢⠑⠕ ⠮⠠⠳⠝⠛ ⠞⠓⠢⠑ ⠛⠓⠊ ⠓⠠⠕ ⠞⠣⠝⠂ ⠇⠔⠪⠏⠂ ⠞⠗⠳⠰⠪⠝⠛ ⠧⠰⠁ ⠎⠔⠹ ⠮⠊⠠⠣⠝ ⠞⠓⠕⠠⠁⠊ ⠏⠓⠠⠥ ⠓⠥⠽⠝⠓ ⠃⠰⠜⠝⠛ ⠉⠓⠤⠳ ⠝⠢⠹⠊ ⠨⠃⠗⠁⠊⠇⠇⠑⠲",
        "audioUrl": ""
      }
    ],
    "theory": [
      {
        "heading": "I. Lưu ý chính khi dạy về đèn tín hiệu và qua đường",
        "items": [
          "Đèn xe 3 màu luôn xếp dọc với Đỏ ở trên, Vàng ở giữa và Xanh ở dưới để học sinh nhìn kém nhận ra theo vị trí dù khó phân biệt màu sắc.",
          "Đèn người đi bộ có 2 màu là Đỏ đứng yên và Xanh bước đi. Khi đèn xanh đang nhấp nháy, học sinh chưa bước xuống lòng đường tuyệt đối không bắt đầu qua đường.",
          "Hướng dẫn bé lắng nghe sự thay đổi của dòng xe: phân biệt xe cắt ngang đang chạy ầm ầm với lúc xe đã dừng hẳn và người xung quanh bắt đầu bước đi, đồng thời ưu tiên tiếng còi điều phối của Cảnh sát giao thông."
        ]
      },
      {
        "heading": "II. Tiến trình hướng dẫn Phần 3",
        "stages": [
          {
            "heading": "1. Thực hành đèn tín hiệu và lắng nghe âm thanh",
            "time": "15 phút",
            "items": [
              "Trang 7: Cho bé sờ 3 chấm đèn xếp dọc và tự kéo thanh trượt chuyển giữa đèn đỏ đứng yên với đèn xanh bước đi, kết hợp nghe hướng dẫn trang 7.",
              "Trang 8: Nghe đoạn âm thanh so sánh lúc xe đang chạy với lúc xe đã dừng hẳn, đồng thời sờ sợi len gợn sóng và biểu tượng vành tai mềm."
            ]
          },
          {
            "heading": "2. Tập 4 bước qua đường và cách nhờ người dẫn",
            "time": "20 phút",
            "items": [
              "Trang 9: Cho bé lần tay theo thứ tự từ 1 đến 4 rồi tập đi thử ngay trên sân trường hoặc lối đi an toàn.",
              "Trang 10: Cho bé luyện đặt tay đúng vị trí vòng nhung phía trên khuỷu tay người dẫn đường, bước sau nửa bước chân rồi giải quyết Tình huống 3."
            ]
          },
          {
            "heading": "3. Tổng kết bìa sau và kiểm tra thẻ liên lạc",
            "time": "5 – 10 phút",
            "items": [
              "Mở âm thanh tổng kết ở ngôi sao vàng trên bìa sau để bé nhắc lại 4 quy tắc vàng và kiểm tra thông tin trên thẻ gia đình trong túi nhựa dẻo."
            ]
          }
        ]
      },
      {
        "heading": "III. Chất liệu sách & Cách sử dụng cùng trẻ",
        "content": "Sách có 12 mặt khổ A4 nằm ngang, dùng bìa cứng dày bo tròn 4 góc để tránh trầy xước và in trên giấy mờ để không gây chói mắt học sinh nhìn kém. Ở góc dưới bên phải mỗi trang có nút tròn nổi để chạm điện thoại nghe hướng dẫn; cuối trang 4, 6 và 10 có hai ô nổi hình Vuông A và Tam giác B để bé chọn đáp án tình huống.",
        "table": {
          "headers": [
            "Chất liệu trên sách",
            "Vị trí",
            "Ý nghĩa khi bé sờ và học"
          ],
          "rows": [
            [
              "Vải nỉ mịn màu vàng, nâng cao hơn",
              "Trang 1",
              "Mô phỏng vỉa hè êm và cao hơn lòng đường, nơi an toàn cho người đi bộ"
            ],
            [
              "Giấy nhám màu xám đen",
              "Trang 1, 3, 4",
              "Mô phỏng mặt đường nhựa gồ ghề dành cho xe chạy"
            ],
            [
              "Thanh gỗ dẹt mài nhẵn xếp dọc",
              "Trang 2, 4",
              "Gạch dẫn hướng sọc dọc, chỉ lối đi thẳng an toàn"
            ],
            [
              "Hạt cúc tròn khâu chắc chắn",
              "Trang 2, 3, 9",
              "Gạch cảnh báo chấm tròn, báo bé dừng lại trước ngã tư hoặc mép đường"
            ],
            [
              "Dải ruy-băng trắng dệt nổi",
              "Trang 3, 9",
              "Vạch kẻ trắng sang đường dành cho người đi bộ"
            ],
            [
              "Xốp mềm dày nhiều màu",
              "Trang 4–8, 10",
              "Tạo hình xe cản lối, 4 nhóm biển báo, cột đèn và các mũi tên chỉ hướng"
            ],
            [
              "Thanh bìa kéo trượt",
              "Trang 7",
              "Giúp bé tự gạt chuyển giữa đèn đỏ đứng yên và đèn xanh bước đi"
            ],
            [
              "Sợi len uốn sóng & vải nỉ mềm",
              "Trang 8",
              "Mô phỏng tiếng xe chạy ồn ào và biểu tượng vành tai để bé nhớ lắng nghe"
            ],
            [
              "Vải áo sơ mi & dây nhung",
              "Trang 10",
              "Mô phỏng cánh tay người dẫn đường, đánh dấu đúng chỗ nắm phía trên khuỷu tay"
            ],
            [
              "Túi nhựa dẻo trong suốt",
              "Bìa sau",
              "Đựng thẻ ghi họ tên, lớp, trường và số điện thoại phụ huynh bằng chữ nổi"
            ]
          ]
        },
        "items": [
          "Cách bảo quản: Cất sách ở nơi khô ráo, tránh bẻ gập mạnh hoặc để gần vật sắc nhọn.",
          "Mẹo dùng cùng điện thoại: Giữ điện thoại sát nút tròn nổi khoảng 1–2 giây để mở âm thanh. Phụ huynh có thể bật thêm chế độ đọc màn hình có sẵn trên điện thoại Android hoặc iPhone để trẻ thao tác dễ hơn."
        ]
      }
    ],
    "practiceActivity": "Cùng bé tập đi theo đúng 4 bước qua đường: dừng ở gạch chấm, lắng nghe hai phía và tiếng còi Cảnh sát giao thông, chờ đèn xanh cùng dòng xe dừng hẳn rồi bước thẳng theo vạch trắng. Sau đó thực hành nắm nhẹ phía trên khuỷu tay người dẫn đường, bước sau nửa bước và ôn tình huống đề phòng xe vượt đèn đỏ.",
    "quizzes": [
      {
        "id": "p3_q1",
        "q": "Câu 1: Dòng xe trước mặt đã dừng, nhưng bên trái vẫn nghe tiếng xe máy tăng ga lao tới. Bé nên làm gì?",
        "imageUrl": "",
        "audioUrl": "",
        "opts": [
          "A. Qua đường ngay vì đèn đã chuyển xanh",
          "B. Đứng yên chờ xe đi qua hoặc dừng hẳn rồi mới di chuyển"
        ],
        "ans": 1,
        "tip": "Luôn đề phòng xe vượt đèn đỏ hoặc chưa dừng kịp; chỉ bước đi khi các phương tiện đã dừng hẳn."
      },
      {
        "id": "p3_q2",
        "q": "Câu 2: Trên cột đèn xe cơ giới xếp dọc, thứ tự 3 màu từ trên xuống dưới là gì?",
        "imageUrl": "",
        "audioUrl": "",
        "opts": [
          "A. Xanh – Vàng – Đỏ",
          "B. Đỏ – Vàng – Xanh",
          "C. Vàng – Đỏ – Xanh"
        ],
        "ans": 1,
        "tip": "Đèn giao thông xếp dọc luôn theo thứ tự Đỏ ở trên cùng, Vàng ở giữa và Xanh ở dưới cùng."
      },
      {
        "id": "p3_q3",
        "q": "Câu 3: Khi đèn xanh người đi bộ đang nhấp nháy mà bé chưa bước xuống lòng đường, bé phải làm gì?",
        "imageUrl": "",
        "audioUrl": "",
        "opts": [
          "A. Chạy nhanh qua đường cho kịp",
          "B. Không bắt đầu sang đường, chờ lượt đèn xanh tiếp theo",
          "C. Đi chậm ra giữa đường rồi đứng chờ"
        ],
        "ans": 1,
        "tip": "Khi đèn xanh nhấp nháy, người đi bộ chưa bước xuống đường tuyệt đối không bắt đầu qua đường."
      },
      {
        "id": "p3_q4",
        "q": "Câu 4: Khi ở ngã tư có nhiều báo hiệu cùng lúc, người đi bộ phải ưu tiên chấp hành theo cái nào trước?",
        "imageUrl": "",
        "audioUrl": "",
        "opts": [
          "A. Vạch kẻ đường trước tiên",
          "B. Biển báo giao thông bên lề đường",
          "C. Hiệu lệnh của Cảnh sát giao thông"
        ],
        "ans": 2,
        "tip": "Thứ tự ưu tiên luôn là: hiệu lệnh Cảnh sát giao thông → đèn tín hiệu → biển báo → vạch kẻ đường."
      },
      {
        "id": "p3_q5",
        "q": "Câu 5: Thứ tự đúng của 4 bước qua đường an toàn là gì?",
        "imageUrl": "",
        "audioUrl": "",
        "opts": [
          "A. Dừng hẳn → Lắng nghe hai phía → Chờ đèn xanh và xe dừng hẳn → Bước thẳng theo vạch trắng",
          "B. Bước xuống đường → Lắng nghe xe → Nhìn biển báo → Chạy nhanh",
          "C. Chờ đèn xanh → Dừng lại → Vòng ra sau xe → Sang đường"
        ],
        "ans": 0,
        "tip": "Bé cần dừng ở gạch chấm tròn, nghe kỹ hai phía, chờ xe dừng hẳn cùng đèn xanh rồi mới đi thẳng."
      },
      {
        "id": "p3_q6",
        "q": "Câu 6: Khi nhờ người lớn dẫn qua đường, bé nên nắm ở đâu và bước như thế nào?",
        "imageUrl": "",
        "audioUrl": "",
        "opts": [
          "A. Nắm chặt cổ tay người dẫn và bước vượt lên trước",
          "B. Nắm nhẹ phía trên khuỷu tay người dẫn và bước sau nửa bước chân",
          "C. Ôm ngang eo người dẫn khi đi qua vạch kẻ"
        ],
        "ans": 1,
        "tip": "Nắm nhẹ phía trên khuỷu tay và bước sau nửa bước chân giúp bé cảm nhận nhịp đi an toàn."
      }
    ]
  }
];
