# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

- **Họ và tên:** Vũ Ngọc Chinh
- **MSSV:** 2551260992
- **Lớp:** 67TTNT1
- **Học phần:** CSE122 (Trường Đại học Thủy Lợi)
- **Độ khó:** Nâng cao · **Thời lượng:** 45 phút

## 1. Mục tiêu và yêu cầu đề bài

Nâng cấp bài tập hiệu ứng ảnh từ IE Filter cũ sang chuẩn **CSS3 Filter, Transform & SVG Filter** hiện đại:

1. **Khung trưng bày ảnh ở giữa (`.khung-anh`):**
   - Nền tối `#1c2226`, bo góc `12px`.
   - Hiển thị ảnh `images/hoahong.gif`.
   - Dòng chữ nghệ thuật *"Special For You"* in nghiêng, màu vàng ánh kim chuyển sắc (`linear-gradient`) bằng `background-clip: text`.
2. **Thanh điều khiển 13 nút hiệu ứng (`.thanh-nut`):**
   - `Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`.
3. **Yêu cầu tương tác:**
   - Mặc định nút `Gray` được chọn (`grayscale(1)`).
   - Khi bấm vào bất kỳ nút nào, nút đó sáng màu xanh (`#0d6efd`) và bức ảnh chuyển sang hiệu ứng tương ứng với chuyển động mượt (`transition`).

## 2. Cấu trúc thư mục

```text
ex20/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── README.md
└── images/
    └── hoahong.gif
```

## 3. Bảng 13 hiệu ứng ảnh

| STT | Nút điều khiển | Kỹ thuật CSS3 / SVG sử dụng | Mô tả hiệu ứng |
| :-: | :--- | :--- | :--- |
| 1 | `Gray` *(mặc định)* | `filter: grayscale(1)` | Chuyển ảnh sang thang xám (đen trắng) |
| 2 | `Xray` | `filter: grayscale(1) invert(1) contrast(1.2)` | Giả lập phim chụp X-quang |
| 3 | `Invert` | `filter: invert(1)` | Đảo ngược toàn bộ màu sắc ảnh |
| 4 | `FlipH` | `transform: scaleX(-1)` | Lật ngang ảnh theo trục dọc |
| 5 | `FlipV` | `transform: scaleY(-1)` | Lật dọc ảnh theo trục ngang |
| 6 | `Glow` | `filter: drop-shadow(0 0 8px #ff5252) drop-shadow(0 0 18px #ffca28) brightness(1.08)` | Tạo hào quang phát sáng quanh viền ảnh |
| 7 | `Shadow` | `filter: drop-shadow(6px 6px 3px rgba(0, 0, 0, 0.85))` | Đổ bóng lệch nhẹ |
| 8 | `Bold Shadow` | `filter: drop-shadow(12px 12px 0 rgba(0, 0, 0, 0.95)) drop-shadow(14px 14px 10px rgba(255, 213, 79, 0.22))` | Đổ bóng cứng đậm và rõ nét |
| 9 | `DropShadow` | `filter: drop-shadow(12px 14px 16px rgba(0, 0, 0, 0.95)) drop-shadow(0 0 18px rgba(255, 255, 255, 0.14))` | Đổ bóng mềm lan rộng tạo chiều sâu |
| 10 | `Blur` | `filter: blur(4px)` | Làm mờ ảnh |
| 11 | `Wave` | `filter: url(#song)` (`<feTurbulence>` + `<feDisplacementMap>`) | Tạo hiệu ứng gợn sóng bằng SVG Filter |
| 12 | `Mask` | `filter: contrast(1.25) brightness(1.08) saturate(0.25)` + `mask-image: radial-gradient(...)` | Tạo mặt nạ mờ dần quanh viền ảnh |
| 13 | `Alpha` | `filter: opacity(0.4)` | Giảm độ đục (bán trong suốt) của ảnh |

## 4. Điểm kỹ thuật nổi bật

- **Tách riêng cấu trúc, định dạng và xử lý:** `index.html` liên kết CSS tại `css/style.css` và JavaScript tại `js/app.js` (dùng `defer`), giúp dễ đọc và bảo trì.
- **Biến màu CSS & hỗ trợ giao diện sáng/tối:** Khai báo toàn bộ màu sắc trong `:root`, mặc định theme tối `#1c2226` và thích ứng `@media (prefers-color-scheme: light)`.
- **Chữ vàng ánh kim:** Kết hợp `linear-gradient` với `-webkit-background-clip: text`, `background-clip: text` và `color: transparent`.
- **Bộ lọc gợn sóng SVG (`#song`):** Đặt thẻ `<svg>` với `width="0" height="0"` và `position: absolute` (không dùng `display: none` để tránh trình duyệt bỏ qua `<filter>`).
- **Responsive, chống nhảy bố cục & trợ năng:** Có thuộc tính `width`/`height` cho thẻ `<img>`, media query cho màn hình nhỏ (`600px`, `480px`), `aria-pressed`, `aria-live="polite"` và `@media (prefers-reduced-motion: reduce)`.

## 5. Tài nguyên và cách chạy

1. Giữ đúng cấu trúc thư mục ở trên, trong đó CSS nằm tại `css/style.css`, JavaScript nằm tại `js/app.js` và ảnh nằm tại `images/hoahong.gif`.
2. Chạy máy chủ tĩnh từ thư mục `ex20` bằng một trong các lệnh:

   ```bash
   npx serve .
   ```

   Hoặc:

   ```bash
   python -m http.server 5500
   ```

3. Mở địa chỉ được máy chủ hiển thị (hoặc `http://localhost:5500`) và nhấn lần lượt các nút trong `.thanh-nut` để xem 13 hiệu ứng.

## 6. Ảnh chụp màn hình kết quả

Ảnh tài nguyên gốc:

![Hoa hồng](images/hoahong.gif)

Giao diện mặc định (hiệu ứng Gray):

![Giao diện mặc định hiệu ứng Gray](images/demo-gray.png)

Giao diện khi chọn hiệu ứng Glow:

![Giao diện hiệu ứng Glow](images/demo-glow.png)