// =========================================================================
// FILE CẤU HÌNH NỘI DUNG - BẠN CHỈ CẦN SỬA TRONG FILE NÀY
// =========================================================================

const SITE_CONFIG = {
  siteTitle: "Cẩm Nang Kỹ Năng Sống",
  bookTitle: "Cuốn sách mẫu: Kỹ năng tự phục vụ (4 trang)",

  // 1. Dán link nhúng thư mục Google Drive chứa giáo án vào đây (để trống nếu chưa có)
  // Ví dụ: "https://drive.google.com/embeddedfolderview?id=ID_THU_MUC_DRIVE#list"
  driveLessonsEmbedUrl: "",

  // 2. Dán link nhúng Google Form bảng kiểm tiến độ (Checklist) vào đây
  // Ví dụ: "https://docs.google.com/forms/d/e/ID_FORM/viewform?embedded=true"
  formChecklistEmbedUrl: "",

  // 3. Dán link nhúng Google Form hoặc Padlet hỏi đáp góp ý vào đây
  formQaEmbedUrl: ""
};

// =========================================================================
// DANH SÁCH CÁC TRANG CỦA FLIPBOOK
// - Sau khi tải file MP3 lên thư mục audio/, điền: audioUrl: "audio/trang1.mp3"
// - Sau khi tải ảnh lên thư mục images/, điền: imageUrl: "images/trang1.png"
// =========================================================================
const FLIPBOOK_PAGES = [
  {
    icon: "📘",
    imageUrl: "", // <-- Điền "images/trang1.png" nếu có ảnh minh họa
    leftTitle: "[Khung minh họa Trang 1 • Bìa mở đầu]",
    rightTitle: "Trang 1: Giới thiệu bài học",
    script: "[Khung lời thoại Trang 1] Nội dung dẫn nhập của cuốn sách tương tác sẽ hiển thị ở đây. Bấm vào mép phải trang sách để xem hiệu ứng lật trang 3D nhé!",
    audioUrl: "trang1.mp3", // <-- Điền "audio/trang1.mp3" khi có file thu âm Trang 1
    testNotes: [523.25, 659.25, 783.99]
  },
  {
    icon: "🖐️",
    imageUrl: "", // <-- Điền "images/trang2.png" nếu có ảnh minh họa
    leftTitle: "[Khung minh họa Trang 2 • Thao tác xúc giác]",
    rightTitle: "Trang 2: Bước thực hành thứ nhất",
    script: "[Khung lời thoại Trang 2] Hướng dẫn chi tiết bước 1. Trang 2 này phát file âm thanh độc lập hoàn toàn với Trang 1.",
    audioUrl: "", // <-- Điền "audio/trang2.mp3" khi có file thu âm Trang 2
    testNotes: [587.33, 739.99, 880.00]
  },
  {
    icon: "🎧",
    imageUrl: "", // <-- Điền "images/trang3.png" nếu có ảnh minh họa
    leftTitle: "[Khung minh họa Trang 3 • Tình huống thực tế]",
    rightTitle: "Trang 3: Bước thực hành thứ hai",
    script: "[Khung lời thoại Trang 3] Hướng dẫn chi tiết bước 2 kèm lời dặn dò cho phụ huynh hỗ trợ trẻ tại nhà.",
    audioUrl: "", // <-- Điền "audio/trang3.mp3" khi có file thu âm Trang 3
    testNotes: [659.25, 783.99, 987.77]
  },
  {
    icon: "⭐",
    imageUrl: "", // <-- Điền "images/trang4.png" nếu có ảnh minh họa
    leftTitle: "[Khung minh họa Trang 4 • Tổng kết]",
    rightTitle: "Trang 4: Hoàn thành & Khen ngợi",
    script: "[Khung lời thoại Trang 4] Lời khen ngợi khi trẻ hoàn thành kỹ năng và gợi ý chuyển sang phần bài tập ôn thêm.",
    audioUrl: "", // <-- Điền "audio/trang4.mp3" khi có file thu âm Trang 4
    testNotes: [523.25, 659.25, 783.99, 1046.50]
  }
];
