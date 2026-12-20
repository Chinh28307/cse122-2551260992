# Bài 25: Trang du lịch với Navbar & Grid

## 1. Giới thiệu (Description)

Trang web giới thiệu ba điểm đến nổi bật tại Việt Nam: Vịnh Hạ Long, Thác Bản Giốc và đỉnh Fansipan (`CSE.TLU Travel`).
Giao diện xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** qua CDN, gồm thanh điều hướng responsive có ngăn kéo (Drawer), khối Hero, lưới 12 cột (`row g-7` + `md:col-4`), 3 thẻ điểm đến đồng chiều cao và chân trang.
Khi thu nhỏ màn hình dưới `1024px`, menu tự thu gọn thành nút hamburger và trượt ra dạng drawer từ cạnh phải; dưới `768px`, lưới tự xếp thành 1 cột.

## 2. Cấu trúc thư mục

```text
ex25/
├── .gitignore
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── demo-desktop.png
    └── demo-drawer.png
```

## 3. Cài đặt (Installation)

1. Tải (clone) kho mã nguồn về máy:

   ```bash
   git clone [https://github.com/Chinh28307/cse122-2551260992.git](https://github.com/Chinh28307/cse122-2551260992.git)
   ```

2. Di chuyển vào thư mục bài tập `ex25`:

   ```bash
   cd cse122-2551260992/ex25
   ```

3. Đảm bảo đủ 3 ảnh `1-vinh-ha-long.jpg`, `3-thac-ban-gioc.jpg` và `4-fansipan.jpg` nằm trong `ex25/images/` và máy có kết nối Internet để tải Bootstrap 6 từ CDN.

## 4. Cách chạy và sử dụng (Usage)

Vì Bootstrap 6 nạp JavaScript dạng `type="module"`, hãy chạy qua máy chủ cục bộ thay vì mở trực tiếp `file://`:

- **Cách 1 (khuyến nghị):** Mở `ex25/index.html` bằng tiện ích **Live Server** trong VS Code.
- **Cách 2:** Chạy máy chủ tĩnh trong thư mục `ex25/` bằng một trong hai lệnh:

  ```bash
  npx serve .
  ```

  Hoặc:

  ```bash
  python -m http.server 5500
  ```

  Sau đó truy cập địa chỉ máy chủ hiển thị (ví dụ `http://localhost:5500`).

### Kiểm thử responsive

- **`≥ 1024px`:** Navbar hiển thị đầy đủ 3 liên kết nằm ngang; 3 card chia đều 3 cột.
- **`768px – 1023px`:** Navbar thu vào nút hamburger (bấm để mở drawer từ cạnh phải); lưới vẫn chia 3 cột.
- **`< 768px`:** Navbar dùng drawer; lưới tự chuyển về 1 cột.

## 5. Ảnh chụp màn hình kết quả

Giao diện desktop (`1280px` — Navbar ngang và lưới 3 cột):

![Giao diện desktop trang du lịch CSE.TLU Travel](images/demo-desktop.png)

Giao diện màn hình nhỏ (nút hamburger mở Drawer menu):

![Giao diện drawer menu trên màn hình nhỏ](images/demo-drawer.png)

## 6. Tác giả / Liên hệ (Author/Contact)

- Họ tên: Vũ Ngọc Chinh
- Lớp: 67TTNT1
- MSSV: 2551260992
- Trường: Trường Đại học Thủy Lợi
- GitHub: https://github.com/Chinh28307
- Repository: https://github.com/Chinh28307/cse122-2551260992