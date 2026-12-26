# Bài 21 — Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## 1. Giới thiệu

Trang cổng thông tin được xây dựng bằng **CSS Grid Areas** chia thành 4 vùng (`banner`, `menu`, `main`, `qc`) thay thế hoàn toàn thẻ `<frameset>` lỗi thời, đồng thời hỗ trợ thu gọn 1 cột trên thiết bị di động.

- **Khung lưới (`.khung-4-vung`):** `grid-template-columns: 200px 1fr 160px;`, `grid-template-areas: "banner banner banner" "menu main qc";`.
- **Banner (`header.banner`):** Kéo dài 3 cột, nền `#C62828` kết hợp lớp phủ và `images/Nen_banner.jpg`, logo `images/LogoTT.gif`, tiêu đề `Hệ thống bài tập Lập trình Web`.
- **Menu dọc (`nav.menu-doc`):** Rộng `200px`, nền chuyển sắc `#C62828 → #8E0000`, gồm 4 mục (`Ngôn ngữ HTML`, `Ngôn ngữ JavaScript`, `Các đối tượng trong JavaScript`, `CSS và bố cục hiện đại`).
- **Nội dung chính (`main`):** Rộng `1fr`, tiêu đề `Bài tập HTML cơ bản`, hộp vàng `.hop-vang` (`#FFE082`) chứa menu con nằm ngang và khung nội dung `.khung-nd`.
- **Quảng cáo (`aside.quang-cao`):** Rộng `160px`, hiển thị 2 banner dọc `images/Qcao01.gif` và `images/Qcao02.gif`, nền trắng liền mạch với nội dung chính.
- **Công nghệ & hỗ trợ truy cập:** HTML5 ngữ nghĩa, CSS3 (Grid Areas, Flexbox, Media Queries), Vanilla JavaScript, chế độ tối `prefers-color-scheme: dark`, giảm chuyển động `prefers-reduced-motion: reduce`, `skip-link` và `focus-visible`.

## 2. Cấu trúc thư mục

```text
ex21/
├── index.html
├── package.json
├── README.md
├── css/
├── js/
├── images/
└── docs/
    └── screenshots/
        ├── demo-desktop.png
        ├── demo-mobile.png
        └── demo-dark.png
```

## 3. Cài đặt

```bash
git clone [https://github.com/Chinh28307/cse122-2551260992.git](https://github.com/Chinh28307/cse122-2551260992.git)
cd cse122-2551260992/ex21
```

## 4. Cách chạy & kiểm thử

### Cách chạy

- **Cách 1 (Live Server):** Mở thư mục `ex21` bằng VS Code, chuột phải `index.html` → chọn **Open with Live Server**.
- **Cách 2 (`npm`):** Chạy lệnh sau tại thư mục `ex21/` (cần có Node.js):

```bash
npm run serve
```

### Danh sách kiểm thử

1. **Bố cục CSS Grid:** Mở DevTools (`F12`) → **Elements**, kiểm tra `.khung-4-vung` có đúng 4 vùng `banner`, `menu` (`200px`), `main` (`1fr`), `qc` (`160px`) và không dùng thẻ `<frameset>`.
2. **Tài nguyên hình ảnh:** Mở tab **Network** (`Ctrl + F5`), xác nhận `LogoTT.gif`, `Nen_banner.jpg`, `Qcao01.gif`, `Qcao02.gif` đều tải thành công (`200`), không báo lỗi `404` trong **Console**.
3. **Tương tác menu:** Nhấn lần lượt 4 mục ở menu trái và các mục con trong `.hop-vang`, nội dung `.khung-nd` cập nhật đúng và thuộc tính `aria-current` thay đổi tương ứng.
4. **Responsive (`375 × 812`):** Bật Device Toolbar (`Ctrl + Shift + M`), bố cục gộp về 1 cột (`banner → menu → main → qc`), hai ảnh quảng cáo xếp ngang gọn gàng, không có thanh cuộn ngang.
5. **Chế độ tối & bàn phím:** Bật `prefers-color-scheme: dark` trong **Rendering** kiểm tra độ tương phản chữ rõ ràng; nhấn `Tab` xác nhận hiển thị `skip-link` và viền `focus-visible`.

## 5. Ảnh chụp màn hình

### Giao diện máy tính (Desktop)

![Giao diện máy tính Bài 21](docs/screenshots/demo-desktop.png)

### Giao diện di động (375px)

![Giao diện di động Bài 21](docs/screenshots/demo-mobile.png)

### Chế độ tối (Dark Mode)

![Giao diện chế độ tối Bài 21](docs/screenshots/demo-dark.png)

## 6. Thông tin tác giả

- **Họ tên:** Vũ Ngọc Chinh
- **Lớp:** 67TTNT1
- **MSSV:** 2551260992
- **Trường:** Trường Đại học Thủy Lợi
- **GitHub:** https://github.com/Chinh28307
- **Repository:** https://github.com/Chinh28307/cse122-2551260992