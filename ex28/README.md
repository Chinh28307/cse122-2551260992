# Bài 28: Trình chiếu ảnh Carousel & Tabs

## 1. Giới thiệu (Description)

Trang **Khám phá điểm đến** giới thiệu hành trình du lịch Việt Nam kết hợp **Carousel** (dựng trên CSS `scroll-snap`) và **Nav Pills / Tab Content** của **Bootstrap 6 (`6.0.0-alpha.2`)** qua CDN.
Mỗi slide hiển thị ảnh kích thước đồng đều kèm hộp chú thích tự dựng bằng utility classes (vì Bootstrap 6 đã bỏ `.carousel-caption`), kết hợp hàng điều khiển phủ trên ảnh (`.carousel-overlay-controls`) gồm nút lùi, 3 nút chỉ mục và nút tiến.
Giao diện giới hạn chiều rộng tối đa `900px`, hỗ trợ điều hướng bàn phím, tự động chế độ tối (`prefers-color-scheme: dark`) và tùy chọn giảm chuyển động (`prefers-reduced-motion: reduce`).

## 2. Cấu trúc thư mục

Thư mục `images/` gồm 3 ảnh điểm đến phục vụ trang web và 3 ảnh chụp màn hình demo cho tài liệu này.

```text
ex28/
├── package.json
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── demo-desktop.png
    ├── demo-tab.png
    └── demo-mobile.png
```

## 3. Cài đặt (Installation)

1. Tải (clone) kho mã nguồn về máy:

   ```bash
   git clone https://github.com/Chinh28307/cse122-2551260992.git
   ```

2. Di chuyển vào thư mục bài tập `ex28`:

   ```bash
   cd cse122-2551260992/ex28
   ```

3. Đảm bảo máy có kết nối Internet để tải Bootstrap 6 CSS và JS module từ CDN.

## 4. Cách chạy và kiểm thử (Usage)

Do Bootstrap 6 nạp JavaScript ở dạng `type="module"`, hãy chạy qua máy chủ cục bộ thay vì mở trực tiếp `file://`:

- **Cách 1 (khuyến nghị):** Mở `ex28/index.html` bằng tiện ích **Live Server** trong VS Code.
- **Cách 2:** Chạy script có sẵn trong `package.json`:

  ```bash
  npm run serve
  ```

- **Cách 3:** Chạy máy chủ tĩnh bằng Python trong thư mục `ex28/`:

  ```bash
  python -m http.server 5500
  ```

  Sau đó mở trình duyệt tại địa chỉ máy chủ hiển thị (ví dụ `http://localhost:5500`).

### Kịch bản kiểm thử nhanh

- **Carousel (`#trinh`):** Kiểm tra 3 slide chuyển mượt khi bấm nút **Trước** / **Tiếp** và khi bấm trực tiếp vào 3 nút chỉ mục bên dưới ảnh. Xác nhận hộp chú thích nằm gọn giữa đáy ảnh và đúng nội dung từng địa danh.
- **Nav Pills / Tabs (`#tripTabs`):** Căn giữa dưới Carousel. Bấm lần lượt **Giới thiệu**, **Lịch trình**, **Chi phí** để kiểm tra nội dung `#t1`, `#t2`, `#t3` mờ dần mượt mà và trạng thái nút `.active` đổi đúng.
- **Responsive:** Kiểm tra ở `1280px` (nội dung giới hạn `900px`, căn giữa), `768px` và `390px` (ảnh cao `240px`, hộp chú thích không đè lên nút lùi/tiến).
- **Dark mode & Accessibility:** Bật chế độ tối trên DevTools xác nhận nền, chữ tab chưa chọn và khung nội dung tab đủ tương phản; dùng phím `Tab` / `Enter` kiểm tra điều khiển nút Carousel và Tabs.

## 5. Ảnh chụp màn hình kết quả

Giao diện mặc định trên màn hình desktop (`1280px` — Slide 1 và Tab Giới thiệu):

![Giao diện desktop trang Khám phá điểm đến với Carousel và Tabs](images/demo-desktop.png)

Trạng thái tương tác khi chuyển sang slide khác và Tab Lịch trình / Chi phí:

![Giao diện desktop khi chuyển slide Carousel và đổi Tab](images/demo-tab.png)

Giao diện trên màn hình điện thoại (`390px`):

![Giao diện mobile trang Khám phá điểm đến](images/demo-mobile.png)

## 6. Tác giả / Liên hệ (Author/Contact)

- Họ tên: Vũ Ngọc Chinh
- Lớp: 67TTNT1
- MSSV: 2551260992
- Trường: Trường Đại học Thủy Lợi
- GitHub: [https://github.com/Chinh28307](https://github.com/Chinh28307)
- Repository: [https://github.com/Chinh28307/cse122-2551260992](https://github.com/Chinh28307/cse122-2551260992)