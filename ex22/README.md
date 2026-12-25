# Bài 22 — Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## 1. Giới thiệu

Trang minh họa kỹ thuật **Dark / Light Theme** bằng **CSS Variables (`:root` và `body.toi`)**, nút gạt hình viên thuốc điều khiển bằng JavaScript và hiệu ứng chuyển màu mượt `transition`, không sử dụng ảnh ngoài.

- **Hệ thống biến màu (`:root` — Sáng):** `--nen: #ffffff`, `--chu: #0f172a`, `--the: #f1f5f9`, `--vien: #e2e8f0`, `--nhan: #2563eb`.
- **Hệ thống biến màu (`body.toi` — Tối):** `--nen: #0f172a`, `--chu: #e2e8f0`, `--the: #1e293b`, `--vien: #334155`, `--nhan: #60a5fa`.
- **Thanh đầu trang (`.thanh-dau`):** Tiêu đề `Chế độ Tối / Sáng` bên trái, nút gạt `<button class="cong-gat">` (`64px × 32px`, bo tròn `999px`) bên phải có chấm tròn trắng `::after` trượt bằng `transform: translateX(32px)`.
- **Nội dung chính:** `3` thẻ `<article class="the">` (`border-radius: 10px`, `padding: 18px 20px`) giải thích về Biến CSS, Chuyển đổi bằng JavaScript và Chuyển màu mượt, kèm dòng trạng thái hiện tại ở cuối trang.
- **Công nghệ & hỗ trợ truy cập:** HTML5 ngữ nghĩa, CSS3 Custom Properties tập trung trong `:root`, Vanilla JavaScript tách hàm `initThemeToggle()` (lưu trạng thái `localStorage`), `role="switch"`, `aria-checked`, `aria-live="polite"`, `skip-link`, `focus-visible` và `prefers-reduced-motion: reduce`.

## 2. Cấu trúc thư mục

```text
ex22/
├── index.html
├── package.json
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── docs/
    └── screenshots/
        ├── demo-light.png
        ├── demo-dark.png
        └── demo-mobile.png
```

## 3. Cài đặt

```bash
git clone [https://github.com/Chinh28307/cse122-2551260992.git](https://github.com/Chinh28307/cse122-2551260992.git)
cd cse122-2551260992/ex22
```

## 4. Cách chạy & kiểm thử

### Cách chạy

- **Cách 1 (Live Server):** Mở thư mục `ex22` bằng VS Code, chuột phải `index.html` → chọn **Open with Live Server**.
- **Cách 2 (`npm`):** Chạy lệnh sau tại thư mục `ex22/` (cần có Node.js):

```bash
npm run serve
```

### Danh sách kiểm thử

1. **Chuyển đổi Sáng / Tối:** Nhấn nút `.cong-gat`, xác nhận thẻ `<body>` được thêm/bỏ class `.toi`, toàn bộ nền, thẻ, viền, tiêu đề và chữ đổi màu mượt trong `0.3s` không bị giật.
2. **Toàn màn hình:** Ở màn hình máy tính, thanh tiêu đề và 3 thẻ giãn đều toàn màn (`padding: 24px` hai bên), nền phủ kín `100vh` không hở dải trắng phía dưới.
3. **Dòng trạng thái & ARIA:** Chữ cuối trang chuyển đúng giữa `Đây là giao diện ở chế độ SÁNG (đang bật).` và `Đây là giao diện ở chế độ TỐI (đang bật).`, thuộc tính `aria-checked` đổi giữa `false` và `true`.
4. **Nút gạt & bàn phím:** Nhấn `Tab` tới `.cong-gat`, hiện viền `focus-visible`; nhấn `Enter` hoặc `Space` để bật/tắt; chấm tròn trắng `::after` trượt sát đều hai đầu.
5. **Ghi nhớ trạng thái & Responsive (`375 × 812`):** Bật chế độ Tối rồi nhấn `F5` vẫn giữ nguyên nhờ `localStorage`; thu về `375px` không tràn ngang, **Console** sạch lỗi và không có request ảnh ngoài.

## 5. Ảnh chụp màn hình

### Chế độ Sáng (Light Mode)

![Giao diện chế độ Sáng Bài 22](docs/screenshots/demo-light.png)

### Chế độ Tối (Dark Mode)

![Giao diện chế độ Tối Bài 22](docs/screenshots/demo-dark.png)

### Giao diện di động (375px)

![Giao diện di động Bài 22](docs/screenshots/demo-mobile.png)

## 6. Thông tin tác giả

- **Họ tên:** Vũ Ngọc Chinh
- **Lớp:** 67TTNT1
- **MSSV:** 2551260992
- **Trường:** Trường Đại học Thủy Lợi
- **GitHub:** https://github.com/Chinh28307
- **Repository:** https://github.com/Chinh28307/cse122-2551260992