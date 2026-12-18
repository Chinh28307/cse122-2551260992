# Bài 06: Bảng danh sách “Các món ngon Hà Nội”

## Giới thiệu

Trang web tĩnh được xây dựng bằng HTML5 và CSS3 để trình bày bảng danh sách 8 món ngon Hà Nội kèm hình ảnh minh họa.
Bài làm sử dụng bảng dữ liệu ngữ nghĩa (`<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`), gộp viền (`border-collapse: collapse`), tô màu dòng chẵn/lẻ xen kẽ bằng `tbody tr:nth-child(even)`, thẻ ngữ nghĩa HTML5 (`<header>`, `<main>`, `<section>`), biến màu CSS (`:root`) và thiết kế responsive cho màn hình nhỏ.

## Cấu trúc thư mục

```text
ex06/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── Bat.gif
```

## Cài đặt

1. Tải (clone) kho mã nguồn về máy:
   ```bash
   git clone [https://github.com/Chinh28307/cse122-2551260992.git](https://github.com/Chinh28307/cse122-2551260992.git)
   ```
2. Di chuyển vào thư mục bài tập `ex06`:
   ```bash
   cd cse122-2551260992/ex06
   ```
3. Đảm bảo tệp ảnh `Bat.gif` nằm đúng trong thư mục `ex06/images/`.

## Hướng dẫn sử dụng

1. Mở trực tiếp tệp `ex06/index.html` bằng trình duyệt web, hoặc chạy bằng tiện ích Live Server trong VS Code.
2. Thu hẹp cửa sổ trình duyệt xuống dưới `600px` để kiểm tra giao diện responsive chuyển sang bố cục 1 cột.

## Ảnh chụp màn hình

Ảnh chụp giao diện demo sẽ được bổ sung sau (bạn có thể chụp màn hình khi chạy Live Server, lưu thành `ex06/images/demo.png` rồi chèn bằng `![Giao diện bảng các món ngon Hà Nội](images/demo.png)`).

## Tác giả / Liên hệ

- Họ tên: Vũ Ngọc Chinh
- Lớp: 67TTNT1
- MSSV: 2551260992
- Trường: Trường Đại học Thủy Lợi
- GitHub: https://github.com/Chinh28307
- Repository: https://github.com/Chinh28307/cse122-2551260992