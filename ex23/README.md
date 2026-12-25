# Bài 23 — Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## 1. Giới thiệu

Trang **Thư viện ảnh — Hiệu ứng Hover** hiển thị 6 danh thắng Việt Nam trên lưới CSS Grid 3 cột, cắt tràn khung bằng `overflow: hidden`, phóng to mượt khi rê chuột và hiển thị tên địa danh trên lớp phủ chuyển sắc đen mờ.

- **Lưới 6 ô ảnh (`.luoi-anh`):** `max-width: 1000px`, 3 cột `repeat(3, 1fr)`, khoảng cách `gap: 16px`, tự chuyển sang 2 cột (`< 768px`) và 1 cột (`< 480px`) trên thiết bị nhỏ.
- **Ô chứa ảnh (`<figure class="o-anh">`):** Bo góc `12px`, đổ bóng mềm, `position: relative` và bắt buộc `overflow: hidden` để giữ ảnh bên trong viền bo góc khi phóng to.
- **Ảnh danh thắng (`.o-anh img`):** Cao `180px`, `object-fit: cover`, mặc định `transform: scale(1.02)`, khi rê chuột (`.o-anh:hover img`) phóng to lên `transform: scale(1.12)` với `transition: transform 0.4s ease`.
- **Lớp phủ chú thích (`<figcaption class="lop-phu">`):** Cố định ở đáy ô ảnh (`position: absolute; inset: auto 0 0 0;`), `padding: 10px 14px`, chữ trắng `#FFFFFF` trên nền `linear-gradient(transparent, rgba(0, 0, 0, 0.75))`.
- **Tổ chức mã & hỗ trợ truy cập:** HTML5 ngữ nghĩa, CSS3 thuần tập trung biến trong `:root`, tách riêng ảnh runtime (`images/`) và ảnh chụp tài liệu (`docs/screenshots/`), `alt` mô tả đầy đủ từng danh thắng, `prefers-color-scheme: dark`, `prefers-reduced-motion: reduce` và `skip-link`.

## 2. Cấu trúc thư mục

```text
ex23/
├── index.html
├── package.json
├── README.md
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-hang-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-dong-bang-song-cuu-long.jpg
│   └── 6-phong-nha.jpg
└── docs/
    └── screenshots/
        ├── demo-desktop.png
        ├── demo-hover.png
        ├── demo-mobile.png
        └── demo-dark.png
```

## 3. Cài đặt

```bash
git clone [https://github.com/Chinh28307/cse122-2551260992.git](https://github.com/Chinh28307/cse122-2551260992.git)
cd cse122-2551260992/ex23
```

## 4. Cách chạy & kiểm thử

### Cách chạy

- **Cách 1 (Live Server):** Mở thư mục `ex23` bằng VS Code, chuột phải `index.html` → chọn **Open with Live Server**.
- **Cách 2 (`npm`):** Chạy lệnh sau tại thư mục `ex23/` (cần có Node.js):

```bash
npm run serve
```

### Danh sách kiểm thử

1. **Tải đủ 6 ảnh danh thắng:** Mở DevTools (`F12`) → **Network** (`Ctrl + F5`), xác nhận toàn bộ 6 tệp `.jpg` trong `images/` đều trả mã `200`, không báo lỗi `404` trong **Console**.
2. **Bố cục lưới 3 cột:** Ở màn hình máy tính (`≥ 768px`), `.luoi-anh` chia đúng 3 cột × 2 hàng, khung tối đa `1000px`, mỗi ảnh cao đúng `180px` và không méo tỷ lệ (`object-fit: cover`).
3. **Hiệu ứng Hover Zoom & cắt tràn:** Rê chuột lên từng ô `.o-anh`, ảnh phóng to mượt lên `1.12` trong `0.4s`, không tràn ra ngoài góc bo `12px`, chữ tên địa danh ở `.lop-phu` luôn nằm phía trên ảnh và dễ đọc.
4. **Responsive (`375 × 812` & `768px`):** Bật Device Toolbar (`Ctrl + Shift + M`), kiểm tra màn `≤ 767px` xuống 2 cột và `375px` xuống 1 cột, không có thanh cuộn ngang.
5. **Chế độ tối & giảm chuyển động:** Bật `prefers-color-scheme: dark` trong **Rendering** kiểm tra nền và chữ tối rõ nét; bật `prefers-reduced-motion: reduce` xác nhận không giật chuyển động.

## 5. Ảnh chụp màn hình

### Giao diện máy tính (Desktop)

![Giao diện máy tính Bài 23](docs/screenshots/demo-desktop.png)

### Trạng thái rê chuột (Hover Zoom)

![Hiệu ứng Hover Zoom Bài 23](docs/screenshots/demo-hover.png)

### Giao diện di động (375px)

![Giao diện di động Bài 23](docs/screenshots/demo-mobile.png)

### Chế độ tối (Dark Mode)

![Giao diện chế độ tối Bài 23](docs/screenshots/demo-dark.png)

## 6. Thông tin tác giả

- **Họ tên:** Vũ Ngọc Chinh
- **Lớp:** 67TTNT1
- **MSSV:** 2551260992
- **Trường:** Trường Đại học Thủy Lợi
- **GitHub:** https://github.com/Chinh28307
- **Repository:** https://github.com/Chinh28307/cse122-2551260992