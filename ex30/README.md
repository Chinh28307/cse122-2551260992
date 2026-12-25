# Bài 30 — Admin Dashboard (CSE.TLU Admin) với Bootstrap 6

## 1. Giới thiệu

Trang bảng điều khiển quản trị **CSE.TLU Admin** được xây dựng bằng **Bootstrap `6.0.0-alpha.2`**, kết hợp thanh bên cố định, thẻ chỉ số KPI, danh sách tiến độ theo chương và hộp thoại tương tác `<dialog>` gốc của HTML5.

- **Bố cục quản trị:** Thanh bên (sidebar) cố định rộng `230px` có thể đóng/mở trên màn hình nhỏ, khu vực nội dung chính thích ứng mượt từ `320px` đến màn hình lớn.
- **Thành phần dữ liệu:** `4` thẻ thống kê KPI kèm thanh tiến độ cao `6px`, danh sách nhóm (`list-group`) hiển thị tiến độ các chương học.
- **Tương tác JavaScript:** Sử dụng ES Modules (`js/main.js`) để quản lý trạng thái sidebar, điều hướng menu và mở/đóng hộp thoại `<dialog>` thêm bài tập.
- **Công nghệ & hỗ trợ truy cập:** HTML5 ngữ nghĩa, Bootstrap `6.0.0-alpha.2`, CSS3 tổ chức theo tầng (`css/style.css`), chế độ tối `prefers-color-scheme: dark` và nhãn trợ năng ARIA (`aria-*`).

## 2. Cấu trúc thư mục

```text
ex30/
├── index.html
├── package.json
├── README.md
├── css/
│   └── style.css
├── js/
│   └── main.js
└── images/
    ├── demo-desktop.png
    ├── demo-mobile.png
    ├── demo-dark.png
    └── demo-dialog.png
```

## 3. Cài đặt

```bash
git clone [https://github.com/Chinh28307/cse122-2551260992.git](https://github.com/Chinh28307/cse122-2551260992.git)
cd cse122-2551260992/ex30
```

## 4. Cách chạy & kiểm thử

### Cách chạy

Do `js/main.js` sử dụng **ES Modules**, cần chạy trang qua máy chủ cục bộ (không mở trực tiếp bằng đường dẫn `file://`):

- **Cách 1 (Live Server):** Mở thư mục `ex30` bằng VS Code, chuột phải `index.html` → chọn **Open with Live Server**.
- **Cách 2 (`npm`):** Chạy lệnh sau tại thư mục `ex30/` (cần có Node.js):

```bash
npm run serve
```

### Danh sách kiểm thử

1. **Bố cục Desktop:** Kiểm tra sidebar cố định `230px`, 4 thẻ KPI kèm thanh tiến độ `6px` và danh sách tiến độ chương hiển thị thẳng hàng, không lỗi Console.
2. **Hộp thoại `<dialog>`:** Nhấn nút mở hộp thoại thêm bài tập, xác nhận hộp thoại `<dialog>` hiển thị đúng lớp phủ nền, đóng được bằng nút hủy hoặc phím `Esc`.
3. **Điều hướng Sidebar:** Chuyển qua lại các mục menu trên thanh bên để kiểm tra cập nhật trạng thái active và thuộc tính ARIA.
4. **Responsive (`320px` – `375px`):** Bật Device Toolbar (`Ctrl + Shift + M`), kiểm tra đóng/mở sidebar trên di động, thẻ KPI tự xuống dòng và bảng dữ liệu không gây tràn ngang toàn trang.
5. **Chế độ tối:** Bật `prefers-color-scheme: dark` trong **Rendering**, đảm bảo nền, thẻ thống kê, thanh tiến độ và `<dialog>` giữ độ tương phản tốt.

## 5. Ảnh chụp màn hình

### Giao diện máy tính (Desktop)

![Giao diện máy tính Bài 30](images/demo-desktop.png)

### Giao diện di động (375px)

![Giao diện di động Bài 30](images/demo-mobile.png)

### Chế độ tối (Dark Mode)

![Giao diện chế độ tối Bài 30](images/demo-dark.png)

### Hộp thoại thêm bài tập (`<dialog>`)

![Hộp thoại tương tác Bài 30](images/demo-dialog.png)

## 6. Thông tin tác giả

- **Họ tên:** Vũ Ngọc Chinh
- **Lớp:** 67TTNT1
- **MSSV:** 2551260992
- **Trường:** Trường Đại học Thủy Lợi
- **GitHub:** https://github.com/Chinh28307
- **Repository:** https://github.com/Chinh28307/cse122-2551260992