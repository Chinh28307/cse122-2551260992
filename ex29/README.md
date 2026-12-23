# Bài 29: Bảng dữ liệu sinh viên & Phân trang

## 1. Giới thiệu (Description)

Trang **Bảng kết quả học tập** trình bày dữ liệu sinh viên theo phong cách quản trị bằng **Bootstrap 6 (`6.0.0-alpha.2`)** qua CDN, kết hợp ba thành phần chính: **Tables** (`.table-responsive`, `.table-striped`, `.table-hover`, `.align-middle`, `<thead data-bs-theme="dark">`), **Badges** (`.badge-lg.theme-primary`, `.theme-success`, `.theme-warning`) và **Pagination**.
Mã nguồn có bổ sung `<script type="module">` để chuyển đổi trạng thái `.active`, `aria-current="page"`, trạng thái nút **Trước/Sau** và thông báo `aria-live="polite"` khi bấm giữa các trang 1, 2, 3.
Giao diện hỗ trợ tự động chế độ tối (`prefers-color-scheme: dark`), vòng focus bàn phím (`:focus-visible`) và giảm chuyển động (`prefers-reduced-motion: reduce`).

## 2. Cấu trúc thư mục

Bài tập không sử dụng ảnh tài nguyên ngoài trong HTML; thư mục `images/` chỉ lưu ảnh chụp màn hình demo phục vụ tài liệu này.

```text
ex29/
├── package.json
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── demo-desktop.png
    ├── demo-pagination.png
    └── demo-mobile.png
```

## 3. Cài đặt (Installation)

1. Tải (clone) kho mã nguồn về máy:

   ```bash
   git clone https://github.com/Chinh28307/cse122-2551260992.git
   ```

2. Di chuyển vào thư mục bài tập `ex29`:

   ```bash
   cd cse122-2551260992/ex29
   ```

3. Đảm bảo máy có kết nối Internet để tải Bootstrap 6 CSS và JS module từ CDN.

## 4. Cách chạy và kiểm thử (Usage)

Vì Bootstrap 6 nạp JavaScript dạng `type="module"`, hãy chạy qua máy chủ cục bộ thay vì mở trực tiếp `file://`:

- **Cách 1 (khuyến nghị):** Mở `ex29/index.html` bằng tiện ích **Live Server** trong VS Code.
- **Cách 2:** Chạy script có sẵn trong `package.json`:

  ```bash
  npm run serve
  ```

- **Cách 3:** Chạy máy chủ tĩnh bằng Python trong thư mục `ex29/`:

  ```bash
  python -m http.server 5500
  ```

  Sau đó mở trình duyệt tại địa chỉ máy chủ hiển thị (ví dụ `http://localhost:5500`).

### Kịch bản kiểm thử nhanh

- **Bảng & Huy hiệu:** Đầu bảng nền tối chữ sáng, đủ 6 cột và 5 sinh viên; dòng xen kẽ màu và nổi lên khi di chuột (`hover`); **Đạt** hiển thị nền xanh lá, **Thi lại** nền vàng chữ tối rõ nét, huy hiệu **Học kỳ 2 - 2026** phóng to (`.badge-lg`).
- **Phân trang:** Mặc định **Trước** bị vô hiệu hóa, trang **1** đang sáng (`.active`). Bấm lần lượt trang **2**, **3** rồi **Trước** / **Sau** để kiểm tra chuyển trạng thái `.active` và tự khóa nút **Sau** ở trang 3.
- **Responsive (`375px`):** Thu hẹp cửa sổ DevTools xuống `375px` → thanh tiêu đề tự xuống dòng gọn, `.table-responsive` xuất hiện thanh cuộn ngang, các cột dữ liệu không bị vỡ chữ.
- **Dark mode & Bàn phím:** Bật `prefers-color-scheme: dark` trong DevTools kiểm tra độ tương phản của bảng, đầu bảng, huy hiệu và các nút phân trang; bấm phím `Tab` kiểm tra viền `:focus-visible`.

## 5. Ảnh chụp màn hình kết quả

Giao diện mặc định trên màn hình desktop (`1280px` — Trang 1 đang hoạt động):

![Giao diện desktop Bảng kết quả học tập và Phân trang](images/demo-desktop.png)

Trạng thái tương tác khi chuyển sang trang 2 (cả nút **Trước** và **Sau** đều khả dụng):

![Giao diện desktop khi chuyển sang trang 2 trên thanh phân trang](images/demo-pagination.png)

Giao diện trên màn hình điện thoại (`375px` — bảng xuất hiện thanh cuộn ngang):

![Giao diện mobile có thanh cuộn ngang cho bảng](images/demo-mobile.png)

## 6. Tác giả / Liên hệ (Author/Contact)

- Họ tên: Vũ Ngọc Chinh
- Lớp: 67TTNT1
- MSSV: 2551260992
- Trường: Trường Đại học Thủy Lợi
- GitHub: [https://github.com/Chinh28307](https://github.com/Chinh28307)
- Repository: [https://github.com/Chinh28307/cse122-2551260992](https://github.com/Chinh28307/cse122-2551260992)