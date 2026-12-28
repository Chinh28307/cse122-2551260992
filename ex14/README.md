# Bài 14 — Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

## 1. Giới thiệu

Trang chuyên đề giới thiệu **6 kỳ quan thiên nhiên Việt Nam**, kết xuất giao diện thẻ động từ mảng dữ liệu đối tượng JavaScript lên lưới CSS Grid 3 cột × 2 hàng.

- **Dải tiêu đề (`<header class="tieu-de-trang">`):** Nền xanh lá đậm `#2E7D32`, tiêu đề chữ vàng tươi `#FFEB3B`, căn giữa, `padding: 18px`.
- **Đoạn dẫn nhập (`<p class="dan-nhap">`):** Chữ xanh đậm `#1b5e20`, in nghiêng, `padding: 14px 24px`, có đường viền dưới `#e0e6df`.
- **Lưới 6 kỳ quan (`<div class="luoi-ky-quan">`):** 3 cột `repeat(3, 1fr)`, khoảng cách `gap: 18px`, `padding: 20px 24px`; tự động xuống 2 cột (`< 768px`) và 1 cột (`< 480px`).
- **Thẻ kỳ quan (`<article class="the">`):** Viền `1px solid #e0e6df`, bo góc `8px`, ảnh cao `150px` (`object-fit: cover`) có viền đáy `3px solid #2E7D32`, tiêu đề đánh số `1.` đến `6.` và đoạn mô tả.
- **Tổ chức mã & hỗ trợ truy cập:** Tách riêng dữ liệu và hàm tạo DOM (`createWonderCard`, `renderWonders`, `initWonderGallery`) dùng `textContent` và `defer`; gom toàn bộ thông số vào biến CSS `:root`; tách ảnh runtime (`images/`) và ảnh chụp tài liệu (`docs/screenshots/`); hỗ trợ `skip-link`, `noscript`, `prefers-color-scheme: dark` và `prefers-reduced-motion: reduce`.

## 2. Cấu trúc thư mục

```text
ex14/
├── index.html
├── package.json
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
└── docs/
    └── screenshots/
        ├── demo-desktop.png
        ├── demo-mobile.png
        └── demo-dark.png
```

## 3. Cài đặt

```bash
git clone https://github.com/Chinh28307/cse122-2551260992.git
cd cse122-2551260992/ex14
```

## 4. Cách chạy & kiểm thử

### Cách chạy

- **Cách 1 (Live Server):** Mở thư mục `ex14` bằng VS Code, chuột phải `index.html` → chọn **Open with Live Server**.
- **Cách 2 (`npm`):** Chạy lệnh sau tại thư mục `ex14/` (cần có Node.js):

```bash
npm run serve
```

### Danh sách kiểm thử

1. **Kết xuất dữ liệu & tải ảnh:** Mở DevTools (`F12`) → **Network** (`Ctrl + F5`), xác nhận đủ 6 ảnh `.jpg` trong `images/` đều trả mã `200`, tiêu đề đánh số đúng từ `1. Vịnh Hạ Long` đến `6. Động Phong Nha` và tab **Console** sạch lỗi.
2. **Thông số thiết kế:** Trong tab **Computed**, xác nhận `<header>` có nền `#2E7D32`, chữ `#FFEB3B`, `padding: 18px`; `.dan-nhap` có chữ `#1b5e20`, `padding: 14px 24px`, in nghiêng; `.anh-ky-quan` cao `150px`, `object-fit: cover`, `border-bottom: 3px solid #2E7D32`.
3. **Bố cục lưới 3 × 2:** Ở màn máy tính (`≥ 768px`), `.luoi-ky-quan` chia đúng 3 cột × 2 hàng với `gap: 18px` và `padding: 20px 24px`.
4. **Responsive (`375 × 812` & `768px`):** Bật Device Toolbar (`Ctrl + Shift + M`), kiểm tra `< 768px` xuống 2 cột và `< 480px` xuống 1 cột, không có thanh cuộn ngang.
5. **Chế độ tối & giảm chuyển động:** Bật `prefers-color-scheme: dark` trong **Rendering** kiểm tra độ tương phản chữ/nền; bật `prefers-reduced-motion: reduce` xác nhận tắt hiệu ứng chuyển động hover.

## 5. Ảnh chụp màn hình

### Giao diện máy tính (Desktop)

![Giao diện máy tính Bài 14](docs/screenshots/demo-desktop.png)

### Giao diện di động (375px)

![Giao diện di động Bài 14](docs/screenshots/demo-mobile.png)

### Chế độ tối (Dark Mode)

![Giao diện chế độ tối Bài 14](docs/screenshots/demo-dark.png)

## 6. Thông tin tác giả

- **Họ tên:** Vũ Ngọc Chinh
- **Lớp:** 67TTNT1
- **MSSV:** 2551260992
- **Trường:** Trường Đại học Thủy Lợi
- **GitHub:** https://github.com/Chinh28307
- **Repository:** https://github.com/Chinh28307/cse122-2551260992