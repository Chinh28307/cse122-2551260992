# Bài 27: Trang sản phẩm du lịch với Card, Modal & Accordion

## 1. Giới thiệu (Description)

Trang **Danh lam thắng cảnh** kết hợp 3 thành phần tương tác của **Bootstrap 6 (`6.0.0-alpha.2`)** qua CDN: lưới **Card** responsive (`.row.g-7`, `sm:col-6 lg:col-4`), **Accordion** thuần HTML trên thẻ `<details name="ac">` và hộp thoại **Dialog** gốc trên thẻ `<dialog>`.
Khi nhấn nút **Chi tiết** trên từng địa danh, sự kiện `show.bs.dialog` cập nhật động tiêu đề và thông tin lịch trình, giá vé tham khảo vào `#mdTitle` và `#mdBody` bằng `textContent`.
Giao diện hỗ trợ tự động chế độ tối (`prefers-color-scheme: dark`) và tùy chọn giảm chuyển động (`prefers-reduced-motion: reduce`).

## 2. Cấu trúc thư mục

Thư mục `images/` chứa 3 ảnh địa danh phục vụ trang web (`2-son-doong.jpg`, `5-mekong.jpg`, `6-phong-nha.jpg`) và 3 ảnh chụp màn hình demo minh họa cho tài liệu này.

```text
ex27/
├── package.json
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    ├── demo-desktop.png
    ├── demo-dialog.png
    └── demo-mobile.png
```

## 3. Cài đặt (Installation)

1. Tải (clone) kho mã nguồn về máy:

   ```bash
   git clone [https://github.com/Chinh28307/cse122-2551260992.git](https://github.com/Chinh28307/cse122-2551260992.git)
   ```

2. Di chuyển vào thư mục bài tập `ex27`:

   ```bash
   cd cse122-2551260992/ex27
   ```

3. Đảm bảo máy có kết nối Internet để tải Bootstrap 6 CSS và JS module từ CDN.

## 4. Cách chạy và kiểm thử (Usage)

Vì Bootstrap 6 nạp JavaScript dạng `type="module"`, hãy mở trang qua máy chủ cục bộ thay vì mở trực tiếp `file://`:

- **Cách 1 (khuyến nghị):** Mở `ex27/index.html` bằng tiện ích **Live Server** trong VS Code.
- **Cách 2:** Chạy script có sẵn trong `package.json`:

  ```bash
  npm run serve
  ```

- **Cách 3:** Chạy máy chủ tĩnh bằng Python trong thư mục `ex27/`:

  ```bash
  python -m http.server 5500
  ```

  Sau đó mở trình duyệt tại địa chỉ máy chủ hiển thị (ví dụ `http://localhost:5500`).

### Kịch bản kiểm thử nhanh

- **Responsive:**
  - `< 576px` (ví dụ `390px`): 3 thẻ địa danh xếp 1 cột.
  - `≥ 576px` (ví dụ `768px`): lưới chia 2 cột (`sm:col-6`).
  - `≥ 1024px` (ví dụ `1280px`): lưới chia 3 cột đều nhau (`lg:col-4`), 3 nút **Chi tiết** thẳng hàng đáy thẻ.
- **Dialog (`#md`):** Bấm **Chi tiết** trên từng thẻ → hộp thoại mở với nền mờ phía sau, hiển thị đúng tên và nội dung địa danh tương ứng. Đóng thử bằng cả 3 cách: nút **×**, nút **Đóng** và phím `Esc`.
- **Accordion (`#ac`):** Mặc định **Kinh nghiệm du lịch** đang mở, **Chi phí dự kiến** đang đóng. Bấm mở **Chi phí dự kiến** → mục trên tự động đóng lại (không cần JS).
- **Dark mode:** Bật chế độ tối trên DevTools → nền, card, accordion và hộp thoại chuyển tối dễ đọc, màu nhấn xanh dương/đỏ rõ nét.

## 5. Ảnh chụp màn hình kết quả

Giao diện mặc định trên màn hình desktop (`1280px` — lưới 3 cột và Accordion):

![Giao diện desktop trang Danh lam thắng cảnh](images/demo-desktop.png)

Hộp thoại Dialog khi bấm nút **Chi tiết** trên một địa danh:

![Hộp thoại Dialog hiển thị thông tin chi tiết địa danh](images/demo-dialog.png)

Giao diện trên màn hình điện thoại (`390px` — xếp 1 cột):

![Giao diện mobile xếp 1 cột](images/demo-mobile.png)

## 6. Tác giả / Liên hệ (Author/Contact)

- Họ tên: Vũ Ngọc Chinh
- Lớp: 67TTNT1
- MSSV: 2551260992
- Trường: Trường Đại học Thủy Lợi
- GitHub: https://github.com/Chinh28307
- Repository: https://github.com/Chinh28307/cse122-2551260992