# Bài 25: Trang du lịch với Navbar & Grid

## Giới thiệu

Trang giới thiệu ba điểm đến nổi bật tại Việt Nam: Vịnh Hạ Long, Thác Bản Giốc và đỉnh Fansipan.
Giao diện sử dụng Bootstrap 6 (`6.0.0-alpha.2`) qua CDN gồm thanh điều hướng responsive (Drawer), khối Hero, lưới 12 cột (`row g-7` + `md:col-4`), thẻ điểm đến đồng chiều cao và chân trang.
Khi thu nhỏ màn hình dưới `1024px`, menu tự thu gọn thành nút hamburger và trượt ra dạng drawer từ cạnh phải.

## Cấu trúc thư mục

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
    └── 4-fansipan.jpg
```

## Cách chạy

1. Mở thư mục dự án trong VS Code hoặc trình soạn thảo mã nguồn.
2. Đặt đủ 3 tệp ảnh `1-vinh-ha-long.jpg`, `3-thac-ban-gioc.jpg` và `4-fansipan.jpg` vào thư mục `ex25/images/`.
3. Chạy `ex25/index.html` bằng Live Server (khuyến nghị vì Bootstrap 6 JS nạp dạng `type="module"`).
4. Đảm bảo có kết nối Internet để tải CSS và JS của Bootstrap 6 từ CDN.
5. Thu hẹp cửa sổ dưới `1024px` để kiểm tra nút hamburger mở drawer menu, và dưới `768px` để kiểm tra lưới tự xếp thành 1 cột.

## Ảnh demo

Ảnh chụp màn hình demo sẽ được tự bổ sung sau.

## Tác giả

- Họ tên: Vũ Ngọc Chinh
- Lớp: 67TTNT1
- MSSV: 2551260992
- Trường: Trường Đại học Thủy Lợi