# Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## 1. Giới thiệu

Trang **Bảng giá khoá học** gồm 3 gói dịch vụ (**Starter**, **Pro**, **Team**) xây dựng hoàn toàn bằng **HTML5 & CSS3 thuần** (không nạp Bootstrap, không dùng ảnh ngoài).

- **Lưới 3 gói (`.plans`):** `display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; align-items: stretch;`.
- **Thẻ gói chuẩn (`<article class="plan">`):** Nền `#FFFFFF`, viền `#e2e8f0`, bo góc `14px`, `padding: 26px 22px; text-align: center;`, bố cục Flexbox dọc với danh sách quyền lợi `flex: 1` giúp nút của cả 3 thẻ thẳng hàng ở đáy.
- **Thẻ gói nổi bật (`<article class="plan hot">` — Pro):** Viền `2px solid #4f46e5`, nâng cao bằng `transform: translateY(-10px)`, bóng `0 18px 40px rgba(79, 70, 229, 0.22)` và nút `Đăng ký ngay` nền `#4f46e5` chữ trắng. Nội dung tuân thủ bản cập nhật đề ngày **10/12/2026** (`Bootstrap 6`).
- **Nhãn gói (`.tag`) & mức giá (`.price`):** Badge nền `#eef2ff`, chữ `#4338ca`, bo tròn `999px`, `12px`, `font-weight: 700`; giá `#1e293b`, `36px`, `font-weight: 800`, đơn vị `<span>` cỡ `14px` màu `#64748b`.
- **Tổ chức mã & Responsive (`≤ 768px`):** Gom biến màu/thông số trong `:root`, trên màn hình nhỏ chuyển sang 1 cột và luôn bỏ `transform: translateY` của gói Pro (kể cả khi bật `prefers-reduced-motion: reduce`); hỗ trợ `skip-link`, `aria-labelledby` và `focus-visible`.

## 2. Cấu trúc thư mục

```text
ex24/
├── index.html
├── package.json
├── README.md
├── css/
│   └── style.css
└── docs/
    └── screenshots/
        ├── demo-desktop.png
        └── demo-mobile.png
```

## 3. Cài đặt

```bash
git clone [https://github.com/Chinh28307/cse122-2551260992.git](https://github.com/Chinh28307/cse122-2551260992.git)
cd cse122-2551260992/ex24
```

## 4. Cách chạy & kiểm thử

### Cách chạy

- **Cách 1 (Live Server):** Mở thư mục `ex24` bằng VS Code, chuột phải `index.html` → chọn **Open with Live Server**.
- **Cách 2 (`npm`):** Chạy lệnh sau tại thư mục `ex24/` (cần có Node.js):

```bash
npm run serve
```

### Danh sách kiểm thử

1. **Nội dung 3 gói & bản cập nhật đề:** Xác nhận đúng tiêu đề, badge, giá và tính năng của cả 3 gói (`Starter`, `Pro` có **`Bootstrap 6`**, `Team`); không nạp CDN Bootstrap hoặc ảnh ngoài trong tab **Network**.
2. **Căn đều chiều cao & nút đáy:** Ở màn máy tính (`> 768px`), 3 thẻ `.plan` cao bằng nhau; đáy nút `Bắt đầu` và `Liên hệ` thẳng hàng ngang nhau, nút `Đăng ký ngay` nằm đúng vị trí đáy trong thẻ Pro (chênh lên `10px` do `translateY(-10px)`).
3. **Thông số gói nổi bật (`.plan.hot`):** Mở DevTools → **Computed**, xác nhận `border: 2px solid rgb(79, 70, 229)`, `transform` tương đương `translateY(-10px)` và `box-shadow` chứa `rgba(79, 70, 229, 0.22)`.
4. **Responsive (`≤ 768px` & `375 × 812`):** Bật Device Toolbar (`Ctrl + Shift + M`), lưới xếp dọc 1 cột, gói Pro bỏ `translateY`, không xuất hiện thanh cuộn ngang.
5. **Điều hướng bàn phím & hover:** Nhấn `Tab` duyệt qua 3 nút xác nhận hiện rõ viền `focus-visible`; rê chuột lên từng thẻ và từng nút kiểm tra chuyển động mượt.

## 5. Ảnh chụp màn hình

### Giao diện máy tính (Desktop)

![Giao diện máy tính Bài 24](docs/screenshots/demo-desktop.png)

### Giao diện di động (≤ 768px / 375px)

![Giao diện di động Bài 24](docs/screenshots/demo-mobile.png)

## 6. Thông tin tác giả

- **Họ tên:** Vũ Ngọc Chinh
- **Lớp:** 67TTNT1
- **MSSV:** 2551260992
- **Trường:** Trường Đại học Thủy Lợi
- **GitHub:** https://github.com/Chinh28307
- **Repository:** https://github.com/Chinh28307/cse122-2551260992