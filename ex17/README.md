# Bài 17 — Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## 1. Giới thiệu

Ứng dụng **Đăng ký tài khoản** minh họa kiểm tra dữ liệu đầu vào phía trình duyệt (**Client-side Form Validation**) bằng **HTML5, CSS3 và JavaScript thuần**, không sử dụng ảnh ngoài và không gửi dữ liệu hay mật khẩu tới máy chủ.

- **Khung biểu mẫu (`<form class="the-dk">`):** Rộng `560px`, nền `#FFFFFF`, viền `#fed7aa`, bo góc `12px`, đặt trên nền trang kem cam `#fff7ed`.
- **4 quy tắc kiểm tra dữ liệu:**
  1. **Họ và tên:** Không để trống (sau khi cắt khoảng trắng thừa), tối thiểu `2` ký tự, tối đa `100` ký tự.
  2. **Email:** Kiểm tra định dạng bằng biểu thức chính quy kèm lý do lỗi cụ thể (thiếu `@`, nhiều `@`, thiếu phần tên trước `@`, thiếu tên miền, dấu chấm/gạch nối sai vị trí, thiếu phần mở rộng tên miền như `.vn`, `.com`).
  3. **Mật khẩu:** Không rỗng, không chỉ gồm khoảng trắng, tối thiểu `6` ký tự, tối đa `128` ký tự.
  4. **Xác nhận mật khẩu:** Không rỗng và khớp chính xác từng ký tự với ô **Mật khẩu** (tự kiểm tra lại khi người dùng sửa ô **Mật khẩu**).
- **Phản hồi trực quan & sự kiện:** Không hợp lệ áp dụng `input.loi` (viền `2px solid #dc2626`, nền `#fef2f2`) kèm `<div class="tb loi">` chữ `#dc2626` (`✗ [Lý do lỗi]`); hợp lệ áp dụng `input.ok` (viền `2px solid #16a34a`, nền `#ffffff`) kèm `<div class="tb ok">` chữ `#16a34a` (`✓ Hợp lệ`). Kiểm tra cả khi bấm **Đăng ký** (`submit`, tự đưa focus về ô lỗi đầu tiên) và khi gõ sửa (`input`).
- **Tổ chức mã & trợ năng:** Toàn bộ JavaScript đặt trong `js/script.js` theo đúng quy chuẩn nộp bài Bài 17 (nạp bằng `defer`, tách hàm thuần hỗ trợ Node.js test và hàm `initFormValidation()`, `initFieldListeners()`, `initFormSubmit()` kèm kiểm tra `null`); biến CSS tập trung trong `:root` (chỉ dùng class/element selector); dùng `textContent` chống XSS, `novalidate`, `aria-invalid`, `aria-describedby`, `aria-live="polite"`, `skip-link`, `noscript` và `prefers-reduced-motion: reduce`. *(Chú ý: ảnh minh họa đề bài ghép cả trạng thái đúng và lỗi cùng lúc; khi chạy thực tế, mật khẩu và xác nhận mật khẩu lệch nhau sẽ báo lỗi không khớp đúng đặc tả.)*

## 2. Cấu trúc thư mục

```text
ex17/
├── index.html
├── package.json
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
├── tests/
│   └── validation.test.js
└── docs/
    └── screenshots/
        ├── demo-desktop.png
        ├── demo-validation.png
        ├── demo-success.png
        └── demo-mobile.png
```
> **Ghi chú cấu trúc:** Các mục `tests/`, `package.json` và `docs/screenshots/` là phần bổ sung ngoài khung nộp bài tối thiểu (`index.html`, `css/style.css`, `js/script.js`), phục vụ kiểm thử tự động, script chạy cục bộ và lưu ảnh chụp minh họa.

## 3. Cài đặt


```bash
git clone https://github.com/Chinh28307/cse122-2551260992.git
cd cse122-2551260992/ex17
```

## 4. Cách chạy & kiểm thử

### Cách chạy

- **Cách 1 (Live Server):** Mở thư mục `ex17` bằng VS Code, chuột phải `index.html` → chọn **Open with Live Server**.
- **Cách 2 (`npm`):** Chạy lệnh sau tại thư mục `ex17/` (cần có Node.js):

```bash
npm run serve
```

### Kiểm thử tự động logic validation

```bash
npm test
```

*(Chạy `21` nhóm kiểm thử bằng Node.js cho họ tên, email, mật khẩu, xác nhận mật khẩu và hàm tổng hợp `validateAllFields`.)*

### Danh sách kiểm thử giao diện

1. **Thông số thiết kế:** Mở DevTools (`F12`) → **Computed**, xác nhận nền trang `#fff7ed`; `.the-dk` rộng `560px`, nền `#FFFFFF`, viền `#fed7aa`, bo góc `12px`; nút **Đăng ký** rộng `100%`, nền `#c2410c`, chữ `#FFFFFF`, bo góc `8px`.
2. **Gửi form trống & focus ô lỗi:** Bấm **Đăng ký** ngay khi vừa mở trang → cả 4 ô chuyển sang `.loi` (viền `2px solid #dc2626`, nền `#fef2f2`), hiện đủ 4 dòng thông báo đỏ và focus tự động chuyển vào ô **Họ và tên**.
3. **Kiểm tra trực tiếp theo từng ký tự (`input` event):** Nhập `Nguyễn Văn An` → xanh lá `✓ Hợp lệ`; nhập `an.nv@` → đỏ `✗ Email không hợp lệ (thiếu tên miền)`; nhập `123` → đỏ `✗ Mật khẩu phải có ít nhất 6 ký tự`.
4. **Liên động mật khẩu xác nhận & gửi thành công:** Nhập mật khẩu hợp lệ (`123456`) và xác nhận khớp (`123456`), sửa mật khẩu sang `1234567` → ô xác nhận tự chuyển sang `✗ Mật khẩu xác nhận không khớp`. Nhập khớp cả 4 ô và bấm **Đăng ký** → hiện hộp thông báo thành công (không hiển thị mật khẩu).
5. **Responsive (`375 × 812`) & Console:** Thu màn hình `375px` xác nhận không tràn ngang; **Network** không tải ảnh ngoài và **Console** sạch lỗi.

## 5. Ảnh chụp màn hình

### Giao diện mặc định (Desktop)

![Giao diện mặc định Bài 17](docs/screenshots/demo-desktop.png)

### Trạng thái kiểm tra hợp lệ và báo lỗi trực tiếp

![Trạng thái kiểm tra hợp lệ và lỗi Bài 17](docs/screenshots/demo-validation.png)

### Trạng thái tất cả hợp lệ và gửi biểu mẫu thành công

![Trạng thái đăng ký hợp lệ Bài 17](docs/screenshots/demo-success.png)

### Giao diện di động (375px)

![Giao diện di động Bài 17](docs/screenshots/demo-mobile.png)

## 6. Thông tin tác giả

- **Họ tên:** Vũ Ngọc Chinh
- **Lớp:** 67TTNT1
- **MSSV:** 2551260992
- **Trường:** Trường Đại học Thủy Lợi
- **GitHub:** https://github.com/Chinh28307
- **Repository:** https://github.com/Chinh28307/cse122-2551260992