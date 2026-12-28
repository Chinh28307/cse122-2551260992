# Bài 13 — Đồng hồ số điện tử thời gian thực (`setInterval`)

## 1. Giới thiệu

Trang hiển thị **đồng hồ điện tử thời gian thực** định dạng `hh:mm:ss` bằng 8 ảnh GIF (`6` chữ số + `2` dấu hai chấm), tự nhảy từng giây ngay khi mở trang và hiển thị lời chào tự động theo giờ hệ thống.

- **Khung đồng hồ LED (`<div class="dong-ho" id="dong-ho">`):** Nền `#000000`, bo góc `8px`, `display: flex; align-items: center; padding: 10px 14px;`, chứa 8 thẻ `<img>` cao `52px`.
- **Tách chữ số & ánh xạ GIF (`js/clock-logic.js`):** Dùng `Math.floor(n / 10)` và `n % 10` để ánh xạ giờ, phút, giây sang `images/00.gif`–`09.gif`, ngăn cách bởi 2 ảnh `images/haicham.gif`.
- **Nhấp nháy & cập nhật mỗi giây (`js/script.js`):** Khởi tạo sẵn 8 thẻ `<img>` một lần bằng `document.createElement`, chỉ gán lại `src`/`alt` khi giá trị đổi để tránh nháy hình; gọi `capNhat()` ngay khi tải trang và chạy `setInterval(capNhat, 1000)` để cập nhật đồng thời đồng hồ, lời chào và lớp `.cham-mo` trên hai dấu hai chấm ở giây lẻ. Tự đồng bộ lại khi quay về tab (`visibilitychange`) và dọn timer ở `pagehide`/`pageshow`.
- **Hộp lời chào (`<div class="chao" id="loi-chao">`):** Nền `#FFFFFF`, chữ đỏ `#C62828`, `font-style: italic; font-size: 22px; padding: 10px 24px;`; hiển thị `"Chào buổi sáng!"` (`00:00–11:59`), `"Chào buổi chiều!"` (`12:00–17:59`) hoặc `"Chào buổi tối!"` (`18:00–23:59`).
- **Tổ chức mã & trợ năng:** Gom toàn bộ thông số vào biến CSS `:root` (chỉ dùng selector class/phần tử), nạp `<script>` với `defer`, kiểm tra `null` đầy đủ trong `initClock()`, tách riêng ảnh runtime (`images/`) và ảnh tài liệu (`docs/screenshots/`); hỗ trợ `skip-link`, `role="timer"`, `aria-live="polite"`, `noscript`, `prefers-color-scheme: dark` và `prefers-reduced-motion: reduce`.

## 2. Cấu trúc thư mục

```text
ex13/
├── index.html
├── package.json
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── clock-logic.js
│   └── script.js
├── tests/
│   └── clock.test.js
├── images/
│   ├── 00.gif
│   ├── 01.gif
│   ├── 02.gif
│   ├── 03.gif
│   ├── 04.gif
│   ├── 05.gif
│   ├── 06.gif
│   ├── 07.gif
│   ├── 08.gif
│   ├── 09.gif
│   └── haicham.gif
└── docs/
    └── screenshots/
        ├── demo-desktop.png
        ├── demo-mobile.png
        └── demo-dark.png
```

## 3. Cài đặt

```bash
git clone https://github.com/Chinh28307/cse122-2551260992.git
cd cse122-2551260992/ex13
```

## 4. Cách chạy & kiểm thử

### Cách chạy

- **Cách 1 (Live Server):** Mở thư mục `ex13` bằng VS Code, chuột phải `index.html` → chọn **Open with Live Server**.
- **Cách 2 (`npm`):** Chạy lệnh sau tại thư mục `ex13/` (cần có Node.js):

```bash
npm run serve
```

### Kiểm thử tự động logic tách số & lời chào

```bash
npm test
```

*(Chạy `13` nhóm kiểm thử bằng Node.js cho `splitDigits`, `digitToGifPath`, `getTimeParts`, `formatTimeLabel`, `layLoiChao` và `getClockFrames` ở giây chẵn/lẻ.)*

### Danh sách kiểm thử giao diện

1. **Tài nguyên GIF & DOM 8 ảnh:** Mở DevTools (`F12`) → **Network** (`Ctrl + F5`), xác nhận đủ ảnh `00.gif`–`09.gif` và `haicham.gif` cần dùng trả mã `200`, tab **Elements** có đúng 8 thẻ `<img>` trong `.dong-ho` và **Console** sạch lỗi.
2. **Thông số thiết kế:** Trong tab **Computed**, xác nhận `.dong-ho` nền `#000000`, bo góc `8px`, `padding: 10px 14px`; `.dong-ho img` cao `52px`; `.chao` nền `#FFFFFF`, chữ `#C62828`, `font-style: italic`, `font-size: 22px`, `padding: 10px 24px`.
3. **Tự nhảy mỗi giây & lời chào:** Không bấm gì, quan sát 2 chữ số giây tăng đều mỗi giây và 2 dấu hai chấm nhấp nháy theo nhịp chẵn/lẻ; đối chiếu câu chào đúng buổi hiện tại (`Chào buổi sáng!`, `Chào buổi chiều!`, hoặc `Chào buổi tối!`).
4. **Responsive (`375 × 812`) & chế độ tối:** Bật Device Toolbar (`Ctrl + Shift + M`), kiểm tra màn `375px` không tràn ngang; bật `prefers-color-scheme: dark` trong **Rendering** kiểm tra độ tương phản.
5. **Giảm chuyển động:** Bật `prefers-reduced-motion: reduce`, xác nhận hai dấu hai chấm ngừng nhấp nháy mờ.

## 5. Ảnh chụp màn hình

### Giao diện máy tính (Desktop)

![Giao diện máy tính Bài 13](docs/screenshots/demo-desktop.png)

### Giao diện di động (375px)

![Giao diện di động Bài 13](docs/screenshots/demo-mobile.png)

### Chế độ tối (Dark Mode)

![Giao diện chế độ tối Bài 13](docs/screenshots/demo-dark.png)

## 6. Thông tin tác giả

- **Họ tên:** Vũ Ngọc Chinh
- **Lớp:** 67TTNT1
- **MSSV:** 2551260992
- **Trường:** Trường Đại học Thủy Lợi
- **GitHub:** https://github.com/Chinh28307
- **Repository:** https://github.com/Chinh28307/cse122-2551260992