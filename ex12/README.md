# Bài 12 — In lịch tờ theo Ngày – Tháng – Năm

## 1. Giới thiệu

Ứng dụng web **In lịch tờ theo Ngày – Tháng – Năm** cho phép nhập ngày, tháng, năm và hiển thị tờ lịch tương ứng kèm thứ trong tuần bằng tiếng Việt, sử dụng đối tượng `Date` và `Intl.DateTimeFormat`.

- **Xử lý ngày tháng:** Khởi tạo `new Date()` và định dạng tên thứ bằng `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`, kèm kiểm tra tính hợp lệ của ngày nhập vào và thông báo lỗi rõ ràng.
- **Giao diện tờ lịch:** Phông chữ `Times New Roman`, các ô nhập liệu căn giữa, nút bấm 2 dòng **“In / lịch”**, nền lặp sử dụng ảnh `images/Nen.gif`.
- **Công nghệ & hỗ trợ truy cập:** HTML5 ngữ nghĩa, CSS3 (Responsive, chế độ tối `prefers-color-scheme: dark`), Vanilla JavaScript (`js/script.js`).

## 2. Cấu trúc thư mục

```text
ex12/
├── index.html
├── package.json
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── Nen.gif
    ├── demo-desktop.png
    ├── demo-mobile.png
    ├── demo-dark.png
    └── demo-error.png
```

## 3. Cài đặt

```bash
git clone [https://github.com/Chinh28307/cse122-2551260992.git](https://github.com/Chinh28307/cse122-2551260992.git)
cd cse122-2551260992/ex12
```

## 4. Cách chạy & kiểm thử

### Cách chạy

- **Cách 1 (Live Server):** Mở thư mục `ex12` bằng VS Code, chuột phải `index.html` → chọn **Open with Live Server**.
- **Cách 2 (`npm`):** Chạy lệnh sau tại thư mục `ex12/` (cần có Node.js):

```bash
npm run serve
```

### Danh sách kiểm thử

1. **Hiển thị lịch hợp lệ:** Nhập ngày, tháng, năm hợp lệ và nhấn **In / lịch**, xác nhận tờ lịch hiển thị đúng ngày, tháng, năm và tên thứ tiếng Việt.
2. **Kiểm tra dữ liệu lỗi:** Nhập ngày không hợp lệ (ví dụ: `31/02/2026` hoặc để trống ô nhập), xác nhận giao diện báo lỗi đúng và không tạo ngày sai do JavaScript tự cộng dồn.
3. **Tài nguyên ảnh nền:** Mở DevTools (`F12`) → **Network** (`Ctrl + F5`), xác nhận `images/Nen.gif` tải thành công (`200`), không báo lỗi trong **Console**.
4. **Responsive (di động):** Bật Device Toolbar (`Ctrl + Shift + M`), kiểm tra bố cục trên màn hình nhỏ (`375 × 812`) gọn gàng, không có thanh cuộn ngang.
5. **Chế độ tối:** Bật `prefers-color-scheme: dark` trong **Rendering**, đảm bảo chữ, ô nhập và tờ lịch giữ độ tương phản rõ ràng.

## 5. Ảnh chụp màn hình

### Giao diện máy tính (Desktop)

![Giao diện máy tính Bài 12](images/demo-desktop.png)

### Giao diện di động (375px)

![Giao diện di động Bài 12](images/demo-mobile.png)

### Chế độ tối (Dark Mode)

![Giao diện chế độ tối Bài 12](images/demo-dark.png)

### Trạng thái báo lỗi dữ liệu

![Trạng thái báo lỗi Bài 12](images/demo-error.png)

## 6. Thông tin tác giả

- **Họ tên:** Vũ Ngọc Chinh
- **Lớp:** 67TTNT1
- **MSSV:** 2551260992
- **Trường:** Trường Đại học Thủy Lợi
- **GitHub:** https://github.com/Chinh28307
- **Repository:** https://github.com/Chinh28307/cse122-2551260992