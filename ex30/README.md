# Bài 30: Bảng điều khiển quản trị Admin Dashboard

## 1. Giới thiệu (Description)

Trang **Bảng điều khiển quản trị – CSE.TLU Admin** khép lại chuỗi 30 bài thực hành giao diện Web bằng **Bootstrap 6 (`6.0.0-alpha.2`)** qua CDN. Giao diện kết hợp **Sidebar** cố định `230px` (`.bg-inverse.fg-white`), **4 thẻ KPI** (`.md:col-3` kèm thanh tiến độ `6px`), **List Group phẳng** (`.list-group.list-group-flush`) hiển thị tiến độ 4 chương và nút **+ Thêm bài tập** (`.btn-solid.theme-primary.btn-sm`).

Mã nguồn bổ sung tệp `js/main.js` (ES module) để đồng bộ trạng thái điều hướng `.active` / `aria-current="page"` trên thanh bên và mở hộp thoại `<dialog>` gốc khi bấm **+ Thêm bài tập**. Giao diện hỗ trợ đầy đủ chế độ tối (`prefers-color-scheme: dark`), vòng focus bàn phím (`:focus-visible`), giảm chuyển động (`prefers-reduced-motion: reduce`) và thích ứng responsive ở cả mốc `767.98px` lẫn `576px`.

*Ghi chú về cấp tiêu đề:* Các thẻ `h5` (`CSE.TLU Admin`) và `h3` (`Bảng điều khiển học phần Web`, các số KPI) được giữ nguyên theo đúng đặc tả của bài tập.

## 2. Cấu trúc thư mục

Bài tập không cần ảnh tài nguyên ngoài trong HTML; thư mục `images/` chỉ lưu ảnh chụp màn hình demo cho tài liệu này.

```text
ex30/
├── package.json
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── images/
    ├── demo-desktop.png
    ├── demo-dark.png
    ├── demo-mobile.png
    └── demo-dialog.png
```

## 3. Cài đặt (Installation)

1. Tải (clone) kho mã nguồn về máy:

   ```bash
   git clone https://github.com/Chinh28307/cse122-2551260992.git
   ```

2. Di chuyển vào thư mục bài tập `ex30`:

   ```bash
   cd cse122-2551260992/ex30
   ```

3. Đảm bảo có kết nối Internet để nạp Bootstrap 6 CSS và JS module từ CDN.

## 4. Cách chạy và kiểm thử (Usage)

Do Bootstrap 6 và `js/main.js` đều nạp bằng `type="module"`, hãy mở qua máy chủ cục bộ thay vì `file://`:

- **Cách 1 (khuyến nghị):** Mở `ex30/index.html` bằng tiện ích **Live Server** trong VS Code.
- **Cách 2:** Chạy lệnh có sẵn trong `package.json`:

  ```bash
  npm run serve
  ```

- **Cách 3:** Chạy máy chủ tĩnh bằng Python trong thư mục `ex30/`:

  ```bash
  python -m http.server 5500
  ```

  Sau đó mở trình duyệt tại địa chỉ máy chủ hiển thị (ví dụ `http://localhost:5500`).

### Kịch bản kiểm thử nhanh

- **Bố cục Desktop (`1280px`):** Thanh bên trái cố định `230px` dính sát nội dung chính, mục **Tổng quan** nổi bật nền xanh chữ trắng; 4 thẻ KPI nằm trên cùng 1 hàng, thanh tiến độ cao `6px`; danh sách 4 chương phẳng khít trong card kèm đúng 4 huy hiệu màu.
- **Tương tác JS:** Bấm lần lượt **Sinh viên**, **Bài tập**, **Báo cáo** để kiểm tra chuyển trạng thái `.active` và `aria-current="page"`. Bấm **+ Thêm bài tập**, thử bấm **Lưu bài tập** khi để trống (phải báo lỗi) rồi nhập tên hợp lệ và lưu để xem thông báo xác nhận.
- **Responsive (`375px`):** Thu hẹp DevTools xuống `375px` → thanh bên tự xếp ngang phía trên, 4 thẻ KPI xếp dọc 1 cột mỗi thẻ, không bị tràn ngang toàn trang.
- **Chế độ tối & Bàn phím:** Bật `prefers-color-scheme: dark` trong DevTools kiểm tra độ tương phản của sidebar, card header, số KPI, thanh tiến độ và hộp thoại; bấm phím `Tab` để kiểm tra viền `:focus-visible`.

## 5. Ảnh chụp màn hình kết quả

Giao diện desktop mặc định (`1280px` — chế độ sáng):

![Giao diện desktop Admin Dashboard CSE.TLU](images/demo-desktop.png)

Giao diện desktop ở chế độ tối (`prefers-color-scheme: dark`):

![Giao diện Admin Dashboard ở chế độ tối](images/demo-dark.png)

Giao diện hộp thoại **Thêm bài tập mới** khi bấm nút `+ Thêm bài tập`:

![Hộp thoại thêm bài tập mới trên desktop](images/demo-dialog.png)

Giao diện mobile (`375px` — sidebar chuyển ngang phía trên, KPI xếp 1 cột):

![Giao diện mobile Admin Dashboard](images/demo-mobile.png)

## 6. Tác giả / Liên hệ (Author/Contact)

- Họ tên: Vũ Ngọc Chinh
- Lớp: 67TTNT1
- MSSV: 2551260992
- Trường: Trường Đại học Thủy Lợi
- GitHub: [https://github.com/Chinh28307](https://github.com/Chinh28307)
- Repository: [https://github.com/Chinh28307/cse122-2551260992](https://github.com/Chinh28307/cse122-2551260992)