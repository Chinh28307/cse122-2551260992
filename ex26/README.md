# Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap

## 1. Giới thiệu (Description)

Biểu mẫu **Đăng ký Câu lạc bộ Lập trình Web** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** qua CDN, đặt trong thẻ Card căn giữa trang (`max-width: 720px`) với tiêu đề nền xanh lá.
Trang sử dụng lưới biểu mẫu `row g-5` + `md:col-6`, các thành phần chuẩn Bootstrap 6 (`.form-field`, `<select class="form-control">`, radio `.radio`, checkbox `.check`, nút `.btn-solid`) và xử lý xác thực dữ liệu, hiển thị thông báo `.alert.theme-success` bằng JavaScript.
Giao diện hỗ trợ tự động chế độ tối (`prefers-color-scheme: dark`) và tùy chọn giảm chuyển động (`prefers-reduced-motion: reduce`).

## 2. Cấu trúc thư mục

Trang web không sử dụng ảnh ngoài; thư mục `images/` chỉ chứa ảnh chụp màn hình demo minh họa cho tài liệu này.

```text
ex26/
├── package.json
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── demo-desktop.png
    ├── demo-success.png
    └── demo-mobile.png
```

## 3. Cài đặt (Installation)

1. Tải (clone) kho mã nguồn về máy:

   ```bash
    git clone [https://github.com/Chinh28307/cse122-2551260992.git](https://github.com/Chinh28307/cse122-2551260992.git)
    ```

2. Di chuyển vào thư mục bài tập `ex26`:

   ```bash
   cd cse122-2551260992/ex26
   ```

3. Đảm bảo máy có kết nối Internet để tải Bootstrap 6 CSS và JS module từ CDN.

## 4. Cách chạy và kiểm thử (Usage)

Vì Bootstrap 6 nạp JavaScript dạng `type="module"`, hãy mở bài qua máy chủ cục bộ thay vì mở trực tiếp `file://`:

- **Cách 1 (khuyến nghị):** Mở `ex26/index.html` bằng tiện ích **Live Server** trong VS Code.
- **Cách 2:** Chạy script có sẵn trong `package.json`:

  ```bash
  npm run serve
  ```

- **Cách 3:** Chạy máy chủ tĩnh bằng Python trong thư mục `ex26/`:

  ```bash
  python -m http.server 5500
  ```

  Sau đó mở trình duyệt tại địa chỉ máy chủ hiển thị (ví dụ `http://localhost:5500`).

### Kịch bản kiểm thử nhanh

- **`1280px`:** Thẻ card căn giữa (`max-width: 720px`) trên nền xám toàn trang `bg-1`; Hàng 1 và Hàng 2 chia đều 2 cột.
- **`< 768px` (ví dụ `390px`):** Các ô nhập tự xếp thành 1 cột; 3 radio tự xuống dòng khi hẹp nhờ `flex-wrap`.
- **Xác thực & gửi form:** Bỏ trống hoặc nhập toàn khoảng trắng rồi bấm **Đăng ký ngay** → trình duyệt chặn gửi và nhắc lỗi. Nhập hợp lệ rồi bấm **Đăng ký ngay** → hiện hộp xanh `#ketQua` theo định dạng `Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: ...`.
- **Đặt lại:** Bấm **Nhập lại** → xóa dữ liệu đã nhập, chọn lại mặc định (`HTML5 / CSS3`, ô cam kết đã tick) và ẩn hộp `#ketQua`.
- **Dark mode:** Bật chế độ tối trên trình duyệt/DevTools → nền, card, ô nhập và hộp thông báo chuyển tối dễ đọc, tiêu đề vẫn giữ nền xanh lá.

## 5. Ảnh chụp màn hình kết quả

Giao diện mặc định trên màn hình desktop (`1280px`):

![Giao diện mặc định biểu mẫu đăng ký CLB trên desktop](images/demo-desktop.png)

Trạng thái gửi thành công (hiện thông báo `.alert.theme-success`):

![Hộp thông báo đăng ký thành công](images/demo-success.png)

Giao diện trên màn hình nhỏ (`390px` — xếp 1 cột):

![Giao diện biểu mẫu trên màn hình điện thoại](images/demo-mobile.png)

## 6. Tác giả / Liên hệ (Author/Contact)

- Họ tên: Vũ Ngọc Chinh
- Lớp: 67TTNT1
- MSSV: 2551260992
- Trường: Trường Đại học Thủy Lợi
- GitHub: https://github.com/Chinh28307
- Repository: https://github.com/Chinh28307/cse122-2551260992