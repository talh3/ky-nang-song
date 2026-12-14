// =========================================================================
// FILE CẤU HÌNH NỘI DUNG - SỬA TÊN THÀNH VIÊN & NỘI DUNG BÀI HỌC TẠI ĐÂY
// =========================================================================

const SITE_CONFIG = {
  siteTitle: "Cẩm Nang Kỹ Năng Sống",
  teamName: "Nhóm 1 – Cẩm Nang Kỹ Năng Sống",
  teamMembers: [
    "Thành viên 1: Tăng Ngọc Thủy Tiên (Nhóm trưởng)",
    "Thành viên 2: Nguyễn Ngọc Tâm Anh",
    "Thành viên 3: Trần Bảo Duy",
    "Thành viên 4: Nguyễn Đặng Kim Ngân",
    "Thành viên 5: Nguyễn Kim Hùng"
  ],

  // Dán link nhúng Google Form / Padlet nếu có (để trống nếu chưa dùng)
  formPracticeEmbedUrl: "",
  formQaEmbedUrl: ""
};

const GRADE1_LESSONS = [
  {
    id: 0,
    grade: "Khối 1",
    number: 1,
    shortTitle: "Bài 1: Tự gấp quần áo",
    title: "Bài 1: Tự gấp quần áo và nhận biết mặt trái/phải",
    activities: "Gấp áo thun, sờ nhãn mác cổ áo, trò chơi chiếc túi bí mật",
    drivePdfUrl: "",

    pages: [
      {
        icon: "👕",
        imageUrl: "",
        leftTitle: "[Khung minh họa Bài 1 - Trang 1]",
        rightTitle: "Trang 1: Làm quen với chiếc áo của mình",
        script: "[Khung lời thoại Trang 1] Xin chào bạn nhỏ! Hôm nay chúng ta cùng khám phá cách tự tay gấp gọn chiếc áo thun của mình thật ngay ngắn nhé.",
        audioUrl: "audio/trang1.mp3",
        testNotes: [523.25, 659.25, 783.99]
      },
      {
        icon: "🏷️",
        imageUrl: "",
        leftTitle: "[Khung minh họa Bài 1 - Trang 2]",
        rightTitle: "Trang 2: Tìm nhãn mác sau cổ áo",
        script: "[Khung lời thoại Trang 2] Con hãy đưa ngón tay lần lên phần cổ áo phía sau gáy để cảm nhận miếng nhãn mác nhỏ nhé.",
        audioUrl: "audio/trang2.mp3",
        testNotes: [587.33, 739.99, 880.00]
      },
      {
        icon: "🙌",
        imageUrl: "",
        leftTitle: "[Khung minh họa Bài 1 - Trang 3]",
        rightTitle: "Trang 3: Gấp hai cánh tay áo vào trong",
        script: "[Khung lời thoại Trang 3] Dùng hai tay nắm lấy mép áo bên trái và bên phải, gấp gọn vào giữa lưng áo.",
        audioUrl: "audio/trang3.mp3",
        testNotes: [659.25, 783.99, 987.77]
      },
      {
        icon: "⭐",
        imageUrl: "",
        leftTitle: "[Khung minh họa Bài 1 - Trang 4]",
        rightTitle: "Trang 4: Gấp đôi và cất đúng ngăn tủ",
        script: "[Khung lời thoại Trang 4] Hoan hô! Con đã tự gấp xong chiếc áo vuông vắn và cất vào đúng ngăn tủ quen thuộc rồi.",
        audioUrl: "audio/trang4.mp3",
        testNotes: [523.25, 659.25, 783.99, 1046.50]
      }
    ],

    theory: [
      {
        heading: "1. Mục tiêu bài học",
        content: "[Khung chờ nội dung từ team giáo án: Mục tiêu nhận thức và kỹ năng xúc giác của học sinh Khối 1]"
      },
      {
        heading: "2. Đồ dùng cần chuẩn bị",
        content: "[Khung chờ nội dung: 2 chiếc áo thun có nhãn mác rõ, mặt bàn phẳng hoặc khay định vị]"
      },
      {
        heading: "3. Tóm tắt lý thuyết & Các bước hướng dẫn",
        content: "[Khung chờ nội dung: Các bước cầm tay chỉ việc và lưu ý hỗ trợ trẻ khiếm thị Khối 1]"
      }
    ],

    practiceActivity: "[Khung chờ nội dung hoạt động ôn tập Bài 1: Trò chơi đóng vai và bài tập thực hành tại nhà do team nội dung điền]",
    checklist: [
      "Tự sờ tìm được nhãn mác sau cổ áo",
      "Phân biệt được mặt trái và mặt phải của áo",
      "Gấp gọn được hai tay áo và gấp đôi thân áo vuông vắn"
    ]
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
      {
        icon: "📚",
        imageUrl: "",
        leftTitle: "[Khung minh họa Bài 2 - Trang 1]",
        rightTitle: "Trang 1: Bản đồ góc học tập của bé",
        script: "[Khung lời thoại Bài 2 - Trang 1] Bên trái để sách vở, bên phải để hộp bút, góc trên cùng là chỗ của bình nước.",
        audioUrl: "audio/bai2-trang1.mp3",
        testNotes: [523.25, 659.25, 783.99]
      },
      {
        icon: "✏️",
        imageUrl: "",
        leftTitle: "[Khung minh họa Bài 2 - Trang 2]",
        rightTitle: "Trang 2: Phân biệt đồ dùng bằng xúc giác",
        script: "[Khung lời thoại Bài 2 - Trang 2] Sờ vòng dây chun quấn quanh thân bút để nhận biết cây bút chì của mình nhé.",
        audioUrl: "audio/bai2-trang2.mp3",
        testNotes: [587.33, 739.99, 880.00]
      }
    ],

    theory: [
      {
        heading: "1. Mục tiêu bài học",
        content: "[Khung chờ nội dung mục tiêu Bài 2 cho học sinh Khối 1]"
      },
      {
        heading: "2. Đồ dùng cần chuẩn bị",
        content: "[Khung chờ nội dung đồ dùng Bài 2]"
      },
      {
        heading: "3. Tóm tắt lý thuyết & Các bước hướng dẫn",
        content: "[Khung chờ nội dung hướng dẫn chi tiết Bài 2]"
      }
    ],

    practiceActivity: "[Khung chờ nội dung hoạt động ôn tập Bài 2: Thực hành xếp đồ dùng trên khay theo quy ước]",
    checklist: [
      "Xác định đúng vị trí sách, hộp bút và bình nước trên bàn",
      "Phân biệt được các loại bút qua ký hiệu dây chun",
      "Tự cất đồ dùng về đúng vị trí sau khi học xong"
    ]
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
      {
        icon: "👂",
        imageUrl: "",
        leftTitle: "[Khung minh họa Bài 3 - Trang 1]",
        rightTitle: "Trang 1: Đôi tai tinh tường bảo vệ bé",
        script: "[Khung lời thoại Bài 3 - Trang 1] Khi nghe tiếng nước sôi ùng ục dưới bếp, con nhớ dừng lại và giữ khoảng cách an toàn nhé.",
        audioUrl: "audio/bai3-trang1.mp3",
        testNotes: [659.25, 783.99, 987.77]
      },
      {
        icon: "🚪",
        imageUrl: "",
        leftTitle: "[Khung minh họa Bài 3 - Trang 2]",
        rightTitle: "Trang 2: Khi có tiếng gõ cửa",
        script: "[Khung lời thoại Bài 3 - Trang 2] Đứng bên trong cánh cửa hỏi rõ 'Ai đấy ạ?' và gọi người lớn ra kiểm tra trước.",
        audioUrl: "audio/bai3-trang2.mp3",
        testNotes: [523.25, 659.25, 783.99, 1046.50]
      }
    ],

    theory: [
      {
        heading: "1. Mục tiêu bài học",
        content: "[Khung chờ nội dung mục tiêu Bài 3]"
      },
      {
        heading: "2. Đồ dùng cần chuẩn bị",
        content: "[Khung chờ nội dung đồ dùng Bài 3]"
      },
      {
        heading: "3. Tóm tắt lý thuyết & Các bước hướng dẫn",
        content: "[Khung chờ nội dung hướng dẫn chi tiết Bài 3]"
      }
    ],

    practiceActivity: "[Khung chờ nội dung hoạt động ôn tập Bài 3: Đóng vai tình huống khi có người lạ gõ cửa]",
    checklist: [
      "Nhận biết được âm thanh cảnh báo nguy hiểm trong sinh hoạt",
      "Hỏi rõ người bên ngoài và báo người lớn khi có tiếng gõ cửa",
      "Nhớ vị trí phím gọi nhanh cho ba mẹ trên điện thoại"
    ]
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
      {
        icon: "🦯",
        imageUrl: "",
        leftTitle: "[Khung minh họa Bài 4 - Trang 1]",
        rightTitle: "Trang 1: Làm quen với cây gậy dò đường",
        script: "[Khung lời thoại Bài 4 - Trang 1] Con hãy nắm nhẹ cán gậy ngang hông và duỗi thẳng ngón trỏ dọc theo thân gậy nhé.",
        audioUrl: "audio/bai4-trang1.mp3",
        testNotes: [523.25, 659.25, 783.99]
      },
      {
        icon: "👣",
        imageUrl: "",
        leftTitle: "[Khung minh họa Bài 4 - Trang 2]",
        rightTitle: "Trang 2: Quét gậy nhịp nhàng và dừng trước vật cản",
        script: "[Khung lời thoại Bài 4 - Trang 2] Khi đầu gậy chạm vào đồ vật phía trước, con dừng bước chân lại ngay để kiểm tra lối đi an toàn.",
        audioUrl: "audio/bai4-trang2.mp3",
        testNotes: [587.33, 739.99, 880.00]
      }
    ],

    theory: [
      {
        heading: "1. Mục tiêu bài học",
        content: "[Khung chờ nội dung mục tiêu Bài 4 cho học sinh Khối 1]"
      },
      {
        heading: "2. Đồ dùng cần chuẩn bị",
        content: "[Khung chờ nội dung đồ dùng Bài 4: Gậy dò đường phù hợp chiều cao, thảm đánh dấu]"
      },
      {
        heading: "3. Tóm tắt lý thuyết & Các bước hướng dẫn",
        content: "[Khung chờ nội dung hướng dẫn chi tiết Bài 4]"
      }
    ],

    practiceActivity: "[Khung chờ nội dung hoạt động ôn tập Bài 4: Thực hành đi tuyến đường quen thuộc trong nhà có vật cản mềm]",
    checklist: [
      "Cầm đúng tư thế ngón trỏ duỗi dọc thân gậy",
      "Quét gậy nhịp nhàng hai bên theo bước chân",
      "Dừng lại kịp thời khi đầu gậy chạm vật cản"
    ]
  }
];
