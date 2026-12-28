# Bài 15 — Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## 1. Giới thiệu

Ứng dụng **máy tính bỏ túi (Calculator)** mô phỏng giao diện thiết bị thực tế bằng **HTML5, CSS Grid 4 cột và JavaScript thuần**, không sử dụng ảnh ngoài và **không dùng `eval()` hay `new Function()`**.

- **Vỏ máy tính (`.may-tinh`):** Rộng `320px`, nền `#111827`, bo góc `16px`, đổ bóng `0 20px 50px rgba(0, 0, 0, 0.5)`.
- **Màn hình hiển thị (`.man-hinh`):** Nền xanh rêu tối `#022c22`, chữ xanh lá sáng `#4ade80`, phông `"Courier New", monospace`, căn phải, gồm dòng biểu thức `.phep-tinh` và dòng kết quả `.ket-qua` cỡ `34px`.
- **Bàn phím lưới 4 cột × 5 hàng (`.luoi-phim`):** `grid-template-columns: repeat(4, 1fr)`, `gap: 9px`; nút `0` (`.rong`) chiếm `2` cột ngang (`grid-column: span 2`).
- **Phân nhóm màu phím bấm:** Phím số `0–9` và `.` (`.so`: `#25313f`), phím phép tính `+`, `−`, `×`, `÷`, `%`, `( )` (`.op`: `#0d6efd`), nút xóa `C` (`.xoa`: `#dc2626`) và nút bằng `=` (`.bang`: `#16a34a`).
- **Tính toán an toàn & kiểm thử:** Bộ phân tích biểu thức đệ quy trong `js/evaluator.js` xử lý đúng thứ tự ưu tiên toán tử, dấu ngoặc, phần trăm `%` (dạng hậu tố `/100`), dấu âm, chia cho `0` và sai số số thực (`0.1 + 0.2 = 0.3`). Phím `( )` tự chèn mở/đóng ngoặc hợp lý; ngoài chuột, ứng dụng hỗ trợ bàn phím (`0–9`, `.`, `+`, `-`, `*`, `/`, `%`, `(`, `)`, `Enter`, `Backspace`, `Esc`/`C`).
- **Tổ chức mã & trợ năng:** Gom toàn bộ thông số vào biến CSS `:root`, nạp `<script>` với `defer`, tách hàm `initCalculator()`, `initCalculatorButtons()`, `initKeyboardShortcuts()` có kiểm tra `null`, kèm `skip-link`, `aria-live="polite"`, `focus-visible`, `noscript` và `prefers-reduced-motion: reduce`.

## 2. Cấu trúc thư mục

```text
ex15/
├── index.html
├── package.json
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── evaluator.js
│   └── script.js
├── tests/
│   └── evaluator.test.js
└── docs/
    └── screenshots/
        ├── demo-desktop.png
        ├── demo-calc.png
        └── demo-mobile.png
```

## 3. Cài đặt

```bash
git clone https://github.com/Chinh28307/cse122-2551260992.git
cd cse122-2551260992/ex15
```

## 4. Cách chạy & kiểm thử

### Cách chạy

- **Cách 1 (Live Server):** Mở thư mục `ex15` bằng VS Code, chuột phải `index.html` → chọn **Open with Live Server**.
- **Cách 2 (`npm`):** Chạy lệnh sau tại thư mục `ex15/` (cần có Node.js):

```bash
npm run serve
```

### Kiểm thử tự động logic tính toán

```bash
npm test
```

*(Chạy `31` ca kiểm thử bằng Node.js cho độ ưu tiên phép tính, phần trăm, ngoặc lồng nhau, nhân ngầm, làm tròn số thực và bắt lỗi chia cho `0`/biểu thức sai.)*

### Danh sách kiểm thử giao diện

1. **Thông số thiết kế:** Mở DevTools → **Computed**, xác nhận `.may-tinh` rộng `320px`, nền `#111827`, bo góc `16px`; `.man-hinh` nền `#022c22`, chữ `#4ade80`, căn phải; `.ket-qua` cỡ `34px`; `.luoi-phim` có `gap: 9px`; nút `0` (`.rong`) chiếm `2` cột.
2. **Thứ tự ưu tiên phép tính:** Nhập `12 + 8 × 3` rồi nhấn `=`, xác nhận `.phep-tinh` hiện `12 + 8 × 3` và `.ket-qua` hiện `36`.
3. **Ngoặc, phần trăm & số thực:** Kiểm tra `(12 + 8) × 3 = 60`, `200 × 15% = 30`, `0.1 + 0.2 = 0.3`.
4. **Bắt lỗi & xóa màn hình:** Kiểm tra `10 ÷ 0 =` hiện `Không thể chia cho 0` màu đỏ nhạt, nhấn `C` đưa về `0`; nhập bằng bàn phím (`Backspace`, `Enter`, `Esc`).
5. **Responsive (`375 × 812`) & Console:** Thu về `375px` xác nhận không tràn ngang, **Network** không tải ảnh ngoài, **Console** sạch lỗi.

## 5. Ảnh chụp màn hình

### Giao diện mặc định (Desktop)

![Giao diện mặc định Bài 15](docs/screenshots/demo-desktop.png)

### Trạng thái tính biểu thức (`12 + 8 × 3 = 36`)

![Kết quả tính toán Bài 15](docs/screenshots/demo-calc.png)

### Giao diện di động (375px)

![Giao diện di động Bài 15](docs/screenshots/demo-mobile.png)

## 6. Thông tin tác giả

- **Họ tên:** Vũ Ngọc Chinh
- **Lớp:** 67TTNT1
- **MSSV:** 2551260992
- **Trường:** Trường Đại học Thủy Lợi
- **GitHub:** https://github.com/Chinh28307
- **Repository:** https://github.com/Chinh28307/cse122-2551260992