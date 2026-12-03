// =========================================================================
// FILE CẤU HÌNH NỘI DUNG - MỌI FILE ÂM THANH ĐỀU LẤY ĐỒNG NHẤT TỪ THƯ MỤC audio/
// =========================================================================

const SITE_CONFIG = {
  siteTitle: "Cẩm Nang Kỹ Năng Sống",
  bookTitle: "Cuốn sách mẫu: Kỹ năng tự phục vụ (4 trang)",

  // 1. Link nhúng thư mục Google Drive chứa giáo án
  driveLessonsEmbedUrl: "",

  // 2. Link nhúng Google Form bảng kiểm tiến độ (Checklist)
  formChecklistEmbedUrl: "",

  // 3. Link nhúng Google Form hoặc Padlet hỏi đáp góp ý
  formQaEmbedUrl: ""
};

const FLIPBOOK_PAGES = [
  {
    icon: "📘",
    imageUrl: "", // Điền "images/trang1.png" khi có ảnh
    leftTitle: "[Khung minh họa Trang 1 • Bìa mở đầu]",
    rightTitle: "Trang 1: Giới thiệu bài học",
    script: "[Khung lời thoại Trang 1] Nội dung dẫn nhập của cuốn sách tương tác sẽ hiển thị ở đây. Bấm vào mép phải trang sách để xem hiệu ứng lật trang 3D nhé!",
    audioUrl: "audio/trang1.mp3",
    testNotes: [523.25, 659.25, 783.99]
  },
  {
    icon: "🖐️",
    imageUrl: "", // Điền "images/trang2.png" khi có ảnh
    leftTitle: "[Khung minh họa Trang 2 • Thao tác xúc giác]",
    rightTitle: "Trang 2: Bước thực hành thứ nhất",
    script: "[Khung lời thoại Trang 2] Hướng dẫn chi tiết bước 1. Trang 2 này phát file âm thanh độc lập hoàn toàn với Trang 1.",
    audioUrl: "audio/trang2.mp3",
    testNotes: [587.33, 739.99, 880.00]
  },
  {
    icon: "🎧",
    imageUrl: "", // Điền "images/trang3.png" khi có ảnh
    leftTitle: "[Khung minh họa Trang 3 • Tình huống thực tế]",
    rightTitle: "Trang 3: Bước thực hành thứ hai",
    script: "[Khung lời thoại Trang 3] Hướng dẫn chi tiết bước 2 kèm lời dặn dò cho phụ huynh hỗ trợ trẻ tại nhà.",
    audioUrl: "audio/trang3.mp3",
    testNotes: [659.25, 783.99, 987.77]
  },
  {
    icon: "⭐",
    imageUrl: "", // Điền "images/trang4.png" khi có ảnh
    leftTitle: "[Khung minh họa Trang 4 • Tổng kết]",
    rightTitle: "Trang 4: Hoàn thành & Khen ngợi",
    script: "[Khung lời thoại Trang 4] Lời khen ngợi khi trẻ hoàn thành kỹ năng và gợi ý chuyển sang phần bài tập ôn thêm.",
    audioUrl: "audio/trang4.mp3",
    testNotes: [523.25, 659.25, 783.99, 1046.50]
  }
];
